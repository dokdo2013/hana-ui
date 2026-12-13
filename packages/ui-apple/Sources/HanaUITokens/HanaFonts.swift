import CoreText
import Foundation
import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

/// Manages bundled variable TTF fonts (Geist, Geist Mono, Pretendard) with CoreText cascade.
public enum HanaFonts {
    private static let lock = NSLock()
    private nonisolated(unsafe) static var didRegister = false
    private nonisolated(unsafe) static var registeredPostScriptNames: Set<String> = []
    private nonisolated(unsafe) static var _registeredFamilies: Set<String> = []

    public static let geistFamily = "Geist"
    public static let geistMonoFamily = "Geist Mono"
    public static let pretendardFamily = "Pretendard Variable"

    /// Registers bundled variable TTF fonts once per process. Safe to call from any thread.
    @discardableResult
    public static func register() -> Bool {
        lock.lock()
        defer { lock.unlock() }
        if didRegister { return !registeredPostScriptNames.isEmpty }
        didRegister = true

        let files = ["Geist-Variable", "GeistMono-Variable", "Pretendard-Variable"]
        for name in files {
            let url = Bundle.module.url(forResource: name, withExtension: "ttf", subdirectory: "Fonts")
                ?? Bundle.module.url(forResource: name, withExtension: "ttf")
            guard let url else { continue }
            var cfError: Unmanaged<CFError>?
            let registered = CTFontManagerRegisterFontsForURL(url as CFURL, .process, &cfError)
            let isAlreadyRegistered: Bool = {
                guard let err = cfError?.takeRetainedValue() else { return false }
                let nsErr = err as Error as NSError
                return nsErr.domain == (kCTFontManagerErrorDomain as String)
                    && nsErr.code == CTFontManagerError.alreadyRegistered.rawValue
            }()
            guard registered || isAlreadyRegistered else { continue }

            if let descriptors = CTFontManagerCreateFontDescriptorsFromURL(url as CFURL) as? [CTFontDescriptor] {
                for desc in descriptors {
                    if let ps = CTFontDescriptorCopyAttribute(desc, kCTFontNameAttribute) as? String {
                        registeredPostScriptNames.insert(ps)
                    }
                    if let family = CTFontDescriptorCopyAttribute(desc, kCTFontFamilyNameAttribute) as? String {
                        _registeredFamilies.insert(family)
                    }
                }
            }
        }
        return !registeredPostScriptNames.isEmpty
    }

    public static func registerIfNeeded() {
        _ = register()
    }

    public static var isRegistered: Bool {
        lock.lock()
        defer { lock.unlock() }
        return !registeredPostScriptNames.isEmpty
    }

    public static var registeredFamilies: Set<String> {
        lock.lock()
        defer { lock.unlock() }
        return _registeredFamilies
    }

    /// Resolves a SwiftUI Font for a HanaTextStyle.
    /// Uses Geist with CoreText cascade to Pretendard Variable for Hangul when bundled,
    /// falling back cleanly to the system font.
    public static func font(for style: HanaTextStyle, scaledSize: CGFloat? = nil) -> Font {
        registerIfNeeded()
        let ptSize = scaledSize ?? style.size
        let families = registeredFamilies
        let primaryFamily = style.isMonospace ? geistMonoFamily : geistFamily
        guard families.contains(primaryFamily) else {
            return style.isMonospace
                ? .system(size: ptSize, weight: style.weight, design: .monospaced)
                : .system(size: ptSize, weight: style.weight, design: .default)
        }
        let fallbackFamily = (!style.isMonospace && families.contains(pretendardFamily)) ? pretendardFamily : nil
        let ctFont = makeCascadedCTFont(
            primaryFamily: primaryFamily,
            fallbackFamily: fallbackFamily,
            size: ptSize,
            numericWeight: style.numericWeight
        )
        return Font(ctFont)
    }

    static func makeCascadedCTFont(
        primaryFamily: String,
        fallbackFamily: String?,
        size: CGFloat,
        numericWeight: Double
    ) -> CTFont {
        let wghtTag = NSNumber(value: 0x77676874 as UInt32) // 'wght'
        let variation: [NSNumber: NSNumber] = [wghtTag: NSNumber(value: numericWeight)]

        var attrs: [CFString: Any] = [
            kCTFontFamilyNameAttribute: primaryFamily,
            kCTFontSizeAttribute: size,
            kCTFontVariationAttribute: variation,
        ]
        if let fallbackFamily {
            let fallbackDesc = CTFontDescriptorCreateWithAttributes([
                kCTFontFamilyNameAttribute: fallbackFamily,
                kCTFontSizeAttribute: size,
                kCTFontVariationAttribute: variation,
            ] as CFDictionary)
            attrs[kCTFontCascadeListAttribute] = [fallbackDesc]
        }
        let descriptor = CTFontDescriptorCreateWithAttributes(attrs as CFDictionary)
        return CTFontCreateWithFontDescriptor(descriptor, size, nil)
    }
}

/// Applies HanaTextStyle with Dynamic Type scaling on iOS and exact pt metrics on macOS.
public struct HanaTextStyleModifier: ViewModifier {
    private let style: HanaTextStyle
    private let tabular: Bool
    #if os(iOS)
    @ScaledMetric private var scaledSize: CGFloat
    #endif

    public init(style: HanaTextStyle, tabular: Bool = false) {
        self.style = style
        self.tabular = tabular
        #if os(iOS)
        self._scaledSize = ScaledMetric(wrappedValue: style.size, relativeTo: style.relativeTo)
        #endif
    }

    public func body(content: Content) -> some View {
        #if os(iOS)
        let ratio = scaledSize / max(style.size, 1)
        let appliedFont = HanaFonts.font(for: style, scaledSize: scaledSize)
        let spacing = max(0, style.lineSpacing * ratio)
        #else
        let appliedFont = HanaFonts.font(for: style, scaledSize: style.size)
        let spacing = style.lineSpacing
        #endif
        Group {
            if tabular {
                content
                    .font(appliedFont.monospacedDigit())
                    .tracking(style.tracking)
                    .lineSpacing(spacing)
            } else {
                content
                    .font(appliedFont)
                    .tracking(style.tracking)
                    .lineSpacing(spacing)
            }
        }
    }
}

public extension View {
    func hanaText(_ style: HanaTextStyle, tabular: Bool = false) -> some View {
        modifier(HanaTextStyleModifier(style: style, tabular: tabular))
    }
}
