import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUIBrandIcons
import HanaUICore

public struct HModelOption: Identifiable, Sendable, Hashable {
    public let id: String
    public let name: String
    public let provider: String
    public let brand: HBrandIconName?
    public let description: String?
    public let badge: String?
    public let disabled: Bool

    public init(
        id: String,
        name: String,
        provider: String,
        brand: HBrandIconName? = nil,
        description: String? = nil,
        badge: String? = nil,
        disabled: Bool = false
    ) {
        self.id = id
        self.name = name
        self.provider = provider
        self.brand = brand ?? HBrandIconName.resolve(provider)
        self.description = description
        self.badge = badge
        self.disabled = disabled
    }
}

/// Searchable grouped AI model selector displaying provider brand icons via HBrandIcon.
public struct HModelSelector: View {
    @Environment(\.hanaTheme) private var theme

    private let models: [HModelOption]
    @Binding private var selectedModelId: String
    private let placeholder: String
    private let disabled: Bool

    @State private var isOpen = false
    @State private var query = ""

    public init(
        models: [HModelOption],
        selectedModelId: Binding<String>,
        placeholder: String = "Select model",
        disabled: Bool = false
    ) {
        self.models = models
        self._selectedModelId = selectedModelId
        self.placeholder = placeholder
        self.disabled = disabled
    }

    private var selectedModel: HModelOption? {
        models.first { $0.id == selectedModelId }
    }

    private var filteredModels: [HModelOption] {
        let q = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !q.isEmpty else { return models }
        return models.filter {
            $0.name.localizedCaseInsensitiveContains(q)
                || $0.provider.localizedCaseInsensitiveContains(q)
                || ($0.description?.localizedCaseInsensitiveContains(q) ?? false)
        }
    }

    private var groupedModels: [(provider: String, items: [HModelOption])] {
        var order: [String] = []
        var map: [String: [HModelOption]] = [:]
        for m in filteredModels {
            if map[m.provider] == nil { order.append(m.provider) }
            map[m.provider, default: []].append(m)
        }
        return order.map { ($0, map[$0] ?? []) }
    }

    public var body: some View {
        Button {
            guard !disabled else { return }
            HanaHaptics.selection()
            isOpen.toggle()
        } label: {
            HStack(spacing: theme.space.s3) {
                if let brand = selectedModel?.brand {
                    HBrandIcon(brand, size: .sm)
                } else {
                    HIcon(.sparkle, size: .sm, color: theme.color.iconSecondary)
                }

                Text(selectedModel?.name ?? placeholder)
                    .hanaText(theme.typography.label)
                    .foregroundStyle(theme.color.textPrimary)
                    .lineLimit(1)

                HIcon(.chevronDown, size: .custom(14), color: theme.color.iconSecondary)
            }
            .padding(.horizontal, theme.space.s4)
            .padding(.vertical, theme.space.s2)
            .background(theme.color.surfaceSecondary, in: Capsule())
            .overlay(Capsule().stroke(theme.color.border, lineWidth: theme.border.thin))
        }
        .buttonStyle(.plain)
        .disabled(disabled)
        .opacity(disabled ? 0.5 : 1)
        .popover(isPresented: $isOpen) {
            VStack(spacing: theme.space.s3) {
                HSearchField(value: $query, placeholder: "Search models…", size: .sm)
                ScrollView {
                    VStack(alignment: .leading, spacing: theme.space.s4) {
                        if groupedModels.isEmpty {
                            Text("No models found")
                                .hanaText(theme.typography.callout)
                                .foregroundStyle(theme.color.textTertiary)
                                .frame(maxWidth: .infinity)
                                .padding(theme.space.s6)
                        } else {
                            ForEach(groupedModels, id: \.provider) { group in
                                VStack(alignment: .leading, spacing: theme.space.s1) {
                                    Text(group.provider)
                                        .hanaText(theme.typography.caption2)
                                        .fontWeight(.semibold)
                                        .foregroundStyle(theme.color.textTertiary)
                                        .padding(.horizontal, theme.space.s3)

                                    ForEach(group.items) { model in
                                        let isSelected = model.id == selectedModelId
                                        Button {
                                            guard !model.disabled else { return }
                                            HanaHaptics.selection()
                                            selectedModelId = model.id
                                            isOpen = false
                                        } label: {
                                            HStack(spacing: theme.space.s3) {
                                                if let brand = model.brand {
                                                    HBrandIcon(brand, size: .sm)
                                                } else {
                                                    HIcon(.sparkle, size: .sm, color: theme.color.iconSecondary)
                                                }
                                                VStack(alignment: .leading, spacing: 2) {
                                                    HStack(spacing: theme.space.s2) {
                                                        Text(model.name)
                                                            .hanaText(theme.typography.label)
                                                            .foregroundStyle(theme.color.textPrimary)
                                                        if let badge = model.badge {
                                                            HTag(badge, tone: .accent, size: .sm)
                                                        }
                                                    }
                                                    if let desc = model.description {
                                                        Text(desc)
                                                            .hanaText(theme.typography.caption)
                                                            .foregroundStyle(theme.color.textSecondary)
                                                            .lineLimit(1)
                                                    }
                                                }
                                                Spacer()
                                                if isSelected {
                                                    HIcon(.check, size: .sm, weight: .bold, color: theme.color.accentText)
                                                }
                                            }
                                            .padding(.horizontal, theme.space.s3)
                                            .padding(.vertical, theme.space.s3)
                                            .background(
                                                isSelected ? theme.color.accentSubtle : .clear,
                                                in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous)
                                            )
                                            .contentShape(Rectangle())
                                        }
                                        .buttonStyle(.plain)
                                        .disabled(model.disabled)
                                        .opacity(model.disabled ? 0.45 : 1)
                                    }
                                }
                            }
                        }
                    }
                }
            }
            .padding(theme.space.s4)
            .frame(minWidth: 300, maxHeight: 380)
            .background(theme.color.surfaceOverlay)
        }
    }
}
