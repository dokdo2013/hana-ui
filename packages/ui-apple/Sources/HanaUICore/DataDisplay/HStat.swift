import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HStatDeltaDirection: String, CaseIterable, Sendable, Hashable {
    case up
    case down
    case flat
}

/// Key metric display with label, tabular value, optional unit, delta badge, and helper text.
public struct HStat: View {
    @Environment(\.hanaTheme) private var theme

    private let label: String
    private let value: String
    private let unit: String?
    private let delta: String?
    private let deltaTone: HTone?
    private let direction: HStatDeltaDirection?
    private let helper: String?

    public init(
        label: String,
        value: String,
        unit: String? = nil,
        delta: String? = nil,
        deltaTone: HTone? = nil,
        direction: HStatDeltaDirection? = nil,
        helper: String? = nil
    ) {
        self.label = label
        self.value = value
        self.unit = unit
        self.delta = delta
        self.deltaTone = deltaTone
        self.direction = direction
        self.helper = helper
    }

    private var resolvedDeltaTone: HTone {
        if let deltaTone { return deltaTone }
        switch direction {
        case .up: return .success
        case .down: return .danger
        case .flat, .none: return .neutral
        }
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s2) {
            Text(label)
                .hanaText(theme.typography.caption)
                .foregroundStyle(theme.color.textSecondary)

            HStack(alignment: .firstTextBaseline, spacing: theme.space.s2) {
                Text(value)
                    .hanaText(theme.typography.title2, tabular: true)
                    .foregroundStyle(theme.color.textPrimary)

                if let unit {
                    Text(unit)
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(theme.color.textSecondary)
                }

                if let delta {
                    HStack(spacing: theme.space.s1) {
                        if let direction {
                            switch direction {
                            case .up:
                                HIcon(.arrowUp, size: .custom(12), weight: .bold, color: theme.color.toneForeground(resolvedDeltaTone))
                            case .down:
                                HIcon(.arrowDown, size: .custom(12), weight: .bold, color: theme.color.toneForeground(resolvedDeltaTone))
                            case .flat:
                                EmptyView()
                            }
                        }
                        Text(delta)
                            .hanaText(theme.typography.caption, tabular: true)
                            .fontWeight(.medium)
                            .foregroundStyle(theme.color.toneForeground(resolvedDeltaTone))
                    }
                    .padding(.horizontal, theme.space.s3)
                    .padding(.vertical, theme.space.s1)
                    .background(theme.color.toneSubtleBackground(resolvedDeltaTone), in: Capsule())
                }
            }

            if let helper {
                Text(helper)
                    .hanaText(theme.typography.caption)
                    .foregroundStyle(theme.color.textTertiary)
            }
        }
        .accessibilityElement(children: .combine)
    }
}

/// Responsive container grouping multiple HStat items with dividers or cards.
public struct HStatGroup<Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let columns: Int
    private let content: () -> Content

    public init(columns: Int = 3, @ViewBuilder content: @escaping () -> Content) {
        self.columns = max(1, columns)
        self.content = content
    }

    public var body: some View {
        let gridColumns = Array(repeating: GridItem(.flexible(), spacing: theme.space.s6, alignment: .topLeading), count: columns)
        LazyVGrid(columns: gridColumns, alignment: .leading, spacing: theme.space.s6) {
            content()
        }
    }
}
