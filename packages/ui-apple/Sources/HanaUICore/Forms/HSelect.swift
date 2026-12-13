import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HSelectOption<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let description: String?
    public let trailing: String?
    public let icon: HIconName?
    public let group: String?
    public let disabled: Bool

    public init(
        value: Value,
        label: String,
        description: String? = nil,
        trailing: String? = nil,
        icon: HIconName? = nil,
        group: String? = nil,
        disabled: Bool = false
    ) {
        self.id = value
        self.value = value
        self.label = label
        self.description = description
        self.trailing = trailing
        self.icon = icon
        self.group = group
        self.disabled = disabled
    }
}

/// Dropdown select replacing SwiftUI Picker with popover options list.
public struct HSelect<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme

    private let options: [HSelectOption<Value>]
    @Binding private var selection: Value?
    private let label: String?
    private let placeholder: String
    private let description: String?
    private let error: String?
    private let size: HanaControlSize?
    private let isDisabled: Bool

    @State private var isOpen = false

    public init(
        options: [HSelectOption<Value>],
        selection: Binding<Value?>,
        label: String? = nil,
        placeholder: String = "Select…",
        description: String? = nil,
        error: String? = nil,
        size: HanaControlSize? = nil,
        disabled: Bool = false
    ) {
        self.options = options
        self._selection = selection
        self.label = label
        self.placeholder = placeholder
        self.description = description
        self.error = error
        self.size = size
        self.isDisabled = disabled
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var selectedOption: HSelectOption<Value>? {
        guard let selection else { return nil }
        return options.first { $0.value == selection }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: effectiveSize.cornerRadius, style: .continuous)
        HField(label: label, description: description, error: error) {
            Button {
                guard !isDisabled else { return }
                HanaHaptics.selection()
                isOpen.toggle()
            } label: {
                HStack(spacing: theme.space.s3) {
                    if let icon = selectedOption?.icon {
                        HIcon(icon, size: .custom(effectiveSize.iconSize), color: theme.color.iconSecondary)
                    }
                    Text(selectedOption?.label ?? placeholder)
                        .hanaText(effectiveSize.textStyle)
                        .foregroundStyle(selectedOption != nil ? theme.color.textPrimary : theme.color.textPlaceholder)
                        .lineLimit(1)
                    Spacer()
                    HIcon(.chevronUpDown, size: .sm, color: theme.color.iconSecondary)
                }
                .padding(.horizontal, effectiveSize.horizontalPadding)
                .frame(minHeight: effectiveSize.height)
                .background(theme.color.surface, in: shape)
                .overlay(
                    shape.stroke(
                        (error != nil && !(error?.isEmpty ?? true)) ? theme.color.danger : (isOpen ? theme.color.focusRing : theme.color.borderControl),
                        lineWidth: isOpen ? theme.border.thick : theme.border.thin
                    )
                )
            }
            .buttonStyle(.plain)
            .disabled(isDisabled)
            .opacity(isDisabled ? 0.5 : 1)
            .popover(isPresented: $isOpen) {
                ScrollView {
                    VStack(alignment: .leading, spacing: theme.space.s1) {
                        ForEach(options) { option in
                            let isSelected = selection == option.value
                            Button {
                                guard !option.disabled else { return }
                                HanaHaptics.selection()
                                selection = option.value
                                isOpen = false
                            } label: {
                                HStack(spacing: theme.space.s3) {
                                    if let icon = option.icon {
                                        HIcon(icon, size: .sm, color: theme.color.iconSecondary)
                                    }
                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(option.label)
                                            .hanaText(theme.typography.body)
                                            .foregroundStyle(theme.color.textPrimary)
                                        if let desc = option.description {
                                            Text(desc)
                                                .hanaText(theme.typography.caption)
                                                .foregroundStyle(theme.color.textSecondary)
                                        }
                                    }
                                    Spacer()
                                    if let trailing = option.trailing {
                                        Text(trailing)
                                            .hanaText(theme.typography.caption)
                                            .foregroundStyle(theme.color.textTertiary)
                                    }
                                    if isSelected {
                                        HIcon(.check, size: .sm, weight: .bold, color: theme.color.accentText)
                                    }
                                }
                                .padding(.horizontal, theme.space.s4)
                                .padding(.vertical, theme.space.s3)
                                .background(
                                    isSelected ? theme.color.accentSubtle : .clear,
                                    in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous)
                                )
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                            .disabled(option.disabled)
                            .opacity(option.disabled ? 0.45 : 1)
                        }
                    }
                    .padding(theme.space.s3)
                }
                .frame(minWidth: 220, maxHeight: 320)
                .background(theme.color.surfaceOverlay)
            }
        }
    }
}

