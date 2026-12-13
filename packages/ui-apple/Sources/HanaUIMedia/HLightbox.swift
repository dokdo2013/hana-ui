import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public struct HLightboxItem: Identifiable, Sendable, Hashable {
    public let id: String
    public let url: URL?
    public let title: String?
    public let caption: String?

    public init(id: String = UUID().uuidString, url: URL? = nil, title: String? = nil, caption: String? = nil) {
        self.id = id
        self.url = url
        self.title = title
        self.caption = caption
    }
}

/// Fullscreen media lightbox using mediaScrimStrong, keyboard/arrow navigation, counter, zoom toggle, and dismiss.
public struct HLightbox: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    @Binding private var isOpen: Bool
    private let items: [HLightboxItem]
    @Binding private var currentIndex: Int

    @State private var zoomed = false

    public init(
        isOpen: Binding<Bool>,
        items: [HLightboxItem],
        currentIndex: Binding<Int>
    ) {
        self._isOpen = isOpen
        self.items = items
        self._currentIndex = currentIndex
    }

    private var safeIndex: Int {
        guard !items.isEmpty else { return 0 }
        return min(items.count - 1, max(0, currentIndex))
    }

    private var currentItem: HLightboxItem? {
        items.indices.contains(safeIndex) ? items[safeIndex] : nil
    }

    public var body: some View {
        if isOpen, let item = currentItem {
            ZStack {
                theme.color.mediaScrimStrong
                    .ignoresSafeArea()
                    .onTapGesture {
                        isOpen = false
                    }

                VStack(spacing: 0) {
                    // Top bar
                    HStack {
                        if items.count > 1 {
                            Text("\(safeIndex + 1) / \(items.count)")
                                .hanaText(theme.typography.callout, tabular: true)
                                .foregroundStyle(theme.color.textOnMedia)
                                .padding(.horizontal, theme.space.s4)
                                .padding(.vertical, theme.space.s2)
                                .background(theme.color.surfaceOnMedia, in: Capsule())
                        }
                        Spacer()
                        HButton(
                            zoomed ? strings.resetZoom : strings.zoom,
                            variant: .ghost,
                            tone: .onMedia,
                            size: .sm,
                            icon: zoomed ? .collapse : .expand
                        ) {
                            withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
                                zoomed.toggle()
                            }
                        }
                        HButton(strings.close, variant: .ghost, tone: .onMedia, size: .sm, icon: .close) {
                            isOpen = false
                        }
                    }
                    .padding(theme.space.s5)

                    Spacer()

                    // Stage
                    ZStack {
                        Group {
                            if let url = item.url {
                                AsyncImage(url: url) { phase in
                                    switch phase {
                                    case .empty:
                                        HSpinner(size: .lg, color: theme.color.textOnMedia)
                                    case .success(let image):
                                        image
                                            .resizable()
                                            .scaledToFit()
                                    default:
                                        HIcon(.imageBroken, size: .lg, color: theme.color.textOnMediaSecondary)
                                    }
                                }
                            } else {
                                HIcon(.image, size: .lg, color: theme.color.textOnMediaSecondary)
                            }
                        }
                        .scaleEffect(zoomed ? 1.8 : 1.0)
                        .padding(theme.space.s6)
                        .onTapGesture(count: 2) {
                            withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
                                zoomed.toggle()
                            }
                        }

                        if items.count > 1 {
                            HStack {
                                HButton("", variant: .ghost, tone: .onMedia, size: .sm, shape: .pill, icon: .chevronLeft) {
                                    goPrevious()
                                }
                                .accessibilityLabel(strings.previous)
                                Spacer()
                                HButton("", variant: .ghost, tone: .onMedia, size: .sm, shape: .pill, icon: .chevronRight) {
                                    goNext()
                                }
                                .accessibilityLabel(strings.next)
                            }
                            .padding(.horizontal, theme.space.s5)
                        }
                    }

                    Spacer()

                    // Caption bar
                    if item.title != nil || item.caption != nil {
                        VStack(spacing: theme.space.s1) {
                            if let title = item.title {
                                Text(title)
                                    .hanaText(theme.typography.label)
                                    .foregroundStyle(theme.color.textOnMedia)
                            }
                            if let caption = item.caption {
                                Text(caption)
                                    .hanaText(theme.typography.caption)
                                    .foregroundStyle(theme.color.textOnMediaSecondary)
                                    .multilineTextAlignment(.center)
                            }
                        }
                        .padding(theme.space.s5)
                    }
                }
            }
            .zIndex(theme.zIndex.modal)
            .onKeyPress(.escape) {
                isOpen = false
                return .handled
            }
            .onKeyPress(.leftArrow) {
                goPrevious()
                return .handled
            }
            .onKeyPress(.rightArrow) {
                goNext()
                return .handled
            }
        }
    }

    private func goPrevious() {
        guard items.count > 1 else { return }
        zoomed = false
        currentIndex = (safeIndex - 1 + items.count) % items.count
    }

    private func goNext() {
        guard items.count > 1 else { return }
        zoomed = false
        currentIndex = (safeIndex + 1) % items.count
    }
}
