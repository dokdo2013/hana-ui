import XCTest
import SwiftUI
import HanaUI

@MainActor
final class HanaUIComponentsTests: XCTestCase {
    // MARK: - Actions (6)
    func testActionsComponentsInstantiate() {
        for variant in HButtonVariant.allCases {
            for tone in HButtonTone.allCases {
                let btn = HButton("Run", variant: variant, tone: tone, size: .md, shape: .pill, loading: false, icon: .play, iconEnd: .arrowRight, shortcut: "⌘R") {}
                XCTAssertNotNil(btn)
            }
        }
        for variant in HIconButtonVariant.allCases {
            let iconBtn = HIconButton(icon: .bell, label: "Alerts", variant: variant, badgeCount: 5) {}
            XCTAssertNotNil(iconBtn)
        }
        let linkUrl = HLink("Docs", destination: URL(string: "https://example.com")!, variant: .underline, external: true)
        let linkAct = HLink("Action", variant: .quiet) {}
        XCTAssertNotNil(linkUrl)
        XCTAssertNotNil(linkAct)

        let toggle = HToggle("Pin", isPressed: .constant(true), icon: .star, variant: .outline, shape: .pill)
        XCTAssertNotNil(toggle)

        let toggleOpts = [
            HToggleOption(value: "a", label: "Alpha"),
            HToggleOption(value: "b", label: "Beta", icon: .check),
        ]
        let toggleGroupSingle = HToggleGroup(options: toggleOpts, selection: .constant("a"))
        let toggleGroupMulti = HToggleGroup(options: toggleOpts, selection: .constant(Set(["a", "b"])))
        XCTAssertNotNil(toggleGroupSingle)
        XCTAssertNotNil(toggleGroupMulti)

        let slide = HSlideToConfirm(label: "Slide to delete", doneLabel: "Deleted", tone: .danger) {}
        XCTAssertNotNil(slide)
    }

    // MARK: - Forms (14 + companions)
    func testFormsComponentsInstantiate() {
        let field = HField(label: "Name", description: "Public handle", error: nil, required: true) {
            HText("Inner")
        }
        let fieldset = HFieldset(legend: "Profile", description: "Account details") {
            field
        }
        XCTAssertNotNil(fieldset)

        let tf = HTextField(value: .constant("hello"), label: "Title", placeholder: "Enter", leadingIcon: .search, clearable: true)
        let tfSecure = HTextField(value: .constant("secret"), label: "Password", secure: true)
        let ta = HTextarea(value: .constant("Body"), label: "Notes", maxLength: 200)
        let sf = HSearchField(value: .constant("hana"), shortcut: "⌘F")
        let nf = HNumberField(value: .constant(12), label: "Qty", in: 0...100, step: 1, unit: "ea")
        let nfWithCallback = HNumberField(value: .constant(12), label: "Qty", in: 0...100, step: 1, unit: "ea") { _ in }
        XCTAssertNotNil(tf)
        XCTAssertNotNil(tfSecure)
        XCTAssertNotNil(ta)
        XCTAssertNotNil(sf)
        XCTAssertNotNil(nf)
        XCTAssertNotNil(nfWithCallback)

        let sw = HSwitch("Dark Mode", isOn: .constant(true), description: "Use warm dark gray")
        let cb = HCheckbox("Accept", isChecked: .constant(false), indeterminate: true)
        let cbGroup = HCheckboxGroup(
            label: "Permissions",
            options: [HCheckboxOption(value: "r", label: "Read"), HCheckboxOption(value: "w", label: "Write")],
            selection: .constant(Set(["r"])),
            selectAllLabel: "All"
        )
        let rg = HRadioGroup(
            label: "Plan",
            options: [HRadioOption(value: "free", label: "Free"), HRadioOption(value: "pro", label: "Pro")],
            selection: .constant("pro")
        )
        XCTAssertNotNil(sw)
        XCTAssertNotNil(cb)
        XCTAssertNotNil(cbGroup)
        XCTAssertNotNil(rg)

        let sliderSingle = HSlider(value: .constant(42), in: 0...100, step: 1, label: "Volume", valueLabel: "42%")
        let sliderRange = HSlider(range: .constant(20...80), in: 0...100, label: "Range")
        let seg = HSegmentedControl(
            options: [HSegmentOption(value: "day", label: "Day"), HSegmentOption(value: "week", label: "Week")],
            selection: .constant("day"),
            block: true
        )
        XCTAssertNotNil(sliderSingle)
        XCTAssertNotNil(sliderRange)
        XCTAssertNotNil(seg)

        let chip = HChip("Swift", selected: true, icon: .code, count: 12, onRemove: {}) {}
        let chipGroup = HChipGroup(
            options: [HChipOption(value: "ios", label: "iOS"), HChipOption(value: "mac", label: "macOS")],
            selection: .constant(Set(["ios"]))
        )
        let tagInput = HTagInput(tags: .constant(["apple", "swift"]), label: "Tags", leadingIcon: .tag)
        XCTAssertNotNil(chip)
        XCTAssertNotNil(chipGroup)
        XCTAssertNotNil(tagInput)

        let selectOpts = [
            HSelectOption(value: "kr", label: "Korea", trailing: "KR"),
            HSelectOption(value: "us", label: "United States", trailing: "US"),
        ]
        let select = HSelect(options: selectOpts, selection: .constant("kr"), label: "Country")
        let comboSingle = HCombobox(options: selectOpts, selection: .constant("kr"), label: "Single")
        let comboMulti = HCombobox(options: selectOpts, selection: .constant(Set(["kr", "us"])), label: "Multi")
        let auto = HAutocomplete(value: .constant("Sw"), suggestions: ["Swift", "SwiftUI", "SwiftPM"], label: "Search")
        XCTAssertNotNil(select)
        XCTAssertNotNil(comboSingle)
        XCTAssertNotNil(comboMulti)
        XCTAssertNotNil(auto)
    }

