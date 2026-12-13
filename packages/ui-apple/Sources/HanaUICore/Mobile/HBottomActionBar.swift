import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Sticky bottom action bar with primary CTA, optional secondary button, and accessory slot.
/// Uses `.hanaChromeSurface(..., role: .bar)` for Liquid Glass on iOS 26+ and Material/Solid fallbacks.
public struct HBottomActionBar<Accessory: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let primaryTitle: String
    private let primaryVariant: HButtonVariant
    private let primaryLoading: Bool
    private let primaryDisabled: Bool
    private let primaryIcon: HIconName?
    private let primaryAction: () -> Void

    private let secondaryTitle: String?
    private let secondaryVariant: HButtonVariant
    private let secondaryDisabled: Bool
    private let secondaryIcon: HIconName?
    private let secondaryAction: (() -> Void)?

    private let hasAccessory: Bool
    private let accessory: () -> Accessory

    public init(
        primaryTitle: String,
        primaryVariant: HButtonVariant = .primary,
        primaryLoading: Bool = false,
        primaryDisabled: Bool = false,
        primaryIcon: HIconName? = nil,
        primaryAction: @escaping () -> Void,
        secondaryTitle: String? = nil,
        secondaryVariant: HButtonVariant = .secondary,
        secondaryDisabled: Bool = false,
        secondaryIcon: HIconName? = nil,
        secondaryAction: (() -> Void)? = nil,
        @ViewBuilder accessory: @escaping () -> Accessory
    ) {
        self.primaryTitle = primaryTitle
        self.primaryVariant = primaryVariant
        self.primaryLoading = primaryLoading
        self.primaryDisabled = primaryDisabled
        self.primaryIcon = primaryIcon
        self.primaryAction = primaryAction
        self.secondaryTitle = secondaryTitle
        self.secondaryVariant = secondaryVariant
        self.secondaryDisabled = secondaryDisabled
        self.secondaryIcon = secondaryIcon
        self.secondaryAction = secondaryAction
        self.hasAccessory = Accessory.self != EmptyView.self
        self.accessory = accessory
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s3) {
            if hasAccessory {
                accessory()
            }

            HStack(spacing: theme.space.s3) {
                if let secondaryTitle {
                    HButton(
                        secondaryTitle,
                        variant: secondaryVariant,
                        block: true,
                        disabled: secondaryDisabled,
                        icon: secondaryIcon
                    ) {
                        secondaryAction?()
                    }
                }

                HButton(
                    primaryTitle,
                    variant: primaryVariant,
                    loading: primaryLoading,
                    block: true,
                    disabled: primaryDisabled,
                    icon: primaryIcon,
                    action: primaryAction
                )
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, theme.space.s4)
        .hanaChromeSurface(
            in: RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous),
            role: .bar
        )
        .padding(.horizontal, theme.space.s4)
        .padding(.bottom, theme.space.s2)
    }
}

public extension HBottomActionBar where Accessory == EmptyView {
    init(
        primaryTitle: String,
        primaryVariant: HButtonVariant = .primary,
        primaryLoading: Bool = false,
        primaryDisabled: Bool = false,
        primaryIcon: HIconName? = nil,
        primaryAction: @escaping () -> Void,
        secondaryTitle: String? = nil,
        secondaryVariant: HButtonVariant = .secondary,
        secondaryDisabled: Bool = false,
        secondaryIcon: HIconName? = nil,
        secondaryAction: (() -> Void)? = nil
    ) {
        self.init(
            primaryTitle: primaryTitle,
            primaryVariant: primaryVariant,
            primaryLoading: primaryLoading,
            primaryDisabled: primaryDisabled,
            primaryIcon: primaryIcon,
            primaryAction: primaryAction,
            secondaryTitle: secondaryTitle,
            secondaryVariant: secondaryVariant,
            secondaryDisabled: secondaryDisabled,
            secondaryIcon: secondaryIcon,
            secondaryAction: secondaryAction
        ) {
            EmptyView()
        }
    }
}

public extension View {
    /// Pins a bottom action bar using `safeAreaInset(edge: .bottom)` so scrollable content is never obscured.
    func hanaBottomActionBar<Bar: View>(@ViewBuilder _ bar: @escaping () -> Bar) -> some View {
        safeAreaInset(edge: .bottom, spacing: 0) {
            bar()
        }
    }
}
