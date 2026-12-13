import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HMarkdownCalloutKind: String, CaseIterable, Sendable, Hashable {
    case note
    case tip
    case important
    case warning
    case caution

    public var title: String {
        rawValue.capitalized
    }

    public func title(strings: HanaStrings) -> String {
        switch self {
        case .note: strings.calloutNote
        case .tip: strings.calloutTip
        case .important: strings.calloutImportant
        case .warning: strings.calloutWarning
        case .caution: strings.calloutCaution
        }
    }

    public var tone: HTone {
        switch self {
        case .note: .info
        case .tip: .success
        case .important: .violet
        case .warning: .warning
        case .caution: .danger
        }
    }

    public var icon: HIconName {
        switch self {
        case .note: .info
        case .tip: .lightbulb
        case .important: .warningCircle
        case .warning: .warning
        case .caution: .warningOctagon
        }
    }
}

public struct HMarkdownListItem: Sendable, Equatable {
    public let text: String
    public let checked: Bool?

    public init(text: String, checked: Bool? = nil) {
        self.text = text
        self.checked = checked
    }
}

public indirect enum HMarkdownBlock: Sendable, Equatable {
    case heading(level: Int, text: String)
    case paragraph(text: String)
    case codeBlock(language: String?, code: String)
    case blockquote(callout: HMarkdownCalloutKind?, blocks: [HMarkdownBlock])
    case list(ordered: Bool, items: [HMarkdownListItem])
    case table(headers: [String], rows: [[String]])
    case thematicBreak
}

public struct HMarkdownBlockNode: Identifiable, Sendable, Equatable {
    public let id: String
    public let block: HMarkdownBlock

    public init(id: String, block: HMarkdownBlock) {
        self.id = id
        self.block = block
    }
}

/// Pure-Swift CommonMark / GFM block parser used by HMarkdown.
public enum HMarkdownParser {
    public static func parse(_ source: String) -> [HMarkdownBlock] {
        let normalized = source.replacingOccurrences(of: "\r\n", with: "\n")
        let lines = normalized.split(separator: "\n", omittingEmptySubsequences: false).map(String.init)
        return parseLines(lines)
    }

    /// Parses Markdown into identifiable block nodes with stable, deterministic content-based IDs.
    public static func parseNodes(_ source: String) -> [HMarkdownBlockNode] {
        makeNodes(from: parse(source))
    }

    public static func makeNodes(from blocks: [HMarkdownBlock]) -> [HMarkdownBlockNode] {
        var counts: [String: Int] = [:]
        return blocks.map { block in
            let sig = stableSignature(for: block)
            let occurrence = counts[sig, default: 0]
            counts[sig] = occurrence + 1
            return HMarkdownBlockNode(id: "\(sig)#\(occurrence)", block: block)
        }
    }

    private static func stableSignature(for block: HMarkdownBlock) -> String {
        var raw = ""
        appendSignature(of: block, into: &raw)
        return String(fnv1a64(raw), radix: 16)
    }

    private static func appendSignature(of block: HMarkdownBlock, into out: inout String) {
        switch block {
        case .heading(let level, let text):
            out.append("h\(level):\(text);")
        case .paragraph(let text):
            out.append("p:\(text);")
        case .codeBlock(let language, let code):
            out.append("c:\(language ?? ""):\(code);")
        case .blockquote(let callout, let blocks):
            out.append("q:\(callout?.rawValue ?? ""):")
            for child in blocks {
                appendSignature(of: child, into: &out)
            }
            out.append(";")
        case .list(let ordered, let items):
            out.append("l:\(ordered):")
            for item in items {
                out.append("\(item.checked.map(String.init) ?? "-"):\(item.text)|")
            }
            out.append(";")
        case .table(let headers, let rows):
            out.append("t:\(headers.joined(separator: ",")):\(rows.map { $0.joined(separator: ",") }.joined(separator: "|"));")
        case .thematicBreak:
            out.append("hr;")
        }
    }

    private static func fnv1a64(_ string: String) -> UInt64 {
        var hash: UInt64 = 0xcbf29ce484222325
        for byte in string.utf8 {
            hash ^= UInt64(byte)
            hash &*= 0x100000001b3
        }
        return hash
    }

