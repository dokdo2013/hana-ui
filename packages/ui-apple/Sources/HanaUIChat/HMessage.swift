import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HMessageRole: String, CaseIterable, Sendable, Hashable {
    case user
    case assistant
    case system
}

public enum HMessageStatus: String, CaseIterable, Sendable, Hashable {
    case sent
    case pending
    case failed
}

/// Chat message view supporting user bubble, assistant full-width layout, system notice, avatar, attachments, footer, error, and long-press.
public struct HMessage<Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let role: HMessageRole
    private let status: HMessageStatus
    private let senderName: String?
    private let timestamp: String?
    private let avatar: AnyView?
    private let attachments: [HAttachmentItem]
    private let errorMessage: String?
    private let highlighted: Bool
    private let footer: AnyView?
    private let onRetry: (() -> Void)?
    private let onLongPress: (() -> Void)?
    private let content: () -> Content

    public init(
        role: HMessageRole,
        status: HMessageStatus = .sent,
        senderName: String? = nil,
        timestamp: String? = nil,
        avatar: AnyView? = nil,
        attachments: [HAttachmentItem] = [],
        errorMessage: String? = nil,
        highlighted: Bool = false,
        footer: AnyView? = nil,
        onRetry: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.role = role
        self.status = status
        self.senderName = senderName
        self.timestamp = timestamp
        self.avatar = avatar
        self.attachments = attachments
        self.errorMessage = errorMessage
        self.highlighted = highlighted
        self.footer = footer
        self.onRetry = onRetry
        self.onLongPress = onLongPress
        self.content = content
    }

    public var body: some View {
        Group {
            switch role {
            case .system:
                HStack {
                    Spacer()
                    content()
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textTertiary)
                        .padding(.horizontal, theme.space.s4)
                        .padding(.vertical, theme.space.s2)
                        .background(theme.color.surfaceSecondary, in: Capsule())
                    Spacer()
                }

            case .user:
                HStack(alignment: .top, spacing: theme.space.s3) {
                    Spacer(minLength: 48)
                    VStack(alignment: .trailing, spacing: theme.space.s2) {
                        if !attachments.isEmpty {
                            HFlowLayout(spacing: theme.space.s2, lineSpacing: theme.space.s2) {
                                ForEach(attachments) { att in
                                    HAttachment(item: att)
                                }
                            }
                        }

                        content()
                            .padding(.horizontal, theme.space.s5)
                            .padding(.vertical, theme.space.s4)
                            .background(
                                theme.color.surfaceSecondary,
                                in: RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous)
                                    .stroke(highlighted ? theme.color.accent : .clear, lineWidth: highlighted ? 2 : 0)
                            )

                        if let errorMessage, status == .failed {
                            errorRow(errorMessage)
                        }

                        if let footer {
                            footer
                        }
                    }
                    if let avatar { avatar }
                }

            case .assistant:
                HStack(alignment: .top, spacing: theme.space.s4) {
                    if let avatar { avatar }
                    VStack(alignment: .leading, spacing: theme.space.s3) {
                        if senderName != nil || timestamp != nil {
                            HStack(spacing: theme.space.s3) {
                                if let senderName {
                                    Text(senderName)
                                        .hanaText(theme.typography.label)
                                        .fontWeight(.semibold)
                                        .foregroundStyle(theme.color.textPrimary)
                                }
                                if let timestamp {
                                    Text(timestamp)
                                        .hanaText(theme.typography.caption)
                                        .foregroundStyle(theme.color.textTertiary)
                                }
                            }
                        }

                        if !attachments.isEmpty {
                            HFlowLayout(spacing: theme.space.s2, lineSpacing: theme.space.s2) {
                                ForEach(attachments) { att in
                                    HAttachment(item: att)
                                }
                            }
                        }

                        content()
                            .frame(maxWidth: .infinity, alignment: .leading)

                        if let errorMessage, status == .failed {
                            errorRow(errorMessage)
                        }

                        if let footer {
                            footer
                        }
                    }
                }
                .padding(highlighted ? theme.space.s4 : 0)
                .background(
                    highlighted ? theme.color.accentSubtle.opacity(0.45) : .clear,
                    in: RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
                )
            }
        }
        .opacity(status == .pending ? 0.65 : 1)
        .hanaLongPress(onLongPress)
    }

    private func errorRow(_ text: String) -> some View {
        HStack(spacing: theme.space.s3) {
            HIcon(.warningCircle, size: .sm, weight: .fill, color: theme.color.dangerText)
            Text(text)
                .hanaText(theme.typography.caption)
                .foregroundStyle(theme.color.dangerText)
            if let onRetry {
                HButton("Retry", variant: .ghost, tone: .danger, size: .xs, action: onRetry)
            }
        }
    }
}
