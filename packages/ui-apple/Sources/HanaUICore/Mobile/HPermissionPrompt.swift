import SwiftUI
import HanaUITokens
import HanaUIIcons
#if os(iOS)
import UIKit
#endif

/// Authorization state for `HPermissionPrompt`.
public enum HPermissionStatus: String, CaseIterable, Sendable, Hashable {
    case notDetermined
    case denied
    case granted
}

/// Resolved primary button action for `HPermissionPrompt`.
public enum HPermissionPrimaryAction: Sendable, Equatable {
    case request
    case openCustomSettings
    case openSystemSettings
    case none
}

/// Guided permission request card with rationale, status-aware primary CTA, and optional secondary dismiss action.
public struct HPermissionPrompt: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.openURL) private var openURL

    private let icon: HIconName
    private let title: String
    private let description: String
    private let status: HPermissionStatus
    private let requestLabel: String
    private let settingsLabel: String
    private let dismissLabel: String?
    private let onRequest: () -> Void
    private let onOpenSettings: (() -> Void)?
    private let onDismiss: (() -> Void)?

    public init(
        icon: HIconName,
        title: String,
        description: String,
        status: HPermissionStatus = .notDetermined,
        requestLabel: String = "Allow Access",
        settingsLabel: String = "Open Settings",
        dismissLabel: String? = nil,
        onRequest: @escaping () -> Void,
        onOpenSettings: (() -> Void)? = nil,
        onDismiss: (() -> Void)? = nil
    ) {
        self.icon = icon
        self.title = title
        self.description = description
        self.status = status
        self.requestLabel = requestLabel
        self.settingsLabel = settingsLabel
        self.dismissLabel = dismissLabel
        self.onRequest = onRequest
        self.onOpenSettings = onOpenSettings
        self.onDismiss = onDismiss
    }

    public static func resolvePrimaryAction(
        status: HPermissionStatus,
        hasCustomOpenSettings: Bool,
        supportsSystemSettingsURL: Bool = {
            #if os(iOS)
            true
            #else
            false
            #endif
        }()
    ) -> HPermissionPrimaryAction {
        switch status {
        case .notDetermined, .granted:
            return .request
        case .denied:
            if hasCustomOpenSettings {
                return .openCustomSettings
            }
            return supportsSystemSettingsURL ? .openSystemSettings : .none
        }
    }

    public static func performPrimaryAction(
        status: HPermissionStatus,
        onRequest: () -> Void,
        onOpenSettings: (() -> Void)?,
        openSystemSettings: (() -> Void)? = nil
    ) {
        switch status {
        case .notDetermined:
            onRequest()
        case .granted:
            break
        case .denied:
            if let onOpenSettings {
                onOpenSettings()
            } else {
                openSystemSettings?()
            }
        }
    }

    public var body: some View {
        VStack(alignment: .center, spacing: theme.space.s5) {
            ZStack {
                Circle()
                    .fill(status == .denied ? theme.color.warningSubtle : theme.color.accentSubtle)
                    .frame(width: 56, height: 56)

                HIcon(
                    icon,
                    size: .lg,
                    color: status == .denied ? theme.color.warningText : theme.color.accentText
                )
            }

            VStack(spacing: theme.space.s2) {
                Text(title)
                    .hanaText(theme.typography.headline)
                    .foregroundStyle(theme.color.textPrimary)
                    .multilineTextAlignment(.center)

                Text(description)
                    .hanaText(theme.typography.callout)
                    .foregroundStyle(theme.color.textSecondary)
                    .multilineTextAlignment(.center)
            }

            VStack(spacing: theme.space.s3) {
                switch Self.resolvePrimaryAction(status: status, hasCustomOpenSettings: onOpenSettings != nil) {
                case .request:
                    HButton(requestLabel, variant: .primary, block: true, disabled: status == .granted, action: onRequest)
                case .openCustomSettings:
                    HButton(settingsLabel, variant: .primary, block: true, icon: .settings) {
                        onOpenSettings?()
                    }
                case .openSystemSettings:
                    #if os(iOS)
                    HButton(settingsLabel, variant: .primary, block: true, icon: .settings) {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            openURL(url)
                        }
                    }
                    #endif
                case .none:
                    EmptyView()
                }

                if let dismissLabel, let onDismiss {
                    HButton(dismissLabel, variant: .ghost, block: true, action: onDismiss)
                }
            }
        }
        .padding(theme.space.s6)
        .background(theme.color.surface, in: RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous)
                .stroke(theme.color.border, lineWidth: theme.border.thin)
        )
    }
}