    private static func parseLines(_ lines: [String]) -> [HMarkdownBlock] {
        var blocks: [HMarkdownBlock] = []
        var i = 0

        while i < lines.count {
            let line = lines[i]
            let trimmed = line.trimmingCharacters(in: .whitespaces)

            if trimmed.isEmpty {
                i += 1
                continue
            }

            // Fenced code block (``` or ~~~)
            if trimmed.hasPrefix("```") || trimmed.hasPrefix("~~~") {
                let fence = trimmed.hasPrefix("```") ? "```" : "~~~"
                let lang = String(trimmed.dropFirst(3)).trimmingCharacters(in: .whitespaces)
                var codeLines: [String] = []
                i += 1
                while i < lines.count {
                    if lines[i].trimmingCharacters(in: .whitespaces).hasPrefix(fence) {
                        i += 1
                        break
                    }
                    codeLines.append(lines[i])
                    i += 1
                }
                blocks.append(.codeBlock(language: lang.isEmpty ? nil : lang, code: codeLines.joined(separator: "\n")))
                continue
            }

            // Thematic break
            if isThematicBreak(trimmed) {
                blocks.append(.thematicBreak)
                i += 1
                continue
            }

            // ATX Heading (# to ######)
            if let heading = parseHeading(trimmed) {
                blocks.append(.heading(level: heading.level, text: heading.text))
                i += 1
                continue
            }

            // Blockquote / GitHub Callout
            if trimmed.hasPrefix(">") {
                var quoteLines: [String] = []
                while i < lines.count && lines[i].trimmingCharacters(in: .whitespaces).hasPrefix(">") {
                    var content = lines[i].trimmingCharacters(in: .whitespaces)
                    content.removeFirst()
                    if content.hasPrefix(" ") { content.removeFirst() }
                    quoteLines.append(content)
                    i += 1
                }
                var callout: HMarkdownCalloutKind? = nil
                if let first = quoteLines.first?.trimmingCharacters(in: .whitespaces),
                   first.hasPrefix("[!"), first.hasSuffix("]") {
                    let key = String(first.dropFirst(2).dropLast()).lowercased()
                    if let parsed = HMarkdownCalloutKind(rawValue: key) {
                        callout = parsed
                        quoteLines.removeFirst()
                    }
                }
                let inner = parseLines(quoteLines)
                blocks.append(.blockquote(callout: callout, blocks: inner))
                continue
            }

            // GFM Table
            if i + 1 < lines.count && isTableHeader(line, separator: lines[i + 1]) {
                let headers = splitTableRow(line)
                i += 2
                var rows: [[String]] = []
                while i < lines.count {
                    let candidate = lines[i].trimmingCharacters(in: .whitespaces)
                    if candidate.isEmpty || !candidate.contains("|") { break }
                    rows.append(splitTableRow(candidate))
                    i += 1
                }
                blocks.append(.table(headers: headers, rows: rows))
                continue
            }

            // List (unordered, task list, or ordered)
            if let listStart = parseListLine(trimmed) {
                let isOrdered = listStart.ordered
                var items: [HMarkdownListItem] = [listStart.item]
                i += 1
                while i < lines.count {
                    let nextTrimmed = lines[i].trimmingCharacters(in: .whitespaces)
                    if let nextItem = parseListLine(nextTrimmed), nextItem.ordered == isOrdered {
                        items.append(nextItem.item)
                        i += 1
                    } else {
                        break
                    }
                }
                blocks.append(.list(ordered: isOrdered, items: items))
                continue
            }

            // Paragraph
            var paraLines: [String] = [line]
            i += 1
            while i < lines.count {
                let next = lines[i]
                let nextTrim = next.trimmingCharacters(in: .whitespaces)
                if nextTrim.isEmpty
                    || nextTrim.hasPrefix("```")
                    || nextTrim.hasPrefix("~~~")
                    || nextTrim.hasPrefix(">")
                    || isThematicBreak(nextTrim)
                    || parseHeading(nextTrim) != nil
                    || parseListLine(nextTrim) != nil {
                    break
                }
                if i + 1 < lines.count && isTableHeader(next, separator: lines[i + 1]) {
                    break
                }
                paraLines.append(next)
                i += 1
            }
            blocks.append(.paragraph(text: paraLines.joined(separator: " ")))
        }

        return blocks
    }

    private static func isThematicBreak(_ line: String) -> Bool {
        let stripped = line.filter { !$0.isWhitespace }
        guard stripped.count >= 3 else { return false }
        return stripped.allSatisfy { $0 == "-" } || stripped.allSatisfy { $0 == "*" } || stripped.allSatisfy { $0 == "_" }
    }

    private static func parseHeading(_ line: String) -> (level: Int, text: String)? {
        var hashes = 0
        for ch in line {
            if ch == "#" { hashes += 1 } else { break }
        }
        guard hashes >= 1 && hashes <= 6 else { return nil }
        let rest = line.dropFirst(hashes)
        guard rest.first == " " else { return nil }
        return (hashes, String(rest.dropFirst()).trimmingCharacters(in: .whitespaces))
    }