    // MARK: - Layout (8)
    func testLayoutComponentsInstantiate() {
        for variant in HCardVariant.allCases {
            let card = HCard(variant: variant, title: "Card", subtitle: "Sub", trailing: AnyView(HTag("New")), footer: AnyView(HText("Footer")), onTap: {}, onLongPress: {}) {
                HText("Body")
            }
            XCTAssertNotNil(card)
        }
        let list = HList {
            HListRow(title: "Item 1", description: "Subtitle", icon: .folder, trailingText: "3", showChevron: true, onTap: {})
            HDivider(inset: 16)
            HListRow(title: "Delete", icon: .delete, destructive: true, onTap: {})
        }
        let labeledDivider = HDivider(label: "OR")
        let verticalDivider = HDivider(orientation: .vertical)
        let sectionTitle = HSectionTitle("Recent", meta: "12") {
            HButton("See all", variant: .ghost, size: .xs) {}
        }
        let collapsible = HCollapsible(defaultOpen: true) { open in
            HText(open ? "Open" : "Closed")
        } content: {
            HText("Details")
        }
        let accordion = HAccordion(
            items: [
                HAccordionItem(id: "1", title: "First") { HText("One") },
                HAccordionItem(id: "2", title: "Second", subtitle: "More") { HText("Two") },
            ],
            allowsMultiple: true,
            defaultOpenIds: ["1"]
        )
        let scroll = HScrollArea { HText("Scrollable") }
        let split = HSplitView {
            HText("Sidebar")
        } trailing: {
            HText("Detail")
        }
        XCTAssertNotNil(list)
        XCTAssertNotNil(labeledDivider)
        XCTAssertNotNil(verticalDivider)
        XCTAssertNotNil(sectionTitle)
        XCTAssertNotNil(collapsible)
        XCTAssertNotNil(accordion)
        XCTAssertNotNil(scroll)
        XCTAssertNotNil(split)
    }

    // MARK: - Navigation (5)
    func testNavigationComponentsInstantiate() {
        let header = HPageHeader(title: "Workspace", subtitle: "24 items", onBack: {}) {
            HButton("New", size: .sm) {}
        }
        let tabsUnderline = HTabs(
            items: [HTabItem(value: 0, label: "Overview", icon: .home), HTabItem(value: 1, label: "Activity", badgeCount: 3)],
            selection: .constant(0),
            variant: .underline
        )
        let tabsPill = HTabs(
            items: [HTabItem(value: 0, label: "All"), HTabItem(value: 1, label: "Unread")],
            selection: .constant(1),
            variant: .pill
        )
        let tabBar = HTabBar(
            items: [
                HTabBarItem(value: "home", label: "Home", icon: .home),
                HTabBarItem(value: "chat", label: "Chat", icon: .chat, badgeCount: 2),
                HTabBarItem(value: "settings", label: "Settings", icon: .settings, badgeDot: true),
            ],
            selection: .constant("home")
        )
        let sidebar = HSidebar(
            groups: [
                HSidebarGroup(title: "Main", collapsible: true, items: [
                    HSidebarItem(value: "home", label: "Home", icon: .home),
                    HSidebarItem(value: "inbox", label: "Inbox", icon: .inbox, badgeCount: 4),
                ])
            ],
            selection: .constant("home")
        )
        let shell = HAppShell(
            destinations: [
                HAppShellDestination(value: "home", label: "Home", icon: .home, group: "General"),
                HAppShellDestination(value: "chat", label: "Chat", icon: .chat, badgeCount: 1, group: "General"),
            ],
            selection: .constant("home")
        ) {
            HText("Content")
        }
        XCTAssertNotNil(header)
        XCTAssertNotNil(tabsUnderline)
        XCTAssertNotNil(tabsPill)
        XCTAssertNotNil(tabBar)
        XCTAssertNotNil(sidebar)
        XCTAssertNotNil(shell)
    }

