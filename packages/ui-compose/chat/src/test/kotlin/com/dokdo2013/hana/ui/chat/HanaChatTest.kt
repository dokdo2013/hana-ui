package com.dokdo2013.hana.ui.chat

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.tokens.HanaRadius
import com.dokdo2013.hana.ui.tokens.HanaSpace
import java.time.Instant
import java.time.ZoneId
import java.util.Locale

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
        assertEquals(
            listOf(HMessageGroup.Single, HMessageGroup.First, HMessageGroup.Middle, HMessageGroup.Last),
            HMessageGroup.entries.toList(),
        )
        assertEquals(
            listOf(HMessageTimeDisplay.Hover, HMessageTimeDisplay.Last, HMessageTimeDisplay.Always),
            HMessageTimeDisplay.entries.toList(),
        )
    }

    private val seoul: ZoneId = ZoneId.of("Asia/Seoul")
    private val ko: Locale = Locale.KOREAN
    private val en: Locale = Locale.US
    private fun kst(iso: String): Instant = Instant.parse(iso)

    // 2026-12-16 10:00 KST (Wednesday)
    private val now = kst("2026-12-16T01:00:00Z")

    @Test
    fun messageTimeFormatsKoreanAndEnglishTwelveHourClock() {
        val afternoon = kst("2026-12-16T06:12:00Z") // 15:12 KST
        assertEquals("오후 3:12", formatHanaMessageTime(afternoon, ko, seoul))
        assertEquals("3:12 PM", formatHanaMessageTime(afternoon, en, seoul))
        val morning = kst("2026-12-16T00:05:00Z") // 09:05 KST
        assertEquals("오전 9:05", formatHanaMessageTime(morning, ko, seoul))
        assertEquals("9:05 AM", formatHanaMessageTime(morning, en, seoul))
        val midnight = kst("2026-12-15T15:30:00Z") // 00:30 KST on the 16th
        assertEquals("오전 12:30", formatHanaMessageTime(midnight, ko, seoul))
        assertEquals("12:30 AM", formatHanaMessageTime(midnight, en, seoul))
        val noon = kst("2026-12-16T03:00:00Z") // 12:00 KST
        assertEquals("오후 12:00", formatHanaMessageTime(noon, ko, seoul))
        assertEquals("12:00 PM", formatHanaMessageTime(noon, en, seoul))
    }

    @Test
    fun dateDividerUsesTodayYesterdayThisYearAndOtherYear() {
        val todayLate = kst("2026-12-16T14:00:00Z") // 23:00 KST same day
        assertEquals("오늘", formatHanaDateDivider(todayLate, now, ko, seoul))
        assertEquals("Today", formatHanaDateDivider(todayLate, now, en, seoul))
        val yesterday = kst("2026-12-15T03:00:00Z")
        assertEquals("어제", formatHanaDateDivider(yesterday, now, ko, seoul))
        assertEquals("Yesterday", formatHanaDateDivider(yesterday, now, en, seoul))
        val thisYear = kst("2026-12-01T03:00:00Z") // Tuesday
        assertEquals("12월 1일 (화)", formatHanaDateDivider(thisYear, now, ko, seoul))
        assertEquals("Tue, Dec 1", formatHanaDateDivider(thisYear, now, en, seoul))
        val otherYear = kst("2025-11-06T03:00:00Z")
        assertEquals("2025년 11월 6일", formatHanaDateDivider(otherYear, now, ko, seoul))
        assertEquals("Nov 6, 2025", formatHanaDateDivider(otherYear, now, en, seoul))
        // Day boundaries follow the given time zone, not UTC.
        val earlyKst = kst("2026-12-15T15:10:00Z") // 00:10 KST on the 16th
        assertEquals("오늘", formatHanaDateDivider(earlyKst, now, ko, seoul))
    }

    @Test
    fun conversationListTimeUsesClockDateOrFullDate() {
        val today = kst("2026-12-16T06:12:00Z")
        assertEquals("오후 3:12", formatHanaConversationListTime(today, now, ko, seoul))
        assertEquals("3:12 PM", formatHanaConversationListTime(today, now, en, seoul))
        val thisYear = kst("2026-12-15T03:00:00Z")
        assertEquals("12/15", formatHanaConversationListTime(thisYear, now, ko, seoul))
        assertEquals("Dec 15", formatHanaConversationListTime(thisYear, now, en, seoul))
        val otherYear = kst("2025-11-06T03:00:00Z")
        assertEquals("2025. 11. 6.", formatHanaConversationListTime(otherYear, now, ko, seoul))
        assertEquals("11/6/2025", formatHanaConversationListTime(otherYear, now, en, seoul))
    }

    @Test
    fun messageGroupControlsTimeCaptionAndBubbleCorners() {
        assertTrue(hanaMessageShowsTime(HMessageGroup.Single, HMessageTimeDisplay.Last))
        assertTrue(hanaMessageShowsTime(HMessageGroup.Last, HMessageTimeDisplay.Last))
        assertEquals(false, hanaMessageShowsTime(HMessageGroup.First, HMessageTimeDisplay.Last))
        assertEquals(false, hanaMessageShowsTime(HMessageGroup.Middle, HMessageTimeDisplay.Last))
        assertTrue(hanaMessageShowsTime(HMessageGroup.Middle, HMessageTimeDisplay.Always))
        assertEquals(false, hanaMessageShowsTime(HMessageGroup.Last, HMessageTimeDisplay.Hover))

        assertEquals(false to false, hanaMessageTightCorners(HMessageGroup.Single))
        assertEquals(false to true, hanaMessageTightCorners(HMessageGroup.First))
        assertEquals(true to true, hanaMessageTightCorners(HMessageGroup.Middle))
        assertEquals(true to false, hanaMessageTightCorners(HMessageGroup.Last))
    }

    @Test
    fun personaHeaderMatchesWebGeometry() {
        val space = HanaSpace()
        val radius = HanaRadius()
        assertEquals(56.dp, HPersonaHeaderAvatarSize)
        assertEquals(radius.md, hanaPersonaCapRadius(null, radius))
        assertEquals(radius.md, hanaPersonaCapRadius("", radius))
        assertEquals(radius.lg, hanaPersonaCapRadius("Replying", radius))
        assertEquals(12.dp, hanaPersonaCapOverlap(space))
        assertEquals(88.dp, hanaPersonaCapMinWidth(space))
        // Inner circle space is 56 - 2 * space.s1 = 52; the default HAvatar Lg (space.s11 = 48) sits centred in it, like the web Avatar 48.
        assertEquals(52.dp, HPersonaHeaderAvatarSize - space.s1 * 2)
        assertEquals(48.dp, space.s11)
    }
}
