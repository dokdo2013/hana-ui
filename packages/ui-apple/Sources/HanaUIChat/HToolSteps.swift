import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HToolCallStatus: String, CaseIterable, Sendable, Hashable {
    case pending
    case running
    case completed
    case failed
}

public struct HToolCallItem: Identifiable, Sendable, Hashable {
    public let id: String
    public let name: String
    public let summary: String?
    public let status: HToolCallStatus
    public let durationText: String?
    public let input: String?
    public let output: String?
    public let error: String?

    public init(
        id: String = UUID().uuidString,
        name: String,
        summary: String? = nil,
        status: HToolCallStatus = .completed,
        durationText: String? = nil,
        input: String? = nil,
        output: String? = nil,
        error: String? = nil
    ) {
        self.id = id
        self.name = name
        self.summary = summary
        self.status = status
        self.durationText = durationText
        self.input = input
        self.output = output
        self.error = error
    }
}

/// Single collapsible tool execution entry displaying status, duration, input, output, or error.
public struct HToolCall: View {
    @Environment(\.hanaTheme) private var theme

    private let item: HToolCallItem
    private let defaultOpen: Bool

    public init(item: HToolCallItem, defaultOpen: Bool = false) {
        self.item = item
        self.defaultOpen = defaultOpen
    }

    private var hasDetails: Bool {
        item.input != nil || item.output != nil || item.error != nil
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        HCollapsible(defaultOpen: defaultOpen) { isOpen in
            HStack(spacing: theme.space.s3) {
                statusIndicator
                VStack(alignment: .leading, spacing: 2) {
                    Text(item.name)
                        .hanaText(theme.typography.callout)
                        .fontWeight(.medium)
                        .foregroundStyle(theme.color.textPrimary)
                    if let summary = item.summary {
                        Text(summary)
                            .hanaText(theme.typography.caption)
                            .foregroundStyle(theme.color.textSecondary)
                            .lineLimit(1)
                    }
                }
                Spacer()
                if let durationText = item.durationText {
                    Text(durationText)
                        .hanaText(theme.typography.caption2, tabular: true)
                        .foregroundStyle(theme.color.textTertiary)
                }
                if hasDetails {
                    HIcon(isOpen ? .chevronUp : .chevronDown, size: .custom(14), color: theme.color.textTertiary)
                }
            }
            .padding(.horizontal, theme.space.s4)
            .padding(.vertical, theme.space.s3)
        } content: {
            if hasDetails {
                VStack(alignment: .leading, spacing: theme.space.s3) {
                    HDivider()
                    if let input = item.input {
                        detailBlock(title: "Input", text: input, isError: false)
                    }
                    if let output = item.output {
                        detailBlock(title: "Output", text: output, isError: false)
                    }
                    if let error = item.error {
                        detailBlock(title: "Error", text: error, isError: true)
                    }
                }
                .padding(.horizontal, theme.space.s4)
                .padding(.bottom, theme.space.s4)
            }
        }
        .background(theme.color.surfaceSecondary, in: shape)
        .overlay(shape.stroke(item.status == .failed ? theme.color.danger.opacity(0.4) : theme.color.border, lineWidth: theme.border.thin))
    }

    @ViewBuilder
    private var statusIndicator: some View {
        switch item.status {
        case .pending:
            HIcon(.circle, size: .sm, color: theme.color.textTertiary)
        case .running:
            HSpinner(size: .sm, color: theme.color.accentText)
        case .completed:
            HIcon(.checkCircle, size: .sm, weight: .fill, color: theme.color.successText)
        case .failed:
            HIcon(.warningCircle, size: .sm, weight: .fill, color: theme.color.dangerText)
        }
    }

    private func detailBlock(title: String, text: String, isError: Bool) -> some View {
        VStack(alignment: .leading, spacing: theme.space.s1) {
            Text(title)
                .hanaText(theme.typography.caption2)
                .fontWeight(.semibold)
                .foregroundStyle(isError ? theme.color.dangerText : theme.color.textTertiary)
            Text(text)
                .hanaText(theme.typography.code)
                .foregroundStyle(isError ? theme.color.dangerText : theme.color.textPrimary)
                .textSelection(.enabled)
                .padding(theme.space.s3)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(
                    isError ? theme.color.dangerSubtle : theme.color.surface,
                    in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous)
                )
        }
    }
}

/// Collapsible timeline grouping multiple tool execution steps.
public struct HToolSteps: View {
    @Environment(\.hanaTheme) private var theme

    private let steps: [HToolCallItem]
    private let title: String?
    private let defaultOpen: Bool

    public init(
        steps: [HToolCallItem],
        title: String? = nil,
        defaultOpen: Bool = false
    ) {
        self.steps = steps
        self.title = title
        self.defaultOpen = defaultOpen
    }

    private var hasRunning: Bool {
        steps.contains { $0.status == .running }
    }

    private var hasFailure: Bool {
        steps.contains { $0.status == .failed }
    }

    private var headerTitle: String {
        if let title { return title }
        return hasRunning ? "Running tools (\(steps.count))" : "Used \(steps.count) \(steps.count == 1 ? "tool" : "tools")"
    }

    public var body: some View {
        HCollapsible(defaultOpen: defaultOpen) { isOpen in
            HStack(spacing: theme.space.s3) {
                if hasRunning {
                    HSpinner(size: .sm, color: theme.color.accentText)
                } else if hasFailure {
                    HIcon(.warningCircle, size: .sm, weight: .fill, color: theme.color.dangerText)
                } else {
                    HIcon(.wrench, size: .sm, color: theme.color.iconSecondary)
                }

                Text(headerTitle)
                    .hanaText(theme.typography.callout)
                    .fontWeight(.medium)
                    .foregroundStyle(theme.color.textSecondary)

                HIcon(isOpen ? .chevronUp : .chevronDown, size: .custom(14), color: theme.color.textTertiary)
                Spacer()
            }
            .padding(.vertical, theme.space.s2)
        } content: {
            VStack(alignment: .leading, spacing: theme.space.s3) {
                ForEach(steps) { step in
                    HToolCall(item: step)
                }
            }
            .padding(.top, theme.space.s2)
        }
    }
}
