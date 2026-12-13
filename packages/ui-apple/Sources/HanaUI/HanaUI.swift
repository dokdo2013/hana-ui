@_exported import HanaUITokens
@_exported import HanaUIIcons
@_exported import HanaUIBrandIcons
@_exported import HanaUICore
@_exported import HanaUIChat
@_exported import HanaUIMedia
@_exported import HanaUICharts

import SwiftUI

/// Umbrella helper resolving `HBrandIconName` for `HModelOption` without coupling `HanaUIChat` to `HanaUIBrandIcons`.
public enum HanaBrandModelIcon {
    @MainActor
    public static func view(for option: HModelOption, size: HIconSize = .sm) -> AnyView {
        if let slug = option.brandSlug, let brand = HBrandIconName.resolve(slug) {
            return AnyView(HBrandIcon(brand, size: size))
        }
        if let brand = HBrandIconName.resolve(option.provider) {
            return AnyView(HBrandIcon(brand, size: size))
        }
        return AnyView(HanaBrandModelFallbackIcon(size: size))
    }
}

private struct HanaBrandModelFallbackIcon: View {
    @Environment(\.hanaTheme) private var theme
    let size: HIconSize

    var body: some View {
        HIcon(.sparkle, size: size, color: theme.color.iconSecondary)
    }
}

public extension HModelSelector {
    /// Creates an `HModelSelector` preconfigured with `HBrandIcon` resolution for model providers.
    @MainActor
    static func withBrandIcons(
        models: [HModelOption],
        selectedModelId: Binding<String>,
        placeholder: String = "Select model",
        disabled: Bool = false
    ) -> HModelSelector {
        HModelSelector(
            models: models,
            selectedModelId: selectedModelId,
            placeholder: placeholder,
            disabled: disabled,
            providerIcon: { HanaBrandModelIcon.view(for: $0, size: .sm) }
        )
    }
}
