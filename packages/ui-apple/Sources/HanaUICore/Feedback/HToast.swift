import SwiftUI
import Observation
import HanaUITokens
import HanaUIIcons

public enum HToastPlacement: String, CaseIterable, Sendable, Hashable {
    case bottom
    case top
}

public struct HToastAction: Sendable {
    public let label: String
    public let handler: @MainActor @Sendable () -> Void

    public init(label: String, handler: @escaping @MainActor @Sendable () -> Void) {
        self.label = label
        self.handler = handler
    }
}

public struct HToastItem: Identifiable, Sendable {
    public let id: String
    public let title: String
    public let description: String?
    public let tone: HTone
    public let placement: HToastPlacement
    public let duration: TimeInterval
    public let action: HToastAction?
    public let showClose: Bool

    public init(
        id: String = UUID().uuidString,
        title: String,
        description: String? = nil,
        tone: HTone = .neutral,
        placement: HToastPlacement = .bottom,
        duration: TimeInterval = 5.0,
        action: HToastAction? = nil,
        showClose: Bool? = nil
    ) {
        self.id = id
        self.title = title
        self.description = description
        self.tone = tone
        self.placement = placement
        self.duration = duration
        self.action = action
        self.showClose = showClose ?? (placement == .top)
    }
}

/// Observable manager driving toast notifications across an app or screen.
@MainActor
@Observable
public final class HToastManager {
    public private(set) var items: [HToastItem] = []
    private var dismissTasks: [String: Task<Void, Never>] = [:]

    public init() {}

    @discardableResult
    public func show(_ item: HToastItem) -> String {
        if let idx = items.firstIndex(where: { $0.id == item.id }) {
            items[idx] = item
        } else {
            items.append(item)
        }
        scheduleDismiss(for: item)
        return item.id
    }

    @discardableResult
    public func show(
        _ title: String,
        description: String? = nil,
        tone: HTone = .neutral,
        placement: HToastPlacement = .bottom,
        duration: TimeInterval = 5.0,
        action: HToastAction? = nil
    ) -> String {
        show(
            HToastItem(
                title: title,
                description: description,
                tone: tone,
                placement: placement,
                duration: duration,
                action: action
            )
        )
    }

    public func dismiss(id: String) {
        dismissTasks[id]?.cancel()
        dismissTasks[id] = nil
        items.removeAll { $0.id == id }
    }

    public func dismissAll() {
        for task in dismissTasks.values { task.cancel() }
        dismissTasks.removeAll()
        items.removeAll()
    }

    private func scheduleDismiss(for item: HToastItem) {
        dismissTasks[item.id]?.cancel()
        guard item.duration > 0 else { return }
        let id = item.id
        let millis = Int(item.duration * 1000)
        dismissTasks[id] = Task { @MainActor [weak self] in
            try? await Task.sleep(for: .milliseconds(millis))
            guard !Task.isCancelled else { return }
            self?.dismiss(id: id)
        }
    }
}

/// Visual toast card rendered by HToastHost or standalone.
public struct HToast: View {
    @Environment(\.hanaTheme) private var theme

    private let item: HToastItem
    private let onDismiss: (() -> Void)?

    public init(item: HToastItem, onDismiss: (() -> Void)? = nil) {
        self.item = item
        self.onDismiss = onDismiss
    }

    private var iconName: HIconName? {
        switch item.tone {
        case .success: .checkCircle
        case .warning, .danger: .warningCircle
        case .info: .info
        case .neutral, .accent, .violet: nil
        }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        HStack(spacing: theme.space.s4) {
            if let iconName {
                HIcon(iconName, size: .sm, weight: .fill, color: theme.color.toneForeground(item.tone))
            }

            VStack(alignment: .leading, spacing: theme.space.s1) {
                Text(item.title)
                    .hanaText(theme.typography.label)
                    .foregroundStyle(theme.color.textPrimary)
                if let description = item.description {
                    Text(description)
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textSecondary)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)

            if let action = item.action {
                HButton(action.label, variant: .secondary, size: .xs) {
                    action.handler()
                    onDismiss?()
                }
            }

            if item.showClose, let onDismiss {
                HIconButton(icon: .close, label: "Dismiss", variant: .plain, size: .xs, action: onDismiss)
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, theme.space.s4)
        .frame(maxWidth: 420)
        .background(theme.color.surfaceOverlay, in: shape)
        .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
        .hanaShadow(.md)
    }
}

/// Overlay host that displays active toasts from an HToastManager.
public struct HToastHost: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let manager: HToastManager

    public init(manager: HToastManager) {
        self.manager = manager
    }

    public var body: some View {
        ZStack {
            VStack(spacing: theme.space.s3) {
                ForEach(manager.items.filter { $0.placement == .top }) { item in
                    HToast(item: item) { manager.dismiss(id: item.id) }
                        .transition(.move(edge: .top).combined(with: .opacity))
                }
                Spacer()
            }
            .padding(theme.space.s5)

            VStack(spacing: theme.space.s3) {
                Spacer()
                ForEach(manager.items.filter { $0.placement == .bottom }) { item in
                    HToast(item: item) { manager.dismiss(id: item.id) }
                        .transition(.move(edge: .bottom).combined(with: .opacity))
                }
            }
            .padding(theme.space.s5)
        }
        .allowsHitTesting(!manager.items.isEmpty)
        .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.base), value: manager.items.map(\.id), reduceMotion: reduceMotion)
    }
}

public extension View {
    func hanaToastHost(_ manager: HToastManager) -> some View {
        overlay {
            HToastHost(manager: manager)
        }
    }
}