    private static func parseListLine(_ line: String) -> (ordered: Bool, item: HMarkdownListItem)? {
        if line.count >= 2, let first = line.first, (first == "-" || first == "*" || first == "+") {
            let after = line.dropFirst()
            if after.first == " " {
                let body = String(after.dropFirst())
                if body.hasPrefix("[ ] ") {
                    return (false, HMarkdownListItem(text: String(body.dropFirst(4)), checked: false))
                }
                if body.hasPrefix("[x] ") || body.hasPrefix("[X] ") {
                    return (false, HMarkdownListItem(text: String(body.dropFirst(4)), checked: true))
                }
                return (false, HMarkdownListItem(text: body))
            }
        }
        var digits = 0
        for ch in line {
            if ch.isNumber { digits += 1 } else { break }
        }
        if digits > 0 {
            let afterDigits = line.dropFirst(digits)
            if afterDigits.hasPrefix(". ") {
                return (true, HMarkdownListItem(text: String(afterDigits.dropFirst(2))))
            }
        }
        return nil
    }

    private static func isTableHeader(_ header: String, separator: String) -> Bool {
        guard header.contains("|"), separator.contains("|") else { return false }
        let cells = splitTableRow(separator)
        guard !cells.isEmpty else { return false }
        return cells.allSatisfy { cell in
            let s = cell.trimmingCharacters(in: .whitespaces)
            guard s.count >= 3 else { return false }
            return s.allSatisfy { $0 == "-" || $0 == ":" }
        }
    }

    private static func splitTableRow(_ row: String) -> [String] {
        var trimmed = row.trimmingCharacters(in: .whitespaces)
        if trimmed.hasPrefix("|") { trimmed.removeFirst() }
        if trimmed.hasSuffix("|") { trimmed.removeLast() }
        return trimmed.split(separator: "|", omittingEmptySubsequences: false)
            .map { $0.trimmingCharacters(in: .whitespaces) }
    }

    /// Parses inline markdown (bold, italic, strikethrough, inline code, links) into a styled AttributedString.
    public static func inlineAttributedString(_ raw: String, theme: HanaTheme) -> AttributedString {
        var attributed: AttributedString
        if let parsed = try? AttributedString(
            markdown: raw,
            options: AttributedString.MarkdownParsingOptions(interpretedSyntax: .inlineOnlyPreservingWhitespace)
        ) {
            attributed = parsed
        } else {
            attributed = AttributedString(raw)
        }

        for run in attributed.runs {
            if run.link != nil {
                attributed[run.range].foregroundColor = theme.color.accentText
                attributed[run.range].underlineStyle = .single
            }
            if let intent = run.inlinePresentationIntent, intent.contains(.code) {
                attributed[run.range].backgroundColor = theme.color.surfaceSecondary
                attributed[run.range].font = HanaFonts.font(for: theme.typography.code)
            }
        }
        return attributed
    }
}

/// Native SwiftUI rich Markdown renderer styled exclusively with HanaTheme tokens.
public struct HMarkdown: View {
    @Environment(\.hanaTheme) private var theme

    private let source: String
    @State private var cachedSource: String = ""
    @State private var cachedNodes: [HMarkdownBlockNode] = []

    public init(_ source: String) {
        self.source = source
    }

    private var nodes: [HMarkdownBlockNode] {
        cachedSource == source ? cachedNodes : HMarkdownParser.parseNodes(source)
    }

