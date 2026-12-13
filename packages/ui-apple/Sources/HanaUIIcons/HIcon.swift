import SwiftUI
import HanaUITokens

public enum HIconSize: Sendable, Hashable {
    case sm
    case md
    case lg
    case custom(CGFloat)

    public var points: CGFloat {
        switch self {
        case .sm: HanaSize.standard.iconSm
        case .md: HanaSize.standard.iconMd
        case .lg: HanaSize.standard.iconLg
        case .custom(let v): v
        }
    }
}

/// Hana UI monochrome icon (Phosphor MIT source, 204 icons x 3 weights).
public struct HIcon: View {
    private let name: HIconName
    private let size: HIconSize
    private let weight: HIconWeight
    private let color: Color?
    private let accessibilityLabelText: String?

    public init(
        _ name: HIconName,
        size: HIconSize = .md,
        weight: HIconWeight = .regular,
        color: Color? = nil,
        accessibilityLabel: String? = nil
    ) {
        self.name = name
        self.size = size
        self.weight = weight
        self.color = color
        self.accessibilityLabelText = accessibilityLabel
    }

    public var body: some View {
        let base = Image(name.assetName(weight: weight), bundle: .module)
            .renderingMode(.template)
            .resizable()
            .aspectRatio(contentMode: .fit)
            .frame(width: size.points, height: size.points)

        Group {
            if let color {
                base.foregroundStyle(color)
            } else {
                base
            }
        }
        .accessibilityHidden(accessibilityLabelText == nil)
        .accessibilityLabel(accessibilityLabelText ?? "")
    }
}