    // MARK: - Data Display (11)
    func testDataDisplayComponentsInstantiate() {
        for style in HTextStyle.allCases {
            let t = HText("Sample", style: style, tone: .primary, tabular: true)
            XCTAssertNotNil(t)
        }
        let avatar = HAvatar(name: "Hyeonwoo Jo", size: .lg, status: .online, tone: .accent)
        let badge = HBadge(count: 120, max: 99, tone: .danger, size: .md)
        let tag = HTag("SwiftUI", tone: .violet, variant: .subtle, dot: true, onRemove: {})
        let dot = HStatusDot(tone: .success, pulse: true, label: "Online")
        let statGroup = HStatGroup(columns: 2) {
            HStat(label: "Active Users", value: "1,284", delta: "+12%", direction: .up)
            HStat(label: "Latency", value: "42", unit: "ms", delta: "-8%", direction: .down)
        }
        let dl = HDescriptionList(items: [
            HDescriptionItem(term: "Platform", detail: "iOS 17 / macOS 14"),
            HDescriptionItem(term: "Components", detail: "84", tabular: true),
        ])
        let empty = HEmptyState(icon: .inbox, title: "All caught up", description: "No messages left.", actionTitle: "Refresh", onAction: {})
        let emptyErr = HEmptyState.error(description: "Network offline") {}
        let highlight = HHighlight(text: "Hana UI SwiftUI Design System", query: "SwiftUI")
        let kbd = HKbd(["⌘", "K"])

        struct SampleRow: Identifiable, Sendable {
            let id: String
            let name: String
            let score: String
        }
        let table = HTable(
            rows: [SampleRow(id: "1", name: "Alpha", score: "99"), SampleRow(id: "2", name: "Beta", score: "84")],
            columns: [
                HTableColumn(id: "name", title: "Name", sortable: true) { $0.name },
                HTableColumn(id: "score", title: "Score", alignment: .trailing, tabular: true) { $0.score },
            ],
            density: .sm,
            sort: .constant(HTableSortState(columnId: "name", direction: .ascending)),
            selection: .constant(Set(["1"]))
        )
        XCTAssertNotNil(avatar)
        XCTAssertNotNil(badge)
        XCTAssertNotNil(tag)
        XCTAssertNotNil(dot)
        XCTAssertNotNil(statGroup)
        XCTAssertNotNil(dl)
        XCTAssertNotNil(empty)
        XCTAssertNotNil(emptyErr)
        XCTAssertNotNil(highlight)
        XCTAssertNotNil(kbd)
        XCTAssertNotNil(table)
    }

    // MARK: - Feedback (6)
    func testFeedbackComponentsAndToastManager() {
        let spinner = HSpinner(size: .md)
        let progressLinear = HProgress(value: 60, max: 100, label: "Uploading", valueLabel: "60%")
        let progressIndet = HProgress(value: nil, label: "Connecting")
        let progressSegments = HProgress(
            max: 100,
            shape: .linear,
            segments: [
                HProgressSegment(label: "Docs", value: 40, tone: .accent),
                HProgressSegment(label: "Media", value: 30, tone: .info),
            ],
            showLegend: true
        )
        let progressRing = HProgress(value: 75, max: 100, shape: .circular, label: "Quota")
        let skelText = HSkeleton(shape: .text, lines: 3)
        let skelCircle = HSkeleton(shape: .circle, width: 40)
        let banner = HBanner(tone: .warning, title: "Heads up", message: "Disk space low", actionTitle: "Inspect", onAction: {}, onClose: {})
        let tooltip = HTooltip("Copy link", shortcut: "⌘C") { HText("Hover me") }

        XCTAssertNotNil(spinner)
        XCTAssertNotNil(progressLinear)
        XCTAssertNotNil(progressIndet)
        XCTAssertNotNil(progressSegments)
        XCTAssertNotNil(progressRing)
        XCTAssertNotNil(skelText)
        XCTAssertNotNil(skelCircle)
        XCTAssertNotNil(banner)
        XCTAssertNotNil(tooltip)

        // Toast manager state tests
        let manager = HToastManager()
        let id1 = manager.show(HToastItem(id: "save", title: "Saved", tone: .success, duration: 0))
        XCTAssertEqual(manager.items.count, 1)
        XCTAssertEqual(id1, "save")
        // Same ID updates in place
        _ = manager.show(HToastItem(id: "save", title: "Saved again", tone: .success, duration: 0))
        XCTAssertEqual(manager.items.count, 1)
        XCTAssertEqual(manager.items.first?.title, "Saved again")

        let id2 = manager.show("Error", tone: .danger, placement: .top, duration: 0)
        XCTAssertEqual(manager.items.count, 2)
        manager.dismiss(id: id2)
        XCTAssertEqual(manager.items.count, 1)
        manager.dismissAll()
        XCTAssertTrue(manager.items.isEmpty)

        let toastHost = HToastHost(manager: manager)
        XCTAssertNotNil(toastHost)
    }