    public var body: some View {
        LazyVStack(alignment: .leading, spacing: theme.space.s4) {
            ForEach(nodes) { node in
                HMarkdownBlockView(block: node.block)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .onAppear {
            syncCacheIfNeeded()
        }
        .onChange(of: source) { _, _ in
            syncCacheIfNeeded()
        }
    }

    private func syncCacheIfNeeded() {
        guard cachedSource != source else { return }
        cachedSource = source
        cachedNodes = HMarkdownParser.parseNodes(source)
    }
}

private struct HMarkdownBlockView: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    let block: HMarkdownBlock

    @ViewBuilder
    var body: some View {
        switch block {
        case .heading(let level, let text):
            Text(HMarkdownParser.inlineAttributedString(text, theme: theme))
                .hanaText(headingStyle(level))
                .foregroundStyle(theme.color.textPrimary)
                .textSelection(.enabled)
                .padding(.top, level <= 2 ? theme.space.s3 : theme.space.s2)

        case .paragraph(let text):
            Text(HMarkdownParser.inlineAttributedString(text, theme: theme))
                .hanaText(theme.typography.bodyLg)
                .foregroundStyle(theme.color.textPrimary)
                .textSelection(.enabled)

        case .codeBlock(let language, let code):
            HCodeBlock(code: code, language: language)

        case .blockquote(let callout, let innerBlocks):
            let childNodes = HMarkdownParser.makeNodes(from: innerBlocks)
            if let callout {
                let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
                VStack(alignment: .leading, spacing: theme.space.s3) {
                    HStack(spacing: theme.space.s2) {
                        HIcon(callout.icon, size: .sm, weight: .fill, color: theme.color.toneForeground(callout.tone))
                        Text(callout.title(strings: strings))
                            .hanaText(theme.typography.label)
                            .fontWeight(.semibold)
                            .foregroundStyle(theme.color.toneForeground(callout.tone))
                    }
                    ForEach(childNodes) { child in
                        HMarkdownBlockView(block: child.block)
                    }
                }
                .padding(theme.space.s4)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(theme.color.toneSubtleBackground(callout.tone), in: shape)
                .overlay(shape.stroke(theme.color.toneBorder(callout.tone).opacity(0.3), lineWidth: theme.border.thin))
            } else {
                HStack(alignment: .top, spacing: theme.space.s4) {
                    Rectangle()
                        .fill(theme.color.borderStrong)
                        .frame(width: 3)
                    VStack(alignment: .leading, spacing: theme.space.s3) {
                        ForEach(childNodes) { child in
                            HMarkdownBlockView(block: child.block)
                        }
                    }
                    .foregroundStyle(theme.color.textSecondary)
                }
                .padding(.vertical, theme.space.s1)
            }

        case .list(let ordered, let items):
            VStack(alignment: .leading, spacing: theme.space.s2) {
                ForEach(Array(items.enumerated()), id: \.offset) { idx, item in
                    HStack(alignment: .top, spacing: theme.space.s3) {
                        if let checked = item.checked {
                            HIcon(
                                checked ? .checkCircle : .circle,
                                size: .sm,
                                weight: checked ? .fill : .regular,
                                color: checked ? theme.color.successText : theme.color.textTertiary
                            )
                            .padding(.top, 2)
                        } else if ordered {
                            Text("\(idx + 1).")
                                .hanaText(theme.typography.body, tabular: true)
                                .foregroundStyle(theme.color.textSecondary)
                                .frame(minWidth: 20, alignment: .trailing)
                        } else {
                            Text("•")
                                .hanaText(theme.typography.body)
                                .foregroundStyle(theme.color.textTertiary)
                                .frame(width: 14, alignment: .center)
                        }

                        Text(HMarkdownParser.inlineAttributedString(item.text, theme: theme))
                            .hanaText(theme.typography.bodyLg)
                            .foregroundStyle(theme.color.textPrimary)
                            .textSelection(.enabled)
                            .frame(maxWidth: .infinity, alignment: .leading)
                    }
                }
            }

        case .table(let headers, let rows):
            let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
            ScrollView(.horizontal, showsIndicators: false) {
                VStack(alignment: .leading, spacing: 0) {
                    HStack(spacing: 0) {
                        ForEach(Array(headers.enumerated()), id: \.offset) { _, head in
                            Text(HMarkdownParser.inlineAttributedString(head, theme: theme))
                                .hanaText(theme.typography.caption)
                                .fontWeight(.semibold)
                                .foregroundStyle(theme.color.textSecondary)
                                .padding(.horizontal, theme.space.s4)
                                .padding(.vertical, theme.space.s3)
                                .frame(minWidth: 100, alignment: .leading)
                        }
                    }
                    .background(theme.color.surfaceSecondary)

                    HDivider()

                    ForEach(Array(rows.enumerated()), id: \.offset) { rIdx, row in
                        HStack(spacing: 0) {
                            ForEach(Array(headers.indices), id: \.self) { cIdx in
                                let cell = cIdx < row.count ? row[cIdx] : ""
                                Text(HMarkdownParser.inlineAttributedString(cell, theme: theme))
                                    .hanaText(theme.typography.callout)
                                    .foregroundStyle(theme.color.textPrimary)
                                    .padding(.horizontal, theme.space.s4)
                                    .padding(.vertical, theme.space.s3)
                                    .frame(minWidth: 100, alignment: .leading)
                            }
                        }
                        if rIdx < rows.count - 1 {
                            HDivider()
                        }
                    }
                }
                .background(theme.color.surface, in: shape)
                .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
                .clipShape(shape)
            }

        case .thematicBreak:
            HDivider()
                .padding(.vertical, theme.space.s2)
        }
    }

    private func headingStyle(_ level: Int) -> HanaTextStyle {
        switch level {
        case 1: theme.typography.title1
        case 2: theme.typography.title2
        case 3: theme.typography.title3
        case 4: theme.typography.headline
        default: theme.typography.label
        }
    }
}
