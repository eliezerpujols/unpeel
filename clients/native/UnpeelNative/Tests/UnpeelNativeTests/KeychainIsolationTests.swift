import Foundation
import Security
import XCTest
@testable import UnpeelNative

/// Tests must never reach the user's login Keychain: one prompt is a
/// regression, and a save/delete could wipe their real license.
final class KeychainIsolationTests: XCTestCase {
    func testTestProcessesUseTheInMemoryKeychain() {
        XCTAssertTrue(KeychainEnvironment.isTestProcess)
        XCTAssertTrue(KeychainEnvironment.usesMemoryStore)
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend,
                      "XCTest must select the in-memory Keychain automatically")
    }

    func testEveryKeychainUserRoundTripsWithoutTheSystemKeychain() throws {
        let before = SystemKeychainBackend.refusedTestProcessCalls

        XCTAssertNil(LicenseKeychain.load())
        XCTAssertTrue(LicenseKeychain.save("CLRTY-test"))
        XCTAssertEqual(LicenseKeychain.load(), "CLRTY-test")
        XCTAssertTrue(LicenseKeychain.delete())
        XCTAssertNil(LicenseKeychain.load())

        let ssh = KeychainSSHHostSecretStore()
        try ssh.save("secret", account: "test-ssh")
        XCTAssertEqual(ssh.load(account: "test-ssh"), "secret")
        ssh.delete(account: "test-ssh")
        XCTAssertNil(ssh.load(account: "test-ssh"))

        let credentials = KeychainRemoteHostCredentialStore()
        XCTAssertNil(credentials.load(account: "test-host"))
        credentials.delete(account: "test-host")

        let e2e = MobileE2EKeychainStore(macID: "test-mac")
        try e2e.save(Data([1, 2, 3]), deviceID: "phone")
        XCTAssertEqual(e2e.load(deviceID: "phone"), Data([1, 2, 3]))
        e2e.delete(deviceID: "phone")
        XCTAssertNil(e2e.load(deviceID: "phone"))

        XCTAssertEqual(SystemKeychainBackend.refusedTestProcessCalls, before,
                       "a Keychain user bypassed Keychain.current")
    }

    /// The system backend itself refuses inside a test process, so even a
    /// stray direct construction cannot reach SecItem*.
    func testSystemBackendRefusesUnderTests() {
        let before = SystemKeychainBackend.refusedTestProcessCalls
        let system = SystemKeychainBackend()
        XCTAssertNil(system.copy(service: "com.unpeel.license", account: "license-key"))
        XCTAssertEqual(system.delete(service: "com.unpeel.license", account: "license-key"),
                       errSecNotAvailable)
        XCTAssertEqual(SystemKeychainBackend.refusedTestProcessCalls, before + 2)
    }

    /// SecItem* stays behind the one backend file.
    func testOnlyTheKeychainBackendCallsSecItem() throws {
        let sources = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("Sources/UnpeelNative")
        let files = try XCTUnwrap(FileManager.default.enumerator(atPath: sources.path))
        var offenders: [String] = []
        for case let path as String in files where path.hasSuffix(".swift") {
            guard path != "KeychainBackend.swift" else { continue }
            let text = try String(contentsOf: sources.appendingPathComponent(path), encoding: .utf8)
            if text.contains("SecItemCopyMatching") || text.contains("SecItemAdd")
                || text.contains("SecItemUpdate") || text.contains("SecItemDelete") {
                offenders.append(path)
            }
        }
        XCTAssertEqual(offenders, [], "call Keychain.current instead of SecItem*")
    }
}
