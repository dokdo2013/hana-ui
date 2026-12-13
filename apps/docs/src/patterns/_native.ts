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
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*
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
                subtitle = "Push alerts for approvals and mentions",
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
                            subtitle: "Push alerts for approvals and mentions"
                        ) {
                            HSwitch(isOn: $notifications)
                        }
                        HDivider(inset: true)
                        HListRow(title: "Appearance") {
                            HSegmentedControl(
                                selection: $appearance,
                                items: [
                                    HSegmentItem(value: "system", label: "System"),
                                    HSegmentItem(value: "light", label: "Light"),
                                    HSegmentItem(value: "dark", label: "Dark"),
                                ],
                                size: .sm
                            )
                        }
                        HDivider(inset: true)
                        HListRow(title: "Connected devices", meta: "3 active", chevron: true) { }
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
import com.dokdo2013.hana.ui.charts.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun DashboardScreen(series: List<HChartSeries>) {
    Column(
        modifier = Modifier.fillMaxWidth().padding(HanaTheme.space.s6),
        verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s6),
    ) {
        HPageHeader(
            title = "Usage",
            actions = { HButton(onClick = { }, variant = HButtonVariant.Outline) { HText("Export") } },
        )
        HStatGroup {
            HStat(label = "Requests", value = "12,480", delta = "+8.2%", deltaTone = HStatDeltaTone.Positive)
            HStat(label = "Avg Latency", value = "410ms", delta = "-12%", deltaTone = HStatDeltaTone.Positive)
            HStat(label = "Error Rate", value = "0.14%", delta = "+0.02%", deltaTone = HStatDeltaTone.Negative)
        }
        HCard(title = "Weekly Volume") {
            HBarChart(series = series, height = 220.dp, showLegend = true)
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct DashboardScreen: View {
    @Environment(\\.hanaTheme) private var theme
    let series: [HChartSeries]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: theme.space.s6) {
                HPageHeader(title: "Usage") {
                    HButton("Export", variant: .outline) { }
                }
                HStatGroup {
                    HStat(label: "Requests", value: "12,480", delta: "+8.2%", deltaTone: .positive)
                    HStat(label: "Avg Latency", value: "410ms", delta: "-12%", deltaTone: .positive)
                    HStat(label: "Error Rate", value: "0.14%", delta: "+0.02%", deltaTone: .negative)
                }
                HCard(title: "Weekly Volume") {
                    HBarChart(series: series, height: 220, showLegend: true)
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
import com.dokdo2013.hana.ui.core.*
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
        HChipGroup {
            listOf("all" to "All", "docs" to "Docs", "chat" to "Chat").forEach { (id, label) ->
                HChip(label = label, selected = category == id, onSelectedChange = { category = id })
            }
        }
        if (filtered.isEmpty()) {
            HEmptyState(title = "No results", description = "Try another keyword or clear filters.")
        } else {
            HCard(padding = HCardPadding.None) {
                filtered.forEachIndexed { idx, item ->
                    if (idx > 0) HDivider(inset = true)
                    HListRow(
                        titleContent = { HHighlight(text = item, query = query) },
                        chevron = true,
                        onClick = { },
                    )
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
    @State private var category = "all"

    private var filtered: [String] {
        query.isEmpty ? allItems : allItems.filter { $0.localizedCaseInsensitiveContains(query) }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s4) {
            HSearchField(text: $query, placeholder: "Search items")
            HChipGroup {
                HChip("All", isSelected: category == "all") { category = "all" }
                HChip("Docs", isSelected: category == "docs") { category = "docs" }
                HChip("Chat", isSelected: category == "chat") { category = "chat" }
            }
            if filtered.isEmpty {
                HEmptyState(title: "No results", description: "Try another keyword or clear filters.")
            } else {
                HCard(padding: .none) {
                    VStack(spacing: 0) {
                        ForEach(Array(filtered.enumerated()), id: \\.offset) { idx, item in
                            if idx > 0 { HDivider(inset: true) }
                            HListRow(chevron: true, action: { }) {
                                HHighlight(text: item, query: query)
                            }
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
        HField(label = "Email", required = true, error = emailError) {
            HTextField(value = email, onValueChange = { email = it }, invalid = emailError != null, placeholder = "name@example.com")
        }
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
                HTextField(text: $name, placeholder: "Hyeonwoo Jo")
            }
            HField(label: "Email", required: true, error: emailError) {
                HTextField(text: $email, placeholder: "name@example.com", invalid: emailError != nil)
            }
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
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun AsyncStateView(loading: Boolean, error: String?, items: List<String>, onRetry: () -> Unit) {
    when {
        loading -> Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
            repeat(3) { HSkeleton(height = 56.dp, cornerRadius = HanaTheme.radius.md) }
        }
        error != null -> HEmptyState(
            icon = { HIcon(HIconName.WarningCircle, size = HIconSize.Lg, tint = HanaTheme.color.dangerText) },
            title = "Failed to load",
            description = error,
            action = { HButton(variant = HButtonVariant.Outline, onClick = onRetry) { HText("Retry") } },
        )
        items.isEmpty() -> HEmptyState(
            icon = { HIcon(HIconName.Tray, size = HIconSize.Lg) },
            title = "No items yet",
            description = "Create your first entry to get started.",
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
                description: errorMessage
            ) {
                HButton("Retry", variant: .outline, action: onRetry)
            }
        } else if items.isEmpty {
            HEmptyState(
                icon: .tray,
                title: "No items yet",
                description: "Create your first entry to get started."
            )
        } else {
            HCard(padding: .none) {
                VStack(spacing: 0) {
                    ForEach(Array(items.enumerated()), id: \\.offset) { idx, item in
                        if idx > 0 { HDivider(inset: true) }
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
        HButton("Delete workspace", variant: .outline, tone: .danger) {
            isOpen = true
        }
        .sheet(isPresented: $isOpen) {
            HConfirmDialog(
                isOpen: $isOpen,
                title: "Delete workspace?",
                description: "All threads and files will be permanently removed.",
                confirmLabel: "Delete",
                cancelLabel: "Cancel",
                destructive: true,
                onConfirm: onDelete
            )
        }
    }
}`,
  },

  'ai-conversation': {
    compose: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.chat.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.*

@Composable
fun AIConversationScreen(messages: List<HChatMessage>, onSend: (String) -> Unit) {
    var draft by remember { mutableStateOf("") }

    Column(modifier = Modifier.fillMaxSize()) {
        HConversation(modifier = Modifier.weight(1f)) {
            messages.forEach { msg ->
                HMessage(role = msg.role, headerTitle = msg.author) {
                    HMarkdown(content = msg.body)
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
                    HMessage(role: msg.role, headerTitle: msg.author) {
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

  'responsive-navigation': {
    compose: `import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaWindowClass

@Composable
fun ResponsiveNavScreen() {
    var selected by remember { mutableStateOf("home") }
    val items = listOf(
        HNavItem("home", "Home", HIconName.Home),
        HNavItem("chat", "Chat", HIconName.ChatCircle),
        HNavItem("settings", "Settings", HIconName.Settings),
    )

    BoxWithConstraints {
        val windowClass = HanaWindowClass.fromWidth(maxWidth)
        HAppShell(
            windowClass = windowClass,
            sidebar = { HSidebar(items = items, selectedId = selected, onSelect = { selected = it }) },
            bottomBar = { HTabBar(items = items, selectedId = selected, onSelect = { selected = it }) },
        ) {
            HPageHeader(title = items.first { it.id == selected }.label)
        }
    }
}`,
    swiftui: `import SwiftUI
import HanaUI

struct ResponsiveNavScreen: View {
    @State private var selected = "home"
    private let items: [HNavItem] = [
        HNavItem(id: "home", label: "Home", icon: .home),
        HNavItem(id: "chat", label: "Chat", icon: .chatCircle),
        HNavItem(id: "settings", label: "Settings", icon: .settings),
    ]

    var body: some View {
        // iPhone: bottom HTabBar. iPad & macOS: HSidebar in NavigationSplitView.
        HAppShell(items: items, selection: $selected) { id in
            let title = items.first(where: { $0.id == id })?.label ?? ""
            HPageHeader(title: title)
        }
    }
}`,
  },
};