    // MARK: - Overlays (7)
    func testOverlayComponentsAndCommandPaletteFilter() {
        let dialog = HDialog(isOpen: .constant(true), title: "Edit", description: "Update name") {
            HText("Form")
        } footer: {
            HButton("Save") {}
        }
        let nonScrollableDialog = HDialog(isOpen: .constant(true), title: "Compact", scrollable: false) {
            HText("Body")
        }
        XCTAssertNotNil(nonScrollableDialog)
        let confirm = HConfirmDialog(isOpen: .constant(true), title: "Delete item?", destructive: true) {}
        let loadingConfirm = HConfirmDialog(isOpen: .constant(true), title: "Deleting…", destructive: true, loading: true) {}
        XCTAssertNotNil(loadingConfirm)
        let sheet = HBottomSheet(isOpen: .constant(false), title: "Options") { HText("Sheet") }
        let actionSheet = HActionSheet(
            isOpen: .constant(false),
            title: "Share",
            items: [HActionSheetItem(title: "Copy Link", icon: .link) {}]
        )
        let drawer = HDrawer(isOpen: .constant(true), side: .trailing, title: "Inspector") { HText("Drawer") }
        let menu = HMenu(items: [HMenuItem(title: "Rename", icon: .edit, shortcut: "⌘R") {}]) { HText("Menu") }
        let ctxMenu = HContextMenu(items: [HMenuItem(title: "Delete", destructive: true) {}]) { HText("Target") }
        let popover = HPopover { HText("Open") } content: { HText("Popover body") }

        let commands = [
            HCommandItem(title: "New Document", group: "File", icon: .add, shortcut: "⌘N", keywords: ["create"]) {},
            HCommandItem(title: "Toggle Dark Mode", group: "View", icon: .moon, keywords: ["theme"]) {},
        ]
        let palette = HCommandPalette(isOpen: .constant(true), items: commands)
        XCTAssertEqual(HCommandPalette.filter(items: commands, query: "theme").count, 1)
        XCTAssertEqual(HCommandPalette.filter(items: commands, query: "create").first?.title, "New Document")
        XCTAssertEqual(HCommandPalette.filter(items: commands, query: "").count, 2)

        XCTAssertNotNil(dialog)
        XCTAssertNotNil(confirm)
        XCTAssertNotNil(sheet)
        XCTAssertNotNil(actionSheet)
        XCTAssertNotNil(drawer)
        XCTAssertNotNil(menu)
        XCTAssertNotNil(ctxMenu)
        XCTAssertNotNil(popover)
        XCTAssertNotNil(palette)
    }

    // MARK: - Chat (16)
    func testChatComponentsAndLogic() {
        let conv = HConversation(isEmpty: false) {
            HMessage(role: .user, senderName: "User", onLongPress: {}) {
                HText("Hello Hana")
            }
            HMessage(
                role: .assistant,
                senderName: "Hana",
                timestamp: "10:24",
                avatar: AnyView(HAvatar(name: "H", size: .sm, tone: .accent)),
                footer: AnyView(HMessageActions(copyText: "Hi!", meta: "10:24"))
            ) {
                HMarkdown("# Welcome\nHere is **bold** and `code`.")
            }
            HMessage(role: .system) { HText("Model switched") }
        }
        let prompt = HPromptInput(
            text: .constant("Ask anything"),
            status: .idle,
            attachments: [HAttachmentItem(name: "spec.pdf", sizeText: "240 KB", kind: .file)],
            onAttach: {},
            onSubmit: {},
            onStop: {}
        )
        let modelSelector = HModelSelector(
            models: [
                HModelOption(id: "claude", name: "Claude Opus", provider: "Anthropic", badge: "Pro"),
                HModelOption(id: "gemini", name: "Gemini Pro", provider: "Google"),
            ],
            selectedModelId: .constant("claude")
        )
        let toolSteps = HToolSteps(steps: [
            HToolCallItem(name: "kb_search", summary: "3 hits", status: .completed, durationText: "0.4s", input: "hana", output: "ok"),
            HToolCallItem(name: "shell", status: .running),
        ])
        let reasoning = HReasoning(content: "Checking constraints…", isStreaming: false, durationSeconds: 4)
        let shimmer = HShimmer("Thinking…", active: true)
        let working = HWorkingLine(label: "Building modules", elapsedText: "12s", active: true)
        let typing = HTypingIndicator()

        let slashCommands = [
            HSlashCommand(name: "plan", description: "Create a step-by-step plan", icon: .listChecks),
            HSlashCommand(name: "goal", description: "Start self-driving goal mode", icon: .sparkle),
        ]
        XCTAssertEqual(HSlashMenu.filter(commands: slashCommands, query: "/pl").map(\.name), ["plan"])
        XCTAssertEqual(HSlashMenu.filter(commands: slashCommands, query: "goal").map(\.name), ["goal"])
        XCTAssertEqual(HSlashMenu.filter(commands: slashCommands, query: "/").count, 2)

        let slashMenu = HSlashMenu(commands: slashCommands, query: "/") { _ in }
        let suggestions = HSuggestions(items: [HSuggestionItem(label: "Summarize PR", icon: .sparkle)]) { _ in }
        let confirmation = HConfirmation(title: "Deploy to prod?", description: "Runs rollout", state: .pending)
        let attachment = HAttachment(item: HAttachmentItem(name: "photo.png", kind: .image, status: .uploading, progress: 0.5))
        let codeBlock = HCodeBlock(code: "let x = 1\nprint(x)", language: "swift", title: "Demo.swift", showLineNumbers: true, highlightLines: [2], collapsible: true)

        XCTAssertNotNil(conv)
        XCTAssertNotNil(prompt)
        XCTAssertNotNil(modelSelector)
        XCTAssertNotNil(toolSteps)
        XCTAssertNotNil(reasoning)
        XCTAssertNotNil(shimmer)
        XCTAssertNotNil(working)
        XCTAssertNotNil(typing)
        XCTAssertNotNil(slashMenu)
        XCTAssertNotNil(suggestions)
        XCTAssertNotNil(confirmation)
        XCTAssertNotNil(attachment)
        XCTAssertNotNil(codeBlock)
    }

