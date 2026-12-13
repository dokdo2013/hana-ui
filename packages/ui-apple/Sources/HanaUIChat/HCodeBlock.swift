import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

/// Syntax-structured code block with title, language badge, line numbers, highlighted lines, fold/expand, word wrap, and copy button.
public struct HCodeBlock: View {
    @Environment(\.hanaTheme) private var theme

    private let code: String
    private let language: String?
    private let title: String?
    private let showLineNumbers: Bool
    private let highlightLines: Set<Int>
    private let collapsible: Bool
    private let defaultCollapsed: Bool
    private let wrapLines: Bool

    @State private var isCollapsed: Bool
    @State private var wrapEnabled: Bool
    @State private var copied = false

    public init(
        code: String,
        language: String? = nil,
        title: String? = nil,
        showLineNumbers: Bool = false,
        highlightLines: Set<Int> = [],
        collapsible: Bool = false,
        defaultCollapsed: Bool = false,
        wrapLines: Bool = false
    ) {
        self.code = code
        self.language = language
        self.title = title
        self.showLineNumbers = showLineNumbers
        self.highlightLines = highlightLines
        self.collapsible = collapsible
        self.defaultCollapsed = defaultCollapsed
        self.wrapLines = wrapLines
        self._isCollapsed = State(initialValue: defaultCollapsed)
        self._wrapEnabled = State(initialValue: wrapLines)
    }

    private var lines: [String] {
        let split = code.split(separator: "\n", omittingEmptySubsequences: false).map(String.init)
        return split.isEmpty ? [""] : split
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        VStack(alignment: .leading, spacing: 0) {
            // Header bar
            HStack(spacing: theme.space.s3) {
                if let title {
                    Text(title)
                        .hanaText(theme.typography.caption)
                        .fontWeight(.medium)
                        .foregroundStyle(theme.color.textPrimary)
                        .lineLimit(1)
                }
                if let language, !language.isEmpty {
                    Text(language)
                        .hanaText(theme.typography.caption2)
                        .foregroundStyle(theme.color.textSecondary)
                        .padding(.horizontal, theme.space.s2)
                        .padding(.vertical, 2)
                        .background(theme.color.surfaceTertiary, in: RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous))
                }
                Spacer()

                HIconButton(
                    icon: .rows,
                    label: wrapEnabled ? "Disable wrap" : "Enable wrap",
                    variant: wrapEnabled ? .soft : .plain,
                    size: .xs
                ) {
                    wrapEnabled.toggle()
                }

                if collapsible {
                    HIconButton(
                        icon: isCollapsed ? .expand : .collapse,
                        label: isCollapsed ? "Expand code" : "Collapse code",
                        variant: .plain,
                        size: .xs
                    ) {
                        isCollapsed.toggle()
                    }
                }

                HIconButton(
                    icon: copied ? .check : .copy,
                    label: copied ? "Copied" : "Copy code",
                    variant: .plain,
                    size: .xs
                ) {
                    _ = HanaPlatform.copyToClipboard(code)
                    HanaHaptics.success()
                    copied = true
                    Task { @MainActor in
                        try? await Task.sleep(for: .milliseconds(1600))
                        copied = false
                    }
                }
            }
            .padding(.horizontal, theme.space.s4)
            .padding(.vertical, theme.space.s2)
            .background(theme.color.surfaceSecondary)

            if !isCollapsed {
                HDivider()
                Group {
                    if wrapEnabled {
                        codeLinesView
                    } else {
                        ScrollView(.horizontal, showsIndicators: true) {
                            codeLinesView
                        }
                    }
                }
                .padding(.vertical, theme.space.s4)
                .background(theme.color.surface)
            }
        }
        .clipShape(shape)
        .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
    }

    private var codeLinesView: some View {
        VStack(alignment: .leading, spacing: 2) {
            ForEach(Array(lines.enumerated()), id: \.offset) { idx, line in
                let lineNumber = idx + 1
                let isHighlighted = highlightLines.contains(lineNumber)
                HStack(alignment: .top, spacing: theme.space.s4) {
                    if showLineNumbers {
                        Text("\(lineNumber)")
                            .hanaText(theme.typography.code, tabular: true)
                            .foregroundStyle(theme.color.textTertiary)
                            .frame(minWidth: 28, alignment: .trailing)
                    }
                    Text(line.isEmpty ? " " : line)
                        .hanaText(theme.typography.code)
                        .foregroundStyle(theme.color.textPrimary)
                        .textSelection(.enabled)
                        .fixedSize(horizontal: !wrapEnabled, vertical: true)
                }
                .padding(.horizontal, theme.space.s4)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(isHighlighted ? theme.color.accentSubtle.opacity(0.6) : .clear)
            }
        }
    }
}
