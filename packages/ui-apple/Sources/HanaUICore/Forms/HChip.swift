import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Interactive filter or selection chip with selected state, optional icon, count, and remove action.
public struct HChip: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let label: String
    private let selected: Bool
    private let icon: HIconName?
    private let count: Int?
    private let size: HanaControlSize
    private let disabled: Bool
    private let onRemove: (() -> Void)?
    private let action: () -> Void

    @State private var isHovered = false

    public init(
        _ label: String,
        selected: Bool = false,
        icon: HIconName? = nil,
        count: Int? = nil,
        size: HanaControlSize = .sm,
        disabled: Bool = false,
        onRemove: (() -> Void)? = nil,
        action: @escaping () -> Void = {}
    ) {
        self.label = label
        self.selected = selected
        self.icon = icon
        self.count = count
        self.size = size
        self.disabled = disabled
        self.onRemove = onRemove
        self.action = action
    }

    private var height: CGFloat {
        switch size {
        case .xs: 24
        case .sm: 30
        case .md: 36
        case .lg: 42
        }
    }

    public var body: some View {
        Button {
            guard !disabled else { return }
            HanaHaptics.selection()
            action()
        } label: {
            HStack(spacing: theme.space.s2) {
                if let icon {
                    HIcon(
                        icon,
                        size: .custom(14),
                        weight: selected ? .bold : .regular,
                        color: selected ? theme.color.accentSubtleText : theme.color.iconSecondary
                    )
                }
                Text(label)
                    .hanaText(size == .xs ? theme.typography.caption : theme.typography.callout)
                    .fontWeight(selected ? .semibold : .medium)
                    .lineLimit(1)

                if let count {
                    Text("\(count)")
                        .hanaText(theme.typography.caption2, tabular: true)
                        .foregroundStyle(selected ? theme.color.accentSubtleText : theme.color.textTertiary)
                }

                if let onRemove {
                    Button {
                        HanaHaptics.light()
                        onRemove()
                    } label: {
                        HIcon(.close, size: .custom(12), color: selected ? theme.color.accentSubtleText : theme.color.textTertiary)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Remove \(label)")
                }
            }
            .foregroundStyle(selected ? theme.color.accentSubtleText : theme.color.textPrimary)
            .padding(.horizontal, theme.space.s4)
            .frame(minHeight: height)
            .background(
                selected ? theme.color.accentSubtle : (isHovered ? theme.color.surfaceTertiary : theme.color.surface),
                in: Capsule()
            )
            .overlay(
                Capsule().stroke(selected ? theme.color.accent : theme.color.borderStrong, lineWidth: theme.border.thin)
            )
        }
        .buttonStyle(.plain)
        .disabled(disabled)
        .opacity(disabled ? 0.45 : 1)
        .onHover { isHovered = $0 }
        .hanaAnimation(.easeOut(duration: theme.motion.instant), value: selected, reduceMotion: reduceMotion)
        .accessibilityAddTraits(selected ? [.isButton, .isSelected] : .isButton)
    }
}

public struct HChipOption<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let icon: HIconName?
    public let count: Int?
    public let disabled: Bool

    public init(value: Value, label: String, icon: HIconName? = nil, count: Int? = nil, disabled: Bool = false) {
        self.id = value
        self.value = value
        self.label = label
        self.icon = icon
        self.count = count
        self.disabled = disabled
    }
}

/// Flow-wrapped chip group supporting single or multiple selection.
public struct HChipGroup<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme

    private let options: [HChipOption<Value>]
    private let selection: Binding<Set<Value>>
    private let allowsMultiple: Bool
    private let size: HanaControlSize

    public init(
        options: [HChipOption<Value>],
        selection: Binding<Set<Value>>,
        size: HanaControlSize = .sm
    ) {
        self.options = options
        self.selection = selection
        self.allowsMultiple = true
        self.size = size
    }

    public init(
        options: [HChipOption<Value>],
        selection: Binding<Value?>,
        size: HanaControlSize = .sm
    ) {
        self.options = options
        self.selection = Binding<Set<Value>>(
            get: { selection.wrappedValue.map { [$0] } ?? [] },
            set: { selection.wrappedValue = $0.first }
        )
        self.allowsMultiple = false
        self.size = size
    }

    public var body: some View {
        HFlowLayout(spacing: theme.space.s3, lineSpacing: theme.space.s3) {
            ForEach(options) { option in
                let isSelected = selection.wrappedValue.contains(option.value)
                HChip(
                    option.label,
                    selected: isSelected,
                    icon: option.icon,
                    count: option.count,
                    size: size,
                    disabled: option.disabled
                ) {
                    var next = selection.wrappedValue
                    if allowsMultiple {
                        if isSelected { next.remove(option.value) } else { next.insert(option.value) }
                    } else {
                        next = isSelected ? [] : [option.value]
                    }
                    selection.wrappedValue = next
                }
            }
        }
    }
}