    // MARK: - HMarkdown Parser Tests
    func testMarkdownParserHandlesAllRichConstructs() {
        let sample = """
        # Heading 1

        A paragraph with **bold**, *italic*, and `inline`.

        ```swift
        struct Demo {}
        ```

        > [!WARNING]
        > Watch out for disk space.

        - [x] Done task
        - [ ] Open task

        1. First
        2. Second

        | Name | Count |
        | --- | --- |
        | Core | 57 |
        | Chat | 16 |

        ---
        """
        let blocks = HMarkdownParser.parse(sample)
        XCTAssertEqual(blocks.count, 8)
        XCTAssertEqual(blocks[0], .heading(level: 1, text: "Heading 1"))
        XCTAssertEqual(blocks[1], .paragraph(text: "A paragraph with **bold**, *italic*, and `inline`."))
        XCTAssertEqual(blocks[2], .codeBlock(language: "swift", code: "struct Demo {}"))
        XCTAssertEqual(blocks[3], .blockquote(callout: .warning, blocks: [.paragraph(text: "Watch out for disk space.")]))
        XCTAssertEqual(
            blocks[4],
            .list(ordered: false, items: [
                HMarkdownListItem(text: "Done task", checked: true),
                HMarkdownListItem(text: "Open task", checked: false),
            ])
        )
        XCTAssertEqual(
            blocks[5],
            .list(ordered: true, items: [
                HMarkdownListItem(text: "First"),
                HMarkdownListItem(text: "Second"),
            ])
        )
        XCTAssertEqual(
            blocks[6],
            .table(headers: ["Name", "Count"], rows: [["Core", "57"], ["Chat", "16"]])
        )
        XCTAssertEqual(blocks[7], .thematicBreak)

        let inline = HMarkdownParser.inlineAttributedString("Visit [Hana](https://example.com) and run `swift test`", theme: .light)
        XCTAssertFalse(inline.characters.isEmpty)
    }

    // MARK: - Media (7)
    func testMediaComponentsInstantiate() {
        struct MediaItem: Identifiable { let id: String; let title: String }
        let thumb = HMediaThumbnail(aspectRatio: .landscape16x9, duration: "04:12", badge: "HD", progress: 0.35)
        let card = HMediaCard(duration: "12:00", badge: "LIVE", title: "Stream", description: "Live broadcast", meta: "1.2K views") {
            HIconButton(icon: .moreHorizontal, label: "More", size: .xs) {}
        }
        let grid = HMediaGrid(items: [MediaItem(id: "1", title: "Clip")]) { item in
            HMediaCard(title: item.title)
        }
        let lightbox = HLightbox(
            isOpen: .constant(true),
            items: [HLightboxItem(title: "Preview", caption: "Shot 1")],
            currentIndex: .constant(0)
        )
        let ptr = HPullToRefresh(isRefreshing: false, onRefresh: {}) { HText("Feed") }
        let loadMore = HLoadMore(hasMore: true, loading: false, onLoadMore: {})
        let inf = HInfiniteScroll(hasMore: true, loading: false, onLoadMore: {})

        XCTAssertNotNil(thumb)
        XCTAssertNotNil(card)
        XCTAssertNotNil(grid)
        XCTAssertNotNil(lightbox)
        XCTAssertNotNil(ptr)
        XCTAssertNotNil(loadMore)
        XCTAssertNotNil(inf)
    }

    // MARK: - Charts (2)
    func testChartsComponentsInstantiate() {
        let series = [
            HChartSeries(name: "iOS", values: [10, 24, 18, 32]),
            HChartSeries(name: "macOS", values: [8, 16, 22, 28]),
        ]
        let bar = HBarChart(
            labels: ["Q1", "Q2", "Q3", "Q4"],
            series: series,
            stacked: true,
            referenceLine: HChartReferenceLine(value: 40, label: "Goal", tone: .success)
        )
        let line = HLineChart(labels: ["Q1", "Q2", "Q3", "Q4"], series: series, showArea: true)
        let chart = HChart(kind: .bar, labels: ["A", "B"], series: [HChartSeries(name: "S", values: [5, 10])])
        let meterBar = HMeter(
            max: 100,
            shape: .bar,
            label: "Storage",
            valueLabel: "64 GB",
            segments: [
                HMeterSegment(label: "Apps", value: 40, tone: .accent),
                HMeterSegment(label: "Media", value: 24, tone: .info),
            ],
            marker: HMeterMarker(value: 80, label: "Limit"),
            showLegend: true
        )
        let meterRing = HMeter(value: 72, max: 100, shape: .ring, label: "CPU")
        let rings = HMeterRings(rings: [
            HMeterRingItem(label: "Move", value: 80, max: 100),
            HMeterRingItem(label: "Focus", value: 65, max: 100),
        ])

        XCTAssertNotNil(bar)
        XCTAssertNotNil(line)
        XCTAssertNotNil(chart)
        XCTAssertNotNil(meterBar)
        XCTAssertNotNil(meterRing)
        XCTAssertNotNil(rings)
    }

