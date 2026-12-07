import Foundation

/// Safe lookup for files in the SwiftPM resource bundle
/// (`UnpeelNative_UnpeelNative.bundle`).
///
/// Never use `Bundle.module` in this target: for *executable* targets SwiftPM
/// generates an accessor that only checks `Bundle.main.bundleURL` (the .app
/// root — but `build-app.sh` ships the bundle in `Contents/Resources/`) and
/// then an absolute `.build` path that only exists on the build machine, and
/// `fatalError`s when both miss. That crashed Settings ▸ Remote on every
/// install except the build Mac (beta.6–beta.25).
enum ModuleResources {
    private static let bundleName = "UnpeelNative_UnpeelNative.bundle"

    static func url(forResource name: String, withExtension ext: String) -> URL? {
        var dirs: [URL] = []
        if let resources = Bundle.main.resourceURL {
            dirs.append(resources) // packaged app: Contents/Resources/
        }
        dirs.append(Bundle.main.bundleURL) // bare executable: next to the binary in .build/
        // Unit tests: this code lives in the .xctest bundle, which carries
        // its own copy of the resource bundle.
        if let tests = Bundle(for: ModuleResourcesAnchor.self).resourceURL {
            dirs.append(tests)
        }

        for dir in dirs {
            let bundleURL = dir.appendingPathComponent(bundleName)
            let url = bundleURL.appendingPathComponent("\(name).\(ext)")
            if FileManager.default.fileExists(atPath: url.path) {
                return url
            }
            // A bundle built with a Contents/Resources layout.
            if let nested = Bundle(url: bundleURL)?.url(forResource: name, withExtension: ext) {
                return nested
            }
        }
        return nil
    }
}

private final class ModuleResourcesAnchor {}
