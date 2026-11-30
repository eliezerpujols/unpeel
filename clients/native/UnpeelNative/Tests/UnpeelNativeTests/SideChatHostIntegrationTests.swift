import Foundation
import XCTest
@testable import UnpeelNative

/// End to end against a REAL Host: `unpeel serve` from this tree on a
/// private short UNPEEL_HOME, a headless `RemoteHostRuntime` on its local
/// service, and a fake agent that prints a banner, reports OSC 7501 idle
/// after ~0.5 s and then reads stdin. The side chat prompt request must be
/// produced within 1 s of that idle report. Skips when the binaries are not
/// built (`cargo build -p unpeel-cli -p unpeel-host`); test-native.sh
/// builds them.
@MainActor
final class SideChatHostIntegrationTests: XCTestCase {
    private var serve: Process?
    private var home: URL?

    override func tearDown() async throws {
        if let home { stopHost(home: home) }
        try? FileManager.default.removeItem(at: home ?? URL(fileURLWithPath: "/nonexistent"))
        try await super.tearDown()
    }

    func testPromptRequestFollowsTheIdleReportWithinOneSecond() async throws {
        let bin = try binDirectory()
        let home = URL(fileURLWithPath: "/tmp/upsc.\(UUID().uuidString.prefix(6))")
        self.home = home
        let project = home.appendingPathComponent("proj")
        try FileManager.default.createDirectory(at: project, withIntermediateDirectories: true)
        try seedProject(home: home, path: project.path)
        let agent = try writeFakeAgent(home: home)

        let serve = Process()
        serve.executableURL = bin.appendingPathComponent("unpeel")
        serve.arguments = ["serve"]
        serve.environment = hostEnvironment(home: home)
        serve.standardOutput = FileHandle.nullDevice
        serve.standardError = ProcessInfo.processInfo.environment["UNPEEL_E2E_SERVE_LOG"]
            .flatMap { FileManager.default.createFile(atPath: $0, contents: nil) ? FileHandle(forWritingAtPath: $0) : nil }
            ?? FileHandle.nullDevice
        try serve.run()
        self.serve = serve
        try await waitUntil(timeout: 15, "host.sock") {
            FileManager.default.fileExists(atPath: home.appendingPathComponent("host.sock").path)
        }

        // The transport spawns `unpeel-host`; outside the app bundle that is
        // this tree's build.
        let previousHostCmd = ProcessInfo.processInfo.environment[LaunchConfig.hostCommandEnvVar]
        setenv(LaunchConfig.hostCommandEnvVar, bin.appendingPathComponent("unpeel-host").path, 1)
        defer {
            if let previousHostCmd {
                setenv(LaunchConfig.hostCommandEnvVar, previousHostCmd, 1)
            } else {
                unsetenv(LaunchConfig.hostCommandEnvVar)
            }
        }
        let runtime = RemoteHostRuntime()
        runtime.connectLocalService(home: home.path, name: "e2e", expectedHostID: nil)
        do {
            try await waitUntil(timeout: 15, "first bootstrap with the project") {
                runtime.snapshot?.projects.contains(where: { $0.id == "p1" }) == true
            }
        } catch {
            XCTFail("state=\(runtime.connectionState) projects=\(runtime.snapshot?.projects.map(\.id) ?? [])")
            throw error
        }

        var requests: [(Date, SideChatInputRequest)] = []
        let coordinator = SideChatCoordinator(runtime: runtime) { requests.append((Date(), $0)) }
        var firstProgramIdle: Date?
        var firstRow: Date?
        var rowLog: [String] = []
        var watchedID: String?
        let t0 = Date()
        let watcher = runtime.$snapshot.sink { next in
            guard let id = watchedID,
                  let row = next?.sessions.first(where: { $0.id == id }) else { return }
            let line = "activity=\(row.activity.rawValue) source=\(row.activitySource ?? "nil") status=\(row.status.rawValue)"
            if rowLog.last?.hasSuffix(line) != true {
                rowLog.append(String(format: "%+.0f ms ", Date().timeIntervalSince(t0) * 1000) + line)
            }
        }
        defer { watcher.cancel() }

        // The store's launch path: create, request a refresh, wait for the
        // row, bind, queue.
        let created = Date()
        let sessionID = try await runtime.createSession(
            projectID: "p1", command: agent.path, selectOnCreate: false
        )
        watchedID = sessionID
        runtime.requestImmediateRefresh()
        try await waitUntil(timeout: 5, "row published") {
            runtime.snapshot?.sessions.contains(where: { $0.id == sessionID }) == true
        }
        firstRow = Date()
        coordinator.queue("hello from the side chat", for: sessionID)
        let queued = Date()

        try await waitUntil(timeout: 12, "prompt request") {
            if firstProgramIdle == nil,
               let row = runtime.snapshot?.sessions.first(where: { $0.id == sessionID }),
               row.activity == .idle, row.activitySource == "program" {
                firstProgramIdle = Date()
            }
            return !requests.isEmpty
        }
        // Raw Host replies, bypassing the runtime: what does bootstrap say?
        let probe = try NativeRemoteBackend(
            localGatewayHome: home.path, expectedHostID: nil, requireHostService: true
        )
        var raw: [String] = []
        for _ in 0..<4 {
            let reply = try await probe.bootstrap()
            if let row = reply.sessions.first(where: { $0.id == sessionID }) {
                raw.append("activity=\(row.activity.rawValue) source=\(row.activitySource ?? "nil")")
            }
            try await Task.sleep(nanoseconds: 300_000_000)
        }
        print("raw bootstrap rows: \(raw.joined(separator: " | "))")
        // The Host's own reply (through the native bridge) carries the
        // agent's report: the field the typed summary used to drop.
        XCTAssertTrue(raw.contains("activity=idle source=program"), raw.joined(separator: " | "))
        let idleReported = try reportedIdleAt(home: home)
        let request = try XCTUnwrap(requests.first)
        func ms(_ date: Date?) -> String {
            date.map { String(format: "%+.0f ms", $0.timeIntervalSince(created) * 1000) } ?? "never"
        }
        let timeline = """
        side-chat e2e timeline (from create):
          row in snapshot      \(ms(firstRow))
          queued               \(ms(queued))
          agent reported idle  \(ms(idleReported))
          snapshot idle+program\(ms(firstProgramIdle))
          prompt request       \(ms(request.0))
        snapshot rows: \(rowLog.joined(separator: " | "))
        """
        print(timeline)
        XCTAssertEqual(request.1.sessionID, sessionID)
        XCTAssertEqual(request.1.kind, .prompt("hello from the side chat"))
        XCTAssertLessThan(request.0.timeIntervalSince(idleReported), 1.0, timeline)
    }