    // MARK: - macOS ImageRenderer Snapshot Smoke Tests (Light & Dark)
    #if os(macOS)
    func testKeyComponentsRenderSnapshotsInLightAndDark() {
        let appearances: [HanaAppearance] = [.light, .dark]
        for appearance in appearances {
            let showcase = HanaThemeProvider(appearance: appearance) {
                VStack(alignment: .leading, spacing: 12) {
                    HButton("Primary Action", variant: .primary, icon: .sparkle) {}
                    HCard(title: "Summary", subtitle: "Updated now") {
                        HStat(label: "Tokens", value: "1,240", delta: "+5%", direction: .up)
                    }
                    HTextField(value: .constant("Hana UI"), label: "Name")
                    HMessage(role: .assistant, senderName: "Hana") {
                        HMarkdown("### Hello\nRendered in **\(appearance.rawValue)** mode.")
                    }
                    HBarChart(labels: ["A", "B", "C"], values: [12, 28, 19], height: 120)
                    HMeter(value: 68, max: 100, label: "Usage", valueLabel: "68%")
                    HMediaCard(duration: "02:30", title: "Demo Clip", meta: "Today")
                }
                .padding(16)
                .frame(width: 420)
            }

            let renderer = ImageRenderer(content: showcase)
            renderer.scale = 1
            guard let cgImage = renderer.cgImage else {
                XCTFail("Expected ImageRenderer to produce a cgImage in \(appearance.rawValue) mode")
                return
            }
            XCTAssertGreaterThan(cgImage.width, 100)
            XCTAssertGreaterThan(cgImage.height, 100)
        }
    }
    #endif

    // MARK: - Wave 1B Math & Localization Unit Tests
    func testNumberFieldMathParsingAndClamping() {
        XCTAssertEqual(HNumberFieldMath.clamp(150, in: 0...100), 100)
        XCTAssertEqual(HNumberFieldMath.clamp(-5, in: 0...100), 0)
        XCTAssertEqual(HNumberFieldMath.clamp(Double.nan, in: 10...20), 10)
        XCTAssertEqual(HNumberFieldMath.clamp(Double.infinity, in: nil), 0)

        XCTAssertEqual(HNumberFieldMath.stepValue(98, delta: 5, in: 0...100), 100)
        XCTAssertEqual(HNumberFieldMath.stepValue(2, delta: -5, in: 0...100), 0)

        // Reject non-finite strings
        XCTAssertNil(HNumberFieldMath.parse("NaN"))
        XCTAssertNil(HNumberFieldMath.parse("inf"))
        XCTAssertNil(HNumberFieldMath.parse("-Infinity"))
        XCTAssertNil(HNumberFieldMath.parse("1e999"))
        XCTAssertNil(HNumberFieldMath.parse("abc"))

        // Locale decimal separators
        let enUS = Locale(identifier: "en_US")
        let frFR = Locale(identifier: "fr_FR")
        XCTAssertEqual(HNumberFieldMath.parse("42.5", locale: enUS) ?? -1, 42.5, accuracy: 0.0001)
        XCTAssertEqual(HNumberFieldMath.parse("42,5", locale: enUS) ?? -1, 42.5, accuracy: 0.0001)
        XCTAssertEqual(HNumberFieldMath.parse("42,5", locale: frFR) ?? -1, 42.5, accuracy: 0.0001)
        XCTAssertEqual(HNumberFieldMath.parse("42.5", locale: frFR) ?? -1, 42.5, accuracy: 0.0001)
        XCTAssertEqual(HNumberFieldMath.parse("1,234.5", locale: enUS) ?? -1, 1234.5, accuracy: 0.0001)

        // Focus + blur without editing must preserve unrounded values like 1.25 with fractionDigits = 0
        XCTAssertFalse(
            HNumberFieldMath.shouldMarkEdited(
                draftText: "1",
                currentValue: 1.25,
                fractionDigits: 0,
                isFocused: true,
                locale: enUS
            )
        )
        XCTAssertNil(
            HNumberFieldMath.committedValue(
                draftText: "1",
                didEdit: false,
                in: 0...100,
                locale: enUS
            )
        )
        XCTAssertTrue(
            HNumberFieldMath.shouldMarkEdited(
                draftText: "2",
                currentValue: 1.25,
                fractionDigits: 0,
                isFocused: true,
                locale: enUS
            )
        )
        XCTAssertEqual(
            HNumberFieldMath.committedValue(
                draftText: "2",
                didEdit: true,
                in: 0...100,
                locale: enUS
            ),
            2.0
        )
        XCTAssertEqual(
            HNumberFieldMath.committedValue(
                draftText: "150",
                didEdit: true,
                in: 0...100,
                locale: enUS
            ),
            100.0
        )
        XCTAssertNil(
            HNumberFieldMath.committedValue(
                draftText: "abc",
                didEdit: true,
                in: 0...100,
                locale: enUS
            )
        )
    }

