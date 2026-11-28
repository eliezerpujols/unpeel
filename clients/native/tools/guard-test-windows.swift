import CoreGraphics
import Darwin
import Foundation

private struct WindowIdentity: Hashable {
    let owner: pid_t
    let number: CGWindowID
}

private struct VisibleWindow {
    let identity: WindowIdentity
    let bounds: CGRect?

    static func snapshot() throws -> [Self] {
        guard let rows = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID)
            as? [[String: Any]] else {
            throw WindowGuardError.windowListUnavailable
        }
        return rows.compactMap { row in
            guard let pid = row[kCGWindowOwnerPID as String] as? pid_t,
                  let number = row[kCGWindowNumber as String] as? CGWindowID else { return nil }
            let rawBounds = row[kCGWindowBounds as String] as? [String: Any]
            return Self(
                identity: WindowIdentity(owner: pid, number: number),
                bounds: rawBounds.flatMap { CGRect(dictionaryRepresentation: $0 as CFDictionary) }
            )
        }
    }
}

private enum WindowGuardError: LocalizedError {
    case windowListUnavailable

    var errorDescription: String? { "Could not read the WindowServer's on-screen window list." }
}

private func isTestProcess(_ owner: pid_t, launchedBy root: pid_t) -> Bool {
    // Follow parent PIDs so concurrent runs and unrelated desktop apps
    // cannot be attributed to this invocation.
    var pid = owner
    while pid > 1 {
        if pid == root { return true }
        var info = proc_bsdinfo()
        let size = Int32(MemoryLayout<proc_bsdinfo>.size)
        guard proc_pidinfo(pid, PROC_PIDTBSDINFO, 0, &info, size) == size,
              let parent = pid_t(exactly: info.pbi_ppid), parent != pid else { return false }
        pid = parent
    }
    return false
}

private func runTests(arguments: [String]) throws -> Int32 {
    let baseline = Set(try VisibleWindow.snapshot().map(\.identity))
    let tests = Process()
    tests.executableURL = URL(fileURLWithPath: "/usr/bin/env")
    tests.arguments = ["swift", "test"] + arguments
    try tests.run()
    defer {
        if tests.isRunning { tests.waitUntilExit() }
    }
    let testRoot = tests.processIdentifier

    var appeared: [WindowIdentity: VisibleWindow] = [:]
    func sample() throws {
        let windows = try VisibleWindow.snapshot()
        for window in windows {
            let identity = window.identity
            guard !baseline.contains(identity), appeared[identity] == nil,
                  isTestProcess(identity.owner, launchedBy: testRoot) else { continue }
            appeared[identity] = window
        }
    }

    // Both XCTest and Swift Testing can finish with no windows left. Keep
    // sampling through the entire subprocess, including tests that close
    // their windows before returning, then take one last snapshot.
    while tests.isRunning {
        try sample()
        Thread.sleep(forTimeInterval: 0.01)
    }
    try sample()
    tests.waitUntilExit()

    for window in appeared.values.sorted(by: { $0.identity.number < $1.identity.number }) {
        let bounds = window.bounds.map { " \($0)" } ?? ""
        let message = "Native test window appeared on screen (owner PID \(window.identity.owner), window \(window.identity.number))\(bounds)\n"
        FileHandle.standardError.write(Data(message.utf8))
    }
    let status = tests.terminationReason == .uncaughtSignal ? 128 + tests.terminationStatus : tests.terminationStatus
    if !appeared.isEmpty, status == 0 { return 1 }
    if appeared.isEmpty { print("Native test window guard found no on-screen test windows.") }
    return status
}

do {
    exit(try runTests(arguments: Array(CommandLine.arguments.dropFirst())))
} catch {
    FileHandle.standardError.write(Data("Native test window guard failed: \(error.localizedDescription)\n".utf8))
    exit(1)
}
