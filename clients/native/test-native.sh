#!/usr/bin/env bash
# Native app unit suite: builds the debug bridge and the Host binaries from
# this tree, then runs
# `swift test` in clients/native/UnpeelNative under a WindowServer guard,
# with the in-memory Keychain (UNPEEL_KEYCHAIN=memory).
# The Swift conformance tests read
# the protocol contracts from this checkout's protocol/ directory (walking up
# from their own file; UNPEEL_PROTOCOL_DIR overrides), and the runtime catalog
# copy in clients/shared is checked against runtimes/ by `bun run check:runtimes`.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
"$HERE/build-rust-bridge.sh" debug
# The real-Host integration tests (SideChatHostIntegrationTests) run this
# tree's `unpeel serve` + `unpeel-host` on a private UNPEEL_HOME.
cargo build --quiet --manifest-path "$HERE/../../crates/Cargo.toml" -p unpeel-cli -p unpeel-host
cd "$HERE/UnpeelNative"
# Never touch the login Keychain from tests (XCTest also selects the
# in-memory store on its own; this covers helpers the suite spawns).
export UNPEEL_KEYCHAIN=memory
exec swift "$HERE/tools/guard-test-windows.swift" "$@"