/// Searchable single- or multi-select combobox with query highlighting.
public struct HCombobox<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme

    private let options: [HSelectOption<Value>]
    private let selection: Binding<Set<Value>>
    private let allowsMultiple: Bool
    private let label: String?
    private let placeholder: String
    private let emptyText: String
    private let description: String?
    private let error: String?
    private let isLoading: Bool
    private let size: HanaControlSize?
    private let isDisabled: Bool

    @State private var query = ""
    @State private var isOpen = false

    public init(
        options: [HSelectOption<Value>],
        selection: Binding<Value?>,
        label: String? = nil,
        placeholder: String = "Search & select…",
        emptyText: String = "No matches",
        description: String? = nil,
        error: String? = nil,
        loading: Bool = false,
        size: HanaControlSize? = nil,
        disabled: Bool = false
    ) {
        self.options = options
        self.selection = Binding<Set<Value>>(
            get: { selection.wrappedValue.map { [$0] } ?? [] },
            set: { selection.wrappedValue = $0.first }
        )
        self.allowsMultiple = false
        self.label = label
        self.placeholder = placeholder
        self.emptyText = emptyText
        self.description = description
        self.error = error
        self.isLoading = loading
        self.size = size
        self.isDisabled = disabled
    }

    public init(
        options: [HSelectOption<Value>],
        selection: Binding<Set<Value>>,
        label: String? = nil,
        placeholder: String = "Search & select…",
        emptyText: String = "No matches",
        description: String? = nil,
        error: String? = nil,
        loading: Bool = false,
        size: HanaControlSize? = nil,
        disabled: Bool = false
    ) {
        self.options = options
        self.selection = selection
        self.allowsMultiple = true
        self.label = label
        self.placeholder = placeholder
        self.emptyText = emptyText
        self.description = description
        self.error = error
        self.isLoading = loading
        self.size = size
        self.isDisabled = disabled
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var filteredOptions: [HSelectOption<Value>] {
        let trimmed = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return options }
        return options.filter {
            $0.label.localizedCaseInsensitiveContains(trimmed)
                || ($0.description?.localizedCaseInsensitiveContains(trimmed) ?? false)
        }
    }

    private var selectedOptions: [HSelectOption<Value>] {
        options.filter { selection.wrappedValue.contains($0.value) }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: effectiveSize.cornerRadius, style: .continuous)
        HField(label: label, description: description, error: error) {
            VStack(alignment: .leading, spacing: theme.space.s3) {
                if allowsMultiple && !selectedOptions.isEmpty {
                    HFlowLayout(spacing: theme.space.s2, lineSpacing: theme.space.s2) {
                        ForEach(selectedOptions) { opt in
                            HTag(opt.label, tone: .accent, variant: .subtle, size: .md) {
                                var next = selection.wrappedValue
                                next.remove(opt.value)
                                selection.wrappedValue = next
                            }
                        }
                    }
                }

                Button {
                    guard !isDisabled else { return }
                    isOpen.toggle()
                } label: {
                    HStack(spacing: theme.space.s3) {
                        Text(triggerLabel)
                            .hanaText(effectiveSize.textStyle)
                            .foregroundStyle(selectedOptions.isEmpty ? theme.color.textPlaceholder : theme.color.textPrimary)
                            .lineLimit(1)
                        Spacer()
                        if isLoading {
                            HSpinner(size: .sm)
                        } else {
                            HIcon(.chevronUpDown, size: .sm, color: theme.color.iconSecondary)
                        }
                    }
                    .padding(.horizontal, effectiveSize.horizontalPadding)
                    .frame(minHeight: effectiveSize.height)
                    .background(theme.color.surface, in: shape)
                    .overlay(shape.stroke(isOpen ? theme.color.focusRing : theme.color.borderControl, lineWidth: isOpen ? theme.border.thick : theme.border.thin))
                }
                .buttonStyle(.plain)
                .disabled(isDisabled)
                .opacity(isDisabled ? 0.5 : 1)
                .popover(isPresented: $isOpen) {
                    VStack(spacing: theme.space.s3) {
                        HSearchField(value: $query, placeholder: "Filter…", size: .sm, loading: isLoading)
                        ScrollView {
                            VStack(alignment: .leading, spacing: theme.space.s1) {
                                if filteredOptions.isEmpty {
                                    Text(emptyText)
                                        .hanaText(theme.typography.callout)
                                        .foregroundStyle(theme.color.textTertiary)
                                        .frame(maxWidth: .infinity, alignment: .center)
                                        .padding(theme.space.s6)
                                } else {
                                    ForEach(filteredOptions) { opt in
                                        let isSelected = selection.wrappedValue.contains(opt.value)
                                        Button {
                                            guard !opt.disabled else { return }
                                            HanaHaptics.selection()
                                            var next = selection.wrappedValue
                                            if allowsMultiple {
                                                if isSelected { next.remove(opt.value) } else { next.insert(opt.value) }
                                            } else {
                                                next = [opt.value]
                                                isOpen = false
                                            }
                                            selection.wrappedValue = next
                                        } label: {
                                            HStack(spacing: theme.space.s3) {
                                                HHighlight(text: opt.label, query: query)
                                                Spacer()
                                                if isSelected {
                                                    HIcon(.check, size: .sm, weight: .bold, color: theme.color.accentText)
                                                }
                                            }
                                            .padding(.horizontal, theme.space.s4)
                                            .padding(.vertical, theme.space.s3)
                                            .background(isSelected ? theme.color.accentSubtle : .clear, in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous))
                                            .contentShape(Rectangle())
                                        }
                                        .buttonStyle(.plain)
                                        .disabled(opt.disabled)
                                    }
                                }
                            }
                        }
                    }
                    .padding(theme.space.s4)
                    .frame(minWidth: 260, maxHeight: 340)
                    .background(theme.color.surfaceOverlay)
                }
            }
        }
    }

    private var triggerLabel: String {
        if selectedOptions.isEmpty { return placeholder }
        if allowsMultiple { return "\(selectedOptions.count) selected" }
        return selectedOptions.first?.label ?? placeholder
    }
}