    func testSliderMathTrackCoordinatesStepAndRangeLock() {
        // Track coordinate mapping (thumbSize = 20, trackWidth = 220 -> usableWidth = 200)
        XCTAssertEqual(HSliderMath.fractionFromLocation(10, trackWidth: 220, thumbSize: 20), 0, accuracy: 0.0001)
        XCTAssertEqual(HSliderMath.fractionFromLocation(110, trackWidth: 220, thumbSize: 20), 0.5, accuracy: 0.0001)
        XCTAssertEqual(HSliderMath.fractionFromLocation(210, trackWidth: 220, thumbSize: 20), 1, accuracy: 0.0001)

        // Step snapping relative to bounds.lowerBound (bounds: 1...9, step: 2 -> valid steps: 1, 3, 5, 7, 9)
        let bounds = 1.0...9.0
        XCTAssertEqual(HSliderMath.value(forFraction: 0.0, in: bounds, step: 2), 1)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.25, in: bounds, step: 2), 3)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.30, in: bounds, step: 2), 3)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.50, in: bounds, step: 2), 5)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.75, in: bounds, step: 2), 7)
        XCTAssertEqual(HSliderMath.value(forFraction: 1.0, in: bounds, step: 2), 9)

        // Non-divisible step reaches exact bounds.upperBound at track end (0...10, step: 3 -> 10)
        let nonDivBounds = 0.0...10.0
        XCTAssertEqual(HSliderMath.value(forFraction: 0.0, in: nonDivBounds, step: 3), 0)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.3, in: nonDivBounds, step: 3), 3)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.9, in: nonDivBounds, step: 3), 9)
        XCTAssertEqual(HSliderMath.value(forFraction: 0.96, in: nonDivBounds, step: 3), 10)
        XCTAssertEqual(HSliderMath.value(forFraction: 1.0, in: nonDivBounds, step: 3), 10)
        XCTAssertEqual(HSliderMath.adjustedValue(9, increment: true, in: nonDivBounds, step: 3), 10)

        // Range active thumb lock never swaps when dragged past midpoint / opposite bound
        let initialRange = 20.0...60.0
        let locked = HSliderMath.nearestThumb(for: 22, in: initialRange)
        XCTAssertEqual(locked, .lower)
        let draggedPastUpper = HSliderMath.updatedRange(initialRange, thumb: locked, targetValue: 90)
        XCTAssertEqual(draggedPastUpper, 60.0...60.0)
        let draggedBack = HSliderMath.updatedRange(draggedPastUpper, thumb: locked, targetValue: 30)
        XCTAssertEqual(draggedBack, 30.0...60.0)
    }

    func testBarChartLayoutMathSignedAndAllZeroDatasets() {
        // Signed dataset: [-10, 0, 10]
        let signedSeries = [HChartSeries(name: "Net", values: [-10, 0, 10])]
        let signedBounds = HBarChartLayoutMath.bounds(series: signedSeries, labelCount: 3, stacked: false)
        XCTAssertEqual(signedBounds, HBarChartBounds(min: -10, max: 10))

        let plotHeight: CGFloat = 100
        let zeroY = HBarChartLayoutMath.zeroBaselineY(bounds: signedBounds, plotHeight: plotHeight)
        XCTAssertEqual(zeroY, 50, accuracy: 0.01)

        let negLayout = HBarChartLayoutMath.barLayout(value: -10, bounds: signedBounds, plotHeight: plotHeight)
        XCTAssertEqual(negLayout.minY, 50, accuracy: 0.01)
        XCTAssertEqual(negLayout.height, 50, accuracy: 0.01)
        XCTAssertTrue(negLayout.isNegative)

        let zeroLayout = HBarChartLayoutMath.barLayout(value: 0, bounds: signedBounds, plotHeight: plotHeight)
        XCTAssertEqual(zeroLayout.minY, 50, accuracy: 0.01)
        XCTAssertEqual(zeroLayout.height, 0, accuracy: 0.01)
        XCTAssertFalse(zeroLayout.isNegative)

        let posLayout = HBarChartLayoutMath.barLayout(value: 10, bounds: signedBounds, plotHeight: plotHeight)
        XCTAssertEqual(posLayout.minY, 0, accuracy: 0.01)
        XCTAssertEqual(posLayout.height, 50, accuracy: 0.01)
        XCTAssertFalse(posLayout.isNegative)

        // All-zero dataset: [0, 0, 0] must produce height 0 (never artificial 2pt minimum bars)
        let zeroSeries = [HChartSeries(name: "Zero", values: [0, 0, 0])]
        let zeroBounds = HBarChartLayoutMath.bounds(series: zeroSeries, labelCount: 3, stacked: false)
        XCTAssertEqual(zeroBounds, HBarChartBounds(min: 0, max: 1))
        for val in [0.0, 0.0, 0.0] {
            let layout = HBarChartLayoutMath.barLayout(value: val, bounds: zeroBounds, plotHeight: plotHeight)
            XCTAssertEqual(layout.height, 0)
        }

        // Stacked signed dataset
        let stackedSeries = [
            HChartSeries(name: "A", values: [10, 0]),
            HChartSeries(name: "B", values: [-5, -5]),
        ]
        let stackedBounds = HBarChartLayoutMath.bounds(series: stackedSeries, labelCount: 2, stacked: true)
        XCTAssertEqual(stackedBounds, HBarChartBounds(min: -5, max: 10))
        let col0 = HBarChartLayoutMath.stackedBarLayouts(values: [10, -5], bounds: stackedBounds, plotHeight: 150)
        XCTAssertEqual(col0[0].minY, 0, accuracy: 0.01)
        XCTAssertEqual(col0[0].height, 100, accuracy: 0.01)
        XCTAssertFalse(col0[0].isNegative)
        XCTAssertEqual(col0[1].minY, 100, accuracy: 0.01)
        XCTAssertEqual(col0[1].height, 50, accuracy: 0.01)
        XCTAssertTrue(col0[1].isNegative)
    }

    func testMarkdownCalloutLocalizedTitles() {
        XCTAssertEqual(HMarkdownCalloutKind.warning.title(strings: .english), "Warning")
        XCTAssertEqual(HMarkdownCalloutKind.warning.title(strings: .korean), "주의")
        XCTAssertEqual(HMarkdownCalloutKind.note.title(strings: .korean), "참고")
    }

    // MARK: - Wave 2A Unit Tests
    func testTableSelectionMathToggleSelectAllVisibleVsAll() {
        // Off-page selection "p2-1" must be preserved when toggling .visible on page 1
        let page1Ids = ["p1-1", "p1-2"]
        let initialSelected: Set<String> = ["p2-1"]

        let afterSelectVisible = HTableSelectionMath.toggleSelectAll(
            selected: initialSelected,
            visibleIds: page1Ids,
            scope: .visible
        )
        XCTAssertEqual(afterSelectVisible, Set(["p1-1", "p1-2", "p2-1"]))

        let afterDeselectVisible = HTableSelectionMath.toggleSelectAll(
            selected: afterSelectVisible,
            visibleIds: page1Ids,
            scope: .visible
        )
        XCTAssertEqual(afterDeselectVisible, Set(["p2-1"]))

        // .all scope clears everything when all visible rows are selected
        let afterDeselectAll = HTableSelectionMath.toggleSelectAll(
            selected: afterSelectVisible,
            visibleIds: page1Ids,
            scope: .all
        )
        XCTAssertTrue(afterDeselectAll.isEmpty)

        // Empty visible list is a safe no-op for both .visible and .all scopes
        XCTAssertEqual(
            HTableSelectionMath.toggleSelectAll(selected: initialSelected, visibleIds: [], scope: .visible),
            initialSelected
        )
        XCTAssertEqual(
            HTableSelectionMath.toggleSelectAll(selected: initialSelected, visibleIds: [], scope: .all),
            initialSelected
        )
    }

    func testMarkdownParserStableContentBasedIds() {
        let md = """
        # Title

        Same paragraph

        Same paragraph

        ---
        """
        let first = HMarkdownParser.parseNodes(md)
        let second = HMarkdownParser.parseNodes(md)
        XCTAssertEqual(first.count, 4)
        XCTAssertEqual(first.map(\.id), second.map(\.id))
        XCTAssertEqual(Set(first.map(\.id)).count, 4)
        XCTAssertNotEqual(first[1].id, first[2].id)
    }

    func testAppShellSevenDestinationsAndGenericBuilder() {
        let destinations = (1...7).map { idx in
            HAppShellDestination(
                value: "dest-\(idx)",
                label: "Tab \(idx)",
                icon: .home,
                badgeCount: idx == 2 ? 4 : nil,
                group: idx <= 4 ? "Primary" : "Secondary"
            )
        }
        XCTAssertEqual(destinations.count, 7)

        let shell = HAppShell(
            destinations: destinations,
            selection: .constant("dest-1"),
            sidebarHeader: { HText("Header") },
            sidebarFooter: { HText("Footer") }
        ) {
            HText("Detail")
        }
        XCTAssertNotNil(shell)
    }

    func testBottomSheetModifierAndGenericCardListRow() {
        let sheetView = HText("Host")
            .hanaBottomSheet(
                isOpen: .constant(false),
                title: "Inspector",
                detents: [.fraction(0.4), .large],
                showDragIndicator: true,
                interactiveDismissDisabled: true,
                nonModalUpThrough: .medium
            ) {
                HText("Body")
            }
        XCTAssertNotNil(sheetView)

        let genericCard = HCard(
            title: "Generic",
            trailing: { HTag("New") },
            footer: { HText("Footer") }
        ) {
            HText("Body")
        }
        let genericRow = HListRow(
            title: "Row",
            description: "Desc",
            showChevron: true,
            leading: { HIcon(.folder, size: .md) },
            trailing: { HBadge(count: 3) }
        )
        let brandSelector = HModelSelector.withBrandIcons(
            models: [HModelOption(id: "gpt", name: "GPT-5", provider: "OpenAI", brandSlug: "openai")],
            selectedModelId: .constant("gpt")
        )
        XCTAssertNotNil(genericCard)
        XCTAssertNotNil(genericRow)
        XCTAssertNotNil(brandSelector)
    }
}
