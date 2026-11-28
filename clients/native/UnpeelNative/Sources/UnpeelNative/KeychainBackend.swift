//
//  KeychainBackend.swift
//  UnpeelNative
//
//  The ONE place the app calls SecItem*. Every generic-password secret
//  (license key, SSH Host secrets, remote-Host credentials, phone relay keys)
//  goes through `KeychainBackend.current`, which is the login Keychain in the
//  app and an in-memory store under tests: XCTest processes, and any process
//  started with `UNPEEL_KEYCHAIN=memory` (test-native.sh exports it). A test,
//  snapshot harness or preview can therefore never prompt for, read, or wipe
//  the user's real secrets. The system backend also refuses outright when it
//  finds itself inside a test process, and counts the attempt so a test can
//  fail on it.
//

import Foundation
import Security

protocol KeychainBackend: AnyObject {
    func copy(service: String, account: String) -> Data?
    /// Update-or-add. `accessible` is a `kSecAttrAccessible*` value used on add.
    func upsert(service: String, account: String, data: Data, accessible: CFString) -> OSStatus
    func delete(service: String, account: String) -> OSStatus
}

enum KeychainEnvironment {
    /// True in XCTest / swift-testing processes and whenever
    /// `UNPEEL_KEYCHAIN=memory` is set.
    static let usesMemoryStore: Bool = {
        let env = ProcessInfo.processInfo.environment
        if env["UNPEEL_KEYCHAIN"] == "memory" { return true }
        return isTestProcess
    }()

    static let isTestProcess: Bool = {
        let env = ProcessInfo.processInfo.environment
        if env["XCTestConfigurationFilePath"] != nil
            || env["XCTestBundlePath"] != nil
            || env["XCTestSessionIdentifier"] != nil {
            return true
        }
        if NSClassFromString("XCTestCase") != nil { return true }
        let process = ProcessInfo.processInfo.processName
        return process == "xctest" || process.hasSuffix("PackageTests")
    }()
}

enum Keychain {
    /// The backend for this process. Tests may swap it, but never to the
    /// system backend (which refuses inside a test process anyway).
    nonisolated(unsafe) static var current: KeychainBackend =
        KeychainEnvironment.usesMemoryStore
            ? InMemoryKeychainBackend()
            : SystemKeychainBackend()
}

/// Process-local generic-password store for tests and previews.
final class InMemoryKeychainBackend: KeychainBackend, @unchecked Sendable {
    private let lock = NSLock()
    private var items: [String: Data] = [:]

    private func key(_ service: String, _ account: String) -> String {
        service + "\u{0}" + account
    }

    func copy(service: String, account: String) -> Data? {
        lock.lock(); defer { lock.unlock() }
        return items[key(service, account)]
    }

    func upsert(service: String, account: String, data: Data, accessible: CFString) -> OSStatus {
        lock.lock(); defer { lock.unlock() }
        items[key(service, account)] = data
        return errSecSuccess
    }

    func delete(service: String, account: String) -> OSStatus {
        lock.lock(); defer { lock.unlock() }
        return items.removeValue(forKey: key(service, account)) == nil
            ? errSecItemNotFound
            : errSecSuccess
    }
}

/// The login Keychain. Inside a test process every call is refused (and
/// counted) instead of reaching SecItem*.
final class SystemKeychainBackend: KeychainBackend, @unchecked Sendable {
    private static let lock = NSLock()
    nonisolated(unsafe) private static var refused = 0

    /// Calls refused because they came from a test process.
    static var refusedTestProcessCalls: Int {
        lock.lock(); defer { lock.unlock() }
        return refused
    }

    private func refuseUnderTests() -> Bool {
        guard KeychainEnvironment.isTestProcess else { return false }
        Self.lock.lock()
        Self.refused += 1
        Self.lock.unlock()
        return true
    }

    private func query(_ service: String, _ account: String) -> [String: Any] {
        [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccount as String: account,
        ]
    }

    func copy(service: String, account: String) -> Data? {
        guard !refuseUnderTests() else { return nil }
        var lookup = query(service, account)
        lookup[kSecReturnData as String] = true
        lookup[kSecMatchLimit as String] = kSecMatchLimitOne
        var result: AnyObject?
        guard SecItemCopyMatching(lookup as CFDictionary, &result) == errSecSuccess else {
            return nil
        }
        return result as? Data
    }

    func upsert(service: String, account: String, data: Data, accessible: CFString) -> OSStatus {
        guard !refuseUnderTests() else { return errSecNotAvailable }
        let base = query(service, account)
        let status = SecItemUpdate(
            base as CFDictionary,
            [kSecValueData as String: data] as CFDictionary
        )
        guard status == errSecItemNotFound else { return status }
        var add = base
        add[kSecValueData as String] = data
        add[kSecAttrAccessible as String] = accessible
        return SecItemAdd(add as CFDictionary, nil)
    }

    func delete(service: String, account: String) -> OSStatus {
        guard !refuseUnderTests() else { return errSecNotAvailable }
        return SecItemDelete(query(service, account) as CFDictionary)
    }
}
