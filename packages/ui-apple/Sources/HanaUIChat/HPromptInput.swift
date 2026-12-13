import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HPromptInputStatus: String, CaseIterable, Sendable, Hashable {
    case idle
    case submitting
    case streaming
}

/// Composer input for AI chat with header slot, attachments strip, multiline editor, toolbar slot, attach button, and submit/stop action.
public struct HPromptInput<Header: View, Toolbar: View>: View {
    @Environment(\.hanaTheme) private var theme

    @Binding private var text: String
    private let placeholder: String
    private let status: HPromptInputStatus
    private let disabled: Bool
    private let attachments: [HAttachmentItem]
    private let onRemoveAttachment: ((HAttachmentItem) -> Void)?
    private let onAttach: (() -> Void)?
    private let onSubmit: () -> Void
    private let onStop: (() -> Void)?
    private let header: () -> Header
    private let toolbar: () -> Toolbar

    @FocusState private var isFocused: Bool

    public init(
        text: Binding<String>,
        placeholder: String = "Message…",
        status: HPromptInputStatus = .idle,
        disabled: Bool = false,
        attachments: [HAttachmentItem] = [],
        onRemoveAttachment: ((HAttachmentItem) -> Void)? = nil,
        onAttach: (() -> Void)? = nil,
        onSubmit: @escaping () -> Void,
        onStop: (() -> Void)? = nil,
        @ViewBuilder header: @escaping () -> Header,
        @ViewBuilder toolbar: @escaping () -> Toolbar
    ) {
        self._text = text
        self.placeholder = placeholder
        self.status = status
        self.disabled = disabled
        self.attachments = attachments
        self.onRemoveAttachment = onRemoveAttachment
        self.onAttach = onAttach
        self.onSubmit = onSubmit
        self.onStop = onStop
        self.header = header
        self.toolbar = toolbar
    }

    private var canSubmit: Bool {
        !disabled && status == .idle && (!text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || !attachments.isEmpty)
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous)
        VStack(alignment: .leading, spacing: theme.space.s3) {
            header()

            if !attachments.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: theme.space.s3) {
                        ForEach(attachments) { item in
                            HAttachment(
                                item: item,
                                onRemove: onRemoveAttachment.map { handler in { handler(item) } }
                            )
                        }
                    }
                }
            }

            TextField(placeholder, text: $text, axis: .vertical)
                .textFieldStyle(.plain)
                .hanaText(theme.typography.bodyLg)
                .foregroundStyle(theme.color.textPrimary)
                .lineLimit(1...8)
                .focused($isFocused)
                .disabled(disabled)
                .onSubmit {
                    if canSubmit { onSubmit() }
                }

            HStack(spacing: theme.space.s3) {
                if let onAttach {
                    HIconButton(icon: .attach, label: "Attach file", variant: .plain, size: .sm, disabled: disabled, action: onAttach)
                }

                toolbar()

                Spacer(minLength: 0)

                if status == .streaming || status == .submitting, let onStop {
                    HIconButton(icon: .stop, label: "Stop generating", variant: .inverse, size: .sm, weight: .fill, action: onStop)
                } else {
                    HIconButton(
                        icon: .arrowUp,
                        label: "Send",
                        variant: canSubmit ? .accent : .soft,
                        size: .sm,
                        weight: .bold,
                        disabled: !canSubmit
                    ) {
                        onSubmit()
                    }
                    .keyboardShortcut(.return, modifiers: .command)
                }
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, theme.space.s4)
        .background(theme.color.surface, in: shape)
        .overlay(
            shape.stroke(isFocused ? theme.color.focusRing : theme.color.borderStrong, lineWidth: isFocused ? theme.border.thick : theme.border.thin)
        )
        .hanaShadow(.sm)
    }
}

public extension HPromptInput where Header == EmptyView, Toolbar == EmptyView {
    init(
        text: Binding<String>,
        placeholder: String = "Message…",
        status: HPromptInputStatus = .idle,
        disabled: Bool = false,
        attachments: [HAttachmentItem] = [],
        onRemoveAttachment: ((HAttachmentItem) -> Void)? = nil,
        onAttach: (() -> Void)? = nil,
        onSubmit: @escaping () -> Void,
        onStop: (() -> Void)? = nil
    ) {
        self.init(
            text: text,
            placeholder: placeholder,
            status: status,
            disabled: disabled,
            attachments: attachments,
            onRemoveAttachment: onRemoveAttachment,
            onAttach: onAttach,
            onSubmit: onSubmit,
            onStop: onStop,
            header: { EmptyView() },
            toolbar: { EmptyView() }
        )
    }
}
