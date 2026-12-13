package com.dokdo2013.hana.ui.chat

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class HanaChatTest {

    @Test
    fun markdownParserHandlesRichDocumentBlocks() {
        val md = """
            # Title

            Hello **bold**, *italic*, ~~strike~~, `code`, and [Hana](https://hana.dev).

            - First item
            - [x] Done task
            - [ ] Open task

            1. Step one
            2. Step two

            > [!WARNING]
            > Check carefully

            | Name | Score |
            | --- | --- |
            | Alice | 98 |

            ```kotlin
            fun greet() = "hi"
            ```

            ---
        """.trimIndent()

        val blocks = HMarkdownParser.parse(md)
        assertTrue(blocks[0] is HMarkdownBlock.Heading)
        assertEquals(1, (blocks[0] as HMarkdownBlock.Heading).level)

        val para = blocks[1] as HMarkdownBlock.Paragraph
        assertTrue(para.inlines.any { it is HMarkdownInline.Bold })
        assertTrue(para.inlines.any { it is HMarkdownInline.Italic })
        assertTrue(para.inlines.any { it is HMarkdownInline.Strikethrough })
        assertTrue(para.inlines.any { it is HMarkdownInline.Code && it.code == "code" })
        assertTrue(para.inlines.any { it is HMarkdownInline.Link && it.url == "https://hana.dev" })

        val bullets = blocks[2] as HMarkdownBlock.BulletList
        assertEquals(3, bullets.items.size)
        assertEquals(null, bullets.items[0].checked)
        assertEquals(true, bullets.items[1].checked)
        assertEquals(false, bullets.items[2].checked)

        val ordered = blocks[3] as HMarkdownBlock.OrderedList
        assertEquals(1, ordered.start)
        assertEquals(2, ordered.items.size)

        val quote = blocks[4] as HMarkdownBlock.Blockquote
        assertEquals(HCalloutKind.Warning, quote.callout)

        val table = blocks[5] as HMarkdownBlock.Table
        assertEquals(2, table.headers.size)
        assertEquals(1, table.rows.size)

        val code = blocks[6] as HMarkdownBlock.CodeBlock
        assertEquals("kotlin", code.language)
        assertEquals("""fun greet() = "hi"""", code.code)

        assertTrue(blocks[7] is HMarkdownBlock.HorizontalRule)
    }

    @Test
    fun slashCommandFilteringMatchesNameAliasAndLeadingSlash() {
        val cmds = listOf(
            HSlashCommand("goal", "Start self-driving mode", aliases = listOf("auto")),
            HSlashCommand("plan", "Create step-by-step plan"),
            HSlashCommand("compact", "Summarize thread"),
        )
        assertEquals(3, filterSlashCommands(cmds, "/").size)
        assertEquals(listOf("goal"), filterSlashCommands(cmds, "/auto").map { it.name })
        assertEquals(listOf("plan"), filterSlashCommands(cmds, "step-by-step").map { it.name })
    }

    @Test
    fun modelSelectorFilteringMatchesProviderAndLabel() {
        val models = listOf(
            HModelOption("claude-sonnet", "Claude Sonnet", "Anthropic"),
            HModelOption("gemini-pro", "Gemini Pro", "Google"),
            HModelOption("gpt-5", "GPT-5", "OpenAI"),
        )
        assertEquals(listOf("claude-sonnet"), filterModelOptions(models, "anthropic").map { it.id })
        assertEquals(listOf("gemini-pro"), filterModelOptions(models, "gem").map { it.id })
    }

    @Test
    fun modelOptionCarriesOptionalBrandSlugWithoutBrandIconsModule() {
        // :chat no longer depends on :brand-icons; brand identity travels as a plain slug.
        val plain = HModelOption("claude-sonnet", "Claude Sonnet", "Anthropic")
        assertNull(plain.brandSlug)

        val branded = HModelOption(
            id = "claude-opus",
            label = "Claude Opus",
            provider = "Anthropic",
            brandSlug = "claude",
            badge = "Pro",
            description = "Deep reasoning",
        )
        assertEquals("claude", branded.brandSlug)
        assertEquals("Pro", branded.badge)
        assertEquals("Anthropic", branded.provider)
        assertTrue(branded.enabled)
    }

    @Test
    fun modelProviderInitialsFallBackToInitialBadge() {
        assertEquals("AN", modelProviderInitials("Anthropic"))
        assertEquals("GO", modelProviderInitials("Google"))
        assertEquals("OA", modelProviderInitials("OpenAI"))
        assertEquals("OH", modelProviderInitials("  Open  Huawei  "))
        assertEquals("", modelProviderInitials("   "))
    }

    @Test
    fun chatEnumsMatchCrossPlatformSpec() {
        assertEquals(3, HMessageRole.entries.size)
        assertEquals(3, HAttachmentStatus.entries.size)
        assertEquals(5, HToolStatus.entries.size)
        assertEquals(4, HConfirmationState.entries.size)
    }
}
