import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

public enum HanaShadowLevel: String, CaseIterable, Sendable, Hashable {
    case none
    case sm
    case md
    case lg
}

/// Multi-layer shadow modifier matching Hana UI's CSS box-shadow token layers.
public struct HanaShadowModifier: ViewModifier {
    @Environment(\.hanaTheme) private var theme
    private let level: HanaShadowLevel

    public init(level: HanaShadowLevel) {
        self.level = level
    }

    private var layers: [HanaShadowLayer] {
        switch level {
        case .none: []
        case .sm: theme.shadow.sm
        case .md: theme.shadow.md
        case .lg: theme.shadow.lg
        }
    }

    public func body(content: Content) -> some View {
        switch layers.count {
        case 0:
            content
        case 1:
            let l0 = layers[0]
            content.shadow(color: l0.color, radius: l0.blur / 2, x: l0.x, y: l0.y)
        default:
            let l0 = layers[0]
            let l1 = layers[1]
            content
                .shadow(color: l0.color, radius: l0.blur / 2, x: l0.x, y: l0.y)
                .shadow(color: l1.color, radius: l1.blur / 2, x: l1.x, y: l1.y)
        }
    }
}

public extension View {
    func hanaShadow(_ level: HanaShadowLevel) -> some View {
        modifier(HanaShadowModifier(level: level))
    }

    /// Runs animation only when Reduce Motion is disabled.
    func hanaAnimation<V: Equatable>(_ animation: Animation?, value: V, reduceMotion: Bool) -> some View {
        self.animation(reduceMotion ? nil : animation, value: value)
    }

    /// Standard Hana focus ring for keyboard navigation (macOS / iPadOS hardware keyboard).
    func hanaFocusRing(isFocused: Bool, cornerRadius: CGFloat, color: Color) -> some View {
        overlay(
            RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                .stroke(color, lineWidth: isFocused ? HanaBorder.standard.focusRing : 0)
                .padding(-2)
        )
    }
}

/// Platform-isolated haptic feedback helper (UIKit haptics on iOS, NSHapticFeedbackManager on macOS).
@MainActor
public enum HanaHaptics {
    public static func light() {
        #if os(iOS)
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        #elseif os(macOS)
        NSHapticFeedbackManager.defaultPerformer.perform(.generic, performanceTime: .now)
        #endif
    }

    public static func medium() {
        #if os(iOS)
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        #elseif os(macOS)
        NSHapticFeedbackManager.defaultPerformer.perform(.alignment, performanceTime: .now)
        #endif
    }

    public static func selection() {
        #if os(iOS)
        UISelectionFeedbackGenerator().selectionChanged()
        #elseif os(macOS)
        NSHapticFeedbackManager.defaultPerformer.perform(.levelChange, performanceTime: .now)
        #endif
    }

    public static func success() {
        #if os(iOS)
        UINotificationFeedbackGenerator().notificationOccurred(.success)
        #elseif os(macOS)
        NSHapticFeedbackManager.defaultPerformer.perform(.generic, performanceTime: .now)
        #endif
    }

    public static func error() {
        #if os(iOS)
        UINotificationFeedbackGenerator().notificationOccurred(.error)
        #elseif os(macOS)
        NSHapticFeedbackManager.defaultPerformer.perform(.generic, performanceTime: .now)
        #endif
    }
}

/// Platform utilities isolated from component code.
public enum HanaPlatform {
    public static var isMac: Bool {
        #if os(macOS)
        true
        #else
        false
        #endif
    }

    public static var isIOS: Bool {
        #if os(iOS)
        true
        #else
        false
        #endif
    }

    @MainActor
    public static func copyToClipboard(_ text: String) -> Bool {
        #if canImport(UIKit)
        UIPasteboard.general.string = text
        return true
        #elseif canImport(AppKit)
        let pb = NSPasteboard.general
        pb.clearContents()
        return pb.setString(text, forType: .string)
        #else
        return false
        #endif
    }
}
