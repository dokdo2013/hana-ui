package com.dokdo2013.hana.ui.chat

/**
 * Pure Kotlin Markdown AST & parser powering [HMarkdown].
 * Zero third-party dependencies so consumer Android apps stay lightweight.
 */
sealed interface HMarkdownInline {
    data class Text(val text: String) : HMarkdownInline
    data class Bold(val children: List<HMarkdownInline>) : HMarkdownInline
    data class Italic(val children: List<HMarkdownInline>) : HMarkdownInline
    data class Strikethrough(val children: List<HMarkdownInline>) : HMarkdownInline
    data class Code(val code: String) : HMarkdownInline
    data class Link(val label: String, val url: String) : HMarkdownInline
}

enum class HCalloutKind {
    Note,
    Tip,
    Important,
    Warning,
    Caution,
}

data class HMarkdownListItem(
    val inlines: List<HMarkdownInline>,
    val checked: Boolean? = null,
)

sealed interface HMarkdownBlock {
    data class Heading(val level: Int, val inlines: List<HMarkdownInline>) : HMarkdownBlock
    data class Paragraph(val inlines: List<HMarkdownInline>) : HMarkdownBlock
    data class CodeBlock(val code: String, val language: String?) : HMarkdownBlock
    data class Blockquote(val blocks: List<HMarkdownBlock>, val callout: HCalloutKind? = null) : HMarkdownBlock
    data class BulletList(val items: List<HMarkdownListItem>) : HMarkdownBlock
    data class OrderedList(val items: List<HMarkdownListItem>, val start: Int = 1) : HMarkdownBlock
    data class Table(val headers: List<List<HMarkdownInline>>, val rows: List<List<List<HMarkdownInline>>>) : HMarkdownBlock
    data object HorizontalRule : HMarkdownBlock
}

object HMarkdownParser {
    private val headingRegex = Regex("""^(#{1,6})\s+(.*)$""")
    private val hrRegex = Regex("""^(\s*([-*_])\s*){3,}$""")
    private val fenceRegex = Regex("""^(`{3,}|~{3,})\s*([A-Za-z0-9_+#.-]*)\s*$""")
    private val bulletRegex = Regex("""^\s*[-*+]\s+(.*)$""")
    private val taskRegex = Regex("""^\[( |x|X)\]\s+(.*)$""")
    private val orderedRegex = Regex("""^\s*(\d+)\.\s+(.*)$""")
    private val tableSepRegex = Regex("""^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$""")
    private val calloutRegex = Regex("""^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$""", RegexOption.IGNORE_CASE)

    fun parse(markdown: String): List<HMarkdownBlock> {
        val lines = markdown.replace("\r\n", "\n").lines()
        val blocks = mutableListOf<HMarkdownBlock>()
        var i = 0

        while (i < lines.size) {
            val line = lines[i]
            if (line.isBlank()) {
                i++
                continue
            }

            // Fenced code block
            val fenceMatch = fenceRegex.matchEntire(line.trimStart())
            if (fenceMatch != null) {
                val fenceChars = fenceMatch.groupValues[1]
                val lang = fenceMatch.groupValues[2].ifBlank { null }
                val codeLines = mutableListOf<String>()
                i++
                while (i < lines.size && !lines[i].trimStart().startsWith(fenceChars)) {
                    codeLines.add(lines[i])
                    i++
                }
                if (i < lines.size) i++
                blocks.add(HMarkdownBlock.CodeBlock(code = codeLines.joinToString("\n"), language = lang))
                continue
            }

            // Horizontal rule
            if (hrRegex.matches(line)) {
                blocks.add(HMarkdownBlock.HorizontalRule)
                i++
                continue
            }

            // Heading
            val headingMatch = headingRegex.matchEntire(line)
            if (headingMatch != null) {
                val level = headingMatch.groupValues[1].length
                blocks.add(HMarkdownBlock.Heading(level, parseInlines(headingMatch.groupValues[2].trim())))
                i++
                continue
            }

            // Blockquote / GFM Callout
            if (line.trimStart().startsWith(">")) {
                val quoteLines = mutableListOf<String>()
                while (i < lines.size && lines[i].trimStart().startsWith(">")) {
                    quoteLines.add(lines[i].trimStart().removePrefix(">").removePrefix(" "))
                    i++
                }
                var callout: HCalloutKind? = null
                val firstLine = quoteLines.firstOrNull().orEmpty().trim()
                val calloutMatch = calloutRegex.matchEntire(firstLine)
                val bodyLines = if (calloutMatch != null) {
                    callout = when (calloutMatch.groupValues[1].uppercase()) {
                        "NOTE" -> HCalloutKind.Note
                        "TIP" -> HCalloutKind.Tip
                        "IMPORTANT" -> HCalloutKind.Important
                        "WARNING" -> HCalloutKind.Warning
                        "CAUTION" -> HCalloutKind.Caution
                        else -> null
                    }
                    val rest = calloutMatch.groupValues[2]
                    val remaining = quoteLines.drop(1)
                    if (rest.isNotBlank()) listOf(rest) + remaining else remaining
                } else {
                    quoteLines
                }
                blocks.add(HMarkdownBlock.Blockquote(parse(bodyLines.joinToString("\n")), callout))
                continue
            }

            // GFM Table
            if (line.contains("|") && i + 1 < lines.size && tableSepRegex.matches(lines[i + 1])) {
                val headers = splitTableRow(line).map { parseInlines(it) }
                i += 2
                val rows = mutableListOf<List<List<HMarkdownInline>>>()
                while (i < lines.size && lines[i].contains("|") && lines[i].isNotBlank()) {
                    rows.add(splitTableRow(lines[i]).map { parseInlines(it) })
                    i++
                }
                blocks.add(HMarkdownBlock.Table(headers, rows))
                continue
            }

            // Bullet / Task list
            if (bulletRegex.matches(line)) {
                val items = mutableListOf<HMarkdownListItem>()
                while (i < lines.size) {
                    val m = bulletRegex.matchEntire(lines[i]) ?: break
                    val rawItem = m.groupValues[1].trim()
                    val tm = taskRegex.matchEntire(rawItem)
                    if (tm != null) {
                        val checked = tm.groupValues[1].equals("x", ignoreCase = true)
                        items.add(HMarkdownListItem(parseInlines(tm.groupValues[2]), checked))
                    } else {
                        items.add(HMarkdownListItem(parseInlines(rawItem), null))
                    }
                    i++
                }
                blocks.add(HMarkdownBlock.BulletList(items))
                continue
            }

            // Ordered list
            val ordStart = orderedRegex.matchEntire(line)
            if (ordStart != null) {
                val startNum = ordStart.groupValues[1].toIntOrNull() ?: 1
                val items = mutableListOf<HMarkdownListItem>()
                while (i < lines.size) {
                    val m = orderedRegex.matchEntire(lines[i]) ?: break
                    items.add(HMarkdownListItem(parseInlines(m.groupValues[2].trim()), null))
                    i++
                }
                blocks.add(HMarkdownBlock.OrderedList(items, startNum))
                continue
            }

            // Paragraph
            val paraLines = mutableListOf<String>()
            while (
                i < lines.size &&
                lines[i].isNotBlank() &&
                !fenceRegex.matches(lines[i].trimStart()) &&
                !headingRegex.matches(lines[i]) &&
                !hrRegex.matches(lines[i]) &&
                !lines[i].trimStart().startsWith(">") &&
                !bulletRegex.matches(lines[i]) &&
                !orderedRegex.matches(lines[i])
            ) {
                paraLines.add(lines[i])
                i++
            }
            blocks.add(HMarkdownBlock.Paragraph(parseInlines(paraLines.joinToString(" ").trim())))
        }

        return blocks
    }

