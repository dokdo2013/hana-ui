import type { ComponentNativeEntry } from '../types';

export const LAYOUT_NAV_DATA_NATIVE: Record<string, ComponentNativeEntry> = {
  accordion: {
    compose: {
      symbol: 'HAccordion, HAccordionItem',
      module: 'core',
      preview: `HAccordion(
    items = listOf(
        HAccordionItem("in", "Received files") {
            HText("report.pdf, 2 photos", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        },
        HAccordionItem("out", "Sent files") {
            HText("None", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        },
        HAccordionItem("old", "History") {
            HText("Kept until Nov 30", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        },
    ),
)`,
      usage: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*

@Composable
fun FilesAccordion() {
    var openValues by remember { mutableStateOf(setOf("in")) }

    HAccordion(
        items = listOf(
            HAccordionItem("in", "Received files", subtitle = "2 items") {
                HText("report.pdf, 2 photos", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
            },
            HAccordionItem("out", "Sent files") {
                HText("No files sent yet.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
            },
        ),
        openValues = openValues,
        onOpenValuesChange = { openValues = it },
    )
}`,
      examples: {
        'Controlled, Multiple': `var openValues by remember { mutableStateOf(setOf("in")) }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HAccordion(
        items = listOf(
            HAccordionItem("in", "Received files") {
                HText("report.pdf", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
            },
            HAccordionItem("out", "Sent files") {
                HText("None", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
            },
        ),
        multiple = true,
        openValues = openValues,
        onOpenValuesChange = { openValues = it },
    )
    HText(
        text = openValues.joinToString(", ").ifEmpty { "All collapsed" },
        variant = HTextVariant.Caption,
        tone = HTextTone.Tertiary,
    )
}`,
      },
      props: [
        ['items', 'List<HAccordionItem>', '', { en: 'List of accordion panels (value, title, subtitle, enabled, content).', ko: '아코디언 패널 목록(value, title, subtitle, enabled, content).' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the outer container.', ko: '바깥 컨테이너에 적용되는 Compose Modifier.' }],
        ['multiple', 'Boolean', 'false', { en: 'Allow multiple panels to remain open at the same time.', ko: '여러 패널을 동시에 열어 둘 수 있게 합니다.' }],
        ['openValues', 'Set<String>?', 'null', { en: 'Controlled set of expanded item values; omit for uncontrolled state.', ko: '제어형 펼침 항목 value 집합. 생략하면 내부 상태를 씁니다.' }],
        ['defaultOpenValues', 'Set<String>', 'emptySet()', { en: 'Initial expanded item values in uncontrolled mode.', ko: '비제어형 모드에서 처음에 펼쳐 둘 항목 value 집합.' }],
        ['onOpenValuesChange', '((Set<String>) -> Unit)?', 'null', { en: 'Callback invoked with the next open set computed by toggleAccordionValue.', ko: 'toggleAccordionValue로 계산된 다음 펼침 집합을 전달하는 콜백.' }],
      ],
      notes: [
        {
          en: 'Each header uses hanaClickable with Role.Button so TalkBack announces interactive headers clearly; disabled items render at 45% opacity and block taps.',
          ko: '각 헤더는 Role.Button이 설정된 hanaClickable을 사용해 TalkBack이 상호작용 가능 헤더로 안내하며, 비활성 항목은 투명도 45%로 탭을 막습니다.',
        },
        {
          en: 'Panel transitions combine expandVertically/shrinkVertically with fadeIn/fadeOut and separate rows with semantic HDivider hairlines inside a radius.md bordered surface.',
          ko: '패널 전환은 expandVertically·shrinkVertically와 fadeIn·fadeOut을 조합하며 radius.md 테두리 표면 안에서 HDivider로 행을 구분합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HAccordion, HAccordionItem',
      module: 'core',
      preview: `HAccordion(
    items: [
        HAccordionItem(id: "in", title: "Received files") {
            HText("report.pdf, 2 photos", style: .callout, tone: .secondary)
        },
        HAccordionItem(id: "out", title: "Sent files") {
            HText("None", style: .callout, tone: .secondary)
        },
        HAccordionItem(id: "old", title: "History") {
            HText("Kept until Nov 30", style: .callout, tone: .secondary)
        },
    ]
)`,
      usage: `import SwiftUI
import HanaUICore

struct FilesAccordionView: View {
    @State private var openIds: Set<String> = ["in"]

    var body: some View {
        HAccordion(
            items: [
                HAccordionItem(id: "in", title: "Received files", subtitle: "2 items") {
                    HText("report.pdf, 2 photos", style: .callout, tone: .secondary)
                },
                HAccordionItem(id: "out", title: "Sent files") {
                    HText("No files sent yet.", style: .callout, tone: .secondary)
                },
            ],
            openIds: $openIds,
            allowsMultiple: false
        )
    }
}`,
      examples: {
        'Controlled, Multiple': `@State private var openIds: Set<String> = ["in"]

VStack(alignment: .leading, spacing: 8) {
    HAccordion(
        items: [
            HAccordionItem(id: "in", title: "Received files") {
                HText("report.pdf", style: .callout, tone: .secondary)
            },
            HAccordionItem(id: "out", title: "Sent files") {
                HText("None", style: .callout, tone: .secondary)
            },
        ],
        openIds: $openIds,
        allowsMultiple: true
    )
    HText(
        openIds.isEmpty ? "All collapsed" : openIds.sorted().joined(separator: ", "),
        style: .caption,
        tone: .tertiary
    )
}`,
      },
      props: [
        ['items', '[HAccordionItem]', '', { en: 'Array of accordion items (id, title, subtitle, disabled, content).', ko: '아코디언 항목 배열(id, title, subtitle, disabled, content).' }],
        ['allowsMultiple', 'Bool', 'false (uncontrolled) / true (controlled)', { en: 'Allows expanding multiple rows simultaneously instead of collapsing siblings.', ko: '다른 행을 접지 않고 여러 행을 동시에 펼칠 수 있게 합니다.' }],
        ['defaultOpenIds', 'Set<String>', '[]', { en: 'Initial open item IDs for the uncontrolled initializer.', ko: '비제어형 이니셜라이저에서 초기 펼침 ID 집합.' }],
        ['openIds', 'Binding<Set<String>>', '', { en: 'Two-way binding to open item IDs for controlled usage.', ko: '제어형 사용을 위한 펼침 ID 집합 바인딩.' }],
      ],
      notes: [
        {
          en: 'Triggers HanaHaptics.selection() on iOS when toggling a row and respects accessibilityReduceMotion by disabling the chevron rotation and opacity transition.',
          ko: 'iOS에서 행을 여닫을 때 HanaHaptics.selection() 햅틱을 발생시키며, 동작 줄이기 설정 시 쉐브론 회전과 투명도 애니메이션을 생략합니다.',
        },
        {
          en: 'On macOS and iPadOS full-row hit areas use .contentShape(Rectangle()) with plain Button controls so keyboard Tab focus and VoiceOver navigation work predictably.',
          ko: 'macOS와 iPadOS에서 .contentShape(Rectangle())로 행 전체 클릭 영역을 확보하고 기본 Button으로 키보드 Tab 포커스와 VoiceOver 탐색을 지원합니다.',
        },
      ],
    },
  },

  'app-shell': {
    compose: {
      symbol: 'HAppShell',
      module: 'core',
      preview: `var selected by remember { mutableStateOf("home") }

HAppShell(
    sidebarGroups = listOf(
        HSidebarGroup(
            id = "main",
            items = listOf(
                HSidebarItem("home", "Home", icon = HIconName.Home),
                HSidebarItem("chat", "Chat", icon = HIconName.Chat, badgeCount = 3),
                HSidebarItem("settings", "Settings", icon = HIconName.Settings),
            ),
        ),
    ),
    tabBarItems = listOf(
        HTabBarItem("home", "Home", icon = HIconName.Home),
        HTabBarItem("chat", "Chat", icon = HIconName.Chat, badgeCount = 3),
        HTabBarItem("settings", "Settings", icon = HIconName.Settings),
    ),
    selectedValue = selected,
    onSelect = { selected = it },
    topBar = { windowClass, openDrawer ->
        HPageHeader(
            title = "Workspace",
            leading = if (windowClass == HanaWindowClass.Compact) {
                { HIconButton(HIconName.Menu, "Menu", onClick = openDrawer) }
            } else null,
        )
    },
) {
    HText("Main content", modifier = Modifier.padding(HanaTheme.space.s6))
}`,
      usage: `import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.HanaWindowClass

@Composable
fun PortalAppShell() {
    var selected by remember { mutableStateOf("inbox") }

    HAppShell(
        sidebarGroups = listOf(
            HSidebarGroup(
                id = "workspace",
                label = "Workspace",
                items = listOf(
                    HSidebarItem("inbox", "Inbox", icon = HIconName.Inbox, badgeCount = 4),
                    HSidebarItem("tasks", "Tasks", icon = HIconName.ListChecks),
                    HSidebarItem("settings", "Settings", icon = HIconName.Settings),
                ),
            ),
        ),
        tabBarItems = listOf(
            HTabBarItem("inbox", "Inbox", icon = HIconName.Inbox, badgeCount = 4),
            HTabBarItem("tasks", "Tasks", icon = HIconName.ListChecks),
            HTabBarItem("settings", "Settings", icon = HIconName.Settings),
        ),
        selectedValue = selected,
        onSelect = { selected = it },
        topBar = { windowClass, openDrawer ->
            HPageHeader(
                title = "Hana Portal",
                leading = if (windowClass == HanaWindowClass.Compact) {
                    { HIconButton(HIconName.Menu, "Open navigation", onClick = openDrawer) }
                } else null,
            )
        },
    ) {
        HText("Selected: $selected", modifier = Modifier.padding(HanaTheme.space.s6))
    }
}`,
      examples: {
        'Bar Only': `HAppShell(
    topBar = { _, _ ->
        HPageHeader(title = "Settings", subtitle = "Account & devices")
    },
) {
    HText("Single-column page without a sidebar.", modifier = Modifier.padding(HanaTheme.space.s6))
}`,
        'Sidebar Closed, Narrow Content': `var selected by remember { mutableStateOf("docs") }

HAppShell(
    sidebarGroups = listOf(
        HSidebarGroup(
            id = "nav",
            items = listOf(
                HSidebarItem("docs", "Documents", icon = HIconName.FileText),
                HSidebarItem("archive", "Archive", icon = HIconName.Archive),
            ),
        ),
    ),
    selectedValue = selected,
    onSelect = { selected = it },
    topBar = { _, openDrawer ->
        HPageHeader(
            title = "Reading view",
            leading = { HIconButton(HIconName.Menu, "Toggle menu", onClick = openDrawer) },
        )
    },
) {
    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        HText(
            text = "Centered narrow reading column",
            modifier = Modifier.widthIn(max = 640.dp).padding(HanaTheme.space.s6),
        )
    }
}`,
        'Mobile Drawer': `var selected by remember { mutableStateOf("home") }
var drawerOpen by remember { mutableStateOf(false) }

HAppShell(
    sidebarGroups = listOf(
        HSidebarGroup(
            id = "main",
            items = listOf(
                HSidebarItem("home", "Home", icon = HIconName.Home),
                HSidebarItem("alerts", "Alerts", icon = HIconName.Bell, badgeCount = 2),
            ),
        ),
    ),
    selectedValue = selected,
    onSelect = { selected = it },
    drawerOpen = drawerOpen,
    onDrawerOpenChange = { drawerOpen = it },
    topBar = { _, openDrawer ->
        HPageHeader(
            title = "Portal",
            leading = { HIconButton(HIconName.Menu, "Open drawer", onClick = openDrawer) },
        )
    },
) {
    HButton("Open drawer", onClick = { drawerOpen = true }, modifier = Modifier.padding(HanaTheme.space.s6))
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the root responsive container.', ko: '루트 반응형 컨테이너에 적용되는 Modifier.' }],
        ['sidebarGroups', 'List<HSidebarGroup>', 'emptyList()', { en: 'Grouped navigation items shown in HSidebar (Medium/Expanded) or HDrawer (Compact).', ko: 'Medium·Expanded에서는 HSidebar로, Compact에서는 HDrawer로 표시되는 내비게이션 그룹.' }],
        ['tabBarItems', 'List<HTabBarItem>', 'emptyList()', { en: 'Bottom HTabBar items rendered automatically on Compact widths.', ko: 'Compact 화면 너비에서 하단 HTabBar로 렌더링되는 항목.' }],
        ['selectedValue', 'String?', 'null', { en: 'Currently active destination value.', ko: '현재 선택된 목적지 값.' }],
        ['onSelect', '((String) -> Unit)?', 'null', { en: 'Callback invoked when a sidebar, drawer, or tab bar item is selected.', ko: '사이드바·드로어·탭바 항목이 선택될 때 호출되는 콜백.' }],
        ['topBar', '(@Composable (HanaWindowClass, () -> Unit) -> Unit)?', 'null', { en: 'Optional top bar slot receiving current HanaWindowClass and an openDrawer lambda.', ko: '현재 HanaWindowClass와 openDrawer 람다를 받는 상단 바 슬롯.' }],
        ['sidebarHeader', '(@Composable () -> Unit)?', 'null', { en: 'Optional header slot placed at the top of HSidebar.', ko: 'HSidebar 상단에 배치되는 헤더 슬롯.' }],
        ['sidebarFooter', '(@Composable () -> Unit)?', 'null', { en: 'Optional footer slot placed at the bottom of HSidebar.', ko: 'HSidebar 하단에 배치되는 푸터 슬롯.' }],
        ['drawerOpen', 'Boolean?', 'null', { en: 'Controlled drawer visibility on Compact windows.', ko: 'Compact 화면에서 드로어 열림 상태를 제어합니다.' }],
        ['onDrawerOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Callback when drawer open state changes.', ko: '드로어 열림 상태가 바뀔 때 호출되는 콜백.' }],
        ['content', '@Composable () -> Unit', '', { en: 'Primary screen content slot.', ko: '메인 화면 콘텐츠 슬롯.' }],
      ],
      notes: [
        {
          en: 'Measures available width with BoxWithConstraints and HanaWindowClass.fromWidth: Compact phones show HTabBar plus a start-edge HDrawer, Medium (including Galaxy Z Fold8 unfolded portrait) collapses HSidebar into an icon rail, and Expanded tablets render the full sidebar.',
          ko: 'BoxWithConstraints와 HanaWindowClass.fromWidth로 너비를 판별해 Compact 폰에서는 HTabBar + 시작 엣지 HDrawer, Medium(갤럭시 Z 폴드8 펼침 포함)에서는 접힌 아이콘 레일 HSidebar, Expanded 태블릿에서는 전체 사이드바를 자동 전환합니다.',
        },
        {
          en: 'Selecting an item inside the Compact HDrawer invokes onSelect and automatically closes the drawer.',
          ko: 'Compact HDrawer 내부에서 항목을 선택하면 onSelect를 호출한 뒤 드로어를 자동으로 닫습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HAppShell, HAppShellDestination',
      module: 'core',
      preview: `@State private var selection = "home"

HAppShell(
    destinations: [
        HAppShellDestination(value: "home", label: "Home", icon: .home),
        HAppShellDestination(value: "chat", label: "Chat", icon: .chat, badgeCount: 3),
        HAppShellDestination(value: "settings", label: "Settings", icon: .settings),
    ],
    selection: $selection
) {
    VStack(spacing: 0) {
        HPageHeader(title: "Workspace")
        HText("Main content", style: .body)
            .padding()
        Spacer()
    }
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

enum PortalTab: String, Hashable, Sendable {
    case inbox, tasks, settings
}

struct PortalShellView: View {
    @State private var tab: PortalTab = .inbox

    private let destinations: [HAppShellDestination<PortalTab>] = [
        .init(value: .inbox, label: "Inbox", icon: .inbox, badgeCount: 4, group: "Workspace"),
        .init(value: .tasks, label: "Tasks", icon: .listChecks, group: "Workspace"),
        .init(value: .settings, label: "Settings", icon: .settings, group: "System"),
    ]

    var body: some View {
        HAppShell(
            destinations: destinations,
            selection: $tab,
            sidebarWidth: 240,
            sidebarHeader: AnyView(HText("Hana Portal", style: .headline).padding())
        ) {
            VStack(spacing: 0) {
                HPageHeader(title: tab.rawValue.capitalized)
                Spacer()
            }
        }
    }
}`,
      examples: {
        'Bar Only': `VStack(spacing: 0) {
    HPageHeader(title: "Settings", subtitle: "Account & devices")
    HScrollArea {
        HText("Single-column page without sidebar chrome.")
            .padding()
    }
}`,
        'Sidebar Closed, Narrow Content': `@State private var tab = "docs"

HAppShell(
    destinations: [
        HAppShellDestination(value: "docs", label: "Documents", icon: .fileText),
        HAppShellDestination(value: "archive", label: "Archive", icon: .archive),
    ],
    selection: $tab,
    sidebarWidth: 220
) {
    HScrollArea {
        HText("Centered narrow reading column")
            .frame(maxWidth: 640, alignment: .leading)
            .padding()
    }
}`,
        'Mobile Drawer': `@State private var tab = "home"
@State private var drawerOpen = false

ZStack {
    VStack(spacing: 0) {
        HPageHeader(title: "Portal") {
            HIconButton(icon: .menu, label: "Open drawer") {
                drawerOpen = true
            }
        }
        Spacer()
    }
    HDrawer(isOpen: $drawerOpen, side: .leading, title: "Navigation") {
        HSidebar(
            groups: [
                HSidebarGroup(title: "Workspace", items: [
                    HSidebarItem(value: "home", label: "Home", icon: .home),
                    HSidebarItem(value: "alerts", label: "Alerts", icon: .bell, badgeCount: 2),
                ]),
            ],
            selection: $tab
        )
    }
}`,
      },
      props: [
        ['destinations', '[HAppShellDestination<Value>]', '', { en: 'Flat list of destinations (value, label, icon, badgeCount, group) mapped to HTabBar or HSidebar.', ko: 'HTabBar 또는 HSidebar로 자동 변환되는 목적지 목록(value, label, icon, badgeCount, group).' }],
        ['selection', 'Binding<Value>', '', { en: 'Two-way binding for the active destination value.', ko: '현재 활성 목적지 값 바인딩.' }],
        ['sidebarWidth', 'CGFloat', '240', { en: 'Width of HSidebar on iPadOS regular widths and macOS.', ko: 'iPadOS 일반 너비와 macOS에서 HSidebar의 너비(pt).' }],
        ['sidebarHeader', 'AnyView?', 'nil', { en: 'Optional header view rendered above the sidebar list.', ko: '사이드바 목록 위에 표시할 선택 헤더 뷰.' }],
        ['sidebarFooter', 'AnyView?', 'nil', { en: 'Optional footer view pinned to the bottom of the sidebar.', ko: '사이드바 하단에 고정되는 선택 푸터 뷰.' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Main detail view rendered alongside the sidebar or above the tab bar.', ko: '사이드바 옆 또는 탭바 위에 렌더링되는 메인 콘텐츠.' }],
      ],
      notes: [
        {
          en: 'Automatically switches between bottom HTabBar (first 5 destinations) on Compact iOS widths (< theme.layout.compact) and a persistent HSidebar grouped by destination.group on iPadOS and macOS.',
          ko: 'iOS Compact 너비(< theme.layout.compact)에서는 상위 5개 항목의 하단 HTabBar를, iPadOS 및 macOS에서는 destination.group 기준으로 묶인 상시 HSidebar를 자동 렌더링합니다.',
        },
        {
          en: 'On macOS, HAppShell always keeps the sidebar layout even in narrower windows (HanaPlatform.isMac) and pairs cleanly with native WindowGroup and keyboard shortcut commands.',
          ko: 'macOS에서는 창을 좁혀도 사이드바 레이아웃을 유지(HanaPlatform.isMac)하며 네이티브 WindowGroup 및 키보드 단축키 명령과 자연스럽게 조합됩니다.',
        },
      ],
    },
  },

  avatar: {
    compose: {
      symbol: 'HAvatar',
      module: 'core',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HAvatar(name = "Hyeonwoo", size = HAvatarSize.Md)
    HAvatar(name = "Hana", size = HAvatarSize.Md, tone = HTone.Accent, status = HStatusDotState.Done)
    HAvatar(size = HAvatarSize.Md)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun ProfileAvatar() {
    HAvatar(
        name = "Hyeonwoo Cho",
        size = HAvatarSize.Lg,
        tone = HTone.Accent,
        status = HStatusDotState.Done,
    )
}`,
      examples: {
        Sizes: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalAlignment = Alignment.CenterVertically,
) {
    HAvatarSize.entries.forEach { sz ->
        HAvatar(name = "Hana", size = sz)
    }
}`,
        Fallback: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HAvatar(name = "Hyeonwoo Cho", tone = HTone.Accent)
    HAvatar(name = "Kim", tone = HTone.Info)
    HAvatar(fallback = { HIcon(HIconName.Robot, size = HIconSize.Md) })
    HAvatar()
}`,
        Shape: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HAvatar(name = "Hana", size = HAvatarSize.Lg, status = HStatusDotState.Running)
    HAvatar(name = "Bot", size = HAvatarSize.Lg, tone = HTone.Violet, statusTone = HTone.Success)
}`,
        Decorative: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3),
    verticalAlignment = Alignment.CenterVertically,
) {
    HAvatar(name = "Hana", size = HAvatarSize.Sm)
    HText("Hana", variant = HTextVariant.Label)
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the avatar box.', ko: '아바타 박스에 적용되는 Compose Modifier.' }],
        ['name', 'String?', 'null', { en: 'Full name used to derive up to two uppercase initials via avatarInitials.', ko: 'avatarInitials로 최대 2글자 이니셜을 생성하는 이름.' }],
        ['size', 'HAvatarSize', 'HAvatarSize.Md', { en: 'Diameter preset: Xs, Sm, Md, Lg, or Xl.', ko: '지름 프리셋: Xs, Sm, Md, Lg, Xl.' }],
        ['tone', 'HTone', 'HTone.Neutral', { en: 'Semantic tone for fallback background and initials text.', ko: '폴백 배경과 이니셜 텍스트의 시맨틱 톤.' }],
        ['status', 'HStatusDotState?', 'null', { en: 'Optional bottom-end status indicator mapped to agent/presence states.', ko: '우측 하단에 표시되는 상태 점(Running, Waiting, Done, Failed, Stopped).' }],
        ['statusTone', 'HTone?', 'null', { en: 'Overrides status dot color when status is omitted.', ko: 'status 없이 상태 점 색상만 지정할 때 쓰는 톤.' }],
        ['image', '(@Composable () -> Unit)?', 'null', { en: 'Custom image composable slot (e.g. Coil AsyncImage) clipped to CircleShape.', ko: 'CircleShape로 클리핑되는 커스텀 이미지 슬롯(예: Coil AsyncImage).' }],
        ['fallback', '(@Composable () -> Unit)?', 'null', { en: 'Custom fallback composable rendered before initials or default User icon.', ko: '이니셜이나 기본 User 아이콘보다 우선 표시되는 커스텀 폴백 슬롯.' }],
        ['colorful', 'Boolean', 'true', { en: 'Paints initials with a name-hashed avatar tone (avatar1..avatar8 Bg/Fg). Set false to keep the neutral tone.', ko: '이니셜을 이름 해시로 고른 아바타 톤(avatar1..avatar8 Bg/Fg)으로 칠합니다. false면 중립 톤을 유지합니다.' }],
      ],
      notes: [
        {
          en: 'Fallback priority is image -> fallback -> avatarInitials(name) -> HIconName.User, so broken or missing URLs never render an empty circle.',
          ko: '표시 우선순위는 image -> fallback -> avatarInitials(name) -> HIconName.User 순서이므로 이미지가 없어도 빈 원이 노출되지 않습니다.',
        },
        {
          en: 'Initials tone: without image and fallback, initials use hanaAvatarTone(name) (same hash as the web Avatar, 1..8) so each person keeps one color on every platform. An explicit non-Neutral tone wins, and colorful = false turns it off. Do not reuse an app logo for other entities; let them fall back to initials.',
          ko: '이니셜 톤: image와 fallback이 없으면 이니셜을 hanaAvatarTone(name)(웹 Avatar와 같은 해시, 1..8) 톤으로 칠해 플랫폼마다 같은 사람이 같은 색을 씁니다. Neutral이 아닌 tone을 주면 그 톤이 우선하고, colorful = false로 끕니다. 다른 개체에 앱 로고를 대체로 쓰지 말고 이니셜로 두세요.',
        },
        {
          en: 'Pair with Modifier.semantics(mergeDescendants = true) on the parent row when placing a decorative avatar next to a visible username so TalkBack does not announce the initials separately.',
          ko: '표시된 사용자 이름 옆에 장식용 아바타를 둘 때는 부모 행에 Modifier.semantics(mergeDescendants = true)를 적용해 TalkBack이 이니셜을 중복 낭독하지 않게 합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HAvatar',
      module: 'core',
      preview: `HStack(spacing: 12) {
    HAvatar(name: "Hyeonwoo", size: .md)
    HAvatar(name: "Hana", size: .md, status: .online, tone: .accent)
    HAvatar(size: .md)
}`,
      usage: `import SwiftUI
import HanaUICore

struct ProfileAvatarView: View {
    var body: some View {
        HAvatar(
            url: URL(string: "https://example.com/avatar.png"),
            name: "Hyeonwoo Cho",
            size: .lg,
            status: .online,
            tone: .accent
        )
    }
}`,
      examples: {
        Sizes: `HStack(spacing: 12) {
    ForEach(HAvatarSize.allCases, id: \\.self) { size in
        HAvatar(name: "Hana", size: size)
    }
}`,
        Fallback: `HStack(spacing: 12) {
    HAvatar(name: "Hyeonwoo Cho", tone: .accent)
    HAvatar(name: "Kim", tone: .info)
    HAvatar(fallbackIcon: .robot, tone: .violet)
    HAvatar()
}`,
        Shape: `HStack(spacing: 12) {
    HAvatar(name: "Hana", size: .lg, status: .online)
    HAvatar(name: "Alex", size: .lg, status: .busy)
    HAvatar(name: "Mina", size: .lg, status: .away)
    HAvatar(name: "Off", size: .lg, status: .offline)
}`,
        Decorative: `HStack(spacing: 8) {
    HAvatar(name: "Hana", size: .sm)
        .accessibilityHidden(true)
    HText("Hana", style: .label)
}`,
      },
      props: [
        ['url', 'URL?', 'nil', { en: 'Remote image URL loaded via SwiftUI AsyncImage with automatic fallback.', ko: 'SwiftUI AsyncImage로 불러오는 원격 이미지 URL(실패 시 자동 폴백).' }],
        ['name', 'String?', 'nil', { en: 'Full name used for two-letter initials and VoiceOver accessibilityLabel.', ko: '두 글자 이니셜과 VoiceOver accessibilityLabel에 쓰이는 이름.' }],
        ['fallbackIcon', 'HIconName', '.user', { en: 'Icon rendered when both url and name are nil.', ko: 'url과 name이 모두 없을 때 표시되는 폴백 아이콘.' }],
        ['size', 'HAvatarSize', '.md', { en: 'Diameter preset: .xs (24pt), .sm (32pt), .md (40pt), .lg (52pt), .xl (64pt).', ko: '지름 프리셋: .xs(24pt), .sm(32pt), .md(40pt), .lg(52pt), .xl(64pt).' }],
        ['status', 'HAvatarStatus?', 'nil', { en: 'Optional presence ring at bottomTrailing: .online, .busy, .away, or .offline.', ko: '우측 하단 상태 점: .online, .busy, .away, .offline.' }],
        ['tone', 'HTone', '.neutral', { en: 'Semantic tone for fallback circle fill and initials foreground.', ko: '폴백 원 배경과 이니셜 전경색 시맨틱 톤.' }],
        ['colorful', 'Bool', 'true', { en: 'Paints initials with a name-hashed avatar tone (avatar1..avatar8 Bg/Fg). Set false to keep the neutral tone.', ko: '이니셜을 이름 해시로 고른 아바타 톤(avatar1..avatar8 Bg/Fg)으로 칠합니다. false면 중립 톤을 유지합니다.' }],
      ],
      notes: [
        {
          en: 'Initials tone: without a url image, initials use hanaAvatarTone(name) (same hash as the web Avatar, 1...8) so each person keeps one color on every platform. An explicit non-neutral tone wins, and colorful: false turns it off. Do not reuse an app logo for other entities; let them fall back to initials.',
          ko: '이니셜 톤: url 이미지가 없으면 이니셜을 hanaAvatarTone(name)(웹 Avatar와 같은 해시, 1...8) 톤으로 칠해 플랫폼마다 같은 사람이 같은 색을 씁니다. .neutral이 아닌 tone을 주면 그 톤이 우선하고, colorful: false로 끕니다. 다른 개체에 앱 로고를 대체로 쓰지 말고 이니셜로 두세요.',
        },
        {
          en: 'Combines child elements with .accessibilityElement(children: .ignore) and reads name ?? "Avatar" in VoiceOver; add .accessibilityHidden(true) when rendered beside an explicit name label.',
          ko: '.accessibilityElement(children: .ignore)로 내부 요소를 합쳐 VoiceOver에서 name ?? "Avatar"로 읽으며, 옆에 이름이 이미 있을 때는 .accessibilityHidden(true)를 붙입니다.',
        },
        {
          en: 'Status dots automatically draw a 2pt theme.color.surface cutout ring so presence indicators remain legible on both Light and Dark surfaces across iOS and macOS.',
          ko: '상태 점은 2pt 두께의 theme.color.surface 테두리를 자동으로 그려 iOS와 macOS 라이트·다크 표면 모두에서 선명하게 구분됩니다.',
        },
      ],
    },
  },

  badge: {
    compose: {
      symbol: 'HBadge',
      module: 'core',
      preview: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalAlignment = Alignment.CenterVertically,
) {
    HBadge(count = 3)
    HBadge(count = 128, max = 99)
    HBadge(dot = true, tone = HTone.Accent)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun UnreadCounter(unread: Int) {
    HBadge(count = unread, max = 99, tone = HTone.Danger)
}`,
      examples: {
        Count: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HBadge(count = 0, showZero = true)
    HBadge(count = 5)
    HBadge(count = 42)
    HBadge(count = 120, max = 99)
}`,
        'Tones And Sizes': `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3),
    verticalAlignment = Alignment.CenterVertically,
) {
    HBadge(count = 4, tone = HTone.Danger)
    HBadge(count = 4, tone = HTone.Accent)
    HBadge(count = 4, tone = HTone.Neutral)
    HBadge(dot = true, tone = HTone.Danger)
    HBadge(dot = true, tone = HTone.Success)
}`,
        Anchor: `Box {
    HIconButton(icon = HIconName.Bell, contentDescription = "Notifications", onClick = {})
    HBadge(
        count = 7,
        modifier = Modifier.align(Alignment.TopEnd),
    )
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the badge pill or dot.', ko: '배지 알약 또는 점에 적용되는 Modifier.' }],
        ['count', 'Int?', 'null', { en: 'Numeric count formatted with formatBadgeCount; hidden when <= 0 unless showZero is true.', ko: 'formatBadgeCount로 포맷되는 숫자. showZero가 false면 0 이하는 숨깁니다.' }],
        ['max', 'Int', '99', { en: 'Upper cap before displaying "$max+" (e.g. "99+").', ko: '"99+" 형태로 축약하기 전 최댓값.' }],
        ['dot', 'Boolean', 'false', { en: 'Render a compact dot indicator when count is absent or hidden.', ko: '숫자가 없을 때 작은 점 표시기로 렌더링합니다.' }],
        ['showZero', 'Boolean', 'false', { en: 'Keep the badge visible when count is 0.', ko: 'count가 0이어도 배지를 표시합니다.' }],
        ['tone', 'HTone', 'HTone.Danger', { en: 'Semantic solid fill and onSolid text color token.', ko: '배경 solid 및 전경 onSolid 시맨틱 톤.' }],
      ],
      notes: [
        {
          en: 'Counts render with tabularNums = true (tnum) so live unread counters in HTabBar, HSidebar, and HIconButton never shift horizontally.',
          ko: '숫자 카운트는 tabularNums = true(tnum)로 그려 HTabBar, HSidebar, HIconButton의 실시간 미확인 수가 흔들리지 않습니다.',
        },
        {
          en: 'For anchored icons, HIconButton also exposes built-in badgeCount and badgeDot parameters so TalkBack merges the badge count into the button description.',
          ko: '아이콘 위에 올릴 때는 HIconButton의 내장 badgeCount·badgeDot 매개변수를 함께 쓰면 TalkBack 설명에 개수가 자연스럽게 통합됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HBadge, .hanaBadge(...)',
      module: 'core',
      preview: `HStack(spacing: 12) {
    HBadge(count: 3)
    HBadge(count: 128, max: 99)
    HBadge(dot: true, tone: .accent)
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct NotificationBellView: View {
    let unreadCount: Int

    var body: some View {
        HIconButton(icon: .bell, label: "Notifications") {}
            .hanaBadge(count: unreadCount, tone: .danger, size: .sm)
    }
}`,
      examples: {
        Count: `HStack(spacing: 10) {
    HBadge(count: 0, showZero: true)
    HBadge(count: 5)
    HBadge(count: 42)
    HBadge(count: 120, max: 99)
}`,
        'Tones And Sizes': `HStack(spacing: 10) {
    HBadge(count: 4, tone: .danger, size: .sm)
    HBadge(count: 4, tone: .accent, size: .md)
    HBadge(count: 4, tone: .neutral, size: .md)
    HBadge(dot: true, tone: .danger, size: .sm)
}`,
        Anchor: `HIconButton(icon: .bell, label: "Notifications") {}
    .hanaBadge(count: 7, tone: .danger, size: .sm)`,
      },
      props: [
        ['count', 'Int?', 'nil', { en: 'Numeric count; hidden when nil or <= 0 unless showZero is true.', ko: '표시할 숫자. nil이거나 showZero가 false일 때 0 이하면 숨깁니다.' }],
        ['max', 'Int', '99', { en: 'Maximum displayed number before showing "\\(max)+".', ko: '"99+"로 표시하기 전 최대 숫자.' }],
        ['dot', 'Bool', 'false', { en: 'Render a small indicator dot instead of text.', ko: '숫자 대신 작은 점으로 표시합니다.' }],
        ['showZero', 'Bool', 'false', { en: 'Show "0" instead of hiding when count is 0.', ko: 'count가 0일 때도 숨기지 않고 "0"을 표시합니다.' }],
        ['tone', 'HBadgeTone', '.danger', { en: 'Color tone: .danger, .accent, or .neutral.', ko: '배지 색상 톤: .danger, .accent, .neutral.' }],
        ['size', 'HBadgeSize', '.md', { en: 'Height preset: .sm (16pt pill / 7pt dot) or .md (20pt pill / 9pt dot).', ko: '크기 프리셋: .sm(16pt/7pt) 또는 .md(20pt/9pt).' }],
        ['label', 'String?', 'nil', { en: 'Custom VoiceOver accessibilityLabel (recommended for dot-only badges).', ko: '커스텀 VoiceOver accessibilityLabel(점 전용 배지에 권장).' }],
      ],
      notes: [
        {
          en: 'Dot-only badges without an explicit label are automatically marked .accessibilityHidden(true) so VoiceOver does not speak empty elements; pass label when the dot conveys unread status.',
          ko: 'label 없는 점 전용 배지는 자동으로 .accessibilityHidden(true) 처리되어 VoiceOver가 빈 요소를 읽지 않으며, 미확인 의미가 있으면 label을 전달합니다.',
        },
        {
          en: 'Use the .hanaBadge(...) View extension to anchor a badge to the topTrailing corner of any icon, avatar, or tab item across iOS and macOS.',
          ko: '.hanaBadge(...) View 확장을 쓰면 iOS·macOS의 모든 아이콘, 아바타, 탭 항목 우측 상단에 배지를 손쉽게 고정할 수 있습니다.',
        },
      ],
    },
  },

  'brand-icon': {
    compose: {
      symbol: 'HBrandIcon, HBrandIconName, HBrandCategory',
      module: 'brand-icons',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HBrandIcon(HBrandIconName.Claude, size = HIconSize.Lg)
    HBrandIcon(HBrandIconName.Openai, size = HIconSize.Lg)
    HBrandIcon(HBrandIconName.Gemini, size = HIconSize.Lg)
    HBrandIcon(HBrandIconName.Github, size = HIconSize.Lg)
}`,
      usage: `import com.dokdo2013.hana.ui.icons.HIconSize
import com.dokdo2013.hana.ui.icons.brand.*

@Composable
fun ProviderMark(query: String) {
    val brand = resolveBrandIcon(query) ?: HBrandIconName.Hana
    HBrandIcon(
        name = brand,
        size = HIconSize.Md,
        color = true,
        contentDescription = brand.title,
    )
}`,
      examples: {
        'All marks': `val sample = remember { HBrandIconName.entries.take(24) }
FlowRow(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
) {
    sample.forEach { brand ->
        HBrandIcon(brand, size = HIconSize.Lg, contentDescription = brand.title)
    }
}`,
        'By category': `val aiBrands = remember {
    HBrandIconName.entries.filter { it.category == HBrandCategory.Ai }.take(10)
}
Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    aiBrands.forEach { brand ->
        HBrandIcon(brand, size = HIconSize.Md, contentDescription = brand.title)
    }
}`,
        'Our providers': `val providers = listOf(
    HBrandIconName.Anthropic,
    HBrandIconName.Openai,
    HBrandIconName.Google,
    HBrandIconName.Deepseek,
    HBrandIconName.Xai,
)
Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    providers.forEach { HBrandIcon(it, size = HIconSize.Lg, contentDescription = it.title) }
}`,
        Variants: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HBrandIcon(HBrandIconName.Claude, size = HIconSize.Lg, color = true)
    HBrandIcon(HBrandIconName.Claude, size = HIconSize.Lg, color = false)
    HBrandIcon(
        name = HBrandIconName.Claude,
        size = HIconSize.Lg,
        color = false,
        tint = HanaTheme.color.accent,
    )
}`,
        'On dark surface': `Row(
    modifier = Modifier
        .clip(RoundedCornerShape(HanaTheme.radius.md))
        .background(HanaTheme.color.surfaceInverse)
        .padding(HanaTheme.space.s4),
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
) {
    HBrandIcon(HBrandIconName.Openai, size = HIconSize.Lg, color = false, tint = HanaTheme.color.textInverse)
    HBrandIcon(HBrandIconName.Github, size = HIconSize.Lg, color = false, tint = HanaTheme.color.textInverse)
    HBrandIcon(HBrandIconName.Apple, size = HIconSize.Lg, color = false, tint = HanaTheme.color.textInverse)
}`,
        'With a label': `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2),
    verticalAlignment = Alignment.CenterVertically,
) {
    HBrandIcon(HBrandIconName.Kakaotalk, size = HIconSize.Sm)
    HText("KakaoTalk", variant = HTextVariant.Label)
}`,
      },
      props: [
        ['name', 'HBrandIconName', '', { en: 'Generated enum covering 600 brand marks (resolveBrandIcon supports Korean/English aliases).', ko: '600개 브랜드 마크가 포함된 생성 enum(resolveBrandIcon으로 한·영 별칭 해석 지원).' }],
        ['size', 'Dp | HIconSize', 'HIconSize.Md.dp', { en: 'Square size in Dp or HIconSize preset (Sm 16dp, Md 20dp, Lg 24dp).', ko: 'Dp 또는 HIconSize 프리셋(Sm 16dp, Md 20dp, Lg 24dp) 정사각형 크기.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the vector Image.', ko: '벡터 Image에 적용되는 Compose Modifier.' }],
        ['color', 'Boolean', 'true', { en: 'Use multi-color brand vector when available; falls back to monochrome tinted asset.', ko: '컬러 자산이 있으면 멀티컬러 벡터를 쓰고, 없으면 단색 틴트 자산으로 폴백합니다.' }],
        ['tint', 'Color', 'LocalHanaContentColor.current', { en: 'ColorFilter tint applied in monochrome mode (color = false or mono-only brands).', ko: '단색 모드(color = false 또는 단색 전용 브랜드)에서 적용되는 ColorFilter 틴트.' }],
        ['contentDescription', 'String?', 'null', { en: 'TalkBack label; keep null when paired with visible brand text.', ko: 'TalkBack 설명. 옆에 브랜드 텍스트가 보이면 null로 둡니다.' }],
      ],
      notes: [
        {
          en: 'All 600 marks are compiled as Android VectorDrawables in hana-ui-brand-icons with zero runtime SVG parsing and crisp rendering at any DPI.',
          ko: '600개 마크 전체가 hana-ui-brand-icons의 Android VectorDrawable로 컴파일되어 런타임 SVG 파싱 없이 모든 DPI에서 선명하게 렌더링됩니다.',
        },
        {
          en: 'resolveBrandIcon(query) matches lowercase English names and Korean aliases (such as "배달의민족" -> Baemin, "당근마켓" -> Daangn) for model selectors and merchant rows.',
          ko: 'resolveBrandIcon(query)는 영문명과 한국어 별칭("배달의민족" -> Baemin, "당근마켓" -> Daangn 등)을 해석해 모델 선택기나 가맹점 행에 바로 쓸 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HBrandIcon, HBrandIconName, HBrandCategory',
      module: 'brand-icons',
      preview: `HStack(spacing: 12) {
    HBrandIcon(.claude, size: .lg)
    HBrandIcon(.openai, size: .lg)
    HBrandIcon(.gemini, size: .lg)
    HBrandIcon(.github, size: .lg)
}`,
      usage: `import SwiftUI
import HanaUIBrandIcons
import HanaUIIcons

struct ProviderMarkView: View {
    let query: String

    var body: some View {
        if let icon = HBrandIcon(resolving: query, size: .md, color: true) {
            icon
        } else {
            HBrandIcon(.hana, size: .md)
        }
    }
}`,
      examples: {
        'All marks': `LazyVGrid(columns: Array(repeating: GridItem(.adaptive(minimum: 32)), count: 6), spacing: 12) {
    ForEach(Array(HBrandIconName.allCases.prefix(24)), id: \\.self) { brand in
        HBrandIcon(brand, size: .lg, accessibilityLabel: brand.title)
    }
}`,
        'By category': `let aiBrands = HBrandIconName.allCases.filter { $0.category == .ai }.prefix(10)

HStack(spacing: 10) {
    ForEach(Array(aiBrands), id: \\.self) { brand in
        HBrandIcon(brand, size: .md, accessibilityLabel: brand.title)
    }
}`,
        'Our providers': `HStack(spacing: 12) {
    HBrandIcon(.anthropic, size: .lg)
    HBrandIcon(.openai, size: .lg)
    HBrandIcon(.google, size: .lg)
    HBrandIcon(.deepseek, size: .lg)
    HBrandIcon(.xai, size: .lg)
}`,
        Variants: `HStack(spacing: 12) {
    HBrandIcon(.claude, size: .lg, color: true)
    HBrandIcon(.claude, size: .lg, color: false)
    HBrandIcon(.claude, size: .lg, color: false, tint: .accentColor)
}`,
        'On dark surface': `HStack(spacing: 12) {
    HBrandIcon(.openai, size: .lg, color: false, tint: .white)
    HBrandIcon(.github, size: .lg, color: false, tint: .white)
    HBrandIcon(.apple, size: .lg, color: false, tint: .white)
}
.padding(12)
.background(Color.black, in: RoundedRectangle(cornerRadius: 10))`,
        'With a label': `HStack(spacing: 6) {
    HBrandIcon(.kakaotalk, size: .sm)
    HText("KakaoTalk", style: .label)
}`,
      },
      props: [
        ['name', 'HBrandIconName', '', { en: 'Generated brand mark enum case (600 brands).', ko: '600개 브랜드 마크가 생성된 enum 케이스.' }],
        ['resolving', 'String', '', { en: 'Failable initializer HBrandIcon(resolving:) matching English or Korean aliases via HBrandIconName.resolve.', ko: 'HBrandIconName.resolve로 한·영 별칭을 해석하는 실패 가능 이니셜라이저.' }],
        ['size', 'HIconSize', '.md', { en: 'Square dimension preset: .sm, .md, .lg, or .custom(CGFloat).', ko: '정사각형 크기 프리셋: .sm, .md, .lg, .custom(CGFloat).' }],
        ['color', 'Bool', 'true', { en: 'Render original multi-color SVG asset when available (dark-mode variants resolve automatically).', ko: '가능하면 원본 멀티컬러 SVG 자산을 렌더링합니다(다크 모드 변형 자동 해석).' }],
        ['tint', 'Color?', 'nil', { en: 'Foreground tint applied when rendering monochrome template assets.', ko: '단색 템플릿 자산 렌더링 시 적용되는 전경 틴트 색상.' }],
        ['accessibilityLabel', 'String?', 'nil', { en: 'VoiceOver label; hidden from VoiceOver when nil for decorative marks.', ko: 'VoiceOver 레이블. nil이면 장식용으로 숨깁니다.' }],
      ],
      notes: [
        {
          en: 'Brand SVGs are bundled in BrandIcons.xcassets inside HanaUIBrandIcons with automatic Dark Mode color variants (e.g. dark-surface marks adapt automatically in SwiftUI).',
          ko: '브랜드 SVG는 HanaUIBrandIcons의 BrandIcons.xcassets에 번들되며 다크 모드 컬러 변형이 SwiftUI 환경에 맞춰 자동 전환됩니다.',
        },
        {
          en: 'Leaving accessibilityLabel nil sets .accessibilityHidden(true) so inline marks next to provider names do not create redundant VoiceOver stops on iOS or macOS.',
          ko: 'accessibilityLabel을 nil로 두면 .accessibilityHidden(true)가 적용되어 iOS·macOS에서 공급자 이름 옆 마크를 VoiceOver가 중복 읽지 않습니다.',
        },
      ],
    },
  },

  card: {
    compose: {
      symbol: 'HCard',
      module: 'core',
      preview: `HCard(
    title = "Monthly usage",
    subtitle = "Updated 5 minutes ago",
) {
    HText("1,240 requests completed today.", variant = HTextVariant.Body)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun SummaryCard(onOpen: () -> Unit) {
    HCard(
        title = "Deployment",
        subtitle = "hana-portal v2.4",
        trailing = { HTag("Healthy", tone = HTone.Success) },
        footer = {
            HButton("View logs", variant = HButtonVariant.Ghost, size = HanaControlSize.Sm, onClick = onOpen)
        },
    ) {
        HText("All 3 instances are serving traffic with 99.98% uptime.")
    }
}`,
      examples: {
        Variants: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HCard(variant = HCardVariant.Default, title = "Default") {
        HText("Surface fill with subtle 1dp border.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
    }
    HCard(variant = HCardVariant.Subtle, title = "Subtle") {
        HText("Secondary surface fill without border.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
    }
    HCard(variant = HCardVariant.Outlined, title = "Outlined") {
        HText("Transparent fill with strong border.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
    }
}`,
        'Header and Footer': `HCard(
    title = "API key",
    subtitle = "Scoped to read-only metrics",
    trailing = { HTag("Active", tone = HTone.Success) },
    footer = {
        Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
            HButton("Rotate", variant = HButtonVariant.Secondary, size = HanaControlSize.Sm, onClick = {})
            HButton("Revoke", variant = HButtonVariant.Ghost, tone = HButtonTone.Danger, size = HanaControlSize.Sm, onClick = {})
        }
    },
) {
    HText("hn_live_8f21...9c4a", variant = HTextVariant.Code)
}`,
        Size: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HCard(padding = HCardPadding.Sm) { HText("Small padding (s4)") }
    HCard(padding = HCardPadding.Md) { HText("Medium padding (s6)") }
    HCard(padding = HCardPadding.Lg) { HText("Large padding (s8)") }
}`,
        'Link Card': `HCard(
    title = "Release notes",
    subtitle = "See what changed in v0.4.0",
    trailing = { HIcon(HIconName.ArrowUpRight, size = HIconSize.Sm) },
    onClick = { /* navigate */ },
) {
    HText("Native Compose and SwiftUI kits now share all semantic tokens.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
}`,
        'List Card': `HCard(padding = HCardPadding.None) {
    HListRow(title = "Notifications", meta = "On", chevron = true, onClick = {})
    HDivider(inset = true)
    HListRow(title = "Security", description = "Passkey enabled", chevron = true, onClick = {})
}`,
        Clickable: `var clicks by remember { mutableStateOf(0) }

HCard(
    title = "Interactive card",
    subtitle = "Tapped $clicks times",
    onClick = { clicks++ },
    onLongPress = { clicks = 0 },
) {
    HText("Tap to increment, long press to reset.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the card container.', ko: '카드 컨테이너에 적용되는 Compose Modifier.' }],
        ['variant', 'HCardVariant', 'HCardVariant.Default', { en: 'Visual surface style: Default, Subtle, or Outlined.', ko: '표면 스타일: Default, Subtle, Outlined.' }],
        ['padding', 'HCardPadding', 'HCardPadding.Md', { en: 'Inner padding preset: None, Sm, Md, or Lg.', ko: '내부 여백 프리셋: None, Sm, Md, Lg.' }],
        ['title', 'String?', 'null', { en: 'Optional card header title rendered with Headline typography.', ko: 'Headline 타이포그래피로 표시되는 선택 헤더 제목.' }],
        ['subtitle', 'String?', 'null', { en: 'Optional caption line rendered below title.', ko: '제목 아래에 표시되는 보조 설명.' }],
        ['header', '(@Composable () -> Unit)?', 'null', { en: 'Custom header slot overriding title/subtitle/trailing.', ko: 'title·subtitle·trailing을 대체하는 커스텀 헤더 슬롯.' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Trailing slot aligned to the end of the default header row.', ko: '기본 헤더 행 끝에 정렬되는 우측 슬롯.' }],
        ['footer', '(@Composable () -> Unit)?', 'null', { en: 'Optional footer slot separated by an HDivider.', ko: 'HDivider 아래에 배치되는 선택 푸터 슬롯.' }],
        ['enabled', 'Boolean', 'true', { en: 'Controls interactive state and dims the card to 50% alpha when false.', ko: '상호작용 가능 여부. false면 50% 투명도로 흐려집니다.' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Makes the entire card clickable with Role.Button semantics.', ko: '카드 전체를 Role.Button 시맨틱으로 클릭 가능하게 만듭니다.' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Optional long-press callback with haptic feedback.', ko: '햅틱 피드백을 동반하는 길게 누르기 콜백.' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Body content stacked vertically with space.s4 spacing.', ko: 'space.s4 간격으로 수직 배치되는 카드 본문.' }],
      ],
      notes: [
        {
          en: 'Passing onClick or onLongPress attaches hanaClickable with Role.Button so TalkBack announces the card as a single interactive target.',
          ko: 'onClick 또는 onLongPress를 주면 Role.Button이 포함된 hanaClickable이 적용되어 TalkBack이 카드를 하나의 상호작용 대상으로 안내합니다.',
        },
        {
          en: 'Use HCardPadding.None when hosting HListRow items with inset HDivider lines so rows span cleanly edge to edge inside the radius.lg clip.',
          ko: 'HListRow와 inset HDivider를 담을 때는 HCardPadding.None을 쓰면 radius.lg 클리핑 안에서 행이 가장자리까지 깔끔하게 맞습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HCard',
      module: 'core',
      preview: `HCard(
    title: "Monthly usage",
    subtitle: "Updated 5 minutes ago"
) {
    HText("1,240 requests completed today.", style: .body)
}`,
      usage: `import SwiftUI
import HanaUICore

struct SummaryCardView: View {
    var body: some View {
        HCard(
            title: "Deployment",
            subtitle: "hana-portal v2.4",
            trailing: AnyView(HTag("Healthy", tone: .success)),
            footer: AnyView(
                HButton("View logs", variant: .ghost, size: .sm) {}
            )
        ) {
            HText("All 3 instances are serving traffic with 99.98% uptime.")
        }
    }
}`,
      examples: {
        Variants: `VStack(spacing: 12) {
    HCard(variant: .default, title: "Default") {
        HText("Surface fill with subtle 1px border.", style: .callout, tone: .secondary)
    }
    HCard(variant: .subtle, title: "Subtle") {
        HText("Secondary surface fill without border.", style: .callout, tone: .secondary)
    }
    HCard(variant: .outlined, title: "Outlined") {
        HText("Transparent fill with strong border.", style: .callout, tone: .secondary)
    }
}`,
        'Header and Footer': `HCard(
    title: "API key",
    subtitle: "Scoped to read-only metrics",
    trailing: AnyView(HTag("Active", tone: .success)),
    footer: AnyView(
        HStack(spacing: 8) {
            HButton("Rotate", variant: .secondary, size: .sm) {}
            HButton("Revoke", variant: .ghost, tone: .danger, size: .sm) {}
        }
    )
) {
    HText("hn_live_8f21...9c4a", style: .code)
}`,
        Size: `VStack(spacing: 12) {
    HCard(padding: .none) { HText("Zero body padding").padding(12) }
    HCard(padding: .sm) { HText("Small padding (s4)") }
    HCard(padding: .md) { HText("Medium padding (s6)") }
}`,
        'Link Card': `HCard(
    title: "Release notes",
    subtitle: "See what changed in v0.4.0",
    trailing: AnyView(HIcon(.arrowUpRight, size: .sm)),
    onTap: { /* navigate */ }
) {
    HText("Native Compose and SwiftUI kits now share all semantic tokens.", style: .callout, tone: .secondary)
}`,
        'List Card': `HCard(padding: .none) {
    HListRow(title: "Notifications", icon: .bell, trailingText: "On", showChevron: true, onTap: {})
    HDivider(inset: 16)
    HListRow(title: "Security", description: "Passkey enabled", icon: .lock, showChevron: true, onTap: {})
}`,
        Clickable: `@State private var clicks = 0

HCard(
    title: "Interactive card",
    subtitle: "Tapped \\(clicks) times",
    onTap: { clicks += 1 },
    onLongPress: { clicks = 0 }
) {
    HText("Tap to increment, long press to reset.", style: .callout, tone: .secondary)
}`,
      },
      props: [
        ['variant', 'HCardVariant', '.default', { en: 'Surface style: .default, .subtle, or .outlined.', ko: '표면 스타일: .default, .subtle, .outlined.' }],
        ['padding', 'HCardPadding', '.md', { en: 'Body padding preset: .none, .sm (s4), or .md (s6).', ko: '본문 여백 프리셋: .none, .sm(s4), .md(s6).' }],
        ['title', 'String?', 'nil', { en: 'Optional card title in Headline typography.', ko: 'Headline 타이포그래피로 표시되는 선택 카드 제목.' }],
        ['subtitle', 'String?', 'nil', { en: 'Optional callout subtitle rendered under title.', ko: '제목 아래 표시되는 Callout 보조 설명.' }],
        ['trailing', 'AnyView?', 'nil', { en: 'Optional trailing header view (tag, icon, or button).', ko: '헤더 우측에 배치되는 선택 뷰(태그, 아이콘, 버튼).' }],
        ['footer', 'AnyView?', 'nil', { en: 'Optional footer view separated by an HDivider.', ko: 'HDivider 아래에 배치되는 선택 푸터 뷰.' }],
        ['onTap', '(() -> Void)?', 'nil', { en: 'Wraps the card in a pressable Button with subtle scale animation and light haptics.', ko: '살짝 눌리는 스케일 애니메이션과 light 햅틱이 있는 클릭 가능 Button으로 감쌉니다.' }],
        ['onLongPress', '(() -> Void)?', 'nil', { en: 'Optional long-press action attached via .hanaLongPress.', ko: '.hanaLongPress로 연결되는 길게 누르기 액션.' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Main card body content.', ko: '카드 본문 콘텐츠.' }],
      ],
      notes: [
        {
          en: 'On macOS and iPadOS pointer devices, pressable cards highlight their border to borderStrong on hover and animate press scale using theme.motion.scalePressed unless Reduce Motion is enabled.',
          ko: 'macOS와 iPadOS 포인터 환경에서 클릭 가능한 카드는 호버 시 테두리를 borderStrong으로 강조하며, 동작 줄이기가 꺼져 있으면 theme.motion.scalePressed로 눌림 효과를 줍니다.',
        },
        {
          en: 'On iOS, tapping an interactive HCard triggers HanaHaptics.light() and uses continuous corner rounding (style: .continuous) matching native Apple hardware curves.',
          ko: 'iOS에서 클릭 가능한 HCard를 탭하면 HanaHaptics.light() 햅틱이 발생하며 Apple 기기 곡률에 맞춘 continuous 모서리 라운딩을 적용합니다.',
        },
      ],
    },
  },

  collapsible: {
    compose: {
      symbol: 'HCollapsible',
      module: 'core',
      preview: `HCollapsible(title = "Advanced options") {
    HText(
        text = "Configure webhook retries and timeout thresholds.",
        variant = HTextVariant.Callout,
        tone = HTextTone.Secondary,
    )
}`,
      usage: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*

@Composable
fun AdvancedSection() {
    var open by remember { mutableStateOf(false) }

    HCollapsible(
        title = "Advanced options",
        open = open,
        onOpenChange = { open = it },
        leading = { HIcon(HIconName.Sliders, size = HIconSize.Sm) },
        trailing = { HTag("3 settings", tone = HTone.Neutral) },
    ) {
        HText("Retry limit: 3 · Timeout: 15s", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
    }
}`,
      examples: {
        'Free Header': `HCollapsible(
    title = "Build logs",
    leading = { HStatusDot(state = HStatusDotState.Done) },
    trailing = { HText("14 lines", variant = HTextVariant.Caption, tone = HTextTone.Tertiary) },
) {
    HText("Gradle assembleRelease finished in 42s.", variant = HTextVariant.Code)
}`,
        Controlled: `var open by remember { mutableStateOf(true) }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HButton(if (open) "Collapse" else "Expand", variant = HButtonVariant.Secondary, size = HanaControlSize.Sm, onClick = { open = !open })
    HCollapsible(
        title = "Details",
        open = open,
        onOpenChange = { open = it },
    ) {
        HText("Controlled externally via open and onOpenChange.", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
    }
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Header title text displayed in Label typography.', ko: 'Label 타이포그래피로 표시되는 헤더 제목.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the collapsible column.', ko: '접힘 컨테이너에 적용되는 Compose Modifier.' }],
        ['open', 'Boolean?', 'null', { en: 'Controlled open state; leave null to manage state internally.', ko: '제어형 펼침 상태. null이면 내부 상태를 사용합니다.' }],
        ['defaultOpen', 'Boolean', 'false', { en: 'Initial state in uncontrolled mode.', ko: '비제어형 모드에서 초기 펼침 여부.' }],
        ['onOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Callback invoked with the next open state on toggle.', ko: '토글 시 다음 펼침 상태를 전달하는 콜백.' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Optional leading slot (icon or status dot) before title.', ko: '제목 앞에 배치되는 선택 슬롯(아이콘, 상태 점 등).' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Optional trailing metadata slot placed before the chevron.', ko: '쉐브론 앞에 배치되는 선택 메타데이터 슬롯.' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Collapsible body animated with AnimatedVisibility.', ko: 'AnimatedVisibility로 부드럽게 여닫히는 본문 슬롯.' }],
      ],
      notes: [
        {
          en: 'The toggle row uses hanaClickable(role = Role.Button) and flips the trailing chevron between ChevronDown and ChevronUp.',
          ko: '토글 행은 hanaClickable(role = Role.Button)을 쓰며 상태에 따라 우측 쉐브론을 ChevronDown과 ChevronUp으로 전환합니다.',
        },
        {
          en: 'Choose HCollapsible when you need a single disclosure with custom leading/trailing metadata; use HAccordion for stacked sibling panels.',
          ko: 'leading·trailing 메타데이터가 붙은 단일 펼침 섹션에는 HCollapsible을, 여러 형제 패널을 나란히 둘 때는 HAccordion을 씁니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HCollapsible',
      module: 'core',
      preview: `HCollapsible(defaultOpen: false) { isOpen in
    HStack {
        HText("Advanced options", style: .label)
        Spacer()
        HIcon(isOpen ? .chevronUp : .chevronDown, size: .sm)
    }
    .padding(.vertical, 8)
} content: {
    HText("Configure webhook retries and timeout thresholds.", style: .callout, tone: .secondary)
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct AdvancedSectionView: View {
    @State private var isOpen = false

    var body: some View {
        HCollapsible(isOpen: $isOpen) { open in
            HStack(spacing: 8) {
                HIcon(.sliders, size: .sm)
                HText("Advanced options", style: .label)
                Spacer()
                HTag("3 settings")
                HIcon(open ? .chevronUp : .chevronDown, size: .sm)
            }
            .padding(.vertical, 8)
        } content: {
            HText("Retry limit: 3 · Timeout: 15s", style: .callout, tone: .secondary)
                .padding(.bottom, 8)
        }
    }
}`,
      examples: {
        'Free Header': `HCollapsible(defaultOpen: false) { open in
    HStack(spacing: 8) {
        HStatusDot(tone: .success)
        HText("Build logs", style: .label)
        Spacer()
        HText("14 lines", style: .caption, tone: .tertiary)
        HIcon(.chevronDown, size: .sm)
            .rotationEffect(.degrees(open ? 180 : 0))
    }
    .padding(.vertical, 8)
} content: {
    HText("xcodebuild archive succeeded in 38s.", style: .code)
}`,
        Controlled: `@State private var isOpen = true

VStack(alignment: .leading, spacing: 8) {
    HButton(isOpen ? "Collapse" : "Expand", variant: .secondary, size: .sm) {
        isOpen.toggle()
    }
    HCollapsible(isOpen: $isOpen) { open in
        HStack {
            HText("Details", style: .label)
            Spacer()
            HIcon(open ? .chevronUp : .chevronDown, size: .sm)
        }
        .padding(.vertical, 8)
    } content: {
        HText("Controlled externally via isOpen binding.", style: .callout, tone: .secondary)
    }
}`,
      },
      props: [
        ['isOpen', 'Binding<Bool>', '', { en: 'Two-way binding for controlled open/closed state.', ko: '제어형 열림·닫힘 상태 바인딩.' }],
        ['defaultOpen', 'Bool', 'false', { en: 'Initial state when using the uncontrolled initializer.', ko: '비제어형 이니셜라이저의 초기 펼침 여부.' }],
        ['header', '@ViewBuilder (Bool) -> Header', '', { en: 'Custom header builder receiving the current open Bool for rotating chevrons or swapping labels.', ko: '현재 열림 Bool을 받아 쉐브론 회전이나 레이블 전환을 그리는 커스텀 헤더 빌더.' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Body view shown while open with an opacity + top-edge transition.', ko: '펼쳐졌을 때 opacity + top-edge 전환으로 표시되는 본문.' }],
      ],
      notes: [
        {
          en: 'Because header is a @ViewBuilder closure receiving the current open state, you can compose arbitrary status dots, badges, and Dynamic Type labels without wrapping another Button.',
          ko: 'header가 현재 열림 상태를 받는 @ViewBuilder 클로저이므로 별도 Button 중첩 없이 상태 점, 배지, Dynamic Type 레이블을 자유롭게 배치할 수 있습니다.',
        },
        {
          en: 'Toggles emit HanaHaptics.selection() on iOS and automatically disable animation when Reduce Motion is active.',
          ko: '토글 시 iOS에서 HanaHaptics.selection()을 실행하며 동작 줄이기 활성화 시 애니메이션을 자동으로 끕니다.',
        },
      ],
    },
  },

  'description-list': {
    compose: {
      symbol: 'HDescriptionList, HDescriptionItem',
      module: 'core',
      preview: `HDescriptionList(
    items = listOf(
        HDescriptionItem("Region", "ap-northeast-2"),
        HDescriptionItem("Runtime", "Jetpack Compose"),
        HDescriptionItem("Status", content = { HTag("Healthy", tone = HTone.Success) }),
    ),
)`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun ServerMetadata() {
    HDescriptionList(
        items = listOf(
            HDescriptionItem("Host", "hana-prod-01"),
            HDescriptionItem("Version", "0.4.0"),
            HDescriptionItem("Health", content = { HStatusDot(state = HStatusDotState.Done, label = "Running") }),
        ),
        stacked = false,
        dividers = true,
    )
}`,
      examples: {
        'Label Width': `HDescriptionList(
    items = listOf(
        HDescriptionItem("Plan", "Team Pro"),
        HDescriptionItem("Billing cycle", "Monthly"),
        HDescriptionItem("Next invoice", "2026-01-01"),
    ),
)`,
        'Stacked and Columns': `HDescriptionList(
    items = listOf(
        HDescriptionItem("Endpoint", "https://api.hanana.kr/v1"),
        HDescriptionItem("Organization", "dokdo2013"),
        HDescriptionItem("Created", "2026-12-01"),
    ),
    stacked = true,
    dividers = true,
)`,
        'ReactNode Values': `HDescriptionList(
    items = listOf(
        HDescriptionItem("Owner", content = {
            Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2), verticalAlignment = Alignment.CenterVertically) {
                HAvatar(name = "Hana", size = HAvatarSize.Xs)
                HText("Hana", variant = HTextVariant.Body)
            }
        }),
        HDescriptionItem("Build", content = { HTag("v0.4.0", tone = HTone.Info) }),
    ),
)`,
        'Single Row': `HDescriptionList(
    items = listOf(HDescriptionItem("Commit", "091e7e9")),
    dividers = false,
)`,
      },
      props: [
        ['items', 'List<HDescriptionItem>', '', { en: 'Key-value rows (term: String, value: String?, content: (@Composable () -> Unit)?).', ko: '키-값 항목 목록(term, value, 커스텀 content 슬롯).' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the list column.', ko: '목록 Column에 적용되는 Compose Modifier.' }],
        ['stacked', 'Boolean', 'false', { en: 'Place term above value in a vertical stack instead of a 40%/60% horizontal row.', ko: '40%/60% 가로 행 대신 용어와 값을 수직으로 쌓습니다.' }],
        ['dividers', 'Boolean', 'true', { en: 'Render an HDivider hairline between items.', ko: '항목 사이에 HDivider 구분선을 표시합니다.' }],
      ],
      notes: [
        {
          en: 'Horizontal mode allocates 40% width to the secondary term and 60% end-aligned width to the value; switch stacked = true on Compact widths or when values contain long URLs.',
          ko: '가로 모드에서는 용어 40%, 우측 정렬 값 60% 비율로 배치하며, 좁은 화면이나 긴 URL에는 stacked = true로 전환합니다.',
        },
        {
          en: 'HDescriptionItem.content accepts any composable (such as HTag, HStatusDot, or HAvatar) and takes precedence over value when both are provided.',
          ko: 'HDescriptionItem.content는 HTag, HStatusDot, HAvatar 등 모든 컴포저블을 받으며 value와 함께 전달되면 content가 우선합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HDescriptionList, HDescriptionItem',
      module: 'core',
      preview: `HDescriptionList(
    items: [
        HDescriptionItem(term: "Region", detail: "ap-northeast-2"),
        HDescriptionItem(term: "Runtime", detail: "SwiftUI"),
        HDescriptionItem(term: "Latency", detail: "18 ms", tabular: true),
    ]
)`,
      usage: `import SwiftUI
import HanaUICore

struct ServerMetadataView: View {
    var body: some View {
        HDescriptionList(
            items: [
                HDescriptionItem(term: "Host", detail: "hana-prod-01"),
                HDescriptionItem(term: "Version", detail: "0.4.0", tabular: true),
                HDescriptionItem(term: "Uptime", detail: "99.98%", tabular: true),
            ],
            layout: .horizontal,
            dividers: true
        )
    }
}`,
      examples: {
        'Label Width': `HDescriptionList(
    items: [
        HDescriptionItem(term: "Plan", detail: "Team Pro"),
        HDescriptionItem(term: "Billing cycle", detail: "Monthly"),
        HDescriptionItem(term: "Next invoice", detail: "2026-01-01", tabular: true),
    ],
    layout: .horizontal
)`,
        'Stacked and Columns': `HDescriptionList(
    items: [
        HDescriptionItem(term: "Endpoint", detail: "https://api.hanana.kr/v1"),
        HDescriptionItem(term: "Organization", detail: "dokdo2013"),
        HDescriptionItem(term: "Created", detail: "2026-12-01", tabular: true),
    ],
    layout: .vertical,
    dividers: true
)`,
        'ReactNode Values': `HDescriptionList(
    items: [
        HDescriptionItem(term: "Owner", detail: "Hana"),
        HDescriptionItem(term: "Build", detail: "v0.4.0", tabular: true),
        HDescriptionItem(term: "Requests", detail: "1,240", tabular: true),
    ]
)`,
        'Single Row': `HDescriptionList(
    items: [HDescriptionItem(term: "Commit", detail: "091e7e9", tabular: true)],
    dividers: false
)`,
      },
      props: [
        ['items', '[HDescriptionItem]', '', { en: 'Array of key-value items (id, term, detail, tabular).', ko: '키-값 항목 배열(id, term, detail, tabular).' }],
        ['layout', 'HDescriptionListLayout', '.horizontal', { en: 'Row orientation: .horizontal (leading term + trailing value) or .vertical (stacked).', ko: '배치 방향: .horizontal(좌우) 또는 .vertical(수직 쌓기).' }],
        ['dividers', 'Bool', 'true', { en: 'Draw an HDivider hairline between consecutive rows.', ko: '연속 행 사이에 HDivider 구분선을 그립니다.' }],
      ],
      notes: [
        {
          en: 'Each row applies .accessibilityElement(children: .combine) so VoiceOver reads term and detail as a single cohesive pair on iOS and macOS.',
          ko: '각 행에 .accessibilityElement(children: .combine)이 적용되어 iOS와 macOS의 VoiceOver가 용어와 값을 하나의 쌍으로 자연스럽게 읽습니다.',
        },
        {
          en: 'Set tabular: true on numeric or timestamp items to enable monospaced figures and keep columns aligned across Dynamic Type sizes.',
          ko: '숫자나 시각 항목에 tabular: true를 주면 고정폭 숫자가 적용되어 Dynamic Type 크기 변경 시에도 열 정렬이 유지됩니다.',
        },
      ],
    },
  },

  container: {
    compose: {
      symbol: 'HContainer',
      module: 'core',
      preview: `HContainer(size = HContainerSize.Narrow) {
    HText("Settings", variant = HTextVariant.Title3)
    HText("Content stays in the 720 column with the shared page gutter.", variant = HTextVariant.Callout)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun SettingsScreen() {
    HContainer(size = HContainerSize.Narrow) {
        HText("Settings", variant = HTextVariant.Title3)
    }
}`,
      examples: {
        'Width steps': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HContainer(size = HContainerSize.Narrow, inset = HContainerInset.Inline) { HCard { HText("narrow") } }
    HContainer(size = HContainerSize.Wide, inset = HContainerInset.Inline) { HCard { HText("wide") } }
    HContainer(size = HContainerSize.Full, inset = HContainerInset.Inline) { HCard { HText("full") } }
}`,
        Inset: `HContainer(size = HContainerSize.Narrow, inset = HContainerInset.Page) {
    HCard { HText("inset = Page") }
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the full-width outer box.', ko: '전체 폭 바깥 상자에 적용되는 Modifier.' }],
        ['size', 'HContainerSize', 'HContainerSize.Wide', { en: 'Width step: Narrow (layout.containerNarrow 720), Wide (layout.containerWide 1120), Full (no limit).', ko: '폭 단계: Narrow(layout.containerNarrow 720), Wide(layout.containerWide 1120), Full(제한 없음).' }],
        ['inset', 'HContainerInset', 'HContainerInset.Page', { en: 'Page: gutter + top space.s6 / bottom space.s9. Inline: gutter only. None: no padding.', ko: 'Page: 좌우 여백 + 위 space.s6·아래 space.s9. Inline: 좌우 여백만. None: 여백 없음.' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Content laid out in a Column.', ko: 'Column 안에 놓이는 본문.' }],
      ],
      notes: [
        {
          en: 'The gutter is layout.pageGutterCompact (16dp) when the available width is below layout.medium (840dp) and layout.pageGutter (24dp) from there up, the same rule as the web.',
          ko: '쓸 수 있는 폭이 layout.medium(840dp)보다 좁으면 좌우 여백이 layout.pageGutterCompact(16dp), 그 이상이면 layout.pageGutter(24dp)입니다. 웹과 같은 규칙입니다.',
        },
        {
          en: 'Width steps include the gutters. Do not pass raw widthIn values for page content; pick a step.',
          ko: '폭 단계는 좌우 여백을 포함합니다. 페이지 본문에 widthIn 숫자를 직접 주지 않고 단계를 고릅니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HContainer',
      module: 'core',
      preview: `HContainer(size: .narrow) {
    HText("Settings", style: .title3)
    HText("Content stays in the 720 column with the shared page gutter.", style: .callout)
}`,
      usage: `import SwiftUI
import HanaUICore

struct SettingsView: View {
    var body: some View {
        ScrollView {
            HContainer(size: .narrow) {
                HText("Settings", style: .title3)
            }
        }
    }
}`,
      examples: {
        'Width steps': `VStack(spacing: 8) {
    HContainer(size: .narrow, inset: .inline) { HCard { HText("narrow") } }
    HContainer(size: .wide, inset: .inline) { HCard { HText("wide") } }
    HContainer(size: .full, inset: .inline) { HCard { HText("full") } }
}`,
        Inset: `HContainer(size: .narrow, inset: .page) {
    HCard { HText("inset: .page") }
}`,
      },
      props: [
        ['size', 'HContainerSize', '.wide', { en: 'Width step: .narrow (layout.containerNarrow 720), .wide (layout.containerWide 1120), .full (no limit).', ko: '폭 단계: .narrow(layout.containerNarrow 720), .wide(layout.containerWide 1120), .full(제한 없음).' }],
        ['inset', 'HContainerInset', '.page', { en: '.page: gutter + top space.s6 / bottom space.s9. .inline: gutter only. .none: no padding.', ko: '.page: 좌우 여백 + 위 space.s6·아래 space.s9. .inline: 좌우 여백만. .none: 여백 없음.' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Content laid out in a leading-aligned VStack.', ko: '앞쪽 정렬 VStack 안에 놓이는 본문.' }],
      ],
      notes: [
        {
          en: 'The gutter is layout.pageGutterCompact (16pt) in a compact horizontal size class and layout.pageGutter (24pt) in regular width and on macOS.',
          ko: '가로 크기 클래스가 compact면 좌우 여백이 layout.pageGutterCompact(16pt), regular와 macOS에서는 layout.pageGutter(24pt)입니다.',
        },
        {
          en: 'It does not read geometry, so it is safe as the direct child of a ScrollView.',
          ko: '크기를 읽지 않으므로 ScrollView 바로 안에 넣어도 됩니다.',
        },
      ],
    },
  },

  divider: {
    compose: {
      symbol: 'HDivider',
      module: 'core',
      preview: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HText("Above", variant = HTextVariant.Callout)
    HDivider()
    HDivider(label = "OR")
    HText("Below", variant = HTextVariant.Callout)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun SectionBreak() {
    HDivider(label = "Earlier today")
}`,
      examples: {
        Inset: `HList {
    HListRow(title = "Wi-Fi", meta = "Hana-5G", chevron = true, onClick = {})
    HDivider(inset = true)
    HListRow(title = "Bluetooth", meta = "On", chevron = true, onClick = {})
}`,
        Vertical: `Row(
    modifier = Modifier.height(24.dp),
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalAlignment = Alignment.CenterVertically,
) {
    HText("12 open", variant = HTextVariant.Caption)
    HDivider(vertical = true)
    HText("4 closed", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the divider line or labeled row.', ko: '구분선 또는 레이블 행에 적용되는 Modifier.' }],
        ['vertical', 'Boolean', 'false', { en: 'Render a vertical border.thin hairline filling parent height.', ko: '부모 높이를 채우는 세로 border.thin 선으로 렌더링합니다.' }],
        ['inset', 'Boolean', 'false', { en: 'Apply start inset (space.s6) for list separators, or horizontal padding when labeled.', ko: '목록 구분용 시작 들여쓰기(space.s6) 또는 레이블 좌우 여백을 적용합니다.' }],
        ['label', 'String?', 'null', { en: 'Optional centered caption label flanked by divider lines (horizontal only).', ko: '가로 구분선 가운데 표시되는 선택 캡션 텍스트.' }],
        ['color', 'Color', 'HanaTheme.color.border', { en: 'Hairline stroke color token.', ko: '구분선 색상 토큰.' }],
      ],
      notes: [
        {
          en: 'Vertical HDivider uses fillMaxHeight(), so its parent Row should specify a bounded height or IntrinsicSize.Min.',
          ko: '세로 HDivider는 fillMaxHeight()를 사용하므로 부모 Row에 고정 높이나 IntrinsicSize.Min을 지정해 씁니다.',
        },
        {
          en: 'Pure visual lines carry no focusable or clickable semantics, keeping TalkBack navigation uncluttered.',
          ko: '순수 구분선은 포커스나 클릭 시맨틱을 추가하지 않아 TalkBack 탐색 흐름을 방해하지 않습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HDivider',
      module: 'core',
      preview: `VStack(spacing: 12) {
    HText("Above", style: .callout)
    HDivider()
    HDivider(label: "OR")
    HText("Below", style: .callout)
}`,
      usage: `import SwiftUI
import HanaUICore

struct SectionBreakView: View {
    var body: some View {
        HDivider(label: "Earlier today")
    }
}`,
      examples: {
        Inset: `HList {
    HListRow(title: "Wi-Fi", icon: .wifi, trailingText: "Hana-5G", showChevron: true, onTap: {})
    HDivider(inset: 16)
    HListRow(title: "Settings", icon: .settings, showChevron: true, onTap: {})
}`,
        Vertical: `HStack(spacing: 12) {
    HText("12 open", style: .caption)
    HDivider(orientation: .vertical)
        .frame(height: 16)
    HText("4 closed", style: .caption, tone: .secondary)
}`,
      },
      props: [
        ['orientation', 'HDividerOrientation', '.horizontal', { en: 'Axis of the hairline: .horizontal or .vertical.', ko: '구분선 방향: .horizontal 또는 .vertical.' }],
        ['inset', 'CGFloat', '0', { en: 'Horizontal padding for horizontal dividers, or vertical padding for vertical dividers.', ko: '가로 구분선에는 좌우 여백, 세로 구분선에는 상하 여백(pt).' }],
        ['label', 'String?', 'nil', { en: 'Optional centered caption label shown between two horizontal segments.', ko: '두 가로 선 사이에 배치되는 선택 캡션 레이블.' }],
      ],
      notes: [
        {
          en: 'Uses theme.border.thin and theme.color.border so hairlines remain crisp on Retina displays across iOS, iPadOS, and macOS Light/Dark modes.',
          ko: 'theme.border.thin과 theme.color.border를 사용해 iOS·iPadOS·macOS 레티나 디스플레이의 라이트·다크 모드에서 선명한 헤어라인을 유지합니다.',
        },
        {
          en: 'Labeled dividers mark the caption with .fixedSize() so it never truncates while the flanking hairlines flex to fill available width.',
          ko: '레이블이 있는 구분선은 텍스트에 .fixedSize()를 적용해 잘리지 않게 유지하면서 양옆 선이 남은 너비를 채웁니다.',
        },
      ],
    },
  },

  'empty-state': {
    compose: {
      symbol: 'HEmptyState',
      module: 'core',
      preview: `HEmptyState(
    title = "No messages yet",
    description = "Start a conversation or pick a prompt template to begin.",
    icon = HIconName.Inbox,
    action = { HButton("New chat", onClick = {}) },
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun EmptyInbox(onCompose: () -> Unit) {
    HEmptyState(
        title = "Inbox is clear",
        description = "New notifications and replies will appear here.",
        icon = HIconName.Inbox,
        action = { HButton("Compose", onClick = onCompose) },
    )
}`,
      examples: {
        Error: `HEmptyState(
    title = "Failed to load",
    description = "Check your network connection and try again.",
    error = true,
    action = { HButton("Retry", variant = HButtonVariant.Secondary, onClick = {}) },
)`,
        Compact: `HEmptyState(
    title = "No matching items",
    icon = HIconName.Search,
    modifier = Modifier.padding(vertical = HanaTheme.space.s2),
)`,
        Dashed: `HCard(variant = HCardVariant.Outlined, padding = HCardPadding.Sm) {
    HEmptyState(
        title = "Drop files here",
        description = "PNG, PDF, or Markdown up to 25 MB.",
        icon = HIconName.Upload,
        action = { HButton("Choose file", variant = HButtonVariant.Secondary, onClick = {}) },
        secondaryAction = { HButton("Learn more", variant = HButtonVariant.Ghost, onClick = {}) },
    )
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Primary centered headline explaining the empty or error state.', ko: '빈 상태 또는 오류 상태를 설명하는 가운데 정렬 제목.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the container column.', ko: '컨테이너 Column에 적용되는 Compose Modifier.' }],
        ['description', 'String?', 'null', { en: 'Optional secondary callout guidance text.', ko: '선택 보조 안내 문구.' }],
        ['icon', 'HIconName?', 'null', { en: 'Icon inside the circular badge; defaults to WarningCircle when error = true else Inbox.', ko: '원형 배지 내부 아이콘. 생략 시 error = true면 WarningCircle, 아니면 Inbox.' }],
        ['error', 'Boolean', 'false', { en: 'Switches icon badge background and tint to dangerSubtle / danger tokens.', ko: '아이콘 배지 배경과 색상을 dangerSubtle·danger 토큰으로 전환합니다.' }],
        ['action', '(@Composable () -> Unit)?', 'null', { en: 'Primary call-to-action button slot.', ko: '주 실행 버튼 슬롯.' }],
        ['secondaryAction', '(@Composable () -> Unit)?', 'null', { en: 'Optional secondary button placed beside action.', ko: '주 버튼 옆에 배치되는 보조 버튼 슬롯.' }],
      ],
      notes: [
        {
          en: 'Centered layout spans full width with space.s8 outer padding, scaling cleanly across Compact phones and Expanded Galaxy Z Fold8 panes.',
          ko: '전체 너비를 채우는 가운데 정렬 레이아웃에 space.s8 여백을 적용해 Compact 폰과 갤럭시 Z 폴드8 펼침 화면 모두에서 균형 있게 표시됩니다.',
        },
        {
          en: 'When error = true, pair the retry action with live status announcements or a toast so TalkBack users receive confirmation when reloading.',
          ko: 'error = true일 때는 다시 시도 버튼에 토스트나 상태 안내를 함께 붙여 TalkBack 사용자가 재로딩 결과를 인지하게 합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HEmptyState, HEmptyState.error(...)',
      module: 'core',
      preview: `HEmptyState(
    icon: .inbox,
    title: "No messages yet",
    description: "Start a conversation or pick a prompt template to begin.",
    actionTitle: "New chat",
    onAction: {}
)`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct EmptyInboxView: View {
    let onCompose: () -> Void

    var body: some View {
        HEmptyState(
            icon: .inbox,
            title: "Inbox is clear",
            description: "New notifications and replies will appear here.",
            actionTitle: "Compose",
            onAction: onCompose
        )
    }
}`,
      examples: {
        Error: `HEmptyState.error(
    title: "Failed to load",
    description: "Check your network connection and try again.",
    retryTitle: "Retry"
) {
    // reload data
}`,
        Compact: `HEmptyState(
    icon: .search,
    title: "No matching items"
)`,
        Dashed: `HCard(variant: .outlined, padding: .sm) {
    HEmptyState(
        icon: .upload,
        title: "Drop files here",
        description: "PNG, PDF, or Markdown up to 25 MB.",
        actionTitle: "Choose file",
        onAction: {},
        secondaryActionTitle: "Learn more",
        onSecondaryAction: {}
    )
}`,
      },
      props: [
        ['icon', 'HIconName?', 'nil', { en: 'Optional icon rendered inside a 48pt circular token badge.', ko: '48pt 원형 토큰 배지 안에 표시되는 선택 아이콘.' }],
        ['title', 'String', '', { en: 'Primary centered headline text.', ko: '가운데 정렬 주 제목 텍스트.' }],
        ['description', 'String?', 'nil', { en: 'Optional centered description constrained to 360pt maxWidth for readability.', ko: '가독성을 위해 최대 360pt 너비로 제한된 선택 설명 문구.' }],
        ['tone', 'HEmptyStateTone', '.neutral', { en: 'Visual tone: .neutral or .danger (uses dangerSubtle icon circle and secondary action styling).', ko: '시각 톤: .neutral 또는 .danger(오류 배지와 보조 버튼 스타일 적용).' }],
        ['actionTitle', 'String?', 'nil', { en: 'Label for the primary HButton (rendered when onAction is also provided).', ko: '주 HButton 레이블(onAction과 함께 전달 시 표시).' }],
        ['onAction', '(() -> Void)?', 'nil', { en: 'Action handler for the primary button.', ko: '주 버튼 클릭 핸들러.' }],
        ['secondaryActionTitle', 'String?', 'nil', { en: 'Label for the secondary HButton.', ko: '보조 HButton 레이블.' }],
        ['onSecondaryAction', '(() -> Void)?', 'nil', { en: 'Action handler for the secondary button.', ko: '보조 버튼 클릭 핸들러.' }],
      ],
      notes: [
        {
          en: 'Use the static HEmptyState.error(title:description:retryTitle:onRetry:) factory for consistent network or load-failure recovery across iOS and macOS views.',
          ko: '네트워크나 로딩 실패 복구 화면에는 정적 팩토리 HEmptyState.error(title:description:retryTitle:onRetry:)를 써서 iOS·macOS 전역의 일관성을 유지합니다.',
        },
        {
          en: 'The description caps at 360pt width and scales automatically with iOS Dynamic Type while keeping action buttons aligned on a compact row.',
          ko: '설명은 360pt 최대 너비를 유지하며 iOS Dynamic Type에 맞춰 크기가 자동 조절되고 실행 버튼은 가로 행으로 깔끔하게 정렬됩니다.',
        },
      ],
    },
  },

  highlight: {
    compose: {
      symbol: 'HHighlight',
      module: 'core',
      preview: `HHighlight(
    text = "Hana UI shares semantic tokens across Web, Android, and Apple.",
    query = "semantic tokens",
)`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun SearchResultTitle(title: String, query: String) {
    HHighlight(
        text = title,
        query = query,
        variant = HTextVariant.Body,
        highlightTone = HTone.Accent,
        maxLines = 2,
        overflow = TextOverflow.Ellipsis,
    )
}`,
      examples: {
        Search: `var query by remember { mutableStateOf("token") }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HSearchField(value = query, onValueChange = { query = it }, placeholder = "Filter text")
    HHighlight(
        text = "Design tokens synchronize theme colors and token spacing across apps.",
        query = query,
    )
}`,
        Bold: `HHighlight(
    text = "Command Palette supports fuzzy search and keyboard shortcuts.",
    query = "keyboard",
    variant = HTextVariant.Headline,
    highlightTone = HTone.Warning,
)`,
        'Case Sensitive': `HHighlight(
    text = "Hana UI vs hana-cli: match uppercase Hana only.",
    query = "Hana",
    ignoreCase = false,
)`,
      },
      props: [
        ['text', 'String', '', { en: 'Full source text to display.', ko: '표시할 전체 원본 문자열.' }],
        ['query', 'String', '', { en: 'Substring to highlight (trimmed; no-op when blank).', ko: '강조할 검색어(공백 트림 후 비어 있으면 그대로 표시).' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier passed through to HText.', ko: 'HText에 전달되는 Compose Modifier.' }],
        ['variant', 'HTextVariant', 'HTextVariant.Body', { en: 'Typography variant applied to the whole string.', ko: '전체 문자열에 적용되는 타이포그래피 변형.' }],
        ['tone', 'HTextTone', 'HTextTone.Primary', { en: 'Base text tone for non-matching segments.', ko: '일치하지 않는 구간의 기본 텍스트 톤.' }],
        ['highlightTone', 'HTone', 'HTone.Accent', { en: 'Semantic tone used for match SpanStyle background (subtle) and foreground (text).', ko: '일치 구간의 SpanStyle 배경(subtle)과 전경(text)에 쓰이는 시맨틱 톤.' }],
        ['ignoreCase', 'Boolean', 'true', { en: 'Perform case-insensitive substring matching via findHighlightRanges.', ko: 'findHighlightRanges로 대소문자 구분 없이 일치 구간을 찾습니다.' }],
        ['maxLines', 'Int', 'Int.MAX_VALUE', { en: 'Maximum line count before clipping or ellipsizing.', ko: '최대 표시 줄 수.' }],
        ['overflow', 'TextOverflow', 'TextOverflow.Clip', { en: 'Overflow handling when text exceeds maxLines.', ko: 'maxLines 초과 시 말줄임 처리 방식.' }],
      ],
      notes: [
        {
          en: 'Memoizes the AnnotatedString build via remember(text, query, ignoreCase, toneColors) so live typing inside HSearchField or HCommandPalette stays smooth at 120Hz.',
          ko: 'remember(text, query, ignoreCase, toneColors)로 AnnotatedString을 캐싱해 HSearchField나 HCommandPalette의 실시간 입력에서도 120Hz 성능을 유지합니다.',
        },
        {
          en: 'Because matches are styled inside a single AnnotatedString, TalkBack reads the sentence continuously without splitting highlighted substrings into separate nodes.',
          ko: '일치 구간을 단일 AnnotatedString 내부 스팬으로 처리하므로 TalkBack이 강조된 단어에서 문장을 끊지 않고 자연스럽게 읽습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HHighlight',
      module: 'core',
      preview: `HHighlight(
    text: "Hana UI shares semantic tokens across Web, Android, and Apple.",
    query: "semantic tokens"
)`,
      usage: `import SwiftUI
import HanaUICore

struct SearchResultRow: View {
    let title: String
    let query: String

    var body: some View {
        HHighlight(text: title, query: query, style: .body)
    }
}`,
      examples: {
        Search: `@State private var query = "token"

VStack(alignment: .leading, spacing: 8) {
    HSearchField(value: $query, placeholder: "Filter text")
    HHighlight(
        text: "Design tokens synchronize theme colors and token spacing across apps.",
        query: query
    )
}`,
        Bold: `HHighlight(
    text: "Command Palette supports fuzzy search and keyboard shortcuts.",
    query: "keyboard",
    style: .headline
)`,
        'Case Sensitive': `HHighlight(
    text: "Hana UI vs hana-cli: match uppercase Hana only.",
    query: "Hana",
    caseSensitive: true
)`,
      },
      props: [
        ['text', 'String', '', { en: 'Source text rendered as an AttributedString.', ko: 'AttributedString으로 렌더링되는 원본 문자열.' }],
        ['query', 'String', '', { en: 'Substring to highlight with accentSubtle background and accentSubtleText foreground.', ko: 'accentSubtle 배경과 accentSubtleText 전경으로 강조할 검색어.' }],
        ['style', 'HTextStyle', '.body', { en: 'Hana typography token applied to the rendered Text.', ko: '텍스트에 적용되는 Hana 타이포그래피 스타일.' }],
        ['caseSensitive', 'Bool', 'false', { en: 'When false, matches with .caseInsensitive and .diacriticInsensitive String.CompareOptions.', ko: 'false면 대소문자 및 발음 구별 기호를 무시하고 일치 구간을 찾습니다.' }],
      ],
      notes: [
        {
          en: 'Uses Foundation AttributedString ranges inside a single SwiftUI Text view so VoiceOver reads the sentence seamlessly and Dynamic Type scales uniformly.',
          ko: '단일 SwiftUI Text 뷰 안에서 Foundation AttributedString 범위를 적용해 VoiceOver가 문장을 끊지 않고 읽으며 Dynamic Type이 균일하게 확대됩니다.',
        },
        {
          en: 'Insensitive matching includes .diacriticInsensitive by default, improving multilingual search matches across accented Latin and Hangul queries.',
          ko: '기본 대소문자 무시 검색에 .diacriticInsensitive가 포함되어 다국어 및 악센트 문자 검색 일치도가 높습니다.',
        },
      ],
    },
  },

  icon: {
    compose: {
      symbol: 'HIcon, HIconName, HIconWeight, HIconSize',
      module: 'icons',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HIcon(HIconName.Home, size = HIconSize.Md)
    HIcon(HIconName.Search, size = HIconSize.Md)
    HIcon(HIconName.Bell, size = HIconSize.Md)
    HIcon(HIconName.Settings, size = HIconSize.Md)
}`,
      usage: `import com.dokdo2013.hana.ui.icons.*
import com.dokdo2013.hana.ui.tokens.HanaTheme

@Composable
fun StatusIcon() {
    HIcon(
        name = HIconName.CheckCircle,
        size = HIconSize.Md,
        weight = HIconWeight.Fill,
        tint = HanaTheme.color.success,
        contentDescription = "Verified",
    )
}`,
      examples: {
        'All icons': `val icons = remember { HIconName.entries.take(24) }
FlowRow(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
) {
    icons.forEach { icon ->
        HIcon(icon, size = HIconSize.Md, contentDescription = icon.rawValue)
    }
}`,
        Weights: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HIcon(HIconName.Star, size = HIconSize.Lg, weight = HIconWeight.Regular)
    HIcon(HIconName.Star, size = HIconSize.Lg, weight = HIconWeight.Bold)
    HIcon(HIconName.Star, size = HIconSize.Lg, weight = HIconWeight.Fill)
}`,
        Sizes: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalAlignment = Alignment.CenterVertically,
) {
    HIcon(HIconName.Sparkle, size = HIconSize.Sm)
    HIcon(HIconName.Sparkle, size = HIconSize.Md)
    HIcon(HIconName.Sparkle, size = HIconSize.Lg)
    HIcon(HIconName.Sparkle, size = 32.dp)
}`,
        Color: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HIcon(HIconName.CheckCircle, size = HIconSize.Md, tint = HanaTheme.color.success)
    HIcon(HIconName.WarningCircle, size = HIconSize.Md, tint = HanaTheme.color.warning)
    HIcon(HIconName.XCircle, size = HIconSize.Md, tint = HanaTheme.color.danger)
    HIcon(HIconName.Info, size = HIconSize.Md, tint = HanaTheme.color.info)
}`,
        'Inline with text': `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2),
    verticalAlignment = Alignment.CenterVertically,
) {
    HIcon(HIconName.ShieldCheck, size = HIconSize.Sm, tint = HanaTheme.color.success)
    HText("End-to-end encrypted", variant = HTextVariant.Callout)
}`,
      },
      props: [
        ['name', 'HIconName', '', { en: 'Generated icon enum (206 monochrome Phosphor MIT icons; supports HIconName.resolve(query)).', ko: '206개 단색 Phosphor MIT 아이콘 enum(HIconName.resolve(query) 지원).' }],
        ['size', 'Dp | HIconSize', 'HIconSize.Md.dp', { en: 'Square dimension in Dp or HIconSize preset: Sm (16dp), Md (20dp), Lg (24dp).', ko: 'Dp 또는 HIconSize 프리셋: Sm(16dp), Md(20dp), Lg(24dp).' }],
        ['weight', 'HIconWeight', 'HIconWeight.Regular', { en: 'Stroke/fill weight: Regular, Bold, or Fill.', ko: '선 굵기 및 채움 스타일: Regular, Bold, Fill.' }],
        ['tint', 'Color', 'LocalHanaContentColor.current', { en: 'ColorFilter tint; pass Color.Unspecified to keep raw drawable colors.', ko: 'ColorFilter 틴트. Color.Unspecified를 넘기면 원본 드로어블 색을 유지합니다.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the Image.', ko: 'Image에 적용되는 Compose Modifier.' }],
        ['contentDescription', 'String?', 'null', { en: 'TalkBack description; attaches Role.Image semantics when non-null, decorative when null.', ko: 'TalkBack 설명. 값이 있으면 Role.Image 시맨틱을 부여하고 null이면 장식용으로 둡니다.' }],
      ],
      notes: [
        {
          en: 'All 206 icons x 3 weights (Regular, Bold, Fill) ship as precompiled Android VectorDrawables in hana-ui-icons with automatic LocalHanaContentColor tint inheritance.',
          ko: '206개 아이콘 x 3가지 굵기(Regular, Bold, Fill)가 hana-ui-icons의 사전 컴파일된 Android VectorDrawable로 제공되며 LocalHanaContentColor를 자동 상속합니다.',
        },
        {
          en: 'Use HIconWeight.Fill for active HTabBar and HSidebar icons so selected navigation destinations remain unmistakable at small sizes.',
          ko: 'HTabBar와 HSidebar의 활성 상태에는 HIconWeight.Fill을 써서 작은 크기에서도 선택 상태를 명확히 구분합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HIcon, HIconName, HIconWeight, HIconSize',
      module: 'icons',
      preview: `HStack(spacing: 12) {
    HIcon(.home, size: .md)
    HIcon(.search, size: .md)
    HIcon(.bell, size: .md)
    HIcon(.settings, size: .md)
}`,
      usage: `import SwiftUI
import HanaUIIcons
import HanaUITokens

struct StatusIconView: View {
    @Environment(\\.hanaTheme) private var theme

    var body: some View {
        HIcon(
            .checkCircle,
            size: .md,
            weight: .fill,
            color: theme.color.success,
            accessibilityLabel: "Verified"
        )
    }
}`,
      examples: {
        'All icons': `LazyVGrid(columns: Array(repeating: GridItem(.adaptive(minimum: 28)), count: 6), spacing: 12) {
    ForEach(Array(HIconName.allCases.prefix(24)), id: \\.self) { icon in
        HIcon(icon, size: .md, accessibilityLabel: icon.rawValue)
    }
}`,
        Weights: `HStack(spacing: 12) {
    HIcon(.star, size: .lg, weight: .regular)
    HIcon(.star, size: .lg, weight: .bold)
    HIcon(.star, size: .lg, weight: .fill)
}`,
        Sizes: `HStack(spacing: 12) {
    HIcon(.sparkle, size: .sm)
    HIcon(.sparkle, size: .md)
    HIcon(.sparkle, size: .lg)
    HIcon(.sparkle, size: .custom(32))
}`,
        Color: `HStack(spacing: 12) {
    HIcon(.checkCircle, size: .md, color: .green)
    HIcon(.warningCircle, size: .md, color: .orange)
    HIcon(.xCircle, size: .md, color: .red)
    HIcon(.info, size: .md, color: .blue)
}`,
        'Inline with text': `HStack(spacing: 6) {
    HIcon(.shieldCheck, size: .sm, color: .green)
    HText("End-to-end encrypted", style: .callout)
}`,
      },
      props: [
        ['name', 'HIconName', '', { en: 'Generated icon enum case (206 Phosphor MIT icons; supports HIconName.resolve(_:)).', ko: '206개 Phosphor MIT 아이콘 enum 케이스(HIconName.resolve(_:) 지원).' }],
        ['size', 'HIconSize', '.md', { en: 'Point size preset: .sm, .md, .lg, or .custom(CGFloat).', ko: '크기 프리셋: .sm, .md, .lg, .custom(CGFloat).' }],
        ['weight', 'HIconWeight', '.regular', { en: 'Icon weight variant: .regular, .bold, or .fill.', ko: '아이콘 굵기 변형: .regular, .bold, .fill.' }],
        ['color', 'Color?', 'nil', { en: 'Optional foreground tint; inherits SwiftUI .foregroundStyle when nil.', ko: '선택 전경색. nil이면 부모 SwiftUI .foregroundStyle을 상속합니다.' }],
        ['accessibilityLabel', 'String?', 'nil', { en: 'VoiceOver label; hidden from VoiceOver automatically when nil.', ko: 'VoiceOver 레이블. nil이면 자동으로 VoiceOver에서 숨깁니다.' }],
      ],
      notes: [
        {
          en: 'All SVG assets load from Bundle.module with .renderingMode(.template) so icons inherit tint seamlessly inside buttons, menus, and macOS toolbars.',
          ko: '모든 SVG 자산이 Bundle.module에서 .renderingMode(.template)로 로드되어 버튼, 메뉴, macOS 툴바의 틴트를 자연스럽게 상속합니다.',
        },
        {
          en: 'HIcon sets .accessibilityHidden(accessibilityLabel == nil), so decorative icons paired with text labels stay silent in VoiceOver.',
          ko: 'accessibilityLabel이 nil이면 .accessibilityHidden(true)가 자동 적용되어 텍스트와 함께 쓰이는 장식용 아이콘이 VoiceOver를 방해하지 않습니다.',
        },
      ],
    },
  },

  kbd: {
    compose: {
      symbol: 'HKbd',
      module: 'core',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HKbd(listOf("Ctrl", "K"))
    HKbd("Esc")
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun ShortcutHint() {
    Row(
        horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        HText("Open search", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        HKbd(listOf("Ctrl", "K"))
    }
}`,
      examples: {
        Sizes: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HKbd("K")
    HKbd(listOf("Ctrl", "Shift", "P"))
    HKbd(listOf("Alt", "Enter"))
}`,
        'In Text': `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2),
    verticalAlignment = Alignment.CenterVertically,
) {
    HText("Press", variant = HTextVariant.Callout)
    HKbd(listOf("Ctrl", "K"))
    HText("to jump anywhere", variant = HTextVariant.Callout)
}`,
        'In Button': `HButton(
    text = "Command Palette",
    variant = HButtonVariant.Secondary,
    shortcut = listOf("Ctrl", "K"),
    onClick = {},
)`,
      },
      props: [
        ['keys', 'List<String>', '', { en: 'Ordered key labels rendered as individual rounded keycaps.', ko: '개별 키캡으로 나란히 표시되는 키 문자열 목록.' }],
        ['key', 'String', '', { en: 'Single-key convenience overload wrapping listOf(key).', ko: '단일 키를 listOf(key)로 감싸는 편의 오버로드.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the keycap row.', ko: '키캡 Row에 적용되는 Compose Modifier.' }],
      ],
      notes: [
        {
          en: 'Useful on Android tablets, Chromebooks, and Galaxy Z Fold8 hardware keyboard setups; HButton also accepts shortcut: List<String>? to embed HKbd automatically.',
          ko: '안드로이드 태블릿, 크롬북, 갤럭시 Z 폴드8 외장 키보드 환경에서 유용하며 HButton의 shortcut: List<String>? 매개변수로도 자동 내장됩니다.',
        },
        {
          en: 'Keycaps use surfaceSecondary fill with borderStrong thin strokes and Caption2 typography so they stay legible in both Light and Dark themes.',
          ko: '키캡은 surfaceSecondary 배경, borderStrong 얇은 테두리, Caption2 타이포그래피를 써서 라이트·다크 테마 모두에서 또렷하게 읽힙니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HKbd',
      module: 'core',
      preview: `HStack(spacing: 10) {
    HKbd(["⌘", "K"])
    HKbd("⎋")
}`,
      usage: `import SwiftUI
import HanaUICore

struct ShortcutHintView: View {
    var body: some View {
        HStack(spacing: 6) {
            HText("Open search", style: .callout, tone: .secondary)
            HKbd(["⌘", "K"])
        }
    }
}`,
      examples: {
        Sizes: `HStack(spacing: 10) {
    HKbd("K")
    HKbd(["⇧", "⌘", "P"])
    HKbd(["⌥", "↩"])
}`,
        'In Text': `HStack(spacing: 6) {
    HText("Press", style: .callout)
    HKbd(["⌘", "K"])
    HText("to jump anywhere", style: .callout)
}`,
        'In Button': `HButton("Command Palette", variant: .secondary, shortcut: "⌘K") {}`,
      },
      props: [
        ['key', 'String', '', { en: 'Single keycap string (unlabeled first parameter), e.g. HKbd("⌘K").', ko: '단일 키캡 문자열(라벨 없는 첫 매개변수), 예: HKbd("⌘K").' }],
        ['keys', '[String]', '', { en: 'Array of keycap strings rendered side by side, e.g. HKbd(["⇧", "⌘", "P"]).', ko: '나란히 표시되는 키캡 배열, 예: HKbd(["⇧", "⌘", "P"]).' }],
      ],
      notes: [
        {
          en: 'Joins all keycaps into a single .accessibilityLabel(keys.joined(separator: " ")) so VoiceOver announces shortcuts as one phrase instead of separate caps.',
          ko: '모든 키캡을 하나의 .accessibilityLabel(keys.joined(separator: " "))로 묶어 VoiceOver가 단축키를 하나의 구절로 읽습니다.',
        },
        {
          en: 'Ideal for macOS menu/popover hints and iPadOS hardware keyboard UI; pair with SwiftUI .keyboardShortcut(...) on the owning Button to wire actual key handling.',
          ko: 'macOS 메뉴·팝오버 및 iPadOS 하드웨어 키보드 안내에 적합하며, 실제 단축키 동작은 상위 Button의 .keyboardShortcut(...)과 함께 연결합니다.',
        },
      ],
    },
  },

  'list-row': {
    compose: {
      symbol: 'HListRow, HList',
      module: 'core',
      preview: `HList {
    HListRow(
        title = "Notifications",
        leading = { HIcon(HIconName.Bell, size = HIconSize.Md) },
        meta = "On",
        chevron = true,
        onClick = {},
    )
    HDivider(inset = true)
    HListRow(
        title = "Lock",
        description = "Updated yesterday at 22:10",
        leading = { HIcon(HIconName.Lock, size = HIconSize.Md) },
        chevron = true,
        onClick = {},
    )
}`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*

@Composable
fun SettingsList(onNavigate: (String) -> Unit) {
    HList(outlined = true) {
        HListRow(
            title = "Alerts",
            description = "Push & quiet hours",
            leading = { HIcon(HIconName.Bell, size = HIconSize.Md) },
            meta = "On",
            chevron = true,
            onClick = { onNavigate("alerts") },
        )
        HDivider(inset = true)
        HListRow(
            title = "Appearance",
            leading = { HIcon(HIconName.Sun, size = HIconSize.Md) },
            meta = "System",
            chevron = true,
            onClick = { onNavigate("appearance") },
        )
    }
}`,
      examples: {
        'Meta, Selected': `var selectedId by remember { mutableStateOf("a") }

HList {
    HListRow(
        title = "Jihun Kim",
        description = "Reschedule next week's sync",
        meta = "3m ago",
        selected = selectedId == "a",
        trailing = { HTag("2 todos") },
        onClick = { selectedId = "a" },
    )
    HDivider(inset = true)
    HListRow(
        title = "Seoyeon Lee",
        description = "Will send the quote shortly",
        meta = "Yesterday",
        selected = selectedId == "b",
        onClick = { selectedId = "b" },
    )
}`,
        'Leading Sizes': `HList {
    HListRow(
        title = "Documents",
        leading = { HIcon(HIconName.Folder, size = HIconSize.Sm) },
        meta = "12",
    )
    HDivider(inset = true)
    HListRow(
        title = "Doyeon",
        description = "Online",
        leading = { HAvatar(name = "Doyeon", size = HAvatarSize.Md) },
    )
}`,
        'Danger Trailing': `var items by remember { mutableStateOf(listOf("7:00 AM digest", "9:00 PM wrap-up")) }

HList {
    items.forEachIndexed { index, item ->
        if (index > 0) HDivider(inset = true)
        HListRow(
            title = item,
            onClick = {},
            trailing = {
                HButton(
                    text = "Delete",
                    variant = HButtonVariant.Ghost,
                    tone = HButtonTone.Danger,
                    size = HanaControlSize.Sm,
                    onClick = { items = items - item },
                )
            },
        )
    }
}`,
        Links: `HList {
    HListRow(title = "Decisions", description = "3 pending", chevron = true, onClick = { /* navigate */ })
    HDivider(inset = true)
    HListRow(title = "Knowledge Base", chevron = true, onClick = { /* navigate */ })
}`,
        'Lines, Dim, Density': `HList {
    HListRow(
        title = "Harness updated heating schedule rules and posted a summary for tonight's review",
        description = "Today 09:12",
    )
    HDivider(inset = true)
    HListRow(title = "Portal deploy", description = "Completed", enabled = false)
}`,
        'Long Press': `var held by remember { mutableStateOf<String?>(null) }

HList {
    listOf("Operator", "Heating audit").forEachIndexed { idx, label ->
        if (idx > 0) HDivider(inset = true)
        HListRow(
            title = label,
            onClick = {},
            onLongPress = { held = label },
            trailing = if (held == label) { { HTag("Menu", tone = HTone.Violet) } } else null,
        )
    }
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Primary row label (clamped to 2 lines with ellipsis).', ko: '기본 행 제목(최대 2줄, 말줄임 처리).' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the row.', ko: '행에 적용되는 Compose Modifier.' }],
        ['description', 'String?', 'null', { en: 'Optional secondary caption line below title (max 2 lines).', ko: '제목 아래 표시되는 보조 설명(최대 2줄).' }],
        ['meta', 'String?', 'null', { en: 'Optional tertiary trailing metadata string (timestamp, count, or value).', ko: '우측에 표시되는 보조 메타데이터 문자열(시각, 개수, 값).' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Leading slot for an HIcon, HAvatar, or thumbnail.', ko: 'HIcon, HAvatar, 썸네일 등을 넣는 좌측 슬롯.' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Trailing slot for a tag, switch, or action button.', ko: '태그, 스위치, 실행 버튼 등을 넣는 우측 슬롯.' }],
        ['chevron', 'Boolean', 'false', { en: 'Show a trailing ChevronRight disclosure icon.', ko: '우측에 ChevronRight 화살표를 표시합니다.' }],
        ['selected', 'Boolean', 'false', { en: 'Highlight row background with accentSubtle and SemiBold title weight.', ko: 'accentSubtle 배경과 SemiBold 제목으로 선택 상태를 강조합니다.' }],
        ['enabled', 'Boolean', 'true', { en: 'Enable interaction; renders at 45% alpha when false.', ko: '상호작용 가능 여부. false면 45% 투명도로 흐립니다.' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Tap handler attaching Role.Button semantics.', ko: 'Role.Button 시맨틱을 부여하는 클릭 핸들러.' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Long-press handler for opening contextual actions or HActionSheet.', ko: '컨텍스트 메뉴나 HActionSheet를 여는 길게 누르기 핸들러.' }],
      ],
      notes: [
        {
          en: 'Wrap multiple HListRow composables inside HList(outlined = true) and separate them with HDivider(inset = true) for grouped settings and master-detail lists.',
          ko: '여러 HListRow를 HList(outlined = true)로 감싸고 HDivider(inset = true)로 구분하면 설정 목록과 마스터-디테일 목록을 일관되게 구성할 수 있습니다.',
        },
        {
          en: 'Trailing buttons handle their own click events independently of row onClick, matching Android TalkBack separate-action expectations.',
          ko: '우측 슬롯의 버튼은 행 onClick과 독립적으로 클릭을 처리해 안드로이드 TalkBack의 개별 액션 동작과 일치합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HListRow, HList',
      module: 'core',
      preview: `HList {
    HListRow(title: "Notifications", icon: .bell, trailingText: "On", showChevron: true, onTap: {})
    HDivider(inset: 16)
    HListRow(title: "Lock", description: "Updated yesterday at 22:10", icon: .lock, showChevron: true, onTap: {})
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct SettingsListView: View {
    var body: some View {
        HList(inset: true) {
            HListRow(
                title: "Alerts",
                description: "Push & quiet hours",
                icon: .bell,
                trailingText: "On",
                showChevron: true,
                onTap: { /* navigate */ }
            )
            HDivider(inset: 16)
            HListRow(
                title: "Sign out",
                icon: .logOut,
                destructive: true,
                onTap: { /* sign out */ }
            )
        }
    }
}`,
      examples: {
        'Meta, Selected': `@State private var selectedId = "a"

HList {
    HListRow(
        title: "Jihun Kim",
        description: "Reschedule next week's sync",
        trailing: AnyView(HTag("2 todos")),
        selected: selectedId == "a",
        onTap: { selectedId = "a" }
    )
    HDivider(inset: 16)
    HListRow(
        title: "Seoyeon Lee",
        description: "Will send the quote shortly",
        selected: selectedId == "b",
        onTap: { selectedId = "b" }
    )
}`,
        'Leading Sizes': `HList {
    HListRow(title: "Documents", icon: .folder, trailingText: "12")
    HDivider(inset: 16)
    HListRow(
        title: "Doyeon",
        description: "Online",
        leading: AnyView(HAvatar(name: "Doyeon", size: .md))
    )
}`,
        'Danger Trailing': `@State private var items = ["7:00 AM digest", "9:00 PM wrap-up"]

HList {
    ForEach(Array(items.enumerated()), id: \\.element) { index, item in
        if index > 0 { HDivider(inset: 16) }
        HListRow(
            title: item,
            trailing: AnyView(
                HButton("Delete", variant: .ghost, tone: .danger, size: .sm) {
                    items.removeAll { $0 == item }
                }
            ),
            onTap: {}
        )
    }
}`,
        Links: `HList {
    HListRow(title: "Decisions", description: "3 pending", showChevron: true, onTap: { /* push */ })
    HDivider(inset: 16)
    HListRow(title: "Knowledge Base", showChevron: true, onTap: { /* push */ })
}`,
        'Lines, Dim, Density': `HList {
    HListRow(
        title: "Harness updated heating schedule rules and posted a summary for tonight's review",
        description: "Today 09:12"
    )
    HDivider(inset: 16)
    HListRow(title: "Portal deploy", description: "Completed", disabled: true)
}`,
        'Long Press': `@State private var held: String?

HList {
    HListRow(
        title: "Operator",
        trailing: held == "Operator" ? AnyView(HTag("Menu", tone: .violet)) : nil,
        onTap: {},
        onLongPress: { held = "Operator" }
    )
    HDivider(inset: 16)
    HListRow(
        title: "Heating audit",
        trailing: held == "Heating audit" ? AnyView(HTag("Menu", tone: .violet)) : nil,
        onTap: {},
        onLongPress: { held = "Heating audit" }
    )
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Primary row title (up to 2 lines).', ko: '행 주 제목(최대 2줄).' }],
        ['description', 'String?', 'nil', { en: 'Optional secondary caption line below title.', ko: '제목 아래 표시되는 보조 설명.' }],
        ['leading', 'AnyView?', 'nil', { en: 'Custom leading view (avatar, thumbnail, or badge); convenience init also accepts icon: HIconName.', ko: '좌측 커스텀 뷰(아바타, 썸네일 등). 편의 이니셜라이저로 icon: HIconName도 바로 전달할 수 있습니다.' }],
        ['trailing', 'AnyView?', 'nil', { en: 'Custom trailing view; convenience init also accepts trailingText: String?.', ko: '우측 커스텀 뷰. 편의 이니셜라이저로 trailingText: String?도 지원합니다.' }],
        ['showChevron', 'Bool', 'false', { en: 'Displays a trailing ChevronRight disclosure icon.', ko: '우측에 ChevronRight 화살표를 표시합니다.' }],
        ['destructive', 'Bool', 'false', { en: 'Tints title and leading icon with dangerText.', ko: '제목과 아이콘을 dangerText로 강조합니다.' }],
        ['disabled', 'Bool', 'false', { en: 'Disables button interaction and dims row to 45% opacity.', ko: '상호작용을 비활성화하고 45% 투명도로 흐립니다.' }],
        ['selected', 'Bool', 'false', { en: 'Highlights the row with accentSubtle background for split-view master selection.', ko: '분할 화면 목록 선택용으로 accentSubtle 배경을 적용합니다.' }],
        ['onTap', '(() -> Void)?', 'nil', { en: 'Tap handler with HanaHaptics.light() and hover highlight.', ko: 'HanaHaptics.light()와 호버 강조를 제공하는 탭 핸들러.' }],
        ['onLongPress', '(() -> Void)?', 'nil', { en: 'Long-press handler via .hanaLongPress.', ko: '.hanaLongPress로 연결되는 길게 누르기 핸들러.' }],
      ],
      notes: [
        {
          en: 'Enforces theme.size.touchTarget minimum row height on iOS and adds subtle .onHover background feedback on macOS and iPadOS pointers.',
          ko: 'iOS에서 theme.size.touchTarget 최소 터치 높이를 보장하고 macOS·iPadOS 포인터 환경에서는 .onHover 배경 피드백을 제공합니다.',
        },
        {
          en: 'HList(inset: true) clips grouped rows in a continuous rounded surface with border.thin stroke, echoing iOS insetGrouped lists and macOS settings boxes.',
          ko: 'HList(inset: true)는 continuous 둥근 표면과 border.thin 테두리로 행을 묶어 iOS insetGrouped 목록 및 macOS 설정 그룹과 조화를 이룹니다.',
        },
      ],
    },
  },

  'page-header': {
    compose: {
      symbol: 'HPageHeader',
      module: 'core',
      preview: `HPageHeader(
    title = "Deployments",
    subtitle = "hana-portal · production",
    onBack = {},
    trailing = {
        HButton("New release", size = HanaControlSize.Sm, onClick = {})
    },
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize

@Composable
fun DetailHeader(onBack: () -> Unit, onShare: () -> Unit) {
    HPageHeader(
        title = "Heating rules",
        subtitle = "Last synced 2m ago",
        onBack = onBack,
        trailing = {
            HIconButton(icon = HIconName.Share, contentDescription = "Share", onClick = onShare)
        },
        divider = true,
    )
}`,
      examples: {
        Small: `HPageHeader(
    title = "API tokens",
    divider = false,
)`,
        'Links in Slots': `HPageHeader(
    title = "Knowledge Base",
    leading = {
        HIconButton(icon = HIconName.ArrowLeft, contentDescription = "Back to home", onClick = {})
    },
    trailing = {
        HLink(text = "Edit", onClick = {})
    },
)`,
        'With Subtitle': `HPageHeader(
    title = "Model usage",
    subtitle = "December 2026 · 3 providers",
    onBack = {},
    trailing = { HTag("Live", tone = HTone.Success) },
)`,
      },
      props: [
        ['title', 'String', '', { en: 'Single-line Title3 page title with ellipsis overflow.', ko: '한 줄 말줄임 처리되는 Title3 페이지 제목.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the header container.', ko: '헤더 컨테이너에 적용되는 Compose Modifier.' }],
        ['subtitle', 'String?', 'null', { en: 'Optional single-line secondary caption below the title.', ko: '제목 아래 표시되는 한 줄 보조 캡션.' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Custom leading slot (e.g. menu button); overrides the automatic onBack arrow.', ko: '좌측 커스텀 슬롯(예: 메뉴 버튼). 전달하면 기본 onBack 뒤로가기 버튼보다 우선합니다.' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Trailing action slot for buttons, tags, or icon buttons.', ko: '버튼·태그·아이콘 버튼을 배치하는 우측 슬롯.' }],
        ['onBack', '(() -> Unit)?', 'null', { en: 'Renders a ghost Sm ArrowLeft HIconButton when leading is null.', ko: 'leading이 null일 때 Ghost Sm ArrowLeft HIconButton을 자동 표시합니다.' }],
        ['divider', 'Boolean', 'true', { en: 'Draw a bottom HDivider hairline separating header and content.', ko: '헤더와 본문을 나누는 하단 HDivider 표시 여부.' }],
      ],
      notes: [
        {
          en: 'When onBack is provided without a custom leading slot, HPageHeader creates an accessible HIconButton with contentDescription = "Back" for TalkBack.',
          ko: '커스텀 leading 없이 onBack을 넘기면 TalkBack용 contentDescription = "Back"이 지정된 HIconButton을 자동 생성합니다.',
        },
        {
          en: 'Inside HAppShell.topBar, pass HIconButton(HIconName.Menu, ...) to leading only on HanaWindowClass.Compact so Expanded tablets and Galaxy Z Fold8 keep clean navigation chrome.',
          ko: 'HAppShell.topBar 안에서는 HanaWindowClass.Compact일 때만 leading에 메뉴 버튼을 넣어 Expanded 태블릿과 갤럭시 Z 폴드8의 상단 바를 간결하게 유지합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HPageHeader',
      module: 'core',
      preview: `HPageHeader(
    title: "Deployments",
    subtitle: "hana-portal · production",
    onBack: {}
) {
    HButton("New release", size: .sm) {}
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct DetailHeaderView: View {
    let onBack: () -> Void
    let onShare: () -> Void

    var body: some View {
        HPageHeader(
            title: "Heating rules",
            subtitle: "Last synced 2m ago",
            onBack: onBack,
            showDivider: true
        ) {
            HIconButton(icon: .share, label: "Share", action: onShare)
        }
    }
}`,
      examples: {
        Small: `HPageHeader(title: "API tokens", showDivider: false)`,
        'Links in Slots': `HPageHeader(title: "Knowledge Base", onBack: {}) {
    HLink("Edit") {}
}`,
        'With Subtitle': `HPageHeader(
    title: "Model usage",
    subtitle: "December 2026 · 3 providers",
    onBack: {}
) {
    HTag("Live", tone: .success)
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Single-line Title3 heading text.', ko: '한 줄 Title3 페이지 제목.' }],
        ['subtitle', 'String?', 'nil', { en: 'Optional single-line caption rendered below the title.', ko: '제목 아래 표시되는 한 줄 보조 캡션.' }],
        ['onBack', '(() -> Void)?', 'nil', { en: 'Adds a leading plain Sm ArrowLeft HIconButton labeled "Back".', ko: '"Back" 레이블의 좌측 Sm ArrowLeft HIconButton을 추가합니다.' }],
        ['showDivider', 'Bool', 'true', { en: 'Renders a bottom HDivider hairline.', ko: '하단 HDivider 구분선 표시 여부.' }],
        ['actions', '@ViewBuilder () -> Actions', 'EmptyView()', { en: 'Trailing action row spaced by theme.space.s3 (omit trailing closure for empty actions).', ko: 'theme.space.s3 간격으로 배치되는 우측 액션 빌더(생략 가능).' }],
      ],
      notes: [
        {
          en: 'Works identically inside custom HAppShell layouts on macOS and iPadOS where native UINavigationBar chrome is hidden, while still respecting Dynamic Type scaling.',
          ko: '네이티브 UINavigationBar를 숨긴 macOS·iPadOS의 HAppShell 레이아웃에서도 동일하게 동작하며 Dynamic Type 확대에 맞춰 조정됩니다.',
        },
        {
          en: 'On iOS inside a NavigationStack, you can pass onBack: { dismiss() } or rely on native system swipe-back gestures alongside HPageHeader.',
          ko: 'iOS NavigationStack 안에서는 onBack: { dismiss() }를 연결하거나 시스템 스와이프 뒤로가기와 함께 쓸 수 있습니다.',
        },
      ],
    },
  },

  'scroll-area': {
    compose: {
      symbol: 'HScrollArea',
      module: 'core',
      preview: `HScrollArea(
    modifier = Modifier.height(160.dp).fillMaxWidth(),
) {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
        repeat(10) { idx ->
            HText("Log line #\${idx + 1}", variant = HTextVariant.Callout)
        }
    }
}`,
      usage: `import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.*

@Composable
fun HorizontalShelf() {
    val state = rememberScrollState()
    HScrollArea(
        orientation = HScrollOrientation.Horizontal,
        scrollState = state,
        modifier = Modifier.fillMaxWidth(),
    ) {
        Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
            listOf("All", "Running", "Waiting", "Done", "Failed").forEach { tag ->
                HTag(tag)
            }
        }
    }
}`,
      examples: {
        Horizontal: `HScrollArea(
    orientation = HScrollOrientation.Horizontal,
    modifier = Modifier.fillMaxWidth(),
) {
    Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
        repeat(8) { idx ->
            HCard(modifier = Modifier.width(160.dp), padding = HCardPadding.Sm) {
                HText("Item \${idx + 1}", variant = HTextVariant.Label)
            }
        }
    }
}`,
        'Both, Fixed Height': `HScrollArea(
    modifier = Modifier.height(180.dp).fillMaxWidth(),
    orientation = HScrollOrientation.Vertical,
) {
    HScrollArea(orientation = HScrollOrientation.Horizontal) {
        Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
            repeat(12) { row ->
                HText(
                    text = "Row \${row + 1} · 2026-12-13T10:42:00Z · worker-ap-northeast-2 · status=OK",
                    variant = HTextVariant.Code,
                    softWrap = false,
                )
            }
        }
    }
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier controlling viewport bounds (e.g. height, fillMaxWidth).', ko: '스크롤 뷰포트 크기를 지정하는 Modifier(예: height, fillMaxWidth).' }],
        ['orientation', 'HScrollOrientation', 'HScrollOrientation.Vertical', { en: 'Scroll axis: Vertical or Horizontal.', ko: '스크롤 축: Vertical 또는 Horizontal.' }],
        ['scrollState', 'ScrollState', 'rememberScrollState()', { en: 'Hoisted Compose ScrollState for programmatic scrolling or scroll position observation.', ko: '프로그래밍 방식 스크롤이나 위치 관찰을 위한 Compose ScrollState.' }],
        ['content', '@Composable () -> Unit', '', { en: 'Scrollable child composable.', ko: '스크롤 대상 자식 컴포저블.' }],
      ],
      notes: [
        {
          en: 'Backed by Modifier.verticalScroll / Modifier.horizontalScroll for bounded panels; for large lists with dozens of items, prefer LazyColumn or LazyRow for recycling.',
          ko: '제한된 패널 영역을 위해 Modifier.verticalScroll·horizontalScroll을 감싸며, 항목이 수십 개 이상인 큰 목록에는 뷰 재활용을 위해 LazyColumn·LazyRow를 씁니다.',
        },
        {
          en: 'Nest a Horizontal HScrollArea inside a Vertical HScrollArea when two-dimensional panning is needed for wide logs or matrices.',
          ko: '긴 로그나 행렬처럼 양방향 스크롤이 필요하면 Vertical HScrollArea 안에 Horizontal HScrollArea를 중첩합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HScrollArea',
      module: 'core',
      preview: `HScrollArea(.vertical) {
    VStack(alignment: .leading, spacing: 8) {
        ForEach(1...10, id: \\.self) { idx in
            HText("Log line #\\(idx)", style: .callout)
        }
    }
}
.frame(height: 160)`,
      usage: `import SwiftUI
import HanaUICore

struct HorizontalShelfView: View {
    var body: some View {
        HScrollArea(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(["All", "Running", "Waiting", "Done", "Failed"], id: \\.self) { label in
                    HTag(label)
                }
            }
        }
    }
}`,
      examples: {
        Horizontal: `HScrollArea(.horizontal, showsIndicators: false) {
    HStack(spacing: 12) {
        ForEach(1...8, id: \\.self) { idx in
            HCard(padding: .sm) {
                HText("Item \\(idx)", style: .label)
            }
            .frame(width: 160)
        }
    }
}`,
        'Both, Fixed Height': `HScrollArea([.horizontal, .vertical], showsIndicators: true) {
    VStack(alignment: .leading, spacing: 6) {
        ForEach(1...12, id: \\.self) { row in
            HText("Row \\(row) · 2026-12-13T10:42:00Z · worker-ap-northeast-2 · status=OK", style: .code)
                .fixedSize()
        }
    }
}
.frame(height: 180)`,
      },
      props: [
        ['axes', 'Axis.Set', '.vertical', { en: 'Scrollable axes: .vertical, .horizontal, or [.horizontal, .vertical].', ko: '스크롤 방향: .vertical, .horizontal, 또는 [.horizontal, .vertical].' }],
        ['showsIndicators', 'Bool', 'true', { en: 'Whether platform scrollbars are shown while scrolling.', ko: '스크롤 중 플랫폼 스크롤바 표시 여부.' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Scrollable content view.', ko: '스크롤할 콘텐츠 뷰.' }],
      ],
      notes: [
        {
          en: 'Wraps native SwiftUI ScrollView so iOS bounce physics, macOS trackpad momentum, and system scrollbar preferences ("Show scroll bars: When scrolling / Always") behave natively.',
          ko: '네이티브 SwiftUI ScrollView를 감싸 iOS 바운스 물리, macOS 트랙패드 관성 스크롤, 시스템 스크롤바 표시 설정이 그대로 적용됩니다.',
        },
        {
          en: 'Supports simultaneous [.horizontal, .vertical] axes directly without nesting two scroll containers.',
          ko: '두 스크롤 컨테이너를 중첩하지 않고도 [.horizontal, .vertical] 양방향 스크롤을 바로 지원합니다.',
        },
      ],
    },
  },

  'section-title': {
    compose: {
      symbol: 'HSectionTitle',
      module: 'core',
      preview: `HSectionTitle(
    title = "Recent activity",
    count = 12,
    action = { HButton("See all", variant = HButtonVariant.Ghost, size = HanaControlSize.Sm, onClick = {}) },
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.HanaControlSize

@Composable
fun DevicesHeading(count: Int, onAdd: () -> Unit) {
    HSectionTitle(
        title = "Connected devices",
        subtitle = "Synced via Home Assistant",
        count = count,
        action = { HButton("Add", variant = HButtonVariant.Secondary, size = HanaControlSize.Sm, onClick = onAdd) },
    )
}`,
      examples: {
        'Heading Level': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HSectionTitle(title = "Primary section", count = 8)
    HSectionTitle(title = "With subtitle", subtitle = "Updated every 5 minutes")
    HSectionTitle(
        title = "With action",
        count = 3,
        action = { HLink("Manage", onClick = {}) },
    )
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Section heading label rendered in Headline typography.', ko: 'Headline 타이포그래피로 표시되는 섹션 제목.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the title row.', ko: '제목 Row에 적용되는 Compose Modifier.' }],
        ['subtitle', 'String?', 'null', { en: 'Optional secondary caption displayed beneath the heading.', ko: '제목 아래 표시되는 보조 설명.' }],
        ['count', 'Int?', 'null', { en: 'Optional tabular-numeral count rendered beside the title.', ko: '제목 옆에 고정폭 숫자로 표시되는 항목 수.' }],
        ['action', '(@Composable () -> Unit)?', 'null', { en: 'Optional trailing action composable (link or small button).', ko: '우측 끝에 배치되는 선택 액션 슬롯(링크, 작은 버튼).' }],
      ],
      notes: [
        {
          en: 'Add Modifier.semantics { heading() } on the modifier parameter when separating major page landmarks so TalkBack heading navigation can jump directly between sections.',
          ko: '주요 페이지 구역을 나눌 때 modifier에 Modifier.semantics { heading() }을 추가하면 TalkBack 제목 단위 탐색으로 섹션 간 바로 이동할 수 있습니다.',
        },
        {
          en: 'Count renders with tabularNums = true so dynamic filter totals stay aligned without shifting the title row.',
          ko: 'count는 tabularNums = true로 렌더링되어 실시간 필터 개수가 바뀌어도 제목 행이 흔들리지 않습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSectionTitle',
      module: 'core',
      preview: `HSectionTitle("Recent activity", meta: "12") {
    HButton("See all", variant: .ghost, size: .sm) {}
}`,
      usage: `import SwiftUI
import HanaUICore

struct DevicesHeadingView: View {
    let count: Int
    let onAdd: () -> Void

    var body: some View {
        HSectionTitle("Connected devices", meta: "\\(count)") {
            HButton("Add", variant: .secondary, size: .sm, action: onAdd)
        }
    }
}`,
      examples: {
        'Heading Level': `VStack(alignment: .leading, spacing: 12) {
    HSectionTitle("Primary section", meta: "8")
    HSectionTitle("Plain section")
    HSectionTitle("With action", meta: "3") {
        HLink("Manage") {}
    }
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Section heading text (unlabeled first parameter) rendered in semibold Label typography.', ko: 'Semibold Label 타이포그래피로 표시되는 섹션 제목(라벨 없는 첫 매개변수).' }],
        ['meta', 'String?', 'nil', { en: 'Optional tertiary tabular count or metadata text aligned on firstTextBaseline.', ko: 'firstTextBaseline에 맞춰 정렬되는 보조 고정폭 숫자·메타 문자열.' }],
        ['trailing', '@ViewBuilder () -> Trailing', 'EmptyView()', { en: 'Optional trailing view (button or link); omit closure when no trailing action is needed.', ko: '우측 끝에 배치되는 선택 액션 뷰(생략 가능).' }],
      ],
      notes: [
        {
          en: 'Automatically applies .accessibilityAddTraits(.isHeader) so VoiceOver rotor heading navigation discovers every HSectionTitle on iOS and macOS.',
          ko: '.accessibilityAddTraits(.isHeader)가 자동 적용되어 iOS와 macOS VoiceOver 로터의 제목 탐색에서 모든 HSectionTitle을 바로 찾을 수 있습니다.',
        },
        {
          en: 'Title and meta align on .firstTextBaseline with tabular digits, staying crisp across all Dynamic Type accessibility sizes.',
          ko: '제목과 메타 문자열이 .firstTextBaseline 기준으로 정렬되고 고정폭 숫자를 사용해 모든 Dynamic Type 크기에서 깔끔하게 맞습니다.',
        },
      ],
    },
  },

  sidebar: {
    compose: {
      symbol: 'HSidebar, HSidebarGroup, HSidebarItem',
      module: 'core',
      preview: `var active by remember { mutableStateOf("inbox") }

HSidebar(
    groups = listOf(
        HSidebarGroup(
            id = "workspace",
            label = "Workspace",
            items = listOf(
                HSidebarItem("inbox", "Inbox", icon = HIconName.Inbox, badgeCount = 4),
                HSidebarItem("chat", "Chat", icon = HIconName.Chat),
                HSidebarItem("tasks", "Tasks", icon = HIconName.ListChecks),
            ),
        ),
    ),
    value = active,
    onValueChange = { active = it },
)`,
      usage: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun WorkspaceSidebar(selected: String, onSelect: (String) -> Unit) {
    HSidebar(
        groups = listOf(
            HSidebarGroup(
                id = "main",
                label = "General",
                collapsible = true,
                items = listOf(
                    HSidebarItem("home", "Home", icon = HIconName.Home),
                    HSidebarItem("inbox", "Inbox", icon = HIconName.Inbox, badgeCount = 5),
                ),
            ),
            HSidebarGroup(
                id = "ops",
                label = "Operations",
                collapsible = true,
                items = listOf(
                    HSidebarItem("servers", "Servers", icon = HIconName.HardDrives),
                    HSidebarItem("settings", "Settings", icon = HIconName.Settings),
                ),
            ),
        ),
        value = selected,
        onValueChange = onSelect,
        header = { HText("Hana Portal", variant = HTextVariant.Headline) },
        footer = { HText("v0.4.0", variant = HTextVariant.Caption, tone = HTextTone.Tertiary) },
    )
}`,
      examples: {
        Links: `var active by remember { mutableStateOf("home") }

HSidebar(
    groups = listOf(
        HSidebarGroup(
            id = "links",
            items = listOf(
                HSidebarItem("home", "Overview", icon = HIconName.Home),
                HSidebarItem("docs", "Docs", icon = HIconName.BookOpen),
                HSidebarItem("billing", "Billing", icon = HIconName.Wallet, enabled = false),
            ),
        ),
    ),
    value = active,
    onValueChange = { active = it },
)`,
        Rail: `var active by remember { mutableStateOf("home") }

HSidebar(
    groups = listOf(
        HSidebarGroup(
            id = "rail",
            items = listOf(
                HSidebarItem("home", "Home", icon = HIconName.Home),
                HSidebarItem("chat", "Chat", icon = HIconName.Chat),
                HSidebarItem("settings", "Settings", icon = HIconName.Settings),
            ),
        ),
    ),
    value = active,
    onValueChange = { active = it },
    collapsed = true,
)`,
        'Sub Items': `var active by remember { mutableStateOf("rules") }

HSidebar(
    groups = listOf(
        HSidebarGroup(
            id = "automation",
            label = "Automation",
            collapsible = true,
            items = listOf(
                HSidebarItem("rules", "Heating rules", icon = HIconName.Sliders),
                HSidebarItem("schedules", "Schedules", icon = HIconName.Calendar),
            ),
        ),
    ),
    value = active,
    onValueChange = { active = it },
)`,
        'Leading and Trailing': `var active by remember { mutableStateOf("inbox") }

HSidebar(
    groups = listOf(
        HSidebarGroup(
            id = "alerts",
            label = "Activity",
            items = listOf(
                HSidebarItem("inbox", "Inbox", icon = HIconName.Inbox, badgeCount = 12),
                HSidebarItem("reviews", "Reviews", icon = HIconName.CheckCircle, badgeCount = 2),
            ),
        ),
    ),
    value = active,
    onValueChange = { active = it },
    header = { HText("Workspace", variant = HTextVariant.Headline) },
    footer = { HButton("Sign out", variant = HButtonVariant.Ghost, size = HanaControlSize.Sm, onClick = {}) },
)`,
        'Simple Form': `var active by remember { mutableStateOf("all") }

HSidebar(
    groups = listOf(
        HSidebarGroup(
            id = "simple",
            items = listOf(
                HSidebarItem("all", "All items"),
                HSidebarItem("starred", "Starred"),
                HSidebarItem("archived", "Archived"),
            ),
        ),
    ),
    value = active,
    onValueChange = { active = it },
)`,
      },
      props: [
        ['groups', 'List<HSidebarGroup>', '', { en: 'Navigation groups (id, label, items: List<HSidebarItem>, collapsible).', ko: '내비게이션 그룹 목록(id, label, items, collapsible).' }],
        ['value', 'String?', '', { en: 'Currently selected HSidebarItem.value.', ko: '현재 선택된 HSidebarItem.value.' }],
        ['onValueChange', '(String) -> Unit', '', { en: 'Callback invoked with the tapped item value.', ko: '항목 선택 시 해당 value를 전달하는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the sidebar column.', ko: '사이드바 Column에 적용되는 Compose Modifier.' }],
        ['collapsed', 'Boolean', 'false', { en: 'Switches to compact icon-rail width (space.s12) hiding group labels and item text.', ko: '그룹 라벨과 텍스트를 숨기고 아이콘 레일 너비(space.s12)로 접습니다.' }],
        ['header', '(@Composable () -> Unit)?', 'null', { en: 'Optional pinned header composable above the scrollable groups.', ko: '스크롤 목록 위에 고정되는 선택 헤더 슬롯.' }],
        ['footer', '(@Composable () -> Unit)?', 'null', { en: 'Optional pinned footer composable separated by an HDivider.', ko: 'HDivider 아래 하단에 고정되는 선택 푸터 슬롯.' }],
      ],
      notes: [
        {
          en: 'Active items switch their icon weight from Regular to Fill and highlight with accentSubtle background and accentSubtleText foreground; rows carry Role.Tab semantics.',
          ko: '선택된 항목은 아이콘을 Regular에서 Fill로 바꾸고 accentSubtle 배경과 accentSubtleText 전경으로 강조하며 각 행에 Role.Tab 시맨틱을 부여합니다.',
        },
        {
          en: 'HAppShell automatically sets collapsed = true on HanaWindowClass.Medium (such as Galaxy Z Fold8 unfolded portrait) and expands HSidebar on Expanded tablets.',
          ko: 'HAppShell은 HanaWindowClass.Medium(갤럭시 Z 폴드8 펼침 등)에서 자동으로 collapsed = true 아이콘 레일로 전환하고 Expanded 태블릿에서 전체 펼칩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSidebar, HSidebarGroup, HSidebarItem',
      module: 'core',
      preview: `@State private var selection = "inbox"

HSidebar(
    groups: [
        HSidebarGroup(title: "Workspace", items: [
            HSidebarItem(value: "inbox", label: "Inbox", icon: .inbox, badgeCount: 4),
            HSidebarItem(value: "chat", label: "Chat", icon: .chat),
            HSidebarItem(value: "tasks", label: "Tasks", icon: .listChecks),
        ]),
    ],
    selection: $selection
)`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct WorkspaceSidebarView: View {
    @Binding var selection: String

    var body: some View {
        HSidebar(
            groups: [
                HSidebarGroup(title: "General", collapsible: true, items: [
                    HSidebarItem(value: "home", label: "Home", icon: .home),
                    HSidebarItem(value: "inbox", label: "Inbox", icon: .inbox, badgeCount: 5),
                ]),
                HSidebarGroup(title: "Operations", collapsible: true, items: [
                    HSidebarItem(value: "servers", label: "Servers", icon: .hardDrives),
                    HSidebarItem(value: "settings", label: "Settings", icon: .settings),
                ]),
            ],
            selection: $selection,
            width: 240
        ) {
            HText("Hana Portal", style: .headline)
                .padding()
        } footer: {
            HText("v0.4.0", style: .caption, tone: .tertiary)
                .padding()
        }
    }
}`,
      examples: {
        Links: `@State private var selection = "home"

HSidebar(
    groups: [
        HSidebarGroup(items: [
            HSidebarItem(value: "home", label: "Overview", icon: .home),
            HSidebarItem(value: "docs", label: "Docs", icon: .bookOpen),
            HSidebarItem(value: "billing", label: "Billing", icon: .wallet, disabled: true),
        ]),
    ],
    selection: $selection
)`,
        Rail: `@State private var selection = "home"

HSidebar(
    groups: [
        HSidebarGroup(items: [
            HSidebarItem(value: "home", label: "Home", icon: .home),
            HSidebarItem(value: "chat", label: "Chat", icon: .chat),
            HSidebarItem(value: "settings", label: "Settings", icon: .settings),
        ]),
    ],
    selection: $selection,
    width: 180
)`,
        'Sub Items': `@State private var selection = "rules"

HSidebar(
    groups: [
        HSidebarGroup(title: "Automation", collapsible: true, items: [
            HSidebarItem(value: "rules", label: "Heating rules", icon: .sliders),
            HSidebarItem(value: "schedules", label: "Schedules", icon: .calendar),
        ]),
    ],
    selection: $selection
)`,
        'Leading and Trailing': `@State private var selection = "inbox"

HSidebar(
    groups: [
        HSidebarGroup(title: "Activity", items: [
            HSidebarItem(value: "inbox", label: "Inbox", icon: .inbox, badgeCount: 12),
            HSidebarItem(value: "reviews", label: "Reviews", icon: .checkCircle, badgeCount: 2),
        ]),
    ],
    selection: $selection
) {
    HText("Workspace", style: .headline).padding()
} footer: {
    HButton("Sign out", variant: .ghost, size: .sm) {}.padding()
}`,
        'Simple Form': `@State private var selection = "all"

HSidebar(
    groups: [
        HSidebarGroup(items: [
            HSidebarItem(value: "all", label: "All items"),
            HSidebarItem(value: "starred", label: "Starred"),
            HSidebarItem(value: "archived", label: "Archived"),
        ]),
    ],
    selection: $selection
)`,
      },
      props: [
        ['groups', '[HSidebarGroup<Value>]', '', { en: 'Grouped navigation sections (id, title, collapsible, items: [HSidebarItem<Value>]).', ko: '내비게이션 그룹 배열(id, title, collapsible, items).' }],
        ['selection', 'Binding<Value>', '', { en: 'Two-way binding for the selected item value.', ko: '현재 선택된 항목 값 바인딩.' }],
        ['width', 'CGFloat', '240', { en: 'Fixed sidebar width in points.', ko: '사이드바 고정 너비(pt).' }],
        ['header', '@ViewBuilder () -> Header', 'EmptyView()', { en: 'Optional pinned header above the scrollable groups.', ko: '스크롤 영역 위에 고정되는 선택 헤더 뷰.' }],
        ['footer', '@ViewBuilder () -> Footer', 'EmptyView()', { en: 'Optional pinned footer below the scrollable groups.', ko: '스크롤 영역 아래 고정되는 선택 푸터 뷰.' }],
      ],
      notes: [
        {
          en: 'Tracks pointer hover per item on macOS and iPadOS using theme.color.stateHover, switches active icons to .fill weight, and marks selected rows with [.isButton, .isSelected] VoiceOver traits.',
          ko: 'macOS·iPadOS에서 항목별 호버를 theme.color.stateHover로 강조하고 활성 아이콘을 .fill로 전환하며 선택 행에 [.isButton, .isSelected] VoiceOver 특성을 부여합니다.',
        },
        {
          en: 'Can be placed inside HAppShell or inside a native macOS NavigationSplitView sidebar column with custom header/footer branding.',
          ko: 'HAppShell뿐 아니라 macOS 네이티브 NavigationSplitView의 사이드바 열 안에도 커스텀 헤더·푸터와 함께 배치할 수 있습니다.',
        },
      ],
    },
  },

  'split-view': {
    compose: {
      symbol: 'HSplitView',
      module: 'core',
      preview: `var selectedId by remember { mutableStateOf<String?>(null) }

HSplitView(
    showDetailOnCompact = selectedId != null,
    list = {
        HList(outlined = false) {
            HListRow("Thread #1", selected = selectedId == "1", onClick = { selectedId = "1" })
            HDivider(inset = true)
            HListRow("Thread #2", selected = selectedId == "2", onClick = { selectedId = "2" })
        }
    },
    detail = {
        Column {
            HPageHeader(title = "Detail", onBack = { selectedId = null })
            HText("Selected: \${selectedId ?: "None"}", modifier = Modifier.padding(HanaTheme.space.s6))
        }
    },
)`,
      usage: `import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.*

@Composable
fun MasterDetailScreen() {
    var selected by remember { mutableStateOf<String?>(null) }

    HSplitView(
        showDetailOnCompact = selected != null,
        listWidth = 300.dp,
        list = {
            HList(outlined = false) {
                listOf("Inbox", "Alerts", "Logs").forEachIndexed { idx, item ->
                    if (idx > 0) HDivider(inset = true)
                    HListRow(title = item, selected = selected == item, chevron = true, onClick = { selected = item })
                }
            }
        },
        detail = {
            Column(modifier = Modifier.fillMaxSize()) {
                HPageHeader(title = selected ?: "Select an item", onBack = { selected = null })
                HText("Detail pane content", modifier = Modifier.padding(HanaTheme.space.s6))
            }
        },
    )
}`,
      examples: {
        'Side Panel': `HSplitView(
    listWidth = 260.dp,
    list = {
        Column(modifier = Modifier.padding(HanaTheme.space.s5), verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
            HSectionTitle("Filters")
            HListRow(title = "Active only", meta = "14", onClick = {})
            HListRow(title = "Failed", meta = "2", onClick = {})
        }
    },
    detail = {
        Column(modifier = Modifier.padding(HanaTheme.space.s6)) {
            HText("Main workspace", variant = HTextVariant.Title3)
        }
    },
)`,
      },
      props: [
        ['list', '@Composable () -> Unit', '', { en: 'Primary leading/master pane composable.', ko: '좌측 목록·마스터 패널 컴포저블.' }],
        ['detail', '@Composable () -> Unit', '', { en: 'Secondary trailing/detail pane composable.', ko: '우측 상세 패널 컴포저블.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the root BoxWithConstraints.', ko: '루트 BoxWithConstraints에 적용되는 Compose Modifier.' }],
        ['showDetailOnCompact', 'Boolean', 'false', { en: 'Controls whether detail or list is visible on Compact phone screens.', ko: 'Compact 폰 화면에서 detail과 list 중 어느 쪽을 표시할지 결정합니다.' }],
        ['listWidth', 'Dp?', 'null (space.s12 * 5)', { en: 'Width of the leading pane on Medium and Expanded windows.', ko: 'Medium·Expanded 화면에서 좌측 패널의 너비(Dp).' }],
      ],
      notes: [
        {
          en: 'Uses HanaWindowClass.fromWidth to show a single pane on Compact phones and a side-by-side Row separated by a vertical HDivider on Medium/Expanded devices including Galaxy Z Fold8 unfolded.',
          ko: 'HanaWindowClass.fromWidth로 Compact 폰에서는 단일 패널을, 갤럭시 Z 폴드8 펼침을 포함한 Medium·Expanded 기기에서는 세로 HDivider로 나뉜 2단 Row를 자동 표시합니다.',
        },
        {
          en: 'On Compact devices, hook BackHandler(enabled = showDetailOnCompact) to clear selection and return smoothly to the list pane.',
          ko: 'Compact 기기에서는 BackHandler(enabled = showDetailOnCompact)를 연결해 시스템 뒤로가기로 목록 패널에 자연스럽게 돌아가도록 합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSplitView',
      module: 'core',
      preview: `HSplitView(initialLeadingWidth: 260) {
    HList(inset: false) {
        HListRow(title: "Thread #1", selected: true, onTap: {})
        HDivider(inset: 16)
        HListRow(title: "Thread #2", onTap: {})
    }
} trailing: {
    VStack(spacing: 0) {
        HPageHeader(title: "Detail")
        HText("Detail pane content").padding()
        Spacer()
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct MasterDetailView: View {
    @State private var selected = "Inbox"

    var body: some View {
        HSplitView(
            initialLeadingWidth: 280,
            minLeadingWidth: 220,
            maxLeadingWidth: 420,
            resizable: true
        ) {
            HList(inset: false) {
                ForEach(["Inbox", "Alerts", "Logs"], id: \\.self) { item in
                    HListRow(title: item, selected: selected == item, showChevron: true) {
                        selected = item
                    }
                }
            }
        } trailing: {
            VStack(spacing: 0) {
                HPageHeader(title: selected)
                HText("Showing \\(selected) details").padding()
                Spacer()
            }
        }
    }
}`,
      examples: {
        'Side Panel': `HSplitView(initialLeadingWidth: 240, resizable: true) {
    VStack(alignment: .leading, spacing: 8) {
        HSectionTitle("Filters")
        HListRow(title: "Active only", icon: .activity, trailingText: "14", onTap: {})
        HListRow(title: "Failed", icon: .warningCircle, trailingText: "2", onTap: {})
        Spacer()
    }
    .padding()
} trailing: {
    VStack(alignment: .leading) {
        HText("Main workspace", style: .title3)
        Spacer()
    }
    .padding()
}`,
      },
      props: [
        ['initialLeadingWidth', 'CGFloat', '280', { en: 'Starting width of the leading pane in regular/desktop layouts.', ko: '일반·데스크톱 레이아웃에서 좌측 패널의 초기 너비(pt).' }],
        ['minLeadingWidth', 'CGFloat', '200', { en: 'Minimum width clamp when dragging the resize handle.', ko: '리사이즈 핸들 드래그 시 최소 너비 제한(pt).' }],
        ['maxLeadingWidth', 'CGFloat', '480', { en: 'Maximum width clamp when dragging the resize handle.', ko: '리사이즈 핸들 드래그 시 최대 너비 제한(pt).' }],
        ['resizable', 'Bool', 'true', { en: 'Enables a 10pt drag-to-resize divider handle between panes.', ko: '패널 사이에 10pt 폭의 드래그 리사이즈 핸들을 활성화합니다.' }],
        ['leading', '@ViewBuilder () -> Leading', '', { en: 'Leading list or inspector pane.', ko: '좌측 목록 또는 인스펙터 패널.' }],
        ['trailing', '@ViewBuilder () -> Trailing', '', { en: 'Trailing flexible detail pane.', ko: '남은 너비를 채우는 우측 상세 패널.' }],
      ],
      notes: [
        {
          en: 'Automatically collapses into a vertical VStack separated by HDivider when container width falls below theme.layout.compact, and switches to a resizable side-by-side split on iPadOS and macOS.',
          ko: '컨테이너 너비가 theme.layout.compact보다 좁으면 HDivider가 있는 수직 VStack으로 접히고, iPadOS와 macOS에서는 크기 조절 가능한 좌우 분할로 표시됩니다.',
        },
        {
          en: 'For top-level multi-column macOS windows with system sidebar toggle toolbar buttons, combine native NavigationSplitView with HSplitView inside detail panes.',
          ko: '시스템 사이드바 토글 툴바가 필요한 최상위 macOS 창에서는 네이티브 NavigationSplitView를 쓰고 상세 영역 내부 보조 분할에 HSplitView를 조합합니다.',
        },
      ],
    },
  },

  stat: {
    compose: {
      symbol: 'HStat, HStatGroup',
      module: 'core',
      preview: `HStat(
    label = "Active sessions",
    value = "1,284",
    delta = "+12.4%",
    deltaTone = HTone.Success,
    meta = "vs. last 7 days",
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*

@Composable
fun MetricsSummary() {
    HStatGroup(
        showDividers = true,
        content = listOf(
            { HStat(label = "Requests", value = "48.2K", delta = "+8.1%", deltaTone = HTone.Success) },
            { HStat(label = "Error rate", value = "0.14%", delta = "-0.03%", deltaTone = HTone.Success) },
            { HStat(label = "P95 latency", value = "142ms", delta = "+18ms", deltaTone = HTone.Warning) },
        ),
    )
}`,
      examples: {
        Sizes: `HStatGroup(
    showDividers = false,
    content = listOf(
        { HStat(label = "Tokens", value = "2.4M", meta = "Today") },
        { HStat(label = "Cost", value = "$14.80", delta = "-4.2%", deltaTone = HTone.Success) },
    ),
)`,
        'Tone and Icon': `HStat(
    label = "Uptime",
    value = "99.98%",
    delta = "+0.02%",
    deltaTone = HTone.Success,
    leading = { HIcon(HIconName.Heartbeat, size = HIconSize.Sm, tint = HanaTheme.color.success) },
)`,
        StatGroup: `HCard {
    HStatGroup(
        showDividers = true,
        content = listOf(
            { HStat(label = "Open PRs", value = "6", delta = "+2", deltaTone = HTone.Info) },
            { HStat(label = "Merged", value = "34", delta = "+15%", deltaTone = HTone.Success) },
            { HStat(label = "Failed CI", value = "1", delta = "needs fix", deltaTone = HTone.Danger) },
        ),
    )
}`,
        'Auto Columns': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s5)) {
    HStatGroup(
        content = listOf(
            { HStat(label = "CPU", value = "34%", meta = "8 cores") },
            { HStat(label = "Memory", value = "12.4 GB", meta = "of 32 GB") },
        ),
    )
}`,
      },
      props: [
        ['label', 'String', '', { en: 'Caption label describing the metric.', ko: '지표를 설명하는 캡션 레이블.' }],
        ['value', 'String', '', { en: 'Primary Title2 metric value rendered with tabularNums = true.', ko: 'tabularNums = true가 적용된 Title2 주 지표 값.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the stat column.', ko: '지표 Column에 적용되는 Compose Modifier.' }],
        ['delta', 'String?', 'null', { en: 'Optional delta string rendered alongside the value with tabular digits.', ko: '값 옆에 고정폭 숫자로 표시되는 변화량 문자열.' }],
        ['deltaTone', 'HTone', 'HTone.Neutral', { en: 'Semantic text color tone for delta.', ko: '변화량 텍스트의 시맨틱 톤.' }],
        ['meta', 'String?', 'null', { en: 'Optional tertiary helper caption below the value.', ko: '값 아래에 표시되는 보조 설명.' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Optional leading icon or status dot placed next to label.', ko: '레이블 왼쪽에 배치되는 아이콘 또는 상태 점 슬롯.' }],
      ],
      notes: [
        {
          en: 'HStat enables tabularNums = true on both value and delta so live telemetry counters remain aligned without jitter.',
          ko: 'HStat은 value와 delta 모두에 tabularNums = true를 적용해 실시간 지표가 갱신되어도 숫자가 좌우로 흔들리지 않습니다.',
        },
        {
          en: 'HStatGroup distributes items equally across a Row with optional vertical HDivider hairlines; on narrow Compact phones keep groups to 2-3 metrics.',
          ko: 'HStatGroup은 Row에 항목을 균등 배분하고 선택적으로 세로 HDivider를 그리며, Compact 폰에서는 한 행에 2~3개 지표 구성을 권장합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HStat, HStatGroup',
      module: 'core',
      preview: `HStat(
    label: "Active sessions",
    value: "1,284",
    delta: "+12.4%",
    direction: .up,
    helper: "vs. last 7 days"
)`,
      usage: `import SwiftUI
import HanaUICore

struct MetricsSummaryView: View {
    var body: some View {
        HStatGroup(columns: 3) {
            HStat(label: "Requests", value: "48.2", unit: "K", delta: "+8.1%", direction: .up)
            HStat(label: "Error rate", value: "0.14", unit: "%", delta: "-0.03%", deltaTone: .success, direction: .down)
            HStat(label: "P95 latency", value: "142", unit: "ms", delta: "+18ms", deltaTone: .warning, direction: .up)
        }
    }
}`,
      examples: {
        Sizes: `HStatGroup(columns: 2) {
    HStat(label: "Tokens", value: "2.4", unit: "M", helper: "Today")
    HStat(label: "Cost", value: "$14.80", delta: "-4.2%", deltaTone: .success, direction: .down)
}`,
        'Tone and Icon': `HStat(
    label: "Uptime",
    value: "99.98",
    unit: "%",
    delta: "+0.02%",
    deltaTone: .success,
    direction: .up,
    helper: "30-day rolling average"
)`,
        StatGroup: `HCard {
    HStatGroup(columns: 3) {
        HStat(label: "Open PRs", value: "6", delta: "+2", deltaTone: .info, direction: .up)
        HStat(label: "Merged", value: "34", delta: "+15%", direction: .up)
        HStat(label: "Failed CI", value: "1", delta: "needs fix", deltaTone: .danger, direction: .flat)
    }
}`,
        'Auto Columns': `HStatGroup(columns: 2) {
    HStat(label: "CPU", value: "34", unit: "%", helper: "8 cores")
    HStat(label: "Memory", value: "12.4", unit: "GB", helper: "of 32 GB")
}`,
      },
      props: [
        ['label', 'String', '', { en: 'Secondary caption describing the metric.', ko: '지표를 설명하는 보조 캡션.' }],
        ['value', 'String', '', { en: 'Primary Title2 metric rendered with tabular figures.', ko: '고정폭 숫자로 렌더링되는 Title2 지표 값.' }],
        ['unit', 'String?', 'nil', { en: 'Optional unit suffix aligned on firstTextBaseline (e.g. "ms", "%", "GB").', ko: 'firstTextBaseline에 맞춰 표시되는 단위 접미사(예: "ms", "%", "GB").' }],
        ['delta', 'String?', 'nil', { en: 'Optional delta pill text rendered with tabular figures.', ko: '고정폭 숫자로 표시되는 변화량 알약 텍스트.' }],
        ['deltaTone', 'HTone?', 'nil', { en: 'Explicit tone overriding automatic direction tone (.up -> .success, .down -> .danger, .flat -> .neutral).', ko: 'direction 기본 톤(.up -> .success, .down -> .danger)을 덮어쓰는 명시적 톤.' }],
        ['direction', 'HStatDeltaDirection?', 'nil', { en: 'Trend arrow inside the delta capsule: .up, .down, or .flat.', ko: '변화량 배지 안의 추세 화살표: .up, .down, .flat.' }],
        ['helper', 'String?', 'nil', { en: 'Optional tertiary helper caption beneath the metric.', ko: '지표 아래에 표시되는 보조 설명.' }],
      ],
      notes: [
        {
          en: 'Combines label, value, unit, delta, and helper via .accessibilityElement(children: .combine) so VoiceOver reads each KPI card as a single natural metric.',
          ko: '.accessibilityElement(children: .combine)로 레이블·값·단위·변화량·보조 설명을 묶어 VoiceOver가 각 지표를 한 문장으로 읽습니다.',
        },
        {
          en: 'HStatGroup(columns:) uses LazyVGrid with flexible columns so KPI dashboards scale cleanly across iPhone, iPad, and resizable macOS windows.',
          ko: 'HStatGroup(columns:)는 가변 열 LazyVGrid를 사용해 iPhone, iPad, 크기 조절 가능한 macOS 창에서 대시보드 지표를 균형 있게 배치합니다.',
        },
      ],
    },
  },

  'status-dot': {
    compose: {
      symbol: 'HStatusDot',
      module: 'core',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s5)) {
    HStatusDot(state = HStatusDotState.Running, label = "Running")
    HStatusDot(state = HStatusDotState.Waiting, label = "Waiting")
    HStatusDot(state = HStatusDotState.Done, label = "Done")
    HStatusDot(state = HStatusDotState.Failed, label = "Failed")
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun AgentStateBadge(state: HStatusDotState) {
    HStatusDot(
        state = state,
        label = state.name,
    )
}`,
      examples: {
        'Agent States': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HStatusDot(state = HStatusDotState.Running, label = "Running")
    HStatusDot(state = HStatusDotState.Waiting, label = "Waiting")
    HStatusDot(state = HStatusDotState.Done, label = "Done")
    HStatusDot(state = HStatusDotState.Failed, label = "Failed")
    HStatusDot(state = HStatusDotState.Stopped, label = "Stopped")
}`,
        Sizes: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
    verticalAlignment = Alignment.CenterVertically,
) {
    HStatusDot(tone = HTone.Success, label = "Online")
    HStatusDot(tone = HTone.Info, pulse = true, label = "Syncing")
}`,
        'Tones And Pulse': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HStatusDot(tone = HTone.Success, label = "Healthy")
    HStatusDot(tone = HTone.Warning, label = "Degraded")
    HStatusDot(tone = HTone.Danger, pulse = true, label = "Alert")
    HStatusDot(tone = HTone.Violet, pulse = true, label = "Agent")
}`,
        Standalone: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HStatusDot(state = HStatusDotState.Running)
    HStatusDot(state = HStatusDotState.Done)
    HStatusDot(state = HStatusDotState.Failed)
    HStatusDot(state = HStatusDotState.Stopped)
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the indicator row.', ko: '상태 점 Row에 적용되는 Compose Modifier.' }],
        ['state', 'HStatusDotState?', 'null', { en: 'Agent lifecycle preset: Running (Info + pulse), Waiting (Accent), Done (Success), Failed (Danger), Stopped (Neutral).', ko: '에이전트 상태 프리셋: Running(Info + 펄스), Waiting(Accent), Done(Success), Failed(Danger), Stopped(Neutral).' }],
        ['tone', 'HTone', 'HTone.Neutral', { en: 'Fallback semantic tone used when state is null.', ko: 'state가 null일 때 사용하는 시맨틱 톤.' }],
        ['pulse', 'Boolean', 'state == HStatusDotState.Running', { en: 'Animates an expanding ripple ring (automatically paused under reduced motion).', ko: '확장 펄스 링을 애니메이션합니다(동작 줄이기 시 자동 정지).' }],
        ['label', 'String?', 'null', { en: 'Optional inline Caption label displayed beside the dot.', ko: '점 옆에 나란히 표시되는 선택 Caption 레이블.' }],
      ],
      notes: [
        {
          en: 'Checks rememberReducedMotion() before starting the infinite pulse transition so users who disable Android animator duration scale never see pulsing rings.',
          ko: 'rememberReducedMotion()을 확인해 안드로이드 애니메이터 배율이 꺼진 환경에서는 무한 펄스 링을 자동으로 중단합니다.',
        },
        {
          en: 'When rendering a standalone dot without label, attach Modifier.semantics { contentDescription = "..." } so TalkBack communicates status clearly.',
          ko: 'label 없이 점만 단독 표시할 때는 Modifier.semantics { contentDescription = "..." }를 붙여 TalkBack이 상태를 전달하게 합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HStatusDot',
      module: 'core',
      preview: `HStack(spacing: 14) {
    HStatusDot(tone: .info, pulse: true, label: "Running")
    HStatusDot(tone: .accent, label: "Waiting")
    HStatusDot(tone: .success, label: "Done")
    HStatusDot(tone: .danger, label: "Failed")
}`,
      usage: `import SwiftUI
import HanaUICore

struct ConnectionStatusView: View {
    let isSyncing: Bool

    var body: some View {
        HStatusDot(
            tone: isSyncing ? .info : .success,
            size: .md,
            pulse: isSyncing,
            label: isSyncing ? "Syncing" : "Connected"
        )
    }
}`,
      examples: {
        'Agent States': `HStack(spacing: 12) {
    HStatusDot(tone: .info, pulse: true, label: "Running")
    HStatusDot(tone: .accent, label: "Waiting")
    HStatusDot(tone: .success, label: "Done")
    HStatusDot(tone: .danger, label: "Failed")
    HStatusDot(tone: .neutral, label: "Stopped")
}`,
        Sizes: `HStack(spacing: 14) {
    HStatusDot(tone: .success, size: .sm, label: "Small")
    HStatusDot(tone: .success, size: .md, label: "Medium")
    HStatusDot(tone: .success, size: .lg, label: "Large")
}`,
        'Tones And Pulse': `HStack(spacing: 14) {
    HStatusDot(tone: .success, label: "Healthy")
    HStatusDot(tone: .warning, label: "Degraded")
    HStatusDot(tone: .danger, pulse: true, label: "Alert")
    HStatusDot(tone: .violet, pulse: true, label: "Agent")
}`,
        Standalone: `HStack(spacing: 8) {
    HStatusDot(tone: .info, pulse: true)
    HStatusDot(tone: .success)
    HStatusDot(tone: .danger)
    HStatusDot(tone: .neutral)
}`,
      },
      props: [
        ['tone', 'HTone', '.success', { en: 'Semantic dot color token (.neutral uses textTertiary).', ko: '시맨틱 점 색상 토큰(.neutral은 textTertiary 사용).' }],
        ['size', 'HStatusDotSize', '.md', { en: 'Diameter preset: .sm (6pt), .md (8pt), or .lg (10pt).', ko: '지름 프리셋: .sm(6pt), .md(8pt), .lg(10pt).' }],
        ['pulse', 'Bool', 'false', { en: 'Shows a continuous 1.5s pulse halo when Reduce Motion is disabled.', ko: '동작 줄이기가 꺼져 있을 때 1.5초 주기의 펄스 링을 표시합니다.' }],
        ['label', 'String?', 'nil', { en: 'Optional inline Callout text paired with the dot.', ko: '점 옆에 표시되는 선택 Callout 레이블.' }],
      ],
      notes: [
        {
          en: 'Combines the indicator and label with .accessibilityElement(children: .combine) and falls back to tone.rawValue as the VoiceOver accessibilityLabel when standalone.',
          ko: '.accessibilityElement(children: .combine)로 점과 텍스트를 합치며, 단독 점일 때는 tone.rawValue를 VoiceOver accessibilityLabel로 제공합니다.',
        },
        {
          en: 'Reads @Environment(\\.accessibilityReduceMotion) to freeze pulse halos on iOS and macOS when Reduce Motion is enabled.',
          ko: '@Environment(\\.accessibilityReduceMotion)을 읽어 iOS·macOS에서 동작 줄이기 활성화 시 펄스 애니메이션을 멈춥니다.',
        },
      ],
    },
  },

  'tab-bar': {
    compose: {
      symbol: 'HTabBar, HTabBarItem',
      module: 'core',
      preview: `var active by remember { mutableStateOf("home") }

HTabBar(
    items = listOf(
        HTabBarItem("home", "Home", icon = HIconName.Home),
        HTabBarItem("chat", "Chat", icon = HIconName.Chat, badgeCount = 3),
        HTabBarItem("alerts", "Alerts", icon = HIconName.Bell, badgeDot = true),
        HTabBarItem("settings", "Settings", icon = HIconName.Settings),
    ),
    value = active,
    onValueChange = { active = it },
)`,
      usage: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun MainTabBar(current: String, onSelect: (String) -> Unit) {
    HTabBar(
        items = listOf(
            HTabBarItem("home", "Home", icon = HIconName.Home),
            HTabBarItem("chat", "Chat", icon = HIconName.Chat, badgeCount = 5),
            HTabBarItem("library", "Library", icon = HIconName.Folder),
            HTabBarItem("settings", "Settings", icon = HIconName.Settings),
        ),
        value = current,
        onValueChange = onSelect,
    )
}`,
      examples: {
        Links: `var route by remember { mutableStateOf("home") }

HTabBar(
    items = listOf(
        HTabBarItem("home", "Home", icon = HIconName.Home),
        HTabBarItem("search", "Search", icon = HIconName.Search),
        HTabBarItem("profile", "Profile", icon = HIconName.User),
    ),
    value = route,
    onValueChange = { route = it },
)`,
        Badge: `var active by remember { mutableStateOf("inbox") }

HTabBar(
    items = listOf(
        HTabBarItem("inbox", "Inbox", icon = HIconName.Inbox, badgeCount = 14),
        HTabBarItem("updates", "Updates", icon = HIconName.Bell, badgeDot = true),
        HTabBarItem("done", "Done", icon = HIconName.CheckCircle),
    ),
    value = active,
    onValueChange = { active = it },
)`,
        'Active Icon': `var active by remember { mutableStateOf("star") }

HTabBar(
    items = listOf(
        HTabBarItem("home", "Home", icon = HIconName.Home),
        HTabBarItem("star", "Starred", icon = HIconName.Star),
        HTabBarItem("heart", "Saved", icon = HIconName.Heart),
    ),
    value = active,
    onValueChange = { active = it },
)`,
      },
      props: [
        ['items', 'List<HTabBarItem>', '', { en: 'Bottom navigation items (value, label, icon: HIconName, badgeCount, badgeDot, enabled).', ko: '하단 탭 항목 목록(value, label, icon, badgeCount, badgeDot, enabled).' }],
        ['value', 'String', '', { en: 'Currently selected HTabBarItem.value.', ko: '현재 선택된 HTabBarItem.value.' }],
        ['onValueChange', '(String) -> Unit', '', { en: 'Callback invoked when a tab item is tapped.', ko: '탭을 눌렀을 때 선택 값을 전달하는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier (add navigationBarsPadding() for edge-to-edge Android screens).', ko: 'Compose Modifier(Edge-to-Edge 화면에서는 navigationBarsPadding() 추가 권장).' }],
      ],
      notes: [
        {
          en: 'Active tabs automatically upgrade their HIcon weight from Regular to Fill, switch label weight to SemiBold, and apply Role.Tab semantics for TalkBack.',
          ko: '선택된 탭은 HIcon 굵기를 Regular에서 Fill로 자동 전환하고 레이블을 SemiBold로 강조하며 TalkBack용 Role.Tab 시맨틱을 제공합니다.',
        },
        {
          en: 'Pair HTabBar with HAppShell so Compact Android phones show the bottom bar while Galaxy Z Fold8 unfolded and tablets switch automatically to HSidebar.',
          ko: 'HAppShell과 함께 쓰면 Compact 안드로이드 폰에서는 하단 HTabBar를, 갤럭시 Z 폴드8 펼침과 태블릿에서는 HSidebar를 자동 전환합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTabBar, HTabBarItem',
      module: 'core',
      preview: `@State private var selection = "home"

HTabBar(
    items: [
        HTabBarItem(value: "home", label: "Home", icon: .home),
        HTabBarItem(value: "chat", label: "Chat", icon: .chat, badgeCount: 3),
        HTabBarItem(value: "alerts", label: "Alerts", icon: .bell, badgeDot: true),
        HTabBarItem(value: "settings", label: "Settings", icon: .settings),
    ],
    selection: $selection
)`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct MainTabBarView: View {
    @Binding var selection: String

    var body: some View {
        HTabBar(
            items: [
                HTabBarItem(value: "home", label: "Home", icon: .home),
                HTabBarItem(value: "chat", label: "Chat", icon: .chat, badgeCount: 5),
                HTabBarItem(value: "library", label: "Library", icon: .folder),
                HTabBarItem(value: "settings", label: "Settings", icon: .settings),
            ],
            selection: $selection
        )
    }
}`,
      examples: {
        Links: `@State private var route = "home"

HTabBar(
    items: [
        HTabBarItem(value: "home", label: "Home", icon: .home),
        HTabBarItem(value: "search", label: "Search", icon: .search),
        HTabBarItem(value: "profile", label: "Profile", icon: .user),
    ],
    selection: $route
)`,
        Badge: `@State private var selection = "inbox"

HTabBar(
    items: [
        HTabBarItem(value: "inbox", label: "Inbox", icon: .inbox, badgeCount: 14),
        HTabBarItem(value: "updates", label: "Updates", icon: .bell, badgeDot: true),
        HTabBarItem(value: "done", label: "Done", icon: .checkCircle),
    ],
    selection: $selection
)`,
        'Active Icon': `@State private var selection = "star"

HTabBar(
    items: [
        HTabBarItem(value: "home", label: "Home", icon: .home),
        HTabBarItem(value: "star", label: "Starred", icon: .star),
        HTabBarItem(value: "heart", label: "Saved", icon: .heart),
    ],
    selection: $selection
)`,
      },
      props: [
        ['items', '[HTabBarItem<Value>]', '', { en: 'Tab bar destinations (value, label, icon: HIconName, badgeCount, badgeDot).', ko: '탭바 목적지 배열(value, label, icon, badgeCount, badgeDot).' }],
        ['selection', 'Binding<Value>', '', { en: 'Two-way binding to the active tab value.', ko: '현재 활성 탭 값 바인딩.' }],
      ],
      notes: [
        {
          en: 'Each tab guarantees a 52pt minimum height hit target, fires HanaHaptics.selection() on iOS tap, switches the icon to .fill weight, and marks selected items with [.isButton, .isSelected] VoiceOver traits.',
          ko: '각 탭은 최소 52pt 터치 높이를 보장하며 iOS 탭 시 HanaHaptics.selection()을 실행하고 아이콘을 .fill 굵기로 바꾸며 [.isButton, .isSelected] VoiceOver 특성을 설정합니다.',
        },
        {
          en: 'Keep bottom tab bars to 3-5 destinations on iPhone; HAppShell automatically promotes the same destinations into HSidebar on iPadOS and macOS.',
          ko: 'iPhone 하단 탭바는 3~5개 항목을 권장하며, HAppShell을 쓰면 같은 목적지가 iPadOS·macOS에서 HSidebar로 자동 승격됩니다.',
        },
      ],
    },
  },

  table: {
    compose: {
      symbol: 'HTable, HTableColumn, HTableSort',
      module: 'core',
      preview: `data class DecisionRow(val id: String, val title: String, val state: String)

HTable(
    columns = listOf(
        HTableColumn("title", "Decision", width = 220.dp) { HText(it.title) },
        HTableColumn("state", "Status", width = 100.dp, alignEnd = true) { HTag(it.state) },
    ),
    rows = listOf(
        DecisionRow("a", "Reorder portal deploys", "Pending"),
        DecisionRow("b", "Retire legacy runner", "Closed"),
    ),
    rowKey = { it.id },
)`,
      usage: `import androidx.compose.runtime.*
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.*

data class ModelRow(val model: String, val calls: Int, val fails: Int)

@Composable
fun UsageTable(rows: List<ModelRow>) {
    var sort by remember { mutableStateOf<HTableSort?>(null) }
    val sorted = remember(rows, sort) {
        sortTableRows(rows, sort) { r, key ->
            when (key) {
                "calls" -> r.calls
                "fails" -> r.fails
                else -> r.model
            }
        }
    }

    HTable(
        columns = listOf(
            HTableColumn("model", "Model", width = 160.dp, sortable = true) { HText(it.model, variant = HTextVariant.Code) },
            HTableColumn("calls", "Calls", width = 100.dp, sortable = true, alignEnd = true) { HText(it.calls.toString(), tabularNums = true) },
            HTableColumn("fails", "Fails", width = 90.dp, sortable = true, alignEnd = true) {
                HText(it.fails.toString(), tabularNums = true, tone = if (it.fails > 0) HTextTone.Danger else HTextTone.Primary)
            },
        ),
        rows = sorted,
        rowKey = { it.model },
        sort = sort,
        onSortChange = { sort = it },
    )
}`,
      examples: {
        'Rich Cells': `data class Item(val id: String, val title: String, val whenText: String, val status: String, val tone: HTone)

HTable(
    columns = listOf(
        HTableColumn("title", "Decision", width = 220.dp) { r ->
            Column {
                HLink(r.title, onClick = {})
                HText(r.id, variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
            }
        },
        HTableColumn("when", "Time", width = 90.dp) { HText(it.whenText, variant = HTextVariant.Caption) },
        HTableColumn("status", "Status", width = 100.dp, alignEnd = true) { HTag(it.status, tone = it.tone) },
    ),
    rows = listOf(
        Item("ai_8f21", "Reorder portal deploys", "Yesterday", "Pending", HTone.Warning),
        Item("ai_7c02", "Retire legacy runner", "3d ago", "Closed", HTone.Neutral),
    ),
    rowKey = { it.id },
)`,
        'Numbers and Tone': `data class Metric(val model: String, val calls: String, val fail: Int)

HTable(
    columns = listOf(
        HTableColumn("model", "Model", width = 140.dp) { HText(it.model, variant = HTextVariant.Code) },
        HTableColumn("calls", "Calls", width = 100.dp, alignEnd = true) { HText(it.calls, tabularNums = true) },
        HTableColumn("fail", "Failures", width = 90.dp, alignEnd = true) {
            HText(it.fail.toString(), tabularNums = true, tone = if (it.fail > 0) HTextTone.Danger else HTextTone.Primary)
        },
    ),
    rows = listOf(Metric("opus-5-5", "1,204", 0), Metric("gemini-4", "312", 3)),
    rowKey = { it.model },
)`,
        Empty: `HTable<String>(
    columns = listOf(
        HTableColumn("name", "Name", width = 160.dp) { HText(it) },
        HTableColumn("at", "Scheduled", width = 120.dp) { HText(it) },
    ),
    rows = emptyList(),
    rowKey = { it },
    emptyState = { HEmptyState(title = "No schedules") },
)`,
        'Scroll and No Header': `data class Device(val id: String, val name: String, val room: String, val temp: String)

HTable(
    columns = listOf(
        HTableColumn("name", "Device", width = 120.dp) { HText(it.name) },
        HTableColumn("room", "Room", width = 100.dp) { HText(it.room, tone = HTextTone.Secondary) },
        HTableColumn("temp", "Temp", width = 90.dp, alignEnd = true) { HText(it.temp, tabularNums = true) },
    ),
    rows = listOf(Device("1", "Boiler", "Living", "22.5°C"), Device("2", "Heater", "Bedroom", "-")),
    rowKey = { it.id },
    density = HTableDensity.Sm,
)`,
        Compound: `var selected by remember { mutableStateOf(setOf("091e7e9")) }
data class Deploy(val sha: String, val duration: String)

HTable(
    columns = listOf(
        HTableColumn("sha", "Commit", width = 140.dp) { HText(it.sha, variant = HTextVariant.Code) },
        HTableColumn("duration", "Duration", width = 120.dp, alignEnd = true) { HText(it.duration, tabularNums = true) },
    ),
    rows = listOf(Deploy("091e7e9", "2m 10s"), Deploy("2446bda", "Failed")),
    rowKey = { it.sha },
    selectable = true,
    selectedKeys = selected,
    onSelectionChange = { selected = it },
)`,
      },
      props: [
        ['columns', 'List<HTableColumn<T>>', '', { en: 'Column definitions (key, header, width, weight, sortable, alignEnd, cell).', ko: '열 정의 목록(key, header, width, weight, sortable, alignEnd, cell).' }],
        ['rows', 'List<T>', '', { en: 'Data rows rendered in order (use sortTableRows for pure client-side sorting).', ko: '표시할 데이터 행 목록(sortTableRows로 클라이언트 정렬 가능).' }],
        ['rowKey', '(T) -> String', '', { en: 'Stable unique key extractor for selection state and row identity.', ko: '선택 상태와 행 식별을 위한 고유 키 추출 함수.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the horizontally scrollable table container.', ko: '가로 스크롤 표 컨테이너에 적용되는 Compose Modifier.' }],
        ['density', 'HTableDensity', 'HTableDensity.Md', { en: 'Row vertical padding density: Sm or Md.', ko: '행 세로 밀도: Sm 또는 Md.' }],
        ['sort', 'HTableSort?', 'null', { en: 'Active column sort state (columnKey, direction: HSortDirection.Asc/Desc).', ko: '현재 정렬 상태(columnKey, direction).' }],
        ['onSortChange', '((HTableSort) -> Unit)?', 'null', { en: 'Callback invoked when tapping a sortable column header.', ko: '정렬 가능 열 헤더 클릭 시 호출되는 콜백.' }],
        ['selectable', 'Boolean', 'false', { en: 'Prepends a header select-all HCheckbox and per-row checkboxes.', ko: '헤더 전체 선택 HCheckbox와 행별 체크박스를 추가합니다.' }],
        ['selectedKeys', 'Set<String>', 'emptySet()', { en: 'Controlled set of selected row keys.', ko: '선택된 행 키 집합.' }],
        ['onSelectionChange', '((Set<String>) -> Unit)?', 'null', { en: 'Callback invoked when row selection changes.', ko: '행 선택 상태 변경 콜백.' }],
        ['onRowClick', '((T) -> Unit)?', 'null', { en: 'Optional tap handler per data row.', ko: '각 데이터 행 클릭 핸들러.' }],
        ['emptyState', '(@Composable () -> Unit)?', 'null', { en: 'Custom composable shown when rows is empty (defaults to HEmptyState("No items")).', ko: 'rows가 비었을 때 표시되는 커스텀 뷰(기본값: HEmptyState("No items")).' }],
      ],
      notes: [
        {
          en: 'Built-in horizontalScroll lets multi-column tables pan smoothly on Compact phones without squishing cells, while Galaxy Z Fold8 unfolded and tablets display columns side by side.',
          ko: '내장 horizontalScroll 덕분에 Compact 폰에서도 셀이 찌그러지지 않고 가로로 매끄럽게 스크롤되며, 갤럭시 Z 폴드8 펼침과 태블릿에서는 모든 열이 넓게 표시됩니다.',
        },
        {
          en: 'Sortable column headers render ChevronUpDown, ChevronUp, or ChevronDown icons and announce interactive header buttons to TalkBack.',
          ko: '정렬 가능 열 헤더는 상태에 따라 ChevronUpDown·ChevronUp·ChevronDown 아이콘을 표시하며 TalkBack에서 버튼으로 안내됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTable, HTableColumn, HTableSortState',
      module: 'core',
      preview: `struct DecisionRow: Identifiable, Sendable {
    let id: String
    let title: String
    let state: String
}

HTable(
    rows: [
        DecisionRow(id: "a", title: "Reorder portal deploys", state: "Pending"),
        DecisionRow(id: "b", title: "Retire legacy runner", state: "Closed"),
    ],
    columns: [
        HTableColumn(id: "title", title: "Decision") { $0.title },
        HTableColumn(id: "state", title: "Status", alignment: .trailing) { row in
            HTag(row.state)
        },
    ]
)`,
      usage: `import SwiftUI
import HanaUICore

struct ModelRow: Identifiable, Sendable {
    var id: String { model }
    let model: String
    let calls: Int
    let fails: Int
}

struct UsageTableView: View {
    let rows: [ModelRow]
    @State private var sort: HTableSortState?
    @State private var selection: Set<String> = []

    var body: some View {
        HTable(
            rows: rows,
            columns: [
                HTableColumn(id: "model", title: "Model", sortable: true) { row in
                    HText(row.model, style: .code)
                },
                HTableColumn(id: "calls", title: "Calls", alignment: .trailing, width: 88, sortable: true, tabular: true) {
                    "\\($0.calls)"
                },
                HTableColumn(id: "fails", title: "Fails", alignment: .trailing, width: 72, sortable: true) { row in
                    HText("\\(row.fails)", tone: row.fails > 0 ? .danger : .primary, tabular: true)
                },
            ],
            density: .md,
            sort: $sort,
            selection: $selection
        )
    }
}`,
      examples: {
        'Rich Cells': `struct Decision: Identifiable, Sendable {
    let id: String
    let title: String
    let when: String
    let status: String
    let tone: HTone
}

HTable(
    rows: [
        Decision(id: "ai_8f21", title: "Reorder portal deploys", when: "Yesterday", status: "Pending", tone: .warning),
        Decision(id: "ai_7c02", title: "Retire legacy runner", when: "3d ago", status: "Closed", tone: .neutral),
    ],
    columns: [
        HTableColumn(id: "title", title: "Decision") { row in
            VStack(alignment: .leading, spacing: 2) {
                HText(row.title, style: .body)
                HText(row.id, style: .caption, tone: .tertiary)
            }
        },
        HTableColumn(id: "when", title: "Time", width: 88) { $0.when },
        HTableColumn(id: "status", title: "Status", alignment: .trailing, width: 92) { row in
            HTag(row.status, tone: row.tone)
        },
    ]
)`,
        'Numbers and Tone': `struct Metric: Identifiable, Sendable {
    var id: String { model }
    let model: String
    let calls: String
    let fail: Int
}

HTable(
    rows: [Metric(model: "opus-5-5", calls: "1,204", fail: 0), Metric(model: "gemini-4", calls: "312", fail: 3)],
    columns: [
        HTableColumn(id: "model", title: "Model") { HText($0.model, style: .code) },
        HTableColumn(id: "calls", title: "Calls", alignment: .trailing, tabular: true) { $0.calls },
        HTableColumn(id: "fail", title: "Failures", alignment: .trailing) { row in
            HText("\\(row.fail)", tone: row.fail > 0 ? .danger : .primary, tabular: true)
        },
    ]
)`,
        Empty: `struct Schedule: Identifiable, Sendable { let id: String; let name: String; let at: String }

HTable(
    rows: [Schedule](),
    columns: [
        HTableColumn(id: "name", title: "Name") { $0.name },
        HTableColumn(id: "at", title: "Scheduled") { $0.at },
    ],
    emptyTitle: "No schedules"
)`,
        'Scroll and No Header': `struct Device: Identifiable, Sendable { let id: Int; let name: String; let room: String; let temp: String }

HScrollArea(.horizontal) {
    HTable(
        rows: [Device(id: 1, name: "Boiler", room: "Living", temp: "22.5°C")],
        columns: [
            HTableColumn(id: "name", title: "Device", width: 120) { $0.name },
            HTableColumn(id: "room", title: "Room", width: 100) { $0.room },
            HTableColumn(id: "temp", title: "Temp", alignment: .trailing, width: 84, tabular: true) { $0.temp },
        ],
        density: .sm
    )
}`,
        Compound: `struct Deploy: Identifiable, Sendable { var id: String { sha }; let sha: String; let duration: String }
@State private var selected: Set<String> = ["091e7e9"]

HTable(
    rows: [Deploy(sha: "091e7e9", duration: "2m 10s"), Deploy(sha: "2446bda", duration: "Failed")],
    columns: [
        HTableColumn(id: "sha", title: "Commit") { HText($0.sha, style: .code) },
        HTableColumn(id: "duration", title: "Duration", alignment: .trailing, tabular: true) { $0.duration },
    ],
    selection: $selected
)`,
      },
      props: [
        ['rows', '[Row]', '', { en: 'Array of Identifiable & Sendable model rows.', ko: 'Identifiable & Sendable 모델 행 배열.' }],
        ['columns', '[HTableColumn<Row>]', '', { en: 'Column definitions (id, title, alignment, width, sortable, tabular/cell).', ko: '열 정의 배열(id, title, alignment, width, sortable, tabular·cell).' }],
        ['density', 'HDensity', '.md', { en: 'Row vertical padding density: .sm or .md.', ko: '행 세로 밀도: .sm 또는 .md.' }],
        ['sort', 'Binding<HTableSortState?>?', 'nil', { en: 'Optional binding controlling active sort columnId and direction (.ascending / .descending).', ko: '정렬 columnId와 direction(.ascending / .descending)을 제어하는 선택 바인딩.' }],
        ['selection', 'Binding<Set<Row.ID>>?', 'nil', { en: 'Optional multi-select binding rendering an indeterminate select-all header checkbox and row checkboxes.', ko: '부분 선택(indeterminate) 전체 체크박스와 행 체크박스를 활성화하는 선택 바인딩.' }],
        ['emptyTitle', 'String', '"No data"', { en: 'Title passed to the built-in HEmptyState when rows is empty.', ko: 'rows가 비었을 때 기본 HEmptyState에 전달되는 제목.' }],
        ['onRowTap', '((Row) -> Void)?', 'nil', { en: 'Callback invoked when tapping a row.', ko: '행을 탭할 때 호출되는 콜백.' }],
      ],
      notes: [
        {
          en: 'Provides native macOS/iPadOS row hover highlights (theme.color.stateHover), tri-state select-all HCheckbox, and HanaHaptics.selection() when toggling sortable headers on iOS.',
          ko: 'macOS·iPadOS 행 호버 강조(theme.color.stateHover), 3상태 전체 선택 HCheckbox, iOS 정렬 헤더 탭 시 HanaHaptics.selection()을 지원합니다.',
        },
        {
          en: 'Wrap wide multi-column tables in HScrollArea(.horizontal) on Compact iPhone screens so columns with explicit widths remain readable without truncation.',
          ko: '열이 많은 표는 Compact iPhone 화면에서 HScrollArea(.horizontal)로 감싸 고정 너비 열이 잘리지 않도록 합니다.',
        },
      ],
    },
  },

  tabs: {
    compose: {
      symbol: 'HTabs, HTabItem',
      module: 'core',
      preview: `var tab by remember { mutableStateOf("overview") }

HTabs(
    items = listOf(
        HTabItem("overview", "Overview"),
        HTabItem("logs", "Logs", badgeCount = 3),
        HTabItem("settings", "Settings"),
    ),
    value = tab,
    onValueChange = { tab = it },
)`,
      usage: `import androidx.compose.runtime.*
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun SectionTabs() {
    var tab by remember { mutableStateOf("all") }

    Column {
        HTabs(
            items = listOf(
                HTabItem("all", "All", icon = HIconName.ListBullets),
                HTabItem("active", "Active", icon = HIconName.Activity, badgeCount = 4),
                HTabItem("archived", "Archived", icon = HIconName.Archive),
            ),
            value = tab,
            onValueChange = { tab = it },
            variant = HTabsVariant.Underline,
        )
        HText("Showing: $tab", modifier = Modifier.padding(HanaTheme.space.s5))
    }
}`,
      examples: {
        Underline: `var tab by remember { mutableStateOf("a") }

HTabs(
    items = listOf(HTabItem("a", "Overview"), HTabItem("b", "Metrics"), HTabItem("c", "Alerts")),
    value = tab,
    onValueChange = { tab = it },
    variant = HTabsVariant.Underline,
)`,
        Pill: `var tab by remember { mutableStateOf("day") }

HTabs(
    items = listOf(HTabItem("day", "Day"), HTabItem("week", "Week"), HTabItem("month", "Month")),
    value = tab,
    onValueChange = { tab = it },
    variant = HTabsVariant.Pill,
)`,
        'Controlled, List Only': `var tab by remember { mutableStateOf("open") }

HTabs(
    items = listOf(HTabItem("open", "Open", badgeCount = 6), HTabItem("closed", "Closed")),
    value = tab,
    onValueChange = { tab = it },
)`,
        'Link Tabs': `var route by remember { mutableStateOf("summary") }

HTabs(
    items = listOf(
        HTabItem("summary", "Summary"),
        HTabItem("deploys", "Deploys"),
        HTabItem("env", "Env"),
    ),
    value = route,
    onValueChange = { route = it },
)`,
        Overflow: `var tab by remember { mutableStateOf("t1") }

HTabs(
    items = (1..8).map { HTabItem("t$it", "Channel $it") },
    value = tab,
    onValueChange = { tab = it },
    scrollable = true,
)`,
        'Leading Icon, Disabled': `var tab by remember { mutableStateOf("files") }

HTabs(
    items = listOf(
        HTabItem("files", "Files", icon = HIconName.Folder),
        HTabItem("members", "Members", icon = HIconName.Users, badgeCount = 2),
        HTabItem("billing", "Billing", icon = HIconName.Wallet, enabled = false),
    ),
    value = tab,
    onValueChange = { tab = it },
)`,
      },
      props: [
        ['items', 'List<HTabItem>', '', { en: 'Tab items (value, label, icon: HIconName?, badgeCount: Int?, enabled: Boolean).', ko: '탭 항목 목록(value, label, icon, badgeCount, enabled).' }],
        ['value', 'String', '', { en: 'Currently selected HTabItem.value.', ko: '현재 선택된 HTabItem.value.' }],
        ['onValueChange', '(String) -> Unit', '', { en: 'Callback invoked when an enabled tab is tapped.', ko: '활성 탭을 눌렀을 때 선택 값을 전달하는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the tab bar container.', ko: '탭 바 컨테이너에 적용되는 Compose Modifier.' }],
        ['variant', 'HTabsVariant', 'HTabsVariant.Underline', { en: 'Visual style: Underline (accent bottom bar + divider) or Pill (surface pill inside surfaceSecondary track).', ko: '시각 스타일: Underline(액센트 하단선 + 구분선) 또는 Pill(트랙 안 알약).' }],
        ['scrollable', 'Boolean', 'false', { en: 'Allows horizontal scrolling for 5+ tabs instead of equal-weight stretching.', ko: '균등 분배 대신 가로 스크롤을 허용합니다(5개 이상 탭 권장).' }],
      ],
      notes: [
        {
          en: 'Each tab item uses hanaClickable with Role.Tab, switches its icon to HIconWeight.Fill when selected, and dims disabled tabs to 45% opacity.',
          ko: '각 탭은 Role.Tab이 적용된 hanaClickable을 쓰며 선택 시 아이콘을 HIconWeight.Fill로 바꾸고 비활성 탭은 45% 투명도로 표시합니다.',
        },
        {
          en: 'Set scrollable = true whenever localized Korean/English labels could wrap on Compact phones.',
          ko: 'Compact 폰에서 한·영 레이블이 좁아질 수 있는 탭 목록에는 scrollable = true를 지정합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTabs, HTabItem',
      module: 'core',
      preview: `@State private var tab = "overview"

HTabs(
    items: [
        HTabItem(value: "overview", label: "Overview"),
        HTabItem(value: "logs", label: "Logs", badgeCount: 3),
        HTabItem(value: "settings", label: "Settings"),
    ],
    selection: $tab
)`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct SectionTabsView: View {
    @State private var tab = "all"

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HTabs(
                items: [
                    HTabItem(value: "all", label: "All", icon: .listBullets),
                    HTabItem(value: "active", label: "Active", icon: .activity, badgeCount: 4),
                    HTabItem(value: "archived", label: "Archived", icon: .archive),
                ],
                selection: $tab,
                variant: .underline
            )
            HText("Showing: \\(tab)")
        }
    }
}`,
      examples: {
        Underline: `@State private var tab = "a"

HTabs(
    items: [HTabItem(value: "a", label: "Overview"), HTabItem(value: "b", label: "Metrics"), HTabItem(value: "c", label: "Alerts")],
    selection: $tab,
    variant: .underline
)`,
        Pill: `@State private var tab = "day"

HTabs(
    items: [HTabItem(value: "day", label: "Day"), HTabItem(value: "week", label: "Week"), HTabItem(value: "month", label: "Month")],
    selection: $tab,
    variant: .pill
)`,
        'Controlled, List Only': `@State private var tab = "open"

HTabs(
    items: [HTabItem(value: "open", label: "Open", badgeCount: 6), HTabItem(value: "closed", label: "Closed")],
    selection: $tab
)`,
        'Link Tabs': `@State private var route = "summary"

HTabs(
    items: [
        HTabItem(value: "summary", label: "Summary"),
        HTabItem(value: "deploys", label: "Deploys"),
        HTabItem(value: "env", label: "Env"),
    ],
    selection: $route
)`,
        Overflow: `@State private var tab = 1

HTabs(
    items: (1...8).map { HTabItem(value: $0, label: "Channel \\($0)") },
    selection: $tab,
    scrollable: true
)`,
        'Leading Icon, Disabled': `@State private var tab = "files"

HTabs(
    items: [
        HTabItem(value: "files", label: "Files", icon: .folder),
        HTabItem(value: "members", label: "Members", icon: .users, badgeCount: 2),
        HTabItem(value: "billing", label: "Billing", icon: .wallet, disabled: true),
    ],
    selection: $tab
)`,
      },
      props: [
        ['items', '[HTabItem<Value>]', '', { en: 'Array of tab items (value, label, icon: HIconName?, badgeCount: Int?, disabled: Bool).', ko: '탭 항목 배열(value, label, icon, badgeCount, disabled).' }],
        ['selection', 'Binding<Value>', '', { en: 'Two-way binding to the active tab value.', ko: '현재 활성 탭 값 바인딩.' }],
        ['variant', 'HTabsVariant', '.underline', { en: 'Indicator style: .underline (accent bar) or .pill (capsule highlight).', ko: '표시기 스타일: .underline(액센트 밑줄) 또는 .pill(캡슐 강조).' }],
        ['scrollable', 'Bool', 'false', { en: 'Wraps the tab row in a horizontal ScrollView with hidden indicators.', ko: '스크롤바를 숨긴 가로 ScrollView로 탭 행을 감쌉니다.' }],
      ],
      notes: [
        {
          en: 'Uses SwiftUI matchedGeometryEffect to glide the active underline or pill indicator smoothly, fires HanaHaptics.selection() on iOS, and disables motion automatically when Reduce Motion is enabled.',
          ko: 'SwiftUI matchedGeometryEffect로 밑줄·알약 표시기를 부드럽게 이동시키며 iOS에서는 HanaHaptics.selection()을 실행하고 동작 줄이기 설정 시 애니메이션을 생략합니다.',
        },
        {
          en: 'Selected tabs automatically promote their icon weight to .bold, switch badge tone to .accent, and report [.isButton, .isSelected] traits to VoiceOver.',
          ko: '선택된 탭은 아이콘 굵기를 .bold로 높이고 배지를 .accent 톤으로 전환하며 VoiceOver에 [.isButton, .isSelected] 특성을 알립니다.',
        },
      ],
    },
  },

  tag: {
    compose: {
      symbol: 'HTag',
      module: 'core',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HTag("Neutral")
    HTag("Active", tone = HTone.Success)
    HTag("Warning", tone = HTone.Warning)
    HTag("Error", tone = HTone.Danger)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun StatusTag(onDismiss: () -> Unit) {
    HTag(
        label = "Production",
        variant = HTagVariant.Subtle,
        tone = HTone.Accent,
        icon = HIconName.ShieldCheck,
        onRemove = onDismiss,
    )
}`,
      examples: {
        Tones: `FlowRow(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HTone.entries.forEach { tone ->
        HTag(tone.name, tone = tone)
    }
}`,
        Outline: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HTag("Draft", variant = HTagVariant.Outline, tone = HTone.Neutral)
    HTag("Ready", variant = HTagVariant.Outline, tone = HTone.Success)
    HTag("Beta", variant = HTagVariant.Outline, tone = HTone.Violet)
}`,
        'Dot And Icon': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HTag("Synced", tone = HTone.Success, icon = HIconName.CheckCircle)
    HTag("Pinned", tone = HTone.Info, icon = HIconName.Star)
    HTag("Removable", tone = HTone.Neutral, onRemove = {})
}`,
        Sizes: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HTag("Subtle", variant = HTagVariant.Subtle, tone = HTone.Accent)
    HTag("Solid", variant = HTagVariant.Solid, tone = HTone.Accent)
    HTag("Outline", variant = HTagVariant.Outline, tone = HTone.Accent)
}`,
        Overlay: `Box(
    modifier = Modifier
        .clip(RoundedCornerShape(HanaTheme.radius.md))
        .background(HanaTheme.color.surfaceInverse)
        .padding(HanaTheme.space.s4),
) {
    HTag("HD · 1080p", variant = HTagVariant.Overlay)
}`,
        'In A Row': `HListRow(
    title = "hana-ui-native",
    description = "Compose & SwiftUI release",
    trailing = { HTag("v0.4.0", tone = HTone.Info) },
)`,
      },
      props: [
        ['label', 'String', '', { en: 'Single-line Caption text inside the tag capsule.', ko: '태그 캡슐 안의 한 줄 Caption 텍스트.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the tag row.', ko: '태그 Row에 적용되는 Compose Modifier.' }],
        ['variant', 'HTagVariant', 'HTagVariant.Subtle', { en: 'Visual style: Subtle, Solid, Outline, or Overlay (for media thumbnails).', ko: '시각 스타일: Subtle, Solid, Outline, Overlay(미디어 썸네일 위).' }],
        ['tone', 'HTone', 'HTone.Neutral', { en: 'Semantic color tone applied to background, text, and outline stroke.', ko: '배경·텍스트·외곽선에 적용되는 시맨틱 톤.' }],
        ['icon', 'HIconName?', 'null', { en: 'Optional leading Sm HIcon tinted to match the tag foreground.', ko: '태그 전경색과 같은 틴트의 좌측 Sm HIcon.' }],
        ['onRemove', '(() -> Unit)?', 'null', { en: 'Displays a trailing Close icon button with TalkBack label "Remove $label".', ko: '"Remove $label" TalkBack 설명이 붙은 우측 닫기 버튼을 표시합니다.' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Optional click handler turning the tag into a Role.Button target.', ko: '태그를 Role.Button 클릭 대상으로 만드는 선택 핸들러.' }],
      ],
      notes: [
        {
          en: 'Use HTag for passive status labels and taxonomy badges; use HChip when users toggle filters or select multiple options.',
          ko: '상태 표시나 분류 레이블에는 HTag를 쓰고, 사용자가 필터를 토글하거나 다중 선택할 때는 HChip을 씁니다.',
        },
        {
          en: 'HTagVariant.Overlay pairs surfaceOnMedia, textOnMedia, and borderOnMedia tokens so corner tags stay legible over bright or dark photos.',
          ko: 'HTagVariant.Overlay는 surfaceOnMedia·textOnMedia·borderOnMedia 토큰을 조합해 밝거나 어두운 사진 위에서도 선명하게 읽힙니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTag',
      module: 'core',
      preview: `HStack(spacing: 8) {
    HTag("Neutral")
    HTag("Active", tone: .success)
    HTag("Warning", tone: .warning)
    HTag("Error", tone: .danger)
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIIcons

struct StatusTagView: View {
    let onDismiss: () -> Void

    var body: some View {
        HTag(
            "Production",
            tone: .accent,
            variant: .subtle,
            size: .md,
            icon: .shieldCheck,
            onRemove: onDismiss
        )
    }
}`,
      examples: {
        Tones: `HFlowLayout(spacing: 8) {
    ForEach(HTone.allCases, id: \\.self) { tone in
        HTag(tone.rawValue.capitalized, tone: tone)
    }
}`,
        Outline: `HStack(spacing: 8) {
    HTag("Draft", tone: .neutral, variant: .outline)
    HTag("Ready", tone: .success, variant: .outline)
    HTag("Beta", tone: .violet, variant: .outline)
}`,
        'Dot And Icon': `HStack(spacing: 8) {
    HTag("Live", tone: .success, dot: true)
    HTag("Pinned", tone: .info, icon: .star)
    HTag("Removable", onRemove: {})
}`,
        Sizes: `HStack(spacing: 8) {
    HTag("Small", tone: .accent, size: .sm)
    HTag("Medium", tone: .accent, size: .md)
    HTag("Solid", tone: .accent, variant: .solid, size: .md)
}`,
        Overlay: `HTag("HD · 1080p", variant: .overlay)
    .padding(12)
    .background(Color.black, in: RoundedRectangle(cornerRadius: 10))`,
        'In A Row': `HListRow(
    title: "hana-ui-native",
    description: "Compose & SwiftUI release",
    trailing: AnyView(HTag("v0.4.0", tone: .info, size: .sm))
)`,
      },
      props: [
        ['text', 'String', '', { en: 'Single-line tag label (unlabeled first parameter).', ko: '한 줄 태그 텍스트(라벨 없는 첫 매개변수).' }],
        ['tone', 'HTone', '.neutral', { en: 'Semantic tone for fill, foreground, dot, and outline border.', ko: '배경·전경·점·외곽선에 적용되는 시맨틱 톤.' }],
        ['variant', 'HTagVariant', '.subtle', { en: 'Visual style: .subtle, .solid, .outline, or .overlay.', ko: '시각 스타일: .subtle, .solid, .outline, .overlay.' }],
        ['size', 'HTagSize', '.md', { en: 'Height preset: .sm (20pt, Caption2) or .md (24pt, Caption).', ko: '높이 프리셋: .sm(20pt, Caption2) 또는 .md(24pt, Caption).' }],
        ['dot', 'Bool', 'false', { en: 'Show a 6pt leading color dot (takes priority over icon).', ko: '좌측 6pt 상태 점 표시(icon보다 우선).' }],
        ['icon', 'HIconName?', 'nil', { en: 'Optional leading HIcon sized 12pt (.sm) or 14pt (.md).', ko: '좌측 HIcon(.sm 12pt, .md 14pt).' }],
        ['onRemove', '(() -> Void)?', 'nil', { en: 'Adds a dismiss Close button with HanaHaptics.light() and VoiceOver label "Remove \\(text)".', ko: 'HanaHaptics.light()와 "Remove \\(text)" VoiceOver 레이블이 붙은 닫기 버튼을 추가합니다.' }],
      ],
      notes: [
        {
          en: 'Capsule geometry adapts vertically with minHeight: size.height so tags expand cleanly under larger iOS Dynamic Type accessibility settings without clipping text.',
          ko: 'minHeight: size.height 기반 캡슐을 사용해 큰 iOS Dynamic Type 설정에서도 텍스트가 잘리지 않고 자연스럽게 확장됩니다.',
        },
        {
          en: 'The optional dismiss button triggers HanaHaptics.light() on iOS and exposes a dedicated VoiceOver label ("Remove <text>") separate from the tag text.',
          ko: '닫기 버튼은 iOS에서 HanaHaptics.light()를 발생시키며 태그 텍스트와 구분되는 "Remove <text>" VoiceOver 레이블을 제공합니다.',
        },
      ],
    },
  },

  text: {
    compose: {
      symbol: 'HText',
      module: 'core',
      preview: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HText("Title 2 heading", variant = HTextVariant.Title2)
    HText("Primary body copy uses semantic tokens.", variant = HTextVariant.Body)
    HText("Secondary caption · 1,284", variant = HTextVariant.Caption, tone = HTextTone.Secondary, tabularNums = true)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun MetricCopy() {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
        HText("Release summary", variant = HTextVariant.Headline)
        HText("All 12 checks passed.", variant = HTextVariant.Body, tone = HTextTone.Success)
        HText("2026-12-13 · 09:42:18", variant = HTextVariant.Code, tone = HTextTone.Secondary, tabularNums = true)
    }
}`,
      examples: {
        Variants: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HTextVariant.entries.forEach { variant ->
        HText(variant.name, variant = variant)
    }
}`,
        Colors: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HText("Primary", tone = HTextTone.Primary)
    HText("Secondary", tone = HTextTone.Secondary)
    HText("Tertiary", tone = HTextTone.Tertiary)
    HText("Accent", tone = HTextTone.Accent)
    HText("Success", tone = HTextTone.Success)
    HText("Warning", tone = HTextTone.Warning)
    HText("Danger", tone = HTextTone.Danger)
    HText("Info", tone = HTextTone.Info)
    HText("Violet", tone = HTextTone.Violet)
}`,
        'Numbers & Code': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HText("1,204,880 KRW", variant = HTextVariant.Title3, tabularNums = true)
    HText("00:14:09.25", variant = HTextVariant.Body, tabularNums = true)
    HText("pnpm --filter docs build", variant = HTextVariant.Code, tone = HTextTone.Secondary)
}`,
      },
      props: [
        ['text', 'String | AnnotatedString', '', { en: 'Plain string or styled AnnotatedString to render.', ko: '표시할 일반 문자열 또는 AnnotatedString.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to BasicText.', ko: 'BasicText에 적용되는 Compose Modifier.' }],
        ['variant', 'HTextVariant', 'HTextVariant.Body', { en: '12 semantic scale styles: Display, Title1, Title2, Title3, Headline, BodyLg, Body, Label, Callout, Caption, Caption2, Code.', ko: '12단계 시맨틱 타이포그래피: Display, Title1~3, Headline, BodyLg, Body, Label, Callout, Caption, Caption2, Code.' }],
        ['tone', 'HTextTone', 'HTextTone.Primary', { en: '14 semantic text tones including Primary, Secondary, Tertiary, Disabled, Inverse, Accent, Success, Warning, Danger, Info, Violet, OnMedia, OnMediaSecondary, Inherit.', ko: '14가지 시맨틱 텍스트 톤(Primary~Inherit 포함).' }],
        ['color', 'Color', 'Color.Unspecified', { en: 'Explicit color override; when Unspecified, resolves from tone and LocalHanaContentColor.', ko: '명시적 색상 덮어쓰기. Unspecified면 tone과 LocalHanaContentColor에서 해석합니다.' }],
        ['fontWeight', 'FontWeight?', 'null', { en: 'Optional weight override on top of the variant default.', ko: '변형 기본 굵기를 덮어쓰는 선택 FontWeight.' }],
        ['textAlign', 'TextAlign', 'TextAlign.Unspecified', { en: 'Horizontal text alignment.', ko: '텍스트 가로 정렬.' }],
        ['textDecoration', 'TextDecoration?', 'null', { en: 'Underline or line-through decoration (String overload).', ko: '밑줄·취소선 장식(String 오버로드).' }],
        ['tabularNums', 'Boolean', 'false', { en: 'Sets OpenType fontFeatureSettings = "tnum" for fixed-width numerals.', ko: '고정폭 숫자를 위해 OpenType fontFeatureSettings = "tnum"을 적용합니다.' }],
        ['maxLines', 'Int', 'Int.MAX_VALUE', { en: 'Maximum rendered lines.', ko: '최대 표시 줄 수.' }],
        ['minLines', 'Int', '1', { en: 'Minimum reserved lines.', ko: '최소 확보 줄 수.' }],
        ['overflow', 'TextOverflow', 'TextOverflow.Clip', { en: 'Overflow behavior (Clip, Ellipsis, Visible).', ko: '줄 수 초과 시 처리(Clip, Ellipsis, Visible).' }],
        ['softWrap', 'Boolean', 'true', { en: 'Whether text wraps at soft line breaks.', ko: '자동 줄바꿈 여부.' }],
        ['onTextLayout', '((TextLayoutResult) -> Unit)?', 'null', { en: 'Layout metrics callback forwarded to BasicText.', ko: 'BasicText로 전달되는 레이아웃 결과 콜백.' }],
      ],
      notes: [
        {
          en: 'Built directly on Foundation BasicText with HanaTheme.typography tokens (sp units), so Android system font scaling applies automatically without Material typography drift.',
          ko: 'Foundation BasicText 위에 HanaTheme.typography(sp 단위) 토큰을 직접 적용해 Material 기본 스타일 간섭 없이 안드로이드 시스템 글꼴 크기 설정을 자동 반영합니다.',
        },
        {
          en: 'Use HTextTone.Inherit inside colored containers such as HButton or HTag so text automatically adopts LocalHanaContentColor.current.',
          ko: 'HButton이나 HTag 같은 색상 컨테이너 안에서는 HTextTone.Inherit을 사용해 LocalHanaContentColor.current를 자동 상속합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HText',
      module: 'core',
      preview: `VStack(alignment: .leading, spacing: 6) {
    HText("Title 2 heading", style: .title2)
    HText("Primary body copy uses semantic tokens.", style: .body)
    HText("Secondary caption · 1,284", style: .caption, tone: .secondary, tabular: true)
}`,
      usage: `import SwiftUI
import HanaUICore

struct MetricCopyView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HText("Release summary", style: .headline)
            HText("All 12 checks passed.", style: .body, tone: .success)
            HText("2026-12-13 · 09:42:18", style: .code, tone: .secondary, tabular: true)
        }
    }
}`,
      examples: {
        Variants: `VStack(alignment: .leading, spacing: 6) {
    ForEach(HTextStyle.allCases, id: \\.self) { style in
        HText(style.rawValue, style: style)
    }
}`,
        Colors: `VStack(alignment: .leading, spacing: 6) {
    HText("Primary", tone: .primary)
    HText("Secondary", tone: .secondary)
    HText("Tertiary", tone: .tertiary)
    HText("Accent", tone: .accent)
    HText("Success", tone: .success)
    HText("Warning", tone: .warning)
    HText("Danger", tone: .danger)
    HText("Info", tone: .info)
    HText("Violet", tone: .violet)
}`,
        'Numbers & Code': `VStack(alignment: .leading, spacing: 6) {
    HText("1,204,880 KRW", style: .title3, tabular: true)
    HText("00:14:09.25", style: .body, tabular: true)
    HText("pnpm --filter docs build", style: .code, tone: .secondary)
}`,
      },
      props: [
        ['content', 'String', '', { en: 'Text string (unlabeled first parameter).', ko: '표시할 문자열(라벨 없는 첫 매개변수).' }],
        ['style', 'HTextStyle', '.body', { en: '12 semantic styles: .display, .title1, .title2, .title3, .headline, .bodyLg, .body, .label, .callout, .caption, .caption2, .code.', ko: '12단계 시맨틱 스타일: .display, .title1~3, .headline, .bodyLg, .body, .label, .callout, .caption, .caption2, .code.' }],
        ['tone', 'HTextTone', '.primary', { en: '13 semantic tones: .primary, .secondary, .tertiary, .disabled, .inverse, .accent, .success, .warning, .danger, .info, .violet, .onMedia, .onMediaSecondary.', ko: '13가지 시맨틱 톤(.primary~.onMediaSecondary).' }],
        ['tabular', 'Bool', 'false', { en: 'Applies .monospacedDigit() so counters, prices, and timestamps stay vertically aligned.', ko: '.monospacedDigit()를 적용해 숫자·금액·시각의 세로 정렬을 유지합니다.' }],
        ['lineLimit', 'Int?', 'nil', { en: 'Maximum number of lines before truncation.', ko: '말줄임 처리 전 최대 줄 수.' }],
        ['alignment', 'TextAlignment', '.leading', { en: 'Multiline text alignment (.leading, .center, .trailing).', ko: '여러 줄 텍스트 정렬(.leading, .center, .trailing).' }],
      ],
      notes: [
        {
          en: 'Resolves fonts through .hanaText(style.resolve(in: theme.typography), tabular: tabular), supporting iOS Dynamic Type scaling and macOS crisp font metrics across Light and Dark modes.',
          ko: '.hanaText(style.resolve(in: theme.typography), tabular: tabular)로 폰트를 해석해 iOS Dynamic Type 확대와 macOS 선명한 폰트 메트릭을 라이트·다크 모드 모두에서 지원합니다.',
        },
        {
          en: 'Add .textSelection(.enabled) on macOS or iOS when displaying copyable IDs, commit SHAs, or .code snippets.',
          ko: '복사가 필요한 ID, 커밋 해시, .code 스니펫을 보여 줄 때는 iOS·macOS에서 .textSelection(.enabled)를 함께 붙입니다.',
        },
      ],
    },
  },
};
