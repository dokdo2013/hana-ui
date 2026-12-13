import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HConfirmationState: String, CaseIterable, Sendable, Hashable {
    case pending
    case busy
    case approved
    case rejected
    case error
}

/// Interactive tool/action confirmation card with pending, busy, approved, rejected, and error states.
public struct HConfirmation: View {
    @Environment(\.hanaTheme) private var theme

    private let title: String
    private let description: String?
    private let details: String?
    private let state: HConfirmationState
    private let errorMessage: String?
    private let approveLabel: String
    private let rejectLabel: String
    private let destructive: Bool
    private let onApprove: () -> Void
    private let onReject: () -> Void

    public init(
        title: String,
        description: String? = nil,
        details: String? = nil,
        state: HConfirmationState = .pending,
        errorMessage: String? = nil,
        approveLabel: String = "Approve",
        rejectLabel: String = "Reject",
        destructive: Bool = false,
        onApprove: @escaping () -> Void = {},
        onReject: @escaping () -> Void = {}
    ) {
        self.title = title
        self.description = description
        self.details = details
        self.state = state
        self.errorMessage = errorMessage
        self.approveLabel = approveLabel
        self.rejectLabel = rejectLabel
        self.destructive = destructive
        self.onApprove = onApprove
        self.onReject = onReject
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous)
        VStack(alignment: .leading, spacing: theme.space.s4) {
            HStack(alignment: .top, spacing: theme.space.s3) {
                HIcon(
                    destructive ? .shieldWarning : .shieldCheck,
                    size: .md,
                    weight: .fill,
                    color: destructive ? theme.color.warningText : theme.color.accentText
                )
                VStack(alignment: .leading, spacing: theme.space.s1) {
                    Text(title)
                        .hanaText(theme.typography.label)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.textPrimary)
                    if let description {
                        Text(description)
                            .hanaText(theme.typography.callout)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                }
                Spacer()
                stateBadge
            }

            if let details {
                Text(details)
                    .hanaText(theme.typography.code)
                    .foregroundStyle(theme.color.textPrimary)
                    .padding(theme.space.s4)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(theme.color.surfaceSecondary, in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous))
            }

            if state == .error, let errorMessage {
                HBanner(tone: .danger, message: errorMessage, density: .sm)
            }

            if state == .pending || state == .busy || state == .error {
                HStack(spacing: theme.space.s3) {
                    Spacer()
                    HButton(rejectLabel, variant: .secondary, size: .sm, disabled: state == .busy, action: onReject)
                    HButton(
                        approveLabel,
                        variant: destructive ? .danger : .primary,
                        size: .sm,
                        loading: state == .busy,
                        action: onApprove
                    )
                }
            }
        }
        .padding(theme.space.s5)
        .background(theme.color.surface, in: shape)
        .overlay(shape.stroke(theme.color.borderStrong, lineWidth: theme.border.thin))
    }

    @ViewBuilder
    private var stateBadge: some View {
        switch state {
        case .pending, .busy:
            EmptyView()
        case .approved:
            HTag("Approved", tone: .success, size: .sm, icon: .check)
        case .rejected:
            HTag("Rejected", tone: .neutral, size: .sm, icon: .close)
        case .error:
            HTag("Failed", tone: .danger, size: .sm, icon: .warningCircle)
        }
    }
}