/// Free-text input with live filtered suggestion dropdown (matches Web Autocomplete).
public struct HAutocomplete: View {
    @Environment(\.hanaTheme) private var theme

    @Binding private var value: String
    private let suggestions: [String]
    private let label: String?
    private let placeholder: String
    private let emptyText: String?
    private let leadingIcon: HIconName?
    private let size: HanaControlSize?
    private let isLoading: Bool
    private let isDisabled: Bool
    private let onSubmit: ((String) -> Void)?

    @FocusState private var isFocused: Bool
    @State private var showSuggestions = false

    public init(
        value: Binding<String>,
        suggestions: [String],
        label: String? = nil,
        placeholder: String = "Type to search…",
        emptyText: String? = nil,
        leadingIcon: HIconName? = .search,
        size: HanaControlSize? = nil,
        loading: Bool = false,
        disabled: Bool = false,
        onSubmit: ((String) -> Void)? = nil
    ) {
        self._value = value
        self.suggestions = suggestions
        self.label = label
        self.placeholder = placeholder
        self.emptyText = emptyText
        self.leadingIcon = leadingIcon
        self.size = size
        self.isLoading = loading
        self.isDisabled = disabled
        self.onSubmit = onSubmit
    }

    private var filtered: [String] {
        let q = value.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !q.isEmpty else { return suggestions }
        return suggestions.filter { $0.localizedCaseInsensitiveContains(q) }
    }

    public var body: some View {
        let effectiveSize = size ?? theme.defaultControlSize
        let rect = RoundedRectangle(cornerRadius: effectiveSize.cornerRadius, style: .continuous)

        HField(label: label) {
            VStack(alignment: .leading, spacing: theme.space.s2) {
                HStack(spacing: theme.space.s3) {
                    if isLoading {
                        HSpinner(size: .sm)
                    } else if let leadingIcon {
                        HIcon(leadingIcon, size: .custom(effectiveSize.iconSize), color: theme.color.iconSecondary)
                    }

                    TextField(placeholder, text: $value)
                        .textFieldStyle(.plain)
                        .hanaText(effectiveSize.textStyle)
                        .foregroundStyle(theme.color.textPrimary)
                        .focused($isFocused)
                        .onChange(of: isFocused) { _, focused in
                            showSuggestions = focused
                        }
                        .onSubmit {
                            showSuggestions = false
                            onSubmit?(value)
                        }

                    if !value.isEmpty {
                        Button {
                            value = ""
                        } label: {
                            HIcon(.xCircle, size: .sm, weight: .fill, color: theme.color.textTertiary)
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal, effectiveSize.horizontalPadding)
                .frame(minHeight: effectiveSize.height)
                .background(theme.color.surface, in: rect)
                .overlay(rect.stroke(isFocused ? theme.color.focusRing : theme.color.borderControl, lineWidth: isFocused ? theme.border.thick : theme.border.thin))

                if showSuggestions && (!filtered.isEmpty || emptyText != nil) {
                    let dropShape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
                    VStack(alignment: .leading, spacing: theme.space.s1) {
                        if filtered.isEmpty, let emptyText {
                            Text(emptyText)
                                .hanaText(theme.typography.callout)
                                .foregroundStyle(theme.color.textTertiary)
                                .padding(theme.space.s4)
                        } else {
                            ForEach(Array(filtered.prefix(8).enumerated()), id: \.offset) { _, item in
                                Button {
                                    HanaHaptics.selection()
                                    value = item
                                    showSuggestions = false
                                    onSubmit?(item)
                                } label: {
                                    HHighlight(text: item, query: value)
                                        .frame(maxWidth: .infinity, alignment: .leading)
                                        .padding(.horizontal, theme.space.s4)
                                        .padding(.vertical, theme.space.s3)
                                        .contentShape(Rectangle())
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }
                    .padding(theme.space.s2)
                    .background(theme.color.surfaceOverlay, in: dropShape)
                    .overlay(dropShape.stroke(theme.color.border, lineWidth: theme.border.thin))
                    .hanaShadow(.md)
                }
            }
            .disabled(isDisabled)
            .opacity(isDisabled ? 0.5 : 1)
        }
    }
}