    private fun splitTableRow(line: String): List<String> {
        val trimmed = line.trim().removePrefix("|").removeSuffix("|")
        return trimmed.split("|").map { it.trim() }
    }

    fun parseInlines(input: String): List<HMarkdownInline> {
        val result = mutableListOf<HMarkdownInline>()
        val buf = StringBuilder()
        var i = 0

        fun flush() {
            if (buf.isNotEmpty()) {
                result.add(HMarkdownInline.Text(buf.toString()))
                buf.clear()
            }
        }

        while (i < input.length) {
            // Inline code `...`
            if (input[i] == '`') {
                val end = input.indexOf('`', i + 1)
                if (end > i) {
                    flush()
                    result.add(HMarkdownInline.Code(input.substring(i + 1, end)))
                    i = end + 1
                    continue
                }
            }

            // Bold **...** or __...__
            if (i + 1 < input.length && (input.startsWith("**", i) || input.startsWith("__", i))) {
                val marker = input.substring(i, i + 2)
                val end = input.indexOf(marker, i + 2)
                if (end > i + 1) {
                    flush()
                    result.add(HMarkdownInline.Bold(parseInlines(input.substring(i + 2, end))))
                    i = end + 2
                    continue
                }
            }

            // Strikethrough ~~...~~
            if (i + 1 < input.length && input.startsWith("~~", i)) {
                val end = input.indexOf("~~", i + 2)
                if (end > i + 1) {
                    flush()
                    result.add(HMarkdownInline.Strikethrough(parseInlines(input.substring(i + 2, end))))
                    i = end + 2
                    continue
                }
            }

            // Italic *...* or _..._
            if (input[i] == '*' || input[i] == '_') {
                val marker = input[i]
                val end = input.indexOf(marker, i + 1)
                if (end > i + 1) {
                    flush()
                    result.add(HMarkdownInline.Italic(parseInlines(input.substring(i + 1, end))))
                    i = end + 1
                    continue
                }
            }

            // Link [label](url)
            if (input[i] == '[') {
                val closeBracket = input.indexOf(']', i + 1)
                if (closeBracket > i && closeBracket + 1 < input.length && input[closeBracket + 1] == '(') {
                    val closeParen = input.indexOf(')', closeBracket + 2)
                    if (closeParen > closeBracket + 1) {
                        flush()
                        val label = input.substring(i + 1, closeBracket)
                        val url = input.substring(closeBracket + 2, closeParen)
                        result.add(HMarkdownInline.Link(label, url))
                        i = closeParen + 1
                        continue
                    }
                }
            }

            buf.append(input[i])
            i++
        }
        flush()
        return result
    }
}