    // MARK: Helpers

    private func binDirectory() throws -> URL {
        let env = ProcessInfo.processInfo.environment
        let dir = env["UNPEEL_E2E_BIN_DIR"].map { URL(fileURLWithPath: $0) }
            ?? URL(fileURLWithPath: #filePath)
                .deletingLastPathComponent()  // UnpeelNativeTests
                .deletingLastPathComponent()  // Tests
                .deletingLastPathComponent()  // UnpeelNative
                .deletingLastPathComponent()  // native
                .deletingLastPathComponent()  // clients
                .deletingLastPathComponent()  // repo
                .appendingPathComponent("crates/target/debug")
        for name in ["unpeel", "unpeel-host"]
        where !FileManager.default.isExecutableFile(atPath: dir.appendingPathComponent(name).path) {
            throw XCTSkip("Build the Host first: cargo build -p unpeel-cli -p unpeel-host (\(dir.path))")
        }
        return dir
    }

    private func hostEnvironment(home: URL) -> [String: String] {
        var env = ProcessInfo.processInfo.environment
        env["UNPEEL_HOME"] = home.path
        return env
    }

    private func seedProject(home: URL, path: String) throws {
        let state: [String: Any] = [
            "projects": [["id": "p1", "name": "e2e", "path": path]],
        ]
        let data = try JSONSerialization.data(withJSONObject: state)
        try data.write(to: home.appendingPathComponent("app-state.json"))
    }

    /// Banner, idle report after ~0.5 s (stamping when it reported), then
    /// read stdin like an agent prompt.
    private func writeFakeAgent(home: URL) throws -> URL {
        let url = home.appendingPathComponent("fake-agent.sh")
        let stamp = home.appendingPathComponent("idle-at").path
        let script = """
        #!/bin/sh
        printf 'Fake agent v1\\r\\n'
        sleep 0.5
        printf '\\033]7501;state=idle:app=claude-code\\033\\\\'
        /usr/bin/perl -MTime::HiRes=time -e 'printf "%.3f", time' > '\(stamp)'
        printf '> '
        while IFS= read -r line; do
          printf '\\033]7501;state=working:app=claude-code\\033\\\\got: %s\\r\\n' "$line"
          printf '\\033]7501;state=idle:app=claude-code\\033\\\\> '
        done
        """
        try script.write(to: url, atomically: true, encoding: .utf8)
        try FileManager.default.setAttributes([.posixPermissions: 0o755], ofItemAtPath: url.path)
        return url
    }

    private func reportedIdleAt(home: URL) throws -> Date {
        let text = try String(contentsOf: home.appendingPathComponent("idle-at"), encoding: .utf8)
        return Date(timeIntervalSince1970: try XCTUnwrap(Double(text)))
    }

    private func waitUntil(
        timeout: TimeInterval, _ what: String, _ condition: () -> Bool
    ) async throws {
        let deadline = Date().addingTimeInterval(timeout)
        while !condition() {
            if Date() > deadline { throw TimeoutError(what: what) }
            try await Task.sleep(nanoseconds: 20_000_000)
        }
    }

    private struct TimeoutError: Error, CustomStringConvertible {
        let what: String
        var description: String { "timed out waiting for \(what)" }
    }

    /// Stop only what this test started in its own private home: the serve
    /// child, then the PTY core it recorded there.
    private func stopHost(home: URL) {
        if let serve, serve.isRunning {
            serve.terminate()
            serve.waitUntilExit()
        }
        if let data = try? Data(contentsOf: home.appendingPathComponent("pty-core.json")),
           let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
           let pid = (object["pid"] as? NSNumber)?.int32Value, pid > 1,
           let recorded = (object["pid_started_at"] as? NSNumber)?.int64Value,
           Self.startTimeMs(of: pid) == recorded {
            // Process identity before any signal: only the core this home
            // recorded, matched on its kernel start time.
            kill(pid, SIGTERM)
        }
    }

    private static func startTimeMs(of pid: pid_t) -> Int64? {
        var info = kinfo_proc()
        var size = MemoryLayout<kinfo_proc>.stride
        var mib: [Int32] = [CTL_KERN, KERN_PROC, KERN_PROC_PID, pid]
        guard sysctl(&mib, 4, &info, &size, nil, 0) == 0, size > 0 else { return nil }
        let start = info.kp_proc.p_starttime
        return Int64(start.tv_sec) * 1000 + Int64(start.tv_usec) / 1000
    }
}
