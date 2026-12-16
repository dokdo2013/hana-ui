import type { Localized } from '../i18n';

export type PatternNativeCode = {
  compose: Localized;
  swiftui: Localized;
};

/** Full Android (Compose) & Apple (iOS/macOS SwiftUI) implementations for all 8 screen patterns. */
export const PATTERN_NATIVE: Record<string, PatternNativeCode> = {
  settings: {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun SettingsScreen() {
    var notifications by remember { mutableStateOf(true) }
    var appearance by remember { mutableStateOf("system") }

    Column(
        modifier = Modifier.fillMaxWidth().padding(HanaTheme.space.s6),
        verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s6),
    ) {
        HPageHeader(title = "Settings", subtitle = "Preferences & device sync")
        HSectionTitle("General")
        HCard(padding = HCardPadding.None) {
            HListRow(
                title = "Notifications",
                description = "Push alerts for approvals and mentions",
                trailing = { HSwitch(checked = notifications, onCheckedChange = { notifications = it }) },
            )
            HDivider(inset = true)
            HListRow(
                title = "Appearance",
                trailing = {
                    HSegmentedControl(
                        items = listOf(
                            HSegmentItem("system", "System"),
                            HSegmentItem("light", "Light"),
                            HSegmentItem("dark", "Dark"),
                        ),
                        value = appearance,
                        onValueChange = { appearance = it },
                        size = HanaControlSize.Sm,
                    )
                },
            )
            HDivider(inset = true)
            HListRow(title = "Connected devices", meta = "3 active", chevron = true, onClick = { })
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct SettingsScreen: View {
    @Environment(\\.hanaTheme) private var theme
    @State private var notifications = true
    @State private var appearance = "system"

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: theme.space.s6) {
                HPageHeader(title: "Settings", subtitle: "Preferences & device sync")
                HSectionTitle("General")
                HCard(padding: .none) {
                    VStack(spacing: 0) {
                        HListRow(
                            title: "Notifications",
                            description: "Push alerts for approvals and mentions",
                            trailing: AnyView(HSwitch(isOn: $notifications))
                        )
                        HDivider(inset: theme.space.s5)
                        HListRow(
                            title: "Appearance",
                            trailing: AnyView(
                                HSegmentedControl(
                                    options: [
                                        HSegmentOption(value: "system", label: "System"),
                                        HSegmentOption(value: "light", label: "Light"),
                                        HSegmentOption(value: "dark", label: "Dark"),
                                    ],
                                    selection: $appearance,
                                    size: .sm
                                )
                            )
                        )
                        HDivider(inset: theme.space.s5)
                        HListRow(
                            title: "Connected devices",
                            trailing: AnyView(HText("3 active", style: .callout, tone: .secondary)),
                            showChevron: true,
                            onTap: { }
                        )
                    }
                }
            }
            .padding(theme.space.s6)
        }
        .background(theme.color.background)
    }
}`,
  },

  dashboard: {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.charts.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun DashboardScreen(labels: List<String>, series: List<HChartSeries>) {
    Column(
        modifier = Modifier.fillMaxWidth().padding(HanaTheme.space.s6),
        verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s6),
    ) {
        HPageHeader(
            title = "Usage",
            trailing = { HButton(onClick = { }, variant = HButtonVariant.Outline) { HText("Export") } },
        )
        HStatGroup(
            content = listOf(
                { HStat(label = "Requests", value = "12,480", delta = "+8.2%", deltaTone = HTone.Success) },
                { HStat(label = "Avg Latency", value = "410ms", delta = "-12%", deltaTone = HTone.Success) },
                { HStat(label = "Error Rate", value = "0.14%", delta = "+0.02%", deltaTone = HTone.Danger) },
            ),
        )
        HCard(title = "Weekly Volume") {
            HBarChart(labels = labels, series = series, chartHeight = 220.dp, showLegend = true)
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct DashboardScreen: View {
    @Environment(\\.hanaTheme) private var theme
    let labels: [String]
    let series: [HChartSeries]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: theme.space.s6) {
                HPageHeader(title: "Usage") {
                    HButton("Export", variant: .outline) { }
                }
                HStatGroup {
                    HStat(label: "Requests", value: "12,480", delta: "+8.2%", deltaTone: .success, direction: .up)
                    HStat(label: "Avg Latency", value: "410ms", delta: "-12%", deltaTone: .success, direction: .down)
                    HStat(label: "Error Rate", value: "0.14%", delta: "+0.02%", deltaTone: .danger, direction: .up)
                }
                HCard(title: "Weekly Volume") {
                    HBarChart(labels: labels, series: series, showLegend: true, height: 220)
                }
            }
            .padding(theme.space.s6)
        }
        .background(theme.color.background)
    }
}`,
  },

  'search-filter': {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun SearchFilterScreen(allItems: List<String>) {
    var query by remember { mutableStateOf("") }
    var category by remember { mutableStateOf("all") }
    val filtered = allItems.filter { it.contains(query, ignoreCase = true) }

    Column(
        modifier = Modifier.fillMaxWidth().padding(HanaTheme.space.s6),
        verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    ) {
        HSearchField(value = query, onValueChange = { query = it }, placeholder = "Search items")
        HChipGroup(
            items = listOf(
                HChipGroupItem("all", "All"),
                HChipGroupItem("docs", "Docs"),
                HChipGroupItem("chat", "Chat"),
            ),
            value = setOf(category),
            onValueChange = { selected -> selected.firstOrNull()?.let { category = it } },
            multiple = false,
        )
        if (filtered.isEmpty()) {
            HEmptyState(title = "No results", description = "Try another keyword or clear filters.")
        } else {
            HCard(padding = HCardPadding.None) {
                filtered.forEachIndexed { idx, item ->
                    if (idx > 0) HDivider(inset = true)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .hanaClickable { }
                            .padding(horizontal = HanaTheme.space.s6, vertical = HanaTheme.space.s5),
                        horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        HHighlight(text = item, query = query, modifier = Modifier.weight(1f))
                        HIcon(
                            name = HIconName.ChevronRight,
                            size = HanaTheme.size.iconSm,
                            tint = HanaTheme.color.iconSecondary,
                        )
                    }
                }
            }
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct SearchFilterScreen: View {
    @Environment(\\.hanaTheme) private var theme
    let allItems: [String]
    @State private var query = ""
    @State private var category: String? = "all"

    private var filtered: [String] {
        query.isEmpty ? allItems : allItems.filter { $0.localizedCaseInsensitiveContains(query) }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s4) {
            HSearchField(value: $query, placeholder: "Search items")
            HChipGroup(
                options: [
                    HChipOption(value: "all", label: "All"),
                    HChipOption(value: "docs", label: "Docs"),
                    HChipOption(value: "chat", label: "Chat"),
                ],
                selection: $category
            )
            if filtered.isEmpty {
                HEmptyState(title: "No results", description: "Try another keyword or clear filters.")
            } else {
                HCard(padding: .none) {
                    VStack(spacing: 0) {
                        ForEach(Array(filtered.enumerated()), id: \\.offset) { idx, item in
                            if idx > 0 { HDivider(inset: theme.space.s5) }
                            Button { } label: {
                                HStack(spacing: theme.space.s4) {
                                    HHighlight(text: item, query: query)
                                    Spacer()
                                    HIcon(.chevronRight, size: .sm, color: theme.color.textTertiary)
                                }
                                .padding(.horizontal, theme.space.s5)
                                .padding(.vertical, theme.space.s4)
                                .frame(minHeight: theme.size.touchTarget)
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
        }
        .padding(theme.space.s6)
    }
}`,
  },

  'form-validation': {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun FormValidationScreen(onSubmit: (String, String) -> Unit) {
    var name by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var submitted by remember { mutableStateOf(false) }
    val emailError = if (submitted && !email.contains("@")) "Enter a valid email address." else null

    Column(
        modifier = Modifier.fillMaxWidth().padding(HanaTheme.space.s6),
        verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s5),
    ) {
        HField(label = "Name", required = true) {
            HTextField(value = name, onValueChange = { name = it }, placeholder = "Hyeonwoo Jo")
        }
        HTextField(
            value = email,
            onValueChange = { email = it },
            label = "Email",
            required = true,
            error = emailError,
            placeholder = "name@example.com",
        )
        Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
            HButton(onClick = {
                submitted = true
                if (name.isNotBlank() && email.contains("@")) onSubmit(name, email)
            }) { HText("Save") }
            HButton(variant = HButtonVariant.Secondary, onClick = { }) { HText("Cancel") }
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct FormValidationScreen: View {
    @Environment(\\.hanaTheme) private var theme
    let onSubmit: (String, String) -> Void
    @State private var name = ""
    @State private var email = ""
    @State private var submitted = false

    private var emailError: String? {
        submitted && !email.contains("@") ? "Enter a valid email address." : nil
    }

    var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s5) {
            HField(label: "Name", required: true) {
                HTextField(value: $name, placeholder: "Hyeonwoo Jo")
            }
            HTextField(
                value: $email,
                label: "Email",
                placeholder: "name@example.com",
                error: emailError,
                required: true
            )
            HStack(spacing: theme.space.s3) {
                HButton("Save") {
                    submitted = true
                    if !name.isEmpty && email.contains("@") { onSubmit(name, email) }
                }
                HButton("Cancel", variant: .secondary) { }
            }
        }
        .padding(theme.space.s6)
    }
}`,
  },

  'loading-empty-error': {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun AsyncStateView(loading: Boolean, error: String?, items: List<String>, onRetry: () -> Unit) {
    when {
        loading -> Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
            repeat(3) { HSkeleton(height = 56.dp) }
        }
        error != null -> HEmptyState(
            title = "Failed to load",
            description = error,
            icon = HIconName.WarningCircle,
            error = true,
            action = { HButton(variant = HButtonVariant.Outline, onClick = onRetry) { HText("Retry") } },
        )
        items.isEmpty() -> HEmptyState(
            title = "No items yet",
            description = "Create your first entry to get started.",
            icon = HIconName.Inbox,
        )
        else -> HCard(padding = HCardPadding.None) {
            items.forEachIndexed { i, item ->
                if (i > 0) HDivider(inset = true)
                HListRow(title = item)
            }
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct AsyncStateView: View {
    @Environment(\\.hanaTheme) private var theme
    let isLoading: Bool
    let errorMessage: String?
    let items: [String]
    let onRetry: () -> Void

    var body: some View {
        if isLoading {
            VStack(spacing: theme.space.s4) {
                ForEach(0..<3, id: \\.self) { _ in
                    HSkeleton(height: 56, cornerRadius: theme.radius.md)
                }
            }
        } else if let errorMessage {
            HEmptyState(
                icon: .warningCircle,
                title: "Failed to load",
                description: errorMessage,
                tone: .danger,
                actionTitle: "Retry",
                onAction: onRetry
            )
        } else if items.isEmpty {
            HEmptyState(
                icon: .inbox,
                title: "No items yet",
                description: "Create your first entry to get started."
            )
        } else {
            HCard(padding: .none) {
                VStack(spacing: 0) {
                    ForEach(Array(items.enumerated()), id: \\.offset) { idx, item in
                        if idx > 0 { HDivider(inset: theme.space.s5) }
                        HListRow(title: item)
                    }
                }
            }
        }
    }
}`,
  },

  'destructive-actions': {
    compose: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*

@Composable
fun DeleteWorkspaceAction(onDelete: () -> Unit) {
    var open by remember { mutableStateOf(false) }

    HButton(variant = HButtonVariant.Outline, tone = HButtonTone.Danger, onClick = { open = true }) {
        HText("Delete workspace")
    }
    HConfirmDialog(
        open = open,
        onOpenChange = { open = it },
        title = "Delete workspace?",
        description = "All threads and files will be permanently removed.",
        confirmLabel = "Delete",
        cancelLabel = "Cancel",
        destructive = true,
        onConfirm = {
            open = false
            onDelete()
        },
    )
}`,
    swiftui: `import SwiftUI
import HanaUI

struct DeleteWorkspaceAction: View {
    let onDelete: () -> Void
    @State private var isOpen = false

    var body: some View {
        ZStack {
            HButton("Delete workspace", variant: .outline, tone: .danger) {
                isOpen = true
            }
            HConfirmDialog(
                isOpen: $isOpen,
                title: "Delete workspace?",
                description: "All threads and files will be permanently removed.",
                confirmLabel: "Delete",
                cancelLabel: "Cancel",
                destructive: true,
                onConfirm: {
                    isOpen = false
                    onDelete()
                }
            )
        }
    }
}`,
  },

  'ai-conversation': {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.items
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.chat.*
import com.dokdo2013.hana.ui.core.*

data class ChatMessage(
    val id: String,
    val role: HMessageRole,
    val author: String,
    val body: String,
)

@Composable
fun AIConversationScreen(messages: List<ChatMessage>, onSend: (String) -> Unit) {
    var draft by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxSize()) {
        HConversation(itemCount = messages.size, modifier = Modifier.weight(1f)) {
            items(messages, key = { it.id }) { msg ->
                HMessage(
                    role = msg.role,
                    header = { HText(text = msg.author, variant = HTextVariant.Caption, tone = HTextTone.Secondary) },
                ) {
                    HMarkdown(markdown = msg.body)
                }
            }
        }
        HPromptInput(
            value = draft,
            onValueChange = { draft = it },
            placeholder = "Ask anything...",
            onSubmit = {
                onSend(draft)
                draft = ""
            },
        )
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct AIConversationScreen: View {
    let messages: [(role: HMessageRole, author: String, body: String)]
    let onSend: (String) -> Void
    @State private var draft = ""

    var body: some View {
        VStack(spacing: 0) {
            HConversation {
                ForEach(Array(messages.enumerated()), id: \\.offset) { _, msg in
                    HMessage(role: msg.role, senderName: msg.author) {
                        HMarkdown(msg.body)
                    }
                }
            }
            HPromptInput(
                text: $draft,
                placeholder: "Ask anything...",
                onSubmit: {
                    onSend(draft)
                    draft = ""
                }
            )
            .padding(HanaTheme.space.s4)
        }
    }
}`,
  },

  messenger: {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.items
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.chat.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaTheme

data class MessengerRoom(
    val id: String,
    val name: String,
    val preview: String?,
    val lastAt: java.time.Instant?,
    val unread: Int = 0,
    val running: Boolean = false,
)

data class MessengerLine(
    val id: String,
    val role: HMessageRole,
    val body: String,
    val sentAt: java.time.Instant,
    val group: HMessageGroup = HMessageGroup.Single,
    val startsDay: Boolean = false,
)

@Composable
fun MessengerScreen(
    rooms: List<MessengerRoom>,
    lines: List<MessengerLine>,
    onSend: (String) -> Unit,
    onOpenSettings: () -> Unit = {},
) {
    var selectedId by remember { mutableStateOf<String?>(null) }
    var draft by remember { mutableStateOf("") }
    val room = rooms.firstOrNull { it.id == selectedId }

    if (room == null) {
        // Room list: every row has the same anatomy (avatar, title, time, preview, badge or dot).
        Column(modifier = Modifier.fillMaxSize().padding(HanaTheme.space.s4)) {
            rooms.forEach { r ->
                HConversationListItem(
                    title = r.name,
                    preview = r.preview,
                    time = r.lastAt,
                    unread = r.unread,
                    running = r.running,
                    onClick = { selectedId = r.id },
                )
            }
        }
    } else {
        Column(modifier = Modifier.fillMaxSize()) {
            // The persona head floats over the conversation: 56 circle in the centre, name capsule under it.
            Box(modifier = Modifier.weight(1f)) {
                HConversation(
                    itemCount = lines.size + lines.count { it.startsDay },
                    modifier = Modifier.fillMaxSize(),
                    // The first message starts below the floating head (same as the web PersonaHeader).
                    contentPadding = PaddingValues(
                        start = HanaTheme.space.s6,
                        end = HanaTheme.space.s6,
                        top = HanaTheme.space.s12 + HanaTheme.space.s10 + HanaTheme.space.s5,
                        bottom = HanaTheme.space.s7,
                    ),
                ) {
                    lines.forEach { line ->
                        if (line.startsDay) {
                            item(key = "day-" + line.id) { HConversationDateDivider(date = line.sentAt) }
                        }
                        item(key = line.id) {
                            HMessage(role = line.role, group = line.group, time = line.sentAt) {
                                HText(text = line.body)
                            }
                        }
                    }
                }
                HPersonaHeader(
                    title = room.name,
                    status = if (room.running) "Working" else null,
                    start = {
                        HIconButton(
                            icon = HIconName.ArrowLeft,
                            contentDescription = "Back",
                            onClick = { selectedId = null },
                        )
                    },
                    end = {
                        HIconButton(
                            icon = HIconName.MoreHorizontal,
                            contentDescription = "More",
                            onClick = onOpenSettings,
                        )
                    },
                    modifier = Modifier.align(Alignment.TopCenter),
                )
            }
            HPromptInput(
                value = draft,
                onValueChange = { draft = it },
                placeholder = "Message",
                onSubmit = {
                    onSend(draft)
                    draft = ""
                },
                modifier = Modifier.padding(HanaTheme.space.s4),
            )
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct MessengerRoom: Identifiable {
    let id: String
    let name: String
    let preview: String?
    let lastAt: Date?
    var unread: Int = 0
    var running: Bool = false
}

struct MessengerLine: Identifiable {
    let id: String
    let role: HMessageRole
    let body: String
    let sentAt: Date
    var group: HMessageGroup = .single
    var startsDay: Bool = false
}

struct MessengerScreen: View {
    @Environment(\\.hanaTheme) private var theme
    let rooms: [MessengerRoom]
    let lines: [MessengerLine]
    let onSend: (String) -> Void
    var onOpenSettings: () -> Void = {}
    @State private var selectedId: String?
    @State private var draft = ""

    var body: some View {
        if let room = rooms.first(where: { $0.id == selectedId }) {
            VStack(spacing: 0) {
                // The persona head floats over the conversation: 56 circle in the centre, name capsule under it.
                ZStack(alignment: .top) {
                    HConversation(scrollTrigger: lines.count) {
                        // The first message starts below the floating head, 116pt like the web PersonaHeader
                        // (HConversation already adds space.s5 above and space.s5 after this spacer).
                        Color.clear.frame(height: theme.space.s12 + theme.space.s10 - theme.space.s5)
                        ForEach(lines) { line in
                            if line.startsDay {
                                HConversationDateDivider(date: line.sentAt)
                            }
                            HMessage(role: line.role, group: line.group, time: line.sentAt) {
                                HText(line.body)
                            }
                        }
                    }
                    HPersonaHeader(
                        title: room.name,
                        status: room.running ? "Working" : nil,
                        start: AnyView(HIconButton(icon: .arrowLeft, label: "Back") { selectedId = nil }),
                        end: AnyView(HIconButton(icon: .moreHorizontal, label: "More", action: onOpenSettings))
                    )
                }

                HPromptInput(
                    text: $draft,
                    placeholder: "Message",
                    onSubmit: {
                        onSend(draft)
                        draft = ""
                    }
                )
                .padding(theme.space.s4)
            }
        } else {
            // Room list: every row has the same anatomy (avatar, title, time, preview, badge or dot).
            ScrollView {
                LazyVStack(spacing: 0) {
                    ForEach(rooms) { room in
                        HConversationListItem(
                            title: room.name,
                            preview: room.preview,
                            time: room.lastAt,
                            unread: room.unread,
                            running: room.running,
                            onTap: { selectedId = room.id }
                        )
                    }
                }
                .padding(theme.space.s4)
            }
        }
    }
}`,
  },

  'responsive-navigation': {
    compose: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun ResponsiveNavScreen() {
    var selected by remember { mutableStateOf("home") }
    val navItems = listOf(
        Triple("home", "Home", HIconName.Home),
        Triple("chat", "Chat", HIconName.Chat),
        Triple("settings", "Settings", HIconName.Settings),
    )

    HAppShell(
        sidebarGroups = listOf(
            HSidebarGroup(
                id = "main",
                items = navItems.map { (id, label, icon) -> HSidebarItem(id, label, icon = icon) },
            ),
        ),
        tabBarItems = navItems.map { (id, label, icon) -> HTabBarItem(id, label, icon = icon) },
        selectedValue = selected,
        onSelect = { selected = it },
    ) {
        val title = navItems.first { it.first == selected }.second
        HPageHeader(title = title)
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct ResponsiveNavScreen: View {
    @State private var selected = "home"
    private let items: [HAppShellDestination<String>] = [
        HAppShellDestination(value: "home", label: "Home", icon: .home),
        HAppShellDestination(value: "chat", label: "Chat", icon: .chat),
        HAppShellDestination(value: "settings", label: "Settings", icon: .settings),
    ]

    var body: some View {
        // iPhone: bottom HTabBar. iPad & macOS: HSidebar.
        HAppShell(destinations: items, selection: $selected) {
            let title = items.first(where: { $0.value == selected })?.label ?? ""
            HPageHeader(title: title)
        }
    }
}`,
  },
};
