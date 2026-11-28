//
//  LicenseKeychain.swift
//  UnpeelNative
//
//  Thin wrapper over the macOS Keychain (via `Keychain.current`, which is
//  in-memory under tests) for the one secret we store: the
//  user's license key. A generic-password item, so it survives reinstalls and
//  is never written to UserDefaults / app-state.json.
//

import Foundation
import Security

enum LicenseKeychain {
    private static let service = "com.unpeel.license"
    private static let account = "license-key"

    static func load() -> String? {
        Keychain.current.copy(service: service, account: account)
            .flatMap { String(data: $0, encoding: .utf8) }
    }

    @discardableResult
    static func save(_ key: String) -> Bool {
        Keychain.current.upsert(
            service: service,
            account: account,
            data: Data(key.utf8),
            accessible: kSecAttrAccessibleAfterFirstUnlock
        ) == errSecSuccess
    }

    @discardableResult
    static func delete() -> Bool {
        let status = Keychain.current.delete(service: service, account: account)
        return status == errSecSuccess || status == errSecItemNotFound
    }
}