/// Inline multi-tag token input that converts comma or Enter entries into removable tags.
public struct HTagInput: View {
    @Environment(\.hanaTheme) private var theme

    @Binding private var tags: [String]
    private let label: String?
    private let placeholder: String
    private let description: String?
    private let error: String?
    private let maxTags: Int?
    private let allowDuplicates: Bool
    private let delimiters: Set<Character>
    private let leadingIcon: HIconName?
    private let isDisabled: Bool

    @State private var draft = ""
    @FocusState private var isFocused: Bool

    public init(
        tags: Binding<[String]>,
        label: String? = nil,
        placeholder: String = "Add tag…",
        description: String? = nil,
        error: String? = nil,
        maxTags: Int? = nil,
        allowDuplicates: Bool = false,
        delimiters: Set<Character> = [","],
        leadingIcon: HIconName? = nil,
        disabled: Bool = false
    ) {
        self._tags = tags
        self.label = label
        self.placeholder = placeholder
        self.description = description
        self.error = error
        self.maxTags = maxTags
        self.allowDuplicates = allowDuplicates
        self.delimiters = delimiters
        self.leadingIcon = leadingIcon
        self.isDisabled = disabled
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        HField(label: label, description: description, error: error) {
            HStack(alignment: .top, spacing: theme.space.s3) {
                if let leadingIcon {
                    HIcon(leadingIcon, size: .sm, color: theme.color.iconSecondary)
                        .padding(.top, theme.space.s2)
                }

                HFlowLayout(spacing: theme.space.s2, lineSpacing: theme.space.s2) {
                    ForEach(Array(tags.enumerated()), id: \.offset) { index, tag in
                        HTag(tag, tone: .neutral, variant: .subtle, size: .md) {
                            guard !isDisabled else { return }
                            tags.remove(at: index)
                        }
                    }

                    if maxTags == nil || tags.count < (maxTags ?? .max) {
                        TextField(tags.isEmpty ? placeholder : "", text: $draft)
                            .textFieldStyle(.plain)
                            .hanaText(theme.typography.body)
                            .foregroundStyle(theme.color.textPrimary)
                            .frame(minWidth: 88, minHeight: 26)
                            .focused($isFocused)
                            .onSubmit { commitDraft() }
                            .onChange(of: draft) { _, next in
                                if next.contains(where: { delimiters.contains($0) }) {
                                    let parts = next.split(whereSeparator: { delimiters.contains($0) })
                                    for part in parts {
                                        appendTag(String(part))
                                    }
                                    draft = ""
                                }
                            }
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .padding(.horizontal, theme.space.s4)
            .padding(.vertical, theme.space.s3)
            .background(theme.color.surface, in: shape)
            .overlay(
                shape.stroke(
                    (error != nil && !(error?.isEmpty ?? true)) ? theme.color.danger : (isFocused ? theme.color.focusRing : theme.color.borderControl),
                    lineWidth: isFocused ? theme.border.thick : theme.border.thin
                )
            )
            .disabled(isDisabled)
            .opacity(isDisabled ? 0.5 : 1)
        }
    }

    private func commitDraft() {
        appendTag(draft)
        draft = ""
    }

    private func appendTag(_ raw: String) {
        let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        if let maxTags, tags.count >= maxTags { return }
        if !allowDuplicates && tags.contains(trimmed) { return }
        tags.append(trimmed)
    }
}
