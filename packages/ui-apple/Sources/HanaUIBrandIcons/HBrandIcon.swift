import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Hana UI brand mark (600 brands, mono/color/on-dark with alias resolution).
public struct HBrandIcon: View {
    private let name: HBrandIconName
    private let size: HIconSize
    private let color: Bool
    private let tint: Color?
    private let accessibilityLabelText: String?

    public init(
        _ name: HBrandIconName,
        size: HIconSize = .md,
        color: Bool = true,
        tint: Color? = nil,
        accessibilityLabel: String? = nil
    ) {
        self.name = name
        self.size = size
        self.color = color
        self.tint = tint
        self.accessibilityLabelText = accessibilityLabel
    }

    public init?(
        resolving query: String,
        size: HIconSize = .md,
        color: Bool = true,
        tint: Color? = nil,
        accessibilityLabel: String? = nil
    ) {
        guard let resolved = HBrandIconName.resolve(query) else { return nil }
        self.init(resolved, size: size, color: color, tint: tint, accessibilityLabel: accessibilityLabel)
    }

    private var usesColorAsset: Bool {
        color && name.hasColorAsset
    }

    public var body: some View {
        let img = Image(name.assetName(color: color), bundle: .module)
            .renderingMode(usesColorAsset ? .original : .template)
            .resizable()
            .aspectRatio(contentMode: .fit)
            .frame(width: size.points, height: size.points)

        Group {
            if !usesColorAsset, let tint {
                img.foregroundStyle(tint)
            } else {
                img
            }
        }
        .accessibilityHidden(accessibilityLabelText == nil)
        .accessibilityLabel(accessibilityLabelText ?? name.title)
    }
}
