import type { ComponentNativeEntry } from '../types';

export const FEEDBACK_OVERLAYS_MEDIA_NATIVE: Record<string, ComponentNativeEntry> = {
  banner: {
    compose: {
      symbol: 'HBanner',
      module: 'core',
      preview: `HBanner(
    title = "Update available",
    description = "Hana 0.4.0 is ready to install.",
    tone = HTone.Accent,
    action = {
        HButton(
            text = "Update",
            onClick = { onUpdate() },
            variant = HButtonVariant.Secondary,
            size = HanaControlSize.Xs,
        )
    },
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize

@Composable
fun ConnectionBanner(onRetry: () -> Unit, onDismiss: () -> Unit) {
    HBanner(
        title = "Connection lost",
        description = "Unable to reach the harness server.",
        tone = HTone.Danger,
        action = {
            HButton(
                text = "Retry",
                onClick = onRetry,
                variant = HButtonVariant.Secondary,
                size = HanaControlSize.Xs,
            )
        },
        onDismiss = onDismiss,
    )
}`,
      examples: {
        Tones: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HBanner(title = "Maintenance at 21:00 today.", tone = HTone.Neutral)
    HBanner(title = "3 new call summaries are ready.", tone = HTone.Info)
    HBanner(title = "Deployment finished.", tone = HTone.Success)
    HBanner(title = "80% of monthly quota used.", tone = HTone.Warning)
    HBanner(title = "Failed to save changes.", tone = HTone.Danger)
    HBanner(title = "Temporary session active.", tone = HTone.Violet)
}`,
        'Title and Body': `HBanner(
    title = "Self-driving paused",
    description = "CI failed three times in a row. The last failure occurred during lint.",
    tone = HTone.Warning,
    action = {
        HButton(
            text = "Resume",
            onClick = { onResume() },
            variant = HButtonVariant.Secondary,
            size = HanaControlSize.Xs,
        )
    },
    onDismiss = { onDismiss() },
)`,
        'Custom Icon': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HBanner(
        title = "You are offline",
        description = "Queued changes will sync once reconnected.",
        tone = HTone.Info,
        icon = HIconName.WifiOff,
    )
    HBanner(
        title = "Security notice",
        tone = HTone.Danger,
        icon = HIconName.ShieldWarning,
    )
}`,
        Compact: `HCard(padding = HCardPadding.Sm) {
    HBanner(
        title = "Failed to load",
        tone = HTone.Danger,
        action = {
            HButton(
                text = "Retry",
                onClick = { reload() },
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
        },
    )
}`,
        Dismissible: `var visible by remember { mutableStateOf(true) }
if (visible) {
    HBanner(
        title = "Saved",
        tone = HTone.Success,
        onDismiss = { visible = false },
    )
} else {
    HButton(
        text = "Show again",
        onClick = { visible = true },
        variant = HButtonVariant.Secondary,
        size = HanaControlSize.Sm,
    )
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Primary headline text rendered in tone foreground color', ko: '톤 전경색으로 표시되는 배너 제목 텍스트' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Compose modifier applied to the root row container', ko: '루트 Row 컨테이너에 적용하는 Compose Modifier' }],
        ['description', 'String?', 'null', { en: 'Optional secondary body copy below the title', ko: '제목 아래에 표시되는 선택적 본문 설명' }],
        ['tone', 'HTone', 'HTone.Info', { en: 'Semantic tone controlling subtle background, border tint, and default icon', ko: '배경, 테두리, 기본 아이콘을 결정하는 시맨틱 톤' }],
        ['icon', 'HIconName?', 'null', { en: 'Overrides the default tone icon (CheckCircle, Warning, WarningCircle, Info)', ko: '톤별 기본 아이콘을 덮어쓰는 커스텀 아이콘' }],
        ['action', '(@Composable () -> Unit)?', 'null', { en: 'Optional trailing action composable such as an HButton', ko: '오른쪽에 배치되는 선택적 액션 슬롯(HButton 등)' }],
        ['onDismiss', '(() -> Unit)?', 'null', { en: 'When provided, renders a Ghost Xs close HIconButton and invokes this callback', ko: '지정하면 닫기 버튼이 표시되며 클릭 시 호출됨' }],
      ],
      notes: [
        {
          en: 'Android: HBanner fills available width via fillMaxWidth() and resolves subtle background, 28% alpha border, and foreground ink from HanaTheme.color.toneColors(tone).',
          ko: 'Android: HBanner는 fillMaxWidth()로 부모 너비를 채우며 HanaTheme.color.toneColors(tone)에서 배경·28% 투명도 테두리·전경색을 자동으로 가져옵니다.',
        },
        {
          en: 'Default tone icons map Success to CheckCircle, Warning to Warning, Danger to WarningCircle, and Info/others to Info.',
          ko: '기본 아이콘은 Success에 CheckCircle, Warning에 Warning, Danger에 WarningCircle, Info 및 기타 톤에 Info가 자동 매핑됩니다.',
        },
        {
          en: 'Use HBanner for persistent screen or section states; prefer HToastState + HToastHost for transient action results.',
          ko: '화면이나 영역에 머무는 지속 상태에는 HBanner를 쓰고, 일시적인 결과 알림에는 HToastState + HToastHost를 사용합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HBanner',
      module: 'core',
      preview: `HBanner(
    tone: .accent,
    title: "Update available",
    message: "Hana 0.4.0 is ready to install.",
    actionTitle: "Update",
    onAction: { startUpdate() }
)`,
      usage: `import SwiftUI
import HanaUICore

struct ConnectionBannerView: View {
    var onRetry: () -> Void
    var onDismiss: () -> Void

    var body: some View {
        HBanner(
            tone: .danger,
            title: "Connection lost",
            message: "Unable to reach the harness server.",
            actionTitle: "Retry",
            onAction: onRetry,
            onClose: onDismiss
        )
    }
}`,
      examples: {
        Tones: `VStack(spacing: 8) {
    HBanner(message: "Maintenance at 21:00 today.")
    HBanner(tone: .info, message: "3 new call summaries are ready.")
    HBanner(tone: .success, message: "Deployment finished.")
    HBanner(tone: .warning, message: "80% of monthly quota used.")
    HBanner(tone: .danger, message: "Failed to save changes.")
    HBanner(tone: .violet, message: "Temporary session active.")
}`,
        'Title and Body': `HBanner(
    tone: .warning,
    title: "Self-driving paused",
    message: "CI failed three times in a row. The last failure occurred during lint.",
    actionTitle: "Resume",
    onAction: { resumeRun() },
    onClose: { dismissBanner() }
)`,
        'Custom Icon': `VStack(spacing: 8) {
    HBanner(tone: .info, message: "You are offline.", icon: .wifiOff)
    HBanner(tone: .danger, message: "Banner without icon", showIcon: false)
}`,
        Compact: `HCard(padding: .sm) {
    HBanner(
        tone: .danger,
        message: "Failed to load.",
        density: .sm,
        actionTitle: "Retry",
        onAction: { reload() }
    )
}`,
        Dismissible: `struct DismissibleBannerExample: View {
    @State private var isVisible = true

    var body: some View {
        if isVisible {
            HBanner(tone: .success, message: "Saved.", onClose: { isVisible = false })
        } else {
            HButton("Show again", variant: .secondary, size: .sm) {
                isVisible = true
            }
        }
    }
}`,
      },
      props: [
        ['tone', 'HTone', '.neutral', { en: 'Semantic tone for subtle background, border, and default icon', ko: '배경, 테두리, 기본 아이콘을 결정하는 시맨틱 톤' }],
        ['title', 'String?', 'nil', { en: 'Optional bold heading line colored with toneForeground(tone)', ko: '강조 전경색으로 표시되는 선택적 제목 줄' }],
        ['message', 'String?', 'nil', { en: 'Optional primary body message text', ko: '선택적 본문 메시지 텍스트' }],
        ['icon', 'HIconName?', 'nil', { en: 'Custom leading icon; overrides the tone default icon', ko: '톤 기본 아이콘을 대체하는 커스텀 아이콘' }],
        ['showIcon', 'Bool', 'true', { en: 'Set to false to hide the leading icon completely', ko: 'false로 설정하면 앞쪽 아이콘을 숨김' }],
        ['density', 'HDensity', '.md', { en: 'Vertical padding and text scale (.sm for compact inline cards, .md default)', ko: '세로 여백과 텍스트 크기 (.sm 컴팩트, .md 기본)' }],
        ['actionTitle', 'String?', 'nil', { en: 'Title for the trailing secondary Xs HButton (requires onAction)', ko: '오른쪽 보조 액션 버튼 제목 (onAction과 함께 사용)' }],
        ['onAction', '(() -> Void)?', 'nil', { en: 'Action handler for the trailing button', ko: '오른쪽 액션 버튼 클릭 핸들러' }],
        ['onClose', '(() -> Void)?', 'nil', { en: 'When provided, renders a trailing plain Xs close HIconButton', ko: '지정하면 닫기 버튼이 표시되며 탭 시 호출됨' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: HBanner groups children with .accessibilityElement(children: .contain) so VoiceOver reads title, message, action, and dismiss controls cleanly in order.',
          ko: 'iOS 및 macOS: .accessibilityElement(children: .contain)을 적용해 VoiceOver가 제목·본문·액션·닫기 버튼을 순서대로 탐색합니다.',
        },
        {
          en: 'Use density: .sm inside HCard, inspector panes on macOS, or list headers where vertical real estate is tight.',
          ko: 'macOS 인스펙터 패널이나 HCard 내부처럼 세로 공간이 좁은 영역에서는 density: .sm을 사용합니다.',
        },
      ],
    },
  },

  'bottom-sheet': {
    compose: {
      symbol: 'HBottomSheet, HActionSheet',
      module: 'core',
      preview: `var open by remember { mutableStateOf(false) }

HButton(text = "Open sheet", onClick = { open = true }, variant = HButtonVariant.Secondary)

HBottomSheet(
    open = open,
    onOpenChange = { open = it },
    title = "Filter",
) {
    HText(text = "Select categories to display.", tone = HTextTone.Secondary)
    Spacer(Modifier.height(HanaTheme.space.s4))
    HButton(text = "Apply", onClick = { open = false }, block = true)
}`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun ItemActionsSheet(open: Boolean, onOpenChange: (Boolean) -> Unit, onDelete: () -> Unit) {
    HActionSheet(
        open = open,
        onOpenChange = onOpenChange,
        title = "Document actions",
        actions = listOf(
            HActionSheetItem(id = "share", label = "Share link", icon = HIconName.Share) {
                shareLink()
            },
            HActionSheetItem(id = "copy", label = "Duplicate", icon = HIconName.Copy) {
                duplicateItem()
            },
            HActionSheetItem(
                id = "delete",
                label = "Delete",
                icon = HIconName.Delete,
                destructive = true,
                onClick = onDelete,
            ),
        ),
        cancelLabel = "Cancel",
    )
}`,
      examples: {
        'Controlled Without Trigger': `var open by remember { mutableStateOf(false) }
HButton(text = "Open externally", onClick = { open = true }, variant = HButtonVariant.Secondary)
HBottomSheet(
    open = open,
    onOpenChange = { open = it },
    title = "Details",
) {
    HText(text = "Controlled directly by state without a trigger slot.")
}`,
        'Open With Selected Item': `var selected by remember { mutableStateOf<String?>(null) }
val files = listOf("Weekly summary", "Travel plan", "Diet log")

Column {
    files.forEach { file ->
        HListRow(title = file, onClick = { selected = file })
    }
}
HBottomSheet(
    open = selected != null,
    onOpenChange = { if (!it) selected = null },
    title = selected,
) {
    HText(text = "Inspecting \${selected.orEmpty()}", tone = HTextTone.Secondary)
}`,
        'Without Title': `var open by remember { mutableStateOf(false) }
HButton(text = "Quick sheet", onClick = { open = true }, variant = HButtonVariant.Secondary)
HBottomSheet(
    open = open,
    onOpenChange = { open = it },
    title = null,
    showHandle = true,
) {
    HText(text = "Swipe down the handle or tap the scrim to dismiss.")
}`,
        'Scrolling Body': `var open by remember { mutableStateOf(false) }
HButton(text = "Changelog", onClick = { open = true }, variant = HButtonVariant.Secondary)
HBottomSheet(
    open = open,
    onOpenChange = { open = it },
    title = "Changelog",
    detents = listOf(HBottomSheetDetent.Half, HBottomSheetDetent.Large),
) {
    Column(modifier = Modifier.verticalScroll(rememberScrollState())) {
        repeat(20) { idx ->
            HListRow(title = "Release 0.\${20 - idx}")
        }
    }
}`,
        'Not Dismissible While Sending': `var open by remember { mutableStateOf(false) }
var sending by remember { mutableStateOf(false) }

HBottomSheet(
    open = open,
    onOpenChange = { next -> if (!sending) open = next },
    title = "Send report",
    showHandle = !sending,
) {
    HButton(
        text = if (sending) "Sending" else "Send now",
        loading = sending,
        onClick = { sending = true },
        block = true,
    )
}`,
        'Keyboard Aware': `var open by remember { mutableStateOf(false) }
var note by remember { mutableStateOf("") }

HBottomSheet(
    open = open,
    onOpenChange = { open = it },
    title = "Add note",
    modifier = Modifier.imePadding(),
) {
    HTextField(value = note, onValueChange = { note = it }, label = "Note")
    Spacer(Modifier.height(HanaTheme.space.s4))
    HButton(text = "Save", onClick = { open = false }, block = true)
}`,
        'Non-modal Snap Sheet': `var open by remember { mutableStateOf(false) }
HButton(text = "Toggle map panel", onClick = { open = !open }, variant = HButtonVariant.Secondary)
HBottomSheet(
    open = open,
    onOpenChange = { open = it },
    title = "Nearby places",
    modal = false,
    detents = listOf(HBottomSheetDetent.Half, HBottomSheetDetent.Large),
    initialDetentIndex = 0,
) {
    HText(text = "Drag the handle up or down to snap between Half and Large.")
}`,
        ActionSheet: `var open by remember { mutableStateOf(false) }
HButton(text = "Actions", onClick = { open = true }, variant = HButtonVariant.Secondary)
HActionSheet(
    open = open,
    onOpenChange = { open = it },
    actions = listOf(
        HActionSheetItem("copy", "Copy link", icon = HIconName.Copy) { copyLink() },
        HActionSheetItem("share", "Share", icon = HIconName.Share) { share() },
        HActionSheetItem("delete", "Delete", icon = HIconName.Delete, destructive = true) { delete() },
    ),
)`,
        'ActionSheet With Title And Cancel': `var open by remember { mutableStateOf(false) }
HActionSheet(
    open = open,
    onOpenChange = { open = it },
    title = "Delete draft?",
    cancelLabel = "Keep editing",
    actions = listOf(
        HActionSheetItem("discard", "Discard draft", icon = HIconName.Delete, destructive = true) { discard() },
    ),
)`,
      },
      props: [
        ['open', 'Boolean', '', { en: 'Controls whether the sheet is visible', ko: '시트 표시 여부를 제어하는 상태' }],
        ['onOpenChange', '(Boolean) -> Unit', '', { en: 'Invoked on scrim tap, handle drag-down past index 0, close button, or system Back', ko: '배경 탭, 핸들 아래로 드래그, 닫기 버튼, 뒤로가기 시 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the sheet surface (e.g. Modifier.imePadding())', ko: '시트 표면에 적용되는 Modifier (예: Modifier.imePadding())' }],
        ['title', 'String?', 'null', { en: 'Optional header title with a trailing Close icon button and divider', ko: '닫기 버튼과 구분선이 포함된 선택적 헤더 제목' }],
        ['modal', 'Boolean', 'true', { en: 'When true renders inside Dialog with scrim; when false renders a non-modal Popup', ko: 'true면 스크림이 있는 Dialog, false면 비모달 Popup으로 표시' }],
        ['detents', 'List<HBottomSheetDetent>', 'listOf(Fit)', { en: 'Ordered snap heights: Fit (wrap content), Half (0.5f), Large (0.88f)', ko: '스냅 높이 목록: Fit(내용 맞춤), Half(0.5f), Large(0.88f)' }],
        ['initialDetentIndex', 'Int', '0', { en: 'Starting detent index within detents', ko: '처음 열릴 때 적용할 detents 인덱스' }],
        ['showHandle', 'Boolean', 'true', { en: 'Shows the draggable grab bar at the top of the sheet', ko: '상단 드래그 핸들 표시 여부' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Sheet body content inside a padded Column', ko: '시트 내부에 배치되는 본문 슬롯' }],
        ['HActionSheet actions', 'List<HActionSheetItem>', '', { en: 'List of HActionSheetItem(id, label, icon, destructive, enabled, onClick)', ko: 'HActionSheetItem 목록 (선택 시 시트가 닫히고 onClick 실행)' }],
        ['HActionSheet cancelLabel', 'String', '"Cancel"', { en: 'Label for the bottom full-width secondary cancel button', ko: '하단 전체 너비 취소 버튼 레이블' }],
      ],
      notes: [
        {
          en: 'Android Back & IME: Modal HBottomSheet uses Compose Dialog so hardware/gesture Back triggers onOpenChange(false). Add Modifier.imePadding() and Modifier.navigationBarsPadding() when hosting text fields inside a sheet.',
          ko: 'Android 뒤로가기·IME: 모달 HBottomSheet는 Compose Dialog 기반이므로 시스템 뒤로가기 제스처가 onOpenChange(false)를 호출합니다. 입력 필드가 있으면 modifier에 imePadding()을 추가하세요.',
        },
        {
          en: 'Detent dragging accumulates vertical drag on the top handle: dragging down beyond 120px steps down one detent or dismisses from index 0; dragging up expands to the next detent.',
          ko: '상단 핸들을 120px 이상 아래로 당기면 한 단계 낮은 detent로 이동하거나 0번 단계에서 닫히며, 위로 당기면 다음 detent로 확장됩니다.',
        },
        {
          en: 'Set modal = false for persistent map or media companion sheets where users continue interacting with the screen behind.',
          ko: '지도나 미디어 재생 화면처럼 뒤 화면을 계속 조작해야 하는 경우 modal = false를 사용합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HBottomSheet, HActionSheet',
      module: 'core',
      preview: `struct SheetPreview: View {
    @State private var isOpen = false

    var body: some View {
        HButton("Open sheet", variant: .secondary) {
            isOpen = true
        }
        HBottomSheet(isOpen: $isOpen, title: "Filter", detents: [.medium, .large]) {
            VStack(alignment: .leading, spacing: 16) {
                HText("Select categories to display.", tone: .secondary)
                HButton("Apply", block: true) { isOpen = false }
            }
            .padding(16)
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct DocumentActionsView: View {
    @State private var showActions = false

    var body: some View {
        HButton("More", variant: .secondary) { showActions = true }
        HActionSheet(
            isOpen: $showActions,
            title: "Document actions",
            message: "Choose an action for this note.",
            items: [
                HActionSheetItem(title: "Share link", icon: .share) { shareLink() },
                HActionSheetItem(title: "Duplicate", icon: .copy) { duplicate() },
                HActionSheetItem(title: "Delete", icon: .delete, destructive: true) { delete() },
            ],
            cancelLabel: "Cancel"
        )
    }
}`,
      examples: {
        'Controlled Without Trigger': `@State private var isOpen = false

HButton("Open externally", variant: .secondary) { isOpen = true }
HBottomSheet(isOpen: $isOpen, title: "Details", detents: [.medium]) {
    HText("Controlled via @State Binding<Bool>.")
        .padding(16)
}`,
        'Open With Selected Item': `@State private var selectedFile: String?
let files = ["Weekly summary", "Travel plan", "Diet log"]

VStack(spacing: 0) {
    ForEach(files, id: \\.self) { file in
        HListRow(title: file, showChevron: true) { selectedFile = file }
    }
}
HBottomSheet(
    isOpen: Binding(
        get: { selectedFile != nil },
        set: { if !$0 { selectedFile = nil } }
    ),
    title: selectedFile
) {
    HText("Inspecting \\(selectedFile ?? "")", tone: .secondary)
        .padding(16)
}`,
        'Without Title': `@State private var isOpen = false

HBottomSheet(isOpen: $isOpen, title: nil, detents: [.height(260)], showDragIndicator: true) {
    HText("Swipe down to dismiss.")
        .padding(16)
}`,
        'Scrolling Body': `@State private var isOpen = false

HBottomSheet(isOpen: $isOpen, title: "Changelog", detents: [.medium, .large]) {
    ScrollView {
        VStack(spacing: 0) {
            ForEach(0..<20, id: \\.self) { idx in
                HListRow(title: "Release 0.\\(20 - idx)")
            }
        }
    }
}`,
        'Not Dismissible While Sending': `@State private var isOpen = false
@State private var sending = false

HBottomSheet(isOpen: $isOpen, title: "Send report", detents: [.height(220)]) {
    HButton(sending ? "Sending" : "Send now", loading: sending, block: true) {
        sending = true
    }
    .padding(16)
    .interactiveDismissDisabled(sending)
}`,
        'Keyboard Aware': `@State private var isOpen = false
@State private var note = ""

HBottomSheet(isOpen: $isOpen, title: "Add note", detents: [.medium, .large]) {
    VStack(spacing: 12) {
        HTextField(value: $note, label: "Note", placeholder: "Write a note")
        HButton("Save", block: true) { isOpen = false }
    }
    .padding(16)
}`,
        'Non-modal Snap Sheet': `@State private var isOpen = false

HBottomSheet(
    isOpen: $isOpen,
    title: "Nearby places",
    detents: [.fraction(0.35), .medium, .large]
) {
    HText("Use .presentationBackgroundInteraction(.enabled) on iOS 17+ for non-modal maps.")
        .padding(16)
        .presentationBackgroundInteraction(.enabled(upThrough: .medium))
}`,
        ActionSheet: `@State private var showActions = false

HActionSheet(
    isOpen: $showActions,
    items: [
        HActionSheetItem(title: "Copy link", icon: .copy) { copyLink() },
        HActionSheetItem(title: "Share", icon: .share) { share() },
        HActionSheetItem(title: "Delete", icon: .delete, destructive: true) { delete() },
    ]
)`,
        'ActionSheet With Title And Cancel': `@State private var showActions = false

HActionSheet(
    isOpen: $showActions,
    title: "Delete draft?",
    message: "This draft has unsaved changes.",
    items: [
        HActionSheetItem(title: "Discard draft", icon: .delete, destructive: true) { discard() },
    ],
    cancelLabel: "Keep editing"
)`,
      },
      props: [
        ['isOpen', 'Binding<Bool>', '', { en: 'Binding controlling native SwiftUI .sheet presentation', ko: '네이티브 SwiftUI .sheet 표시 여부를 제어하는 바인딩' }],
        ['title', 'String?', 'nil', { en: 'Optional header bar with headline text, Close button, and HDivider', ko: '제목, 닫기 버튼, 구분선을 포함하는 선택적 헤더' }],
        ['detents', 'Set<HBottomSheetDetent>', '[.medium, .large]', { en: 'Allowed sheet heights: .medium, .large, .fraction(CGFloat), .height(CGFloat)', ko: '허용 시트 높이 집합 (.medium, .large, .fraction, .height)' }],
        ['showDragIndicator', 'Bool', 'true', { en: 'Controls native .presentationDragIndicator(.visible / .hidden)', ko: '네이티브 상단 드래그 인디케이터 표시 여부' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Sheet body view; inherits the current hanaTheme environment', ko: '시트 본문 뷰 (현재 hanaTheme 환경을 자동 상속)' }],
        ['HActionSheet message', 'String?', 'nil', { en: 'Optional callout subtitle rendered above the action rows', ko: '액션 목록 위에 표시되는 선택적 설명 문구' }],
        ['HActionSheet items', '[HActionSheetItem]', '', { en: 'Action definitions with title, icon, destructive, disabled, and action closure', ko: 'title, icon, destructive, disabled, action을 담은 항목 배열' }],
        ['HActionSheet cancelLabel', 'String', '"Cancel"', { en: 'Label for the bottom full-width secondary button', ko: '하단 전체 너비 취소 버튼 텍스트' }],
      ],
      notes: [
        {
          en: 'iOS & iPadOS: Backed by native .sheet(isPresented:) with .presentationDetents and .presentationDragIndicator, giving native rubber-banding, swipe-to-dismiss, and automatic keyboard avoidance.',
          ko: 'iOS 및 iPadOS: 네이티브 .sheet(isPresented:)와 .presentationDetents·.presentationDragIndicator를 사용해 부드러운 스와이프 닫기와 자동 키보드 회피를 제공합니다.',
        },
        {
          en: 'macOS: Renders as a standard modal window sheet centered over the parent window; Escape dismisses unless .interactiveDismissDisabled(true) is applied inside content.',
          ko: 'macOS: 부모 윈도우 중앙에 붙는 표준 모달 시트로 열리며, 내부에 .interactiveDismissDisabled(true)가 없으면 Escape 키로 닫힙니다.',
        },
        {
          en: 'HBottomSheet automatically re-injects .environment(\\.hanaTheme, theme) into the sheet hierarchy so custom accents and dark mode stay consistent.',
          ko: 'HBottomSheet가 시트 내부에 .environment(\\.hanaTheme, theme)을 자동 재주입하므로 커스텀 액센트와 다크 모드가 그대로 유지됩니다.',
        },
      ],
    },
  },

  'command-palette': {
    compose: {
      symbol: 'HCommandPalette, HCommandGroup, HCommandItem',
      module: 'core',
      preview: `var open by remember { mutableStateOf(false) }
val groups = remember {
    listOf(
        HCommandGroup(
            id = "nav",
            heading = "Navigation",
            items = listOf(
                HCommandItem("home", "Go to Home", icon = HIconName.Search, shortcut = listOf("G", "H")) { goHome() },
                HCommandItem("settings", "Settings", icon = HIconName.Settings, shortcut = listOf("⌘", ",")) { goSettings() },
            ),
        ),
    )
}

HButton(text = "Search commands", onClick = { open = true }, variant = HButtonVariant.Secondary, shortcut = listOf("⌘", "K"))
HCommandPalette(open = open, onOpenChange = { open = it }, groups = groups)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun AppCommandPalette(open: Boolean, onOpenChange: (Boolean) -> Unit, onNavigate: (String) -> Unit) {
    val groups = remember {
        listOf(
            HCommandGroup(
                id = "actions",
                heading = "Quick Actions",
                items = listOf(
                    HCommandItem(
                        id = "new-chat",
                        label = "New conversation",
                        description = "Start a fresh thread",
                        icon = HIconName.Add,
                        shortcut = listOf("⌘", "N"),
                        keywords = listOf("create", "thread"),
                        onSelect = { onNavigate("new") },
                    ),
                    HCommandItem(
                        id = "toggle-theme",
                        label = "Switch theme",
                        icon = HIconName.Moon,
                        keywords = listOf("dark", "light"),
                        onSelect = { onNavigate("theme") },
                    ),
                ),
            ),
        )
    }

    HCommandPalette(
        open = open,
        onOpenChange = onOpenChange,
        groups = groups,
        placeholder = "Search commands",
        emptyText = "No commands found",
    )
}`,
      examples: {
        'Async, Error And Retry': `var open by remember { mutableStateOf(false) }
var remoteGroups by remember { mutableStateOf<List<HCommandGroup>>(emptyList()) }
var failed by remember { mutableStateOf(false) }

val groups = remember(remoteGroups, failed) {
    if (failed) {
        listOf(
            HCommandGroup(
                id = "error",
                heading = "Connection error",
                items = listOf(
                    HCommandItem("retry", "Retry loading commands", icon = HIconName.Refresh) {
                        failed = false
                    },
                ),
            ),
        )
    } else {
        remoteGroups
    }
}

HCommandPalette(
    open = open,
    onOpenChange = { open = it },
    groups = groups,
    emptyText = if (failed) "Failed to load commands" else "No commands found",
)`,
        More: `val groups = listOf(
    HCommandGroup(
        id = "files",
        heading = "Recent Files",
        items = listOf(
            HCommandItem("f1", "Weekly summary", description = "Updated 10m ago", icon = HIconName.FileText, keywords = listOf("notes")) {},
            HCommandItem("f2", "Deploy guide", description = "Updated yesterday", icon = HIconName.Folder, enabled = false) {},
        ),
    ),
    HCommandGroup(
        id = "system",
        heading = "System",
        items = listOf(
            HCommandItem("sync", "Sync workspace", icon = HIconName.Refresh, shortcut = listOf("⌘", "R")) {},
        ),
    ),
)

HCommandPalette(open = open, onOpenChange = { open = it }, groups = groups)`,
        'Custom Footer': `// Pair HCommandPalette with HToastState to confirm executed commands
val toastState = rememberHToastState()
val groups = listOf(
    HCommandGroup(
        id = "quick",
        heading = "Commands",
        items = listOf(
            HCommandItem("copy", "Copy current URL", icon = HIconName.Link) {
                toastState.show("Copied link", tone = HTone.Success)
            },
        ),
    ),
)
HCommandPalette(open = open, onOpenChange = { open = it }, groups = groups)`,
      },
      props: [
        ['open', 'Boolean', '', { en: 'Controls whether the palette dialog is open', ko: '커맨드 팔레트 열림 상태' }],
        ['onOpenChange', '(Boolean) -> Unit', '', { en: 'Called when dismissed via scrim tap, Back, or after item selection', ko: '배경 탭, 뒤로가기, 항목 선택 후 호출됨' }],
        ['groups', 'List<HCommandGroup>', '', { en: 'Grouped command sections; each group has id, heading, and items', ko: '섹션별 커맨드 목록 (HCommandGroup)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the floating palette surface', ko: '팔레트 패널 컨테이너에 적용되는 Modifier' }],
        ['placeholder', 'String', '"Search commands"', { en: 'Placeholder shown in the embedded HSearchField', ko: '내장 HSearchField의 플레이스홀더 문구' }],
        ['emptyText', 'String', '"No commands found"', { en: 'Message shown when filterCommandGroups returns no matches', ko: '검색 결과가 없을 때 표시되는 안내 문구' }],
        ['HCommandItem', 'data class', '', { en: 'id, label, description, icon, shortcut: List<String>?, keywords, enabled, onSelect', ko: '개별 명령 항목 (label, description, icon, shortcut, keywords, enabled, onSelect)' }],
      ],
      notes: [
        {
          en: 'Android: HCommandPalette renders in a top-aligned full-width Dialog (capped at HanaTheme.layout.compact) and filters locally via the pure filterCommandGroups(groups, query) helper across label, description, and keywords.',
          ko: 'Android: 상단 정렬 Dialog로 표시되며(최대 너비 HanaTheme.layout.compact) 순수 함수 filterCommandGroups(groups, query)로 label·description·keywords를 즉시 필터링합니다.',
        },
        {
          en: 'Hardware keyboards on tablets/foldables/ChromeOS can wire Modifier.onPreviewKeyEvent for Ctrl+K / Meta+K to toggle open, and system Back dismisses automatically.',
          ko: '태블릿·폴더블 외장 키보드에서는 루트에 Modifier.onPreviewKeyEvent로 Ctrl+K / Meta+K 단축키를 연결하고, 시스템 뒤로가기로 즉시 닫을 수 있습니다.',
        },
        {
          en: 'Selecting an enabled item automatically calls onOpenChange(false) before running item.onSelect().',
          ko: '활성화된 항목을 누르면 자동으로 onOpenChange(false)를 먼저 호출한 뒤 item.onSelect()를 실행합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HCommandPalette, HCommandItem',
      module: 'core',
      preview: `struct PalettePreview: View {
    @State private var isOpen = false

    var body: some View {
        ZStack {
            HButton("Search commands", variant: .secondary, shortcut: "⌘K") {
                isOpen = true
            }
            HCommandPalette(
                isOpen: $isOpen,
                items: [
                    HCommandItem(title: "New conversation", group: "Actions", icon: .add, shortcut: "⌘N") { newChat() },
                    HCommandItem(title: "Settings", group: "Navigation", icon: .settings, shortcut: "⌘,") { openSettings() },
                ]
            )
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct RootView: View {
    @State private var paletteOpen = false

    var body: some View {
        ZStack {
            MainContent(onOpenPalette: { paletteOpen = true })

            // Includes built-in hidden ⌘K shortcut trigger
            HCommandPalette(
                isOpen: $paletteOpen,
                items: [
                    HCommandItem(
                        title: "New conversation",
                        subtitle: "Start a clean thread",
                        group: "Actions",
                        icon: .add,
                        shortcut: "⌘N",
                        keywords: ["create", "chat"]
                    ) { createThread() },
                    HCommandItem(
                        title: "Switch appearance",
                        group: "Preferences",
                        icon: .moon,
                        keywords: ["dark", "light"]
                    ) { toggleTheme() },
                ],
                placeholder: "Type a command or search…",
                emptyText: "No matching commands"
            )
        }
    }
}`,
      examples: {
        'Async, Error And Retry': `@State private var isOpen = false
@State private var loadError = false
@State private var items: [HCommandItem] = []

HCommandPalette(
    isOpen: $isOpen,
    items: loadError
        ? [HCommandItem(title: "Retry loading", group: "Error", icon: .refresh) { reloadCommands() }]
        : items,
    emptyText: loadError ? "Failed to load commands" : "No matching commands"
)`,
        More: `HCommandPalette(
    isOpen: $isOpen,
    items: [
        HCommandItem(title: "Weekly summary", subtitle: "Updated 10m ago", group: "Recent", icon: .fileText, keywords: ["notes"]) {},
        HCommandItem(title: "Sync workspace", group: "System", icon: .refresh, shortcut: "⌘R") {},
    ]
)`,
        'Custom Footer': `// HCommandPalette highlights matching substrings via HHighlight and resets query on selection
let filtered = HCommandPalette.filter(items: allCommands, query: searchText)
HCommandPalette(isOpen: $isOpen, items: filtered)`,
      },
      props: [
        ['isOpen', 'Binding<Bool>', '', { en: 'Binding controlling visibility; toggled automatically by built-in ⌘K shortcut', ko: '표시 여부 바인딩 (내장 ⌘K 단축키로 자동 토글)' }],
        ['items', '[HCommandItem]', '', { en: 'Flat list of commands automatically grouped by each item.group in insertion order', ko: 'item.group 기준으로 자동 그룹화되는 커맨드 배열' }],
        ['placeholder', 'String', '"Type a command or search…"', { en: 'Search field placeholder text', ko: '검색 입력란 플레이스홀더' }],
        ['emptyText', 'String', '"No matching commands"', { en: 'Empty state text when no item matches the query', ko: '일치하는 명령이 없을 때 표시되는 문구' }],
        ['HCommandItem', 'struct', '', { en: 'id, title, subtitle, group ("Actions"), icon, shortcut, keywords, action', ko: '개별 명령 정의 (title, subtitle, group, icon, shortcut, keywords, action)' }],
      ],
      notes: [
        {
          en: 'macOS & iPadOS Hardware Keyboard: HCommandPalette mounts a hidden .keyboardShortcut("k", modifiers: .command) button plus .onKeyPress handlers for Up/Down arrows, Return (executeSelected), and Escape (dismiss).',
          ko: 'macOS 및 iPadOS 외장 키보드: 숨겨진 ⌘K 단축키 버튼과 위/아래 화살표 이동, Return 실행, Escape 닫기 키 핸들러가 기본 내장되어 있습니다.',
        },
        {
          en: 'iOS Touch: Executing an item triggers HanaHaptics.selection(), clears the search query, and dismisses the overlay cleanly.',
          ko: 'iOS 터치: 항목을 실행하면 HanaHaptics.selection() 햅틱 피드백과 함께 검색어를 초기화하고 오버레이를 닫습니다.',
        },
        {
          en: 'Query matches are highlighted in-place with HHighlight, and HCommandPalette.filter(items:query:) is exposed as a static helper for unit tests or custom pre-filtering.',
          ko: '검색어 일치 구간은 HHighlight로 강조되며, 정적 메서드 HCommandPalette.filter(items:query:)로 테스트나 사전 필터링에도 활용할 수 있습니다.',
        },
      ],
    },
  },

  'context-menu': {
    compose: {
      symbol: 'HContextMenu, HMenuEntry',
      module: 'core',
      preview: `HContextMenu(
    entries = listOf(
        HMenuEntry.Item("copy", "Copy", icon = HIconName.Copy) { copyItem() },
        HMenuEntry.Item("share", "Share", icon = HIconName.Share) { shareItem() },
        HMenuEntry.Separator,
        HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true) { deleteItem() },
    ),
) {
    HCard(padding = HCardPadding.Md) {
        HText(text = "Long press this card for actions")
    }
}`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun MessageContextWrapper(onCopy: () -> Unit, onDelete: () -> Unit, content: @Composable () -> Unit) {
    HContextMenu(
        entries = listOf(
            HMenuEntry.Label("Message"),
            HMenuEntry.Item("copy", "Copy text", icon = HIconName.Copy, shortcut = listOf("⌘", "C"), onClick = onCopy),
            HMenuEntry.Separator,
            HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true, onClick = onDelete),
        ),
        content = content,
    )
}`,
      examples: {
        Compound: `HContextMenu(
    entries = listOf(
        HMenuEntry.Label("File"),
        HMenuEntry.Item("edit", "Rename", icon = HIconName.Edit) { rename() },
        HMenuEntry.Item("copy", "Duplicate", icon = HIconName.Copy) { duplicate() },
        HMenuEntry.Separator,
        HMenuEntry.Item("archive", "Archive", icon = HIconName.Archive, enabled = false) {},
        HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true) { delete() },
    ),
) {
    HListRow(title = "Weekly summary.md", description = "Long press to open menu")
}`,
        'Sheet On Touch': `// On compact phones, pair onLongPress with HActionSheet for thumb-friendly reach
var sheetOpen by remember { mutableStateOf(false) }

HListRow(
    title = "Weekly summary.md",
    onLongPress = { sheetOpen = true },
)
HActionSheet(
    open = sheetOpen,
    onOpenChange = { sheetOpen = it },
    title = "Weekly summary.md",
    actions = listOf(
        HActionSheetItem("share", "Share", icon = HIconName.Share) { share() },
        HActionSheetItem("delete", "Delete", icon = HIconName.Delete, destructive = true) { delete() },
    ),
)`,
        Controlled: `var menuOpen by remember { mutableStateOf(false) }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HButton(text = "Open menu", onClick = { menuOpen = true }, variant = HButtonVariant.Secondary)
    HContextMenu(
        open = menuOpen,
        onOpenChange = { menuOpen = it },
        entries = listOf(
            HMenuEntry.Item("edit", "Edit", icon = HIconName.Edit) { edit() },
            HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true) { delete() },
        ),
    ) {
        HCard { HText(text = "Controlled target surface") }
    }
}`,
      },
      props: [
        ['entries', 'List<HMenuEntry>', '', { en: 'Sealed entries: HMenuEntry.Item, HMenuEntry.Label, HMenuEntry.Separator', ko: '메뉴 항목 목록 (Item, Label, Separator 봉인 인터페이스)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the target wrapper Box', ko: '대상 래퍼 Box에 적용되는 Modifier' }],
        ['open', 'Boolean?', 'null', { en: 'Optional controlled open state; omit for uncontrolled long-press toggle', ko: '제어형 열림 상태 (생략 시 롱프레스 비제어 동작)' }],
        ['onOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Callback fired when menu opens or dismisses', ko: '메뉴 열림·닫힘 변화 시 호출되는 콜백' }],
        ['content', '@Composable () -> Unit', '', { en: 'Target composable wrapped with long-press gesture detection', ko: '롱프레스 제스처가 연결되는 대상 콘텐츠' }],
      ],
      notes: [
        {
          en: 'Android: HContextMenu binds hanaClickable(onLongPress = ...) and renders a focusable Popup with surfaceOverlay and hanaShadow(md). Outside taps and system Back dismiss automatically.',
          ko: 'Android: hanaClickable(onLongPress)로 롱프레스를 감지해 focusable Popup을 띄우며, 바깥 탭과 시스템 뒤로가기로 자동 닫힘 처리됩니다.',
        },
        {
          en: 'For long lists of touch actions on phones, consider wiring HListRow(onLongPress = ...) to HActionSheet instead of a floating popup.',
          ko: '모바일에서 액션 개수가 많거나 한 손 조작이 중요할 때는 HListRow의 onLongPress에 HActionSheet를 연결하는 패턴이 적합합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HContextMenu, HMenuItem',
      module: 'core',
      preview: `HContextMenu(
    items: [
        HMenuItem(title: "Copy", icon: .copy, shortcut: "⌘C") { copyItem() },
        HMenuItem(title: "Share", icon: .share, dividerAfter: true) { shareItem() },
        HMenuItem(title: "Delete", icon: .delete, destructive: true) { deleteItem() },
    ]
) {
    HCard {
        HText("Right-click on macOS or long-press on iOS")
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct FileRowWithContextMenu: View {
    var title: String
    var onRename: () -> Void
    var onDelete: () -> Void

    var body: some View {
        HContextMenu(
            items: [
                HMenuItem(title: "Rename", icon: .edit, action: onRename),
                HMenuItem(title: "Copy link", icon: .link, dividerAfter: true) { copyLink() },
                HMenuItem(title: "Delete", icon: .delete, destructive: true, action: onDelete),
            ]
        ) {
            HListRow(title: title, icon: .fileText)
        }
    }
}`,
      examples: {
        Compound: `HContextMenu(
    items: [
        HMenuItem(title: "Rename", icon: .edit) { rename() },
        HMenuItem(title: "Duplicate", icon: .copy, dividerAfter: true) { duplicate() },
        HMenuItem(title: "Archive", icon: .archive, disabled: true) {},
        HMenuItem(title: "Delete", icon: .delete, destructive: true) { delete() },
    ]
) {
    HCard { HText("Weekly summary.md") }
}`,
        'Sheet On Touch': `// Native SwiftUI .contextMenu already lifts the preview with haptic feedback on iOS
// For an explicit action sheet, combine HListRow(onLongPress:) with HActionSheet
@State private var showSheet = false

HListRow(title: "Weekly summary.md", onLongPress: { showSheet = true })
HActionSheet(
    isOpen: $showSheet,
    title: "Weekly summary.md",
    items: [
        HActionSheetItem(title: "Share", icon: .share) { share() },
        HActionSheetItem(title: "Delete", icon: .delete, destructive: true) { delete() },
    ]
)`,
        Controlled: `// SwiftUI .contextMenu is gesture-driven (right-click / long-press).
// For programmatic open state, use HMenu(items:isOpen:trigger:).
@State private var menuOpen = false

HMenu(
    items: [
        HMenuItem(title: "Edit", icon: .edit) { edit() },
        HMenuItem(title: "Delete", icon: .delete, destructive: true) { delete() },
    ],
    isOpen: $menuOpen
) {
    HButton("Actions", variant: .secondary) {}
}`,
      },
      props: [
        ['items', '[HMenuItem]', '', { en: 'Menu items rendered inside SwiftUI native .contextMenu', ko: '네이티브 SwiftUI .contextMenu로 렌더링되는 항목 배열' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Target view that receives right-click (macOS) and long-press lift (iOS)', ko: 'macOS 우클릭·iOS 롱프레스가 적용되는 대상 뷰' }],
        ['HMenuItem.destructive', 'Bool', 'false', { en: 'Maps to Button(role: .destructive) for native red styling', ko: '네이티브 Button(role: .destructive)으로 매핑' }],
        ['HMenuItem.dividerAfter', 'Bool', 'false', { en: 'Inserts a native menu Divider() after the item', ko: '항목 뒤에 네이티브 구분선 Divider() 추가' }],
        ['HMenuItem.disabled', 'Bool', 'false', { en: 'Disables the menu button while keeping it visible', ko: '항목을 비활성 상태로 표시' }],
      ],
      notes: [
        {
          en: 'iOS & iPadOS: Delegates to SwiftUI native .contextMenu, providing the OS preview lift, blur backdrop, and haptic feedback automatically.',
          ko: 'iOS 및 iPadOS: 네이티브 SwiftUI .contextMenu를 사용해 시스템 미리보기 리프트, 블러 배경, 햅틱 피드백을 그대로 제공합니다.',
        },
        {
          en: 'macOS: Triggered by right-click or Control-click at the cursor location using the native AppKit menu surface.',
          ko: 'macOS: 마우스 우클릭 또는 Control-클릭 위치에 네이티브 AppKit 컨텍스트 메뉴로 열립니다.',
        },
        {
          en: 'Because system .contextMenu is strictly gesture-driven on Apple platforms, use HMenu(items:isOpen:trigger:) whenever you need programmatic open/close state.',
          ko: 'Apple 플랫폼의 시스템 .contextMenu는 제스처 전용이므로 코드로 열림 상태를 제어해야 할 때는 HMenu(items:isOpen:trigger:)를 사용하세요.',
        },
      ],
    },
  },

  dialog: {
    compose: {
      symbol: 'HDialog, HConfirmDialog',
      module: 'core',
      preview: `var open by remember { mutableStateOf(false) }
var name by remember { mutableStateOf("Weekly summary") }

HButton(text = "Rename", onClick = { open = true }, variant = HButtonVariant.Secondary)

HDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Rename",
    footer = {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3, Alignment.End),
        ) {
            HButton(text = "Cancel", onClick = { open = false }, variant = HButtonVariant.Secondary)
            HButton(text = "Save", onClick = { open = false })
        }
    },
) {
    HTextField(value = name, onValueChange = { name = it }, label = "Name")
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun DeleteAccountFlow(open: Boolean, loading: Boolean, onOpenChange: (Boolean) -> Unit, onConfirm: () -> Unit) {
    HConfirmDialog(
        open = open,
        onOpenChange = onOpenChange,
        title = "Delete account?",
        description = "All conversations and KB notes will be permanently removed.",
        confirmLabel = "Delete",
        cancelLabel = "Cancel",
        destructive = true,
        loading = loading,
        onConfirm = onConfirm,
    )
}`,
      examples: {
        Compound: `var open by remember { mutableStateOf(false) }
HButton(text = "Share", onClick = { open = true }, variant = HButtonVariant.Secondary)

HDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Share",
    description = "Anyone with the link can view this document.",
    footer = {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3, Alignment.End),
        ) {
            HButton(text = "Close", onClick = { open = false }, variant = HButtonVariant.Secondary)
            HButton(text = "Copy link", icon = HIconName.Copy, onClick = { open = false })
        }
    },
) {}`,
        'Controlled Without Trigger': `var open by remember { mutableStateOf(false) }
HButton(text = "Open externally", onClick = { open = true }, variant = HButtonVariant.Secondary)

HDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Connection lost",
    footer = {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            HButton(text = "Reconnect", onClick = { open = false })
        }
    },
) {}`,
        Sizes: `var widthDp by remember { mutableStateOf<Dp?>(null) }
Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HButton(text = "sm", variant = HButtonVariant.Secondary, onClick = { widthDp = 360.dp })
    HButton(text = "md", variant = HButtonVariant.Secondary, onClick = { widthDp = 440.dp })
    HButton(text = "lg", variant = HButtonVariant.Secondary, onClick = { widthDp = 640.dp })
}
HDialog(
    open = widthDp != null,
    onOpenChange = { if (!it) widthDp = null },
    modifier = Modifier.widthIn(max = widthDp ?: 440.dp),
    title = "Custom width",
) {
    HText(text = "Pass Modifier.widthIn(max = ...) to adjust dialog width.", tone = HTextTone.Secondary)
}`,
        'Open With Selected Item': `data class FileItem(val id: String, val name: String, val size: String)
var selected by remember { mutableStateOf<FileItem?>(null) }
val files = listOf(FileItem("a", "Weekly summary", "12KB"), FileItem("b", "Travel plan", "48KB"))

Column {
    files.forEach { file ->
        HListRow(title = file.name, onClick = { selected = file })
    }
}
HDialog(
    open = selected != null,
    onOpenChange = { if (!it) selected = null },
    title = selected?.name,
    description = selected?.size,
    footer = {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            HButton(text = "Close", variant = HButtonVariant.Secondary, onClick = { selected = null })
        }
    },
) {}`,
        'Trigger Payload': `var payload by remember { mutableStateOf<String?>(null) }
Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    listOf("Weekly summary", "Travel plan").forEach { title ->
        HButton(text = title, variant = HButtonVariant.Secondary, onClick = { payload = title })
    }
}
HDialog(
    open = payload != null,
    onOpenChange = { if (!it) payload = null },
    title = payload,
    description = "Create a share link for this item.",
) {}`,
        'Scrolling Body': `var open by remember { mutableStateOf(false) }
HButton(text = "Changelog", variant = HButtonVariant.Secondary, onClick = { open = true })
HDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Changelog",
    footer = {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            HButton(text = "Close", onClick = { open = false })
        }
    },
) {
    Column(
        modifier = Modifier
            .heightIn(max = 320.dp)
            .verticalScroll(rememberScrollState()),
    ) {
        repeat(20) { i -> HListRow(title = "Version 0.\${20 - i}") }
    }
}`,
        'Form Submit': `var open by remember { mutableStateOf(false) }
var name by remember { mutableStateOf("Hana") }

HButton(text = name, variant = HButtonVariant.Secondary, onClick = { open = true })
HDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Edit name",
    footer = {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3, Alignment.End),
        ) {
            HButton(text = "Cancel", variant = HButtonVariant.Secondary, onClick = { open = false })
            HButton(text = "Save", onClick = { open = false })
        }
    },
) {
    HTextField(value = name, onValueChange = { name = it }, label = "Name")
}`,
        'Without Close Button': `var open by remember { mutableStateOf(false) }
HButton(text = "Terms", variant = HButtonVariant.Ghost, onClick = { open = true })
HDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Updated terms",
    description = "New terms take effect on December 20.",
    showClose = false,
    dismissOnBackdrop = false,
    footer = {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
            HButton(text = "Accept", onClick = { open = false })
        }
    },
) {}`,
        ConfirmDialog: `var open by remember { mutableStateOf(false) }
var deleting by remember { mutableStateOf(false) }

HButton(text = "Delete account", variant = HButtonVariant.Danger, icon = HIconName.Delete, onClick = { open = true })
HConfirmDialog(
    open = open,
    onOpenChange = { if (!deleting) open = it },
    title = "Delete account?",
    description = "All conversations and KB notes will be erased.",
    confirmLabel = "Delete",
    destructive = true,
    loading = deleting,
    onConfirm = {
        deleting = true
        // run suspend deletion and close when finished
    },
)`,
        'ConfirmDialog Controlled': `var open by remember { mutableStateOf(false) }
HButton(text = "Leave", variant = HButtonVariant.Secondary, onClick = { open = true })
HConfirmDialog(
    open = open,
    onOpenChange = { open = it },
    title = "Leave without saving?",
    confirmLabel = "Leave",
    cancelLabel = "Keep editing",
    onConfirm = { open = false },
)`,
      },
      props: [
        ['open', 'Boolean', '', { en: 'Controls whether the modal Dialog window is rendered', ko: '모달 Dialog 표시 여부' }],
        ['onOpenChange', '(Boolean) -> Unit', '', { en: 'Invoked on Close button, backdrop tap, or system Back press', ko: '닫기 버튼, 배경 탭, 시스템 뒤로가기 시 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the inner dialog panel', ko: '내부 다이얼로그 패널에 적용되는 Modifier' }],
        ['title', 'String?', 'null', { en: 'Optional Title3 heading inside the header row', ko: '헤더 상단에 표시되는 선택적 Title3 제목' }],
        ['description', 'String?', 'null', { en: 'Optional Callout secondary description below title', ko: '제목 아래에 표시되는 선택적 Callout 설명' }],
        ['dismissOnBackdrop', 'Boolean', 'true', { en: 'Controls DialogProperties dismissOnBackPress, dismissOnClickOutside, and scrim click', ko: '배경 클릭 및 시스템 뒤로가기로 닫기 허용 여부' }],
        ['showClose', 'Boolean', 'true', { en: 'Shows a top-end Ghost Sm close HIconButton', ko: '우측 상단 닫기 버튼 표시 여부' }],
        ['footer', '(@Composable () -> Unit)?', 'null', { en: 'Optional bottom action row slot', ko: '하단 액션 버튼 행 슬롯' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Dialog body content', ko: '다이얼로그 본문 슬롯' }],
        ['HConfirmDialog confirmLabel / cancelLabel', 'String', '"Confirm" / "Cancel"', { en: 'Labels for the confirmation and cancel buttons', ko: '확인·취소 버튼 레이블' }],
        ['HConfirmDialog destructive / loading', 'Boolean', 'false / false', { en: 'Styles confirm button as Danger and shows loading spinner while disabling cancel', ko: '확인 버튼 Danger 스타일 및 처리 중 로딩 상태(취소 비활성화)' }],
      ],
      notes: [
        {
          en: 'Android Back & Scrim: HDialog sets usePlatformDefaultWidth = false so it draws a full-bleed colors.scrim backdrop and maps dismissOnBackdrop directly to both DialogProperties.dismissOnBackPress and dismissOnClickOutside.',
          ko: 'Android 뒤로가기·스크림: usePlatformDefaultWidth = false로 전체 화면 colors.scrim을 그리며, dismissOnBackdrop이 뒤로가기 키와 바깥 클릭 닫기 모두에 연동됩니다.',
        },
        {
          en: 'Panel width defaults to fillMaxWidth().widthIn(max = HanaTheme.layout.compact) with radius.xl and hanaShadow(lg).',
          ko: '패널 너비는 기본적으로 fillMaxWidth().widthIn(max = HanaTheme.layout.compact)이며 radius.xl과 hanaShadow(lg)를 사용합니다.',
        },
        {
          en: 'Use HConfirmDialog only for irreversible actions (deletion, billing). For reversible operations, execute immediately and provide an Undo action in HToastState.',
          ko: 'HConfirmDialog는 삭제·결제 같은 되돌릴 수 없는 동작에만 쓰고, 되돌릴 수 있는 동작은 바로 실행한 뒤 HToastState에 되돌리기 액션을 붙이세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HDialog, HConfirmDialog',
      module: 'core',
      preview: `struct DialogPreview: View {
    @State private var isOpen = false
    @State private var name = "Weekly summary"

    var body: some View {
        ZStack {
            HButton("Rename", variant: .secondary) { isOpen = true }

            HDialog(isOpen: $isOpen, title: "Rename") {
                HTextField(value: $name, label: "Name")
            } footer: {
                HStack(spacing: 8) {
                    Spacer()
                    HButton("Cancel", variant: .secondary, size: .sm) { isOpen = false }
                    HButton("Save", size: .sm) { isOpen = false }
                }
            }
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct DeleteAccountDialog: View {
    @Binding var isOpen: Bool
    @State private var isDeleting = false
    var onDelete: () async -> Void

    var body: some View {
        HConfirmDialog(
            isOpen: $isOpen,
            title: "Delete account?",
            description: "All conversations and KB notes will be permanently removed.",
            confirmLabel: "Delete",
            cancelLabel: "Cancel",
            destructive: true,
            loading: isDeleting
        ) {
            isDeleting = true
            Task {
                await onDelete()
                isDeleting = false
                isOpen = false
            }
        }
    }
}`,
      examples: {
        Compound: `@State private var isOpen = false

HDialog(
    isOpen: $isOpen,
    title: "Share",
    description: "Anyone with the link can view this document."
) {
    EmptyView()
} footer: {
    HStack(spacing: 8) {
        Spacer()
        HButton("Close", variant: .secondary, size: .sm) { isOpen = false }
        HButton("Copy link", size: .sm, icon: .copy) { isOpen = false }
    }
}`,
        'Controlled Without Trigger': `@State private var isOpen = false

HButton("Open externally", variant: .secondary) { isOpen = true }
HDialog(isOpen: $isOpen, title: "Connection lost", maxWidth: 360) {
    EmptyView()
} footer: {
    HStack {
        Spacer()
        HButton("Reconnect", size: .sm) { isOpen = false }
    }
}`,
        Sizes: `@State private var width: CGFloat? = nil

HStack(spacing: 8) {
    HButton("sm", variant: .secondary) { width = 360 }
    HButton("md", variant: .secondary) { width = 440 }
    HButton("lg", variant: .secondary) { width = 640 }
}
HDialog(
    isOpen: Binding(get: { width != nil }, set: { if !$0 { width = nil } }),
    title: "Dialog width",
    maxWidth: width ?? 440
) {
    HText("sm 360pt, md 440pt, lg 640pt", tone: .secondary)
}`,
        'Open With Selected Item': `struct FileEntry: Identifiable { let id: String; let name: String; let size: String }
@State private var selected: FileEntry?

HDialog(
    isOpen: Binding(get: { selected != nil }, set: { if !$0 { selected = nil } }),
    title: selected?.name,
    description: selected?.size,
    maxWidth: 360
) {
    EmptyView()
} footer: {
    HStack {
        Spacer()
        HButton("Close", variant: .secondary, size: .sm) { selected = nil }
    }
}`,
        'Trigger Payload': `@State private var payload: String?

HStack(spacing: 8) {
    ForEach(["Weekly summary", "Travel plan"], id: \\.self) { item in
        HButton(item, variant: .secondary) { payload = item }
    }
}
HDialog(
    isOpen: Binding(get: { payload != nil }, set: { if !$0 { payload = nil } }),
    title: payload,
    description: "Create a share link."
) {
    EmptyView()
}`,
        'Scrolling Body': `HDialog(isOpen: $isOpen, title: "Changelog", maxWidth: 560) {
    ScrollView {
        VStack(spacing: 0) {
            ForEach(0..<20, id: \\.self) { idx in
                HListRow(title: "Version 0.\\(20 - idx)")
            }
        }
    }
    .frame(maxHeight: 320)
} footer: {
    HStack {
        Spacer()
        HButton("Close", size: .sm) { isOpen = false }
    }
}`,
        'Form Submit': `@State private var isOpen = false
@State private var name = "Hana"

HDialog(isOpen: $isOpen, title: "Edit name") {
    HTextField(value: $name, label: "Name") {
        isOpen = false
    }
} footer: {
    HStack(spacing: 8) {
        Spacer()
        HButton("Cancel", variant: .secondary, size: .sm) { isOpen = false }
        HButton("Save", size: .sm) { isOpen = false }
    }
}`,
        'Without Close Button': `HDialog(
    isOpen: $isOpen,
    title: "Updated terms",
    description: "New terms take effect on December 20.",
    dismissOnScrimTap: false,
    showCloseButton: false
) {
    EmptyView()
} footer: {
    HStack {
        Spacer()
        HButton("Accept", size: .sm) { isOpen = false }
    }
}`,
        ConfirmDialog: `HConfirmDialog(
    isOpen: $isOpen,
    title: "Delete account?",
    description: "All conversations and KB notes will be erased.",
    confirmLabel: "Delete",
    destructive: true,
    loading: isDeleting
) {
    deleteAccount()
}`,
        'ConfirmDialog Controlled': `HConfirmDialog(
    isOpen: $isOpen,
    title: "Leave without saving?",
    confirmLabel: "Leave",
    cancelLabel: "Keep editing"
) {
    isOpen = false
}`,
      },
      props: [
        ['isOpen', 'Binding<Bool>', '', { en: 'Binding controlling modal overlay visibility', ko: '다이얼로그 오버레이 표시 바인딩' }],
        ['title', 'String?', 'nil', { en: 'Optional Title3 heading', ko: '선택적 Title3 제목' }],
        ['description', 'String?', 'nil', { en: 'Optional secondary Callout description', ko: '선택적 보조 Callout 설명' }],
        ['dismissOnScrimTap', 'Bool', 'true', { en: 'When true, tapping the scrim outside the panel sets isOpen = false', ko: 'true면 바깥 스크림 탭 시 닫힘' }],
        ['showCloseButton', 'Bool', 'true', { en: 'Displays a trailing plain Sm close HIconButton in the header', ko: '헤더 우측 닫기 버튼 표시 여부' }],
        ['maxWidth', 'CGFloat', '440', { en: 'Maximum width of the modal card', ko: '다이얼로그 패널 최대 너비' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Dialog body view', ko: '다이얼로그 본문 뷰' }],
        ['footer', '@ViewBuilder () -> Footer', 'EmptyView', { en: 'Optional footer action row (omitting uses the EmptyView convenience initializer)', ko: '선택적 하단 액션 행 (생략 가능한 편의 생성자 제공)' }],
        ['HConfirmDialog confirmLabel / cancelLabel', 'String', '"Confirm" / "Cancel"', { en: 'Labels for confirm and cancel buttons', ko: '확인·취소 버튼 레이블' }],
        ['HConfirmDialog destructive / loading', 'Bool', 'false / false', { en: 'Danger variant on confirm and loading spinner (disables cancel while loading)', ko: '위험 동작 스타일 및 처리 중 로딩 상태(취소 버튼 비활성화)' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: HDialog renders as a zIndex(theme.zIndex.modal) overlay inside your root ZStack with a 0.96 scale + opacity transition that respects accessibilityReduceMotion.',
          ko: 'iOS 및 macOS: 루트 ZStack 위 zIndex(theme.zIndex.modal) 레이어로 표시되며, accessibilityReduceMotion 설정을 준수하는 0.96 스케일·투명도 전환을 사용합니다.',
        },
        {
          en: 'macOS: Attach .onKeyPress(.escape) { isOpen = false; return .handled } on the container when hosting custom interactive content inside HDialog, or pair with native .sheet for window-attached dialogs.',
          ko: 'macOS: 커스텀 입력 폼을 넣을 때 Escape 닫기를 지원하려면 컨테이너에 .onKeyPress(.escape)를 추가하거나 윈도우 시트 용도에는 HBottomSheet(.sheet 기반)를 사용하세요.',
        },
      ],
    },
  },

  drawer: {
    compose: {
      symbol: 'HDrawer, HDrawerEdge',
      module: 'core',
      preview: `var open by remember { mutableStateOf(false) }

HButton(text = "Open drawer", onClick = { open = true }, variant = HButtonVariant.Secondary)

HDrawer(
    open = open,
    onOpenChange = { open = it },
    edge = HDrawerEdge.Start,
    title = "Navigation",
) {
    Column(modifier = Modifier.padding(HanaTheme.space.s4)) {
        HListRow(title = "Home", onClick = { open = false })
        HListRow(title = "Settings", onClick = { open = false })
    }
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun InspectorDrawer(open: Boolean, onOpenChange: (Boolean) -> Unit) {
    HDrawer(
        open = open,
        onOpenChange = onOpenChange,
        edge = HDrawerEdge.End,
        title = "Details",
    ) {
        Column(
            modifier = Modifier
                .weight(1f)
                .verticalScroll(rememberScrollState())
                .padding(HanaTheme.space.s5),
            verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4),
        ) {
            HText(text = "Metadata and audit history", tone = HTextTone.Secondary)
        }
        HDivider()
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(HanaTheme.space.s5),
            horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3, Alignment.End),
        ) {
            HButton(text = "Close", variant = HButtonVariant.Secondary, onClick = { onOpenChange(false) })
            HButton(text = "Save", onClick = { onOpenChange(false) })
        }
    }
}`,
      examples: {
        'Right With Footer': `var open by remember { mutableStateOf(false) }
HButton(text = "Open inspector", variant = HButtonVariant.Secondary, onClick = { open = true })

HDrawer(
    open = open,
    onOpenChange = { open = it },
    edge = HDrawerEdge.End,
    title = "Properties",
) {
    Column(modifier = Modifier.weight(1f).padding(HanaTheme.space.s5)) {
        HText(text = "Inspect item configuration here.", tone = HTextTone.Secondary)
    }
    HDivider()
    Row(
        modifier = Modifier.fillMaxWidth().padding(HanaTheme.space.s5),
        horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3, Alignment.End),
    ) {
        HButton(text = "Cancel", variant = HButtonVariant.Secondary, onClick = { open = false })
        HButton(text = "Apply", onClick = { open = false })
    }
}`,
        'Controlled Without Trigger': `var open by remember { mutableStateOf(false) }
HButton(text = "Toggle drawer", variant = HButtonVariant.Secondary, onClick = { open = !open })
HDrawer(open = open, onOpenChange = { open = it }, title = "Workspace") {
    HListRow(title = "Overview", onClick = { open = false })
}`,
        Compound: `HDrawer(open = open, onOpenChange = { open = it }, edge = HDrawerEdge.Start, title = null) {
    Column(modifier = Modifier.fillMaxSize().padding(HanaTheme.space.s5)) {
        HSectionTitle(title = "Custom header")
        Spacer(Modifier.height(HanaTheme.space.s4))
        HListRow(title = "Inbox", onClick = { open = false })
    }
}`,
        'Swipe From Edge': `// Combine HDrawer with HAppShell for responsive compact drawer + expanded sidebar
HAppShell(
    sidebarGroups = navGroups,
    selectedValue = activeRoute,
    onSelect = { activeRoute = it },
    drawerOpen = drawerOpen,
    onDrawerOpenChange = { drawerOpen = it },
) {
    ScreenBody()
}`,
      },
      props: [
        ['open', 'Boolean', '', { en: 'Controls whether the slide-over drawer is shown', ko: '드로어 열림 상태' }],
        ['onOpenChange', '(Boolean) -> Unit', '', { en: 'Invoked on scrim tap, header close button, or Android system Back', ko: '스크림 탭, 닫기 버튼, 시스템 뒤로가기 시 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the drawer surface Column', ko: '드로어 패널 Column에 적용되는 Modifier' }],
        ['edge', 'HDrawerEdge', 'HDrawerEdge.Start', { en: 'Anchor side: HDrawerEdge.Start (leading) or HDrawerEdge.End (trailing)', ko: '드로어 부착 방향: Start(시작) 또는 End(끝)' }],
        ['title', 'String?', 'null', { en: 'Optional header bar with Headline text, Close button, and divider', ko: '제목·닫기 버튼·구분선이 포함된 선택적 헤더' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Full-height drawer body; use Modifier.weight(1f) for a pinned footer', ko: '전체 높이 본문 슬롯 (하단 고정 푸터는 Modifier.weight(1f) 활용)' }],
      ],
      notes: [
        {
          en: 'Android: HDrawer uses a full-bleed Dialog with colors.scrim and aligns the surface to Alignment.CenterStart or Alignment.CenterEnd, automatically respecting RTL layout direction.',
          ko: 'Android: 전체 화면 Dialog 위에 Start/End 정렬로 패널을 배치해 RTL 레이아웃 방향과 시스템 뒤로가기 제스처를 자동으로 지원합니다.',
        },
        {
          en: 'Because content runs inside a ColumnScope filling max height, place a scrollable body with Modifier.weight(1f) above a bottom action row to create a sticky footer.',
          ko: 'content가 전체 높이 ColumnScope 안에서 동작하므로 스크롤 영역에 Modifier.weight(1f)를 주면 하단 고정 푸터를 손쉽게 구성할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HDrawer, HDrawerSide',
      module: 'core',
      preview: `struct DrawerPreview: View {
    @State private var isOpen = false

    var body: some View {
        ZStack {
            HButton("Open drawer", variant: .secondary) { isOpen = true }

            HDrawer(isOpen: $isOpen, side: .trailing, title: "Details") {
                VStack(alignment: .leading, spacing: 12) {
                    HListRow(title: "Overview") { isOpen = false }
                    HListRow(title: "Settings") { isOpen = false }
                }
                .padding(16)
            }
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct InspectorPanel: View {
    @Binding var isOpen: Bool

    var body: some View {
        HDrawer(
            isOpen: $isOpen,
            side: .trailing,
            title: "Inspector",
            width: 360,
            dismissOnScrimTap: true
        ) {
            VStack(spacing: 0) {
                ScrollView {
                    VStack(alignment: .leading, spacing: 12) {
                        HText("Metadata and audit trail", tone: .secondary)
                    }
                    .padding(16)
                }
                HDivider()
                HStack(spacing: 8) {
                    Spacer()
                    HButton("Close", variant: .secondary, size: .sm) { isOpen = false }
                    HButton("Save", size: .sm) { isOpen = false }
                }
                .padding(16)
            }
        }
    }
}`,
      examples: {
        'Right With Footer': `HDrawer(isOpen: $isOpen, side: .trailing, title: "Properties", width: 340) {
    VStack(spacing: 0) {
        ScrollView {
            HText("Inspect item settings.", tone: .secondary)
                .padding(16)
        }
        HDivider()
        HStack(spacing: 8) {
            Spacer()
            HButton("Cancel", variant: .secondary, size: .sm) { isOpen = false }
            HButton("Apply", size: .sm) { isOpen = false }
        }
        .padding(16)
    }
}`,
        'Controlled Without Trigger': `@State private var isOpen = false

HButton("Toggle drawer", variant: .secondary) { isOpen.toggle() }
HDrawer(isOpen: $isOpen, side: .leading, title: "Workspace") {
    HListRow(title: "Overview") { isOpen = false }
}`,
        Compound: `HDrawer(isOpen: $isOpen, side: .leading, title: nil, width: 300) {
    VStack(alignment: .leading, spacing: 12) {
        HSectionTitle("Workspace")
        HListRow(title: "Inbox") { isOpen = false }
    }
    .padding(16)
}`,
        'Swipe From Edge': `// Combine with DragGesture on iOS or HAppShell for adaptive sidebar/drawer navigation
HDrawer(isOpen: $isOpen, side: .leading, title: "Menu") {
    HListRow(title: "Home") { isOpen = false }
}
.gesture(
    DragGesture(minimumDistance: 24)
        .onEnded { value in
            if value.translation.width < -60 { isOpen = false }
        }
)`,
      },
      props: [
        ['isOpen', 'Binding<Bool>', '', { en: 'Binding controlling slide-over drawer visibility', ko: '드로어 표시 여부를 제어하는 바인딩' }],
        ['side', 'HDrawerSide', '.trailing', { en: 'Anchored edge: .leading or .trailing', ko: '패널이 열리는 방향 (.leading 또는 .trailing)' }],
        ['title', 'String?', 'nil', { en: 'Optional header bar with Headline text, Close button, and HDivider', ko: '제목·닫기 버튼·구분선이 포함된 선택적 헤더' }],
        ['width', 'CGFloat', '340', { en: 'Maximum width of the drawer panel', ko: '드로어 패널 최대 너비' }],
        ['dismissOnScrimTap', 'Bool', 'true', { en: 'Dismisses when tapping the scrim outside the drawer', ko: '바깥 스크림 탭 시 닫기 허용 여부' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Full-height drawer content view', ko: '전체 높이 드로어 내부 콘텐츠' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: Slides in from .leading or .trailing using theme.motion.easingSheet and respects accessibilityReduceMotion automatically.',
          ko: 'iOS 및 macOS: theme.motion.easingSheet 곡선으로 .leading/.trailing 방향에서 슬라이드되며 accessibilityReduceMotion을 자동 반영합니다.',
        },
        {
          en: 'Note the default side differs by platform idiom: Compose defaults to HDrawerEdge.Start (navigation drawer), whereas SwiftUI defaults to HDrawerSide.trailing (inspector panel).',
          ko: '플랫폼 관용에 따라 기본 방향이 다릅니다. Compose는 HDrawerEdge.Start(네비게이션 드로어), SwiftUI는 HDrawerSide.trailing(인스펙터 패널)이 기본값입니다.',
        },
      ],
    },
  },

  'infinite-scroll': {
    compose: {
      symbol: 'HInfiniteScroll',
      module: 'media',
      preview: `val listState = rememberLazyListState()

LazyColumn(state = listState) {
    items(items, key = { it.id }) { item ->
        HListRow(title = item.title)
    }
    item(key = "infinite-footer") {
        HInfiniteScroll(
            listState = listState,
            hasMore = hasMore,
            loading = loading,
            onLoadMore = { loadNextPage() },
        )
    }
}`,
      usage: `import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.media.HInfiniteScroll

@Composable
fun FeedScreen(
    items: List<FeedItem>,
    hasMore: Boolean,
    loading: Boolean,
    onLoadMore: () -> Unit,
) {
    val listState = rememberLazyListState()

    LazyColumn(state = listState) {
        items(items, key = { it.id }) { item ->
            HListRow(title = item.title, description = item.subtitle)
        }
        item(key = "sentinel") {
            HInfiniteScroll(
                listState = listState,
                hasMore = hasMore,
                loading = loading,
                threshold = 3,
                onLoadMore = onLoadMore,
                endContent = {
                    HText(text = "All items loaded", variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
                },
            )
        }
    }
}`,
      examples: {
        'Error and retry': `// Switch to HLoadMore when a page fetch fails so the user can retry explicitly
if (errorMessage != null) {
    HLoadMore(
        hasMore = true,
        loading = loading,
        error = errorMessage,
        label = "Retry",
        onLoadMore = { retryPage() },
    )
} else {
    HInfiniteScroll(
        listState = listState,
        hasMore = hasMore,
        loading = loading,
        onLoadMore = { loadNextPage() },
    )
}`,
        States: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HInfiniteScroll(
        listState = listState,
        hasMore = true,
        loading = true,
        onLoadMore = {},
        loadingContent = {
            Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
                HSpinner(size = HSpinnerSize.Sm)
                HText(text = "Loading more…", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
            }
        },
    )
    HInfiniteScroll(
        listState = listState,
        hasMore = false,
        loading = false,
        onLoadMore = {},
        endContent = {
            HText(text = "End of feed", variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
        },
    )
}`,
        'Scroll container': `val listState = rememberLazyListState()
LazyColumn(
    state = listState,
    modifier = Modifier.height(360.dp),
) {
    items(records, key = { it.id }) { row ->
        HListRow(title = row.title)
    }
    item {
        HInfiniteScroll(
            listState = listState,
            hasMore = hasMore,
            loading = loading,
            threshold = 4,
            onLoadMore = { fetchMore() },
        )
    }
}`,
      },
      props: [
        ['listState', 'LazyListState', '', { en: 'LazyListState observed via derivedStateOf to compute visible tail index', ko: '마지막 가시 인덱스를 계산하기 위해 관찰하는 LazyListState' }],
        ['hasMore', 'Boolean', '', { en: 'Whether additional pages remain on the server', ko: '추가로 불러올 페이지가 남아 있는지 여부' }],
        ['loading', 'Boolean', '', { en: 'Suppresses duplicate triggers and shows loadingContent while true', ko: '로딩 중 중복 호출을 막고 loadingContent를 표시' }],
        ['onLoadMore', '() -> Unit', '', { en: 'Invoked inside LaunchedEffect when lastVisibleIndex reaches totalItemsCount - 1 - threshold', ko: '남은 항목 수가 threshold 이하일 때 LaunchedEffect로 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the centered footer Box', ko: '하단 푸터 Box에 적용되는 Modifier' }],
        ['threshold', 'Int', '3', { en: 'Number of items ahead of the list end at which prefetching triggers', ko: '목록 끝에서 몇 항목 전에 미리 로딩을 시작할지 지정' }],
        ['loadingContent', '(@Composable () -> Unit)?', 'null', { en: 'Custom loading indicator; defaults to HSpinner(size = HSpinnerSize.Sm)', ko: '커스텀 로딩 뷰 (기본값 HSpinner Sm)' }],
        ['endContent', '(@Composable () -> Unit)?', 'null', { en: 'Optional end-of-list indicator rendered when hasMore is false', ko: 'hasMore가 false일 때 표시되는 끝 안내 슬롯' }],
      ],
      notes: [
        {
          en: 'Android: HInfiniteScroll evaluates shouldTriggerInfiniteLoad(...) inside derivedStateOf so scrolling frames do not cause unnecessary recompositions.',
          ko: 'Android: derivedStateOf 안에서 shouldTriggerInfiniteLoad(...)를 계산하므로 스크롤 중 불필요한 리컴포지션이 발생하지 않습니다.',
        },
        {
          en: 'Always pass stable keys to LazyColumn items so appending pages preserves scroll position cleanly.',
          ko: '새 페이지가 붙을 때 스크롤 위치가 흔들리지 않도록 LazyColumn의 items에는 안정적인 key를 지정하세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HInfiniteScroll',
      module: 'media',
      preview: `ScrollView {
    LazyVStack(spacing: 0) {
        ForEach(items) { item in
            HListRow(title: item.title)
        }
        HInfiniteScroll(
            hasMore: hasMore,
            loading: isLoading,
            endLabel: "All items loaded",
            onLoadMore: { loadNextPage() }
        )
    }
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIMedia

struct InfiniteFeedView: View {
    @State private var items: [FeedItem] = []
    @State private var hasMore = true
    @State private var isLoading = false
    @State private var errorMessage: String?

    var body: some View {
        ScrollView {
            LazyVStack(spacing: 0) {
                ForEach(items) { item in
                    HListRow(title: item.title, description: item.subtitle)
                }
                HInfiniteScroll(
                    hasMore: hasMore,
                    loading: isLoading,
                    errorMessage: errorMessage,
                    loadingLabel: "Loading…",
                    retryLabel: "Retry",
                    endLabel: "No more items",
                    onLoadMore: { fetchNextPage() },
                    onRetry: { fetchNextPage() }
                )
            }
        }
    }
}`,
      examples: {
        'Error and retry': `HInfiniteScroll(
    hasMore: true,
    loading: isLoading,
    errorMessage: "Failed to load next page",
    retryLabel: "Try again",
    onLoadMore: { fetchNextPage() },
    onRetry: { retryFetch() }
)`,
        States: `VStack(spacing: 12) {
    HInfiniteScroll(hasMore: true, loading: true, loadingLabel: "Loading more…", onLoadMore: {})
    HInfiniteScroll(hasMore: true, loading: false, errorMessage: "Network offline", onLoadMore: {}, onRetry: { retry() })
    HInfiniteScroll(hasMore: false, loading: false, endLabel: "End of feed", onLoadMore: {})
}`,
        'Scroll container': `ScrollView {
    LazyVStack(spacing: 0) {
        ForEach(items) { item in
            HListRow(title: item.title)
        }
        HInfiniteScroll(
            hasMore: hasMore,
            loading: isLoading,
            endLabel: "That is everything",
            onLoadMore: { loadNextPage() }
        )
    }
}
.frame(height: 360)`,
      },
      props: [
        ['hasMore', 'Bool', '', { en: 'Whether more pages can be fetched', ko: '추가 페이지 존재 여부' }],
        ['loading', 'Bool', 'false', { en: 'Shows spinner + loadingLabel and pauses sentinel firing while true', ko: '로딩 스피너 표시 및 중복 요청 차단' }],
        ['errorMessage', 'String?', 'nil', { en: 'Displays inline danger error text with retry button and pauses auto-trigger', ko: '오류 문구와 재시도 버튼을 표시하며 자동 요청을 일시 중지' }],
        ['loadingLabel', 'String', '"Loading…"', { en: 'Text shown next to HSpinner while loading', ko: '로딩 중 스피너 옆에 표시되는 텍스트' }],
        ['retryLabel', 'String', '"Retry"', { en: 'Button label rendered when errorMessage is non-nil', ko: '오류 시 재시도 버튼 레이블' }],
        ['endLabel', 'String?', 'nil', { en: 'Caption displayed when hasMore is false and not loading', ko: '마지막 페이지 도달 시 표시되는 종료 문구' }],
        ['onLoadMore', '() -> Void', '', { en: 'Called automatically when the 1pt sentinel view appears', ko: '하단 1pt 센티널 뷰가 화면에 나타날 때 자동 호출됨' }],
        ['onRetry', '(() -> Void)?', 'nil', { en: 'Retry callback on error; falls back to onLoadMore if omitted', ko: '오류 재시도 콜백 (생략 시 onLoadMore 실행)' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: Always place HInfiniteScroll inside a LazyVStack or LazyVGrid (not an eager VStack) so the 1pt sentinel triggers .onAppear only when scrolled near the bottom.',
          ko: 'iOS 및 macOS: 센티널의 .onAppear가 하단 스크롤 시점에만 동작하도록 반드시 일반 VStack이 아닌 LazyVStack 또는 LazyVGrid 안에 배치하세요.',
        },
        {
          en: 'When errorMessage is set, HInfiniteScroll stops auto-retrying on scroll and delegates the footer UI to HLoadMore so the user can retry manually.',
          ko: 'errorMessage가 설정되면 스크롤 자동 재요청을 멈추고 HLoadMore 푸터로 전환해 사용자가 직접 재시도할 수 있게 합니다.',
        },
      ],
    },
  },

  lightbox: {
    compose: {
      symbol: 'HLightbox, HLightboxItem',
      module: 'media',
      preview: `var open by remember { mutableStateOf(false) }
val items = remember {
    listOf(
        HLightboxItem(id = "1", title = "Seoul skyline", caption = "Taken at dusk") {
            AsyncImage(model = photoUrl1, contentDescription = "Seoul skyline", modifier = Modifier.fillMaxWidth())
        },
        HLightboxItem(id = "2", title = "Han River", caption = "Evening reflection") {
            AsyncImage(model = photoUrl2, contentDescription = "Han River", modifier = Modifier.fillMaxWidth())
        },
    )
}

HMediaThumbnail(
    onClick = { open = true },
    image = { AsyncImage(model = photoUrl1, contentDescription = "Seoul skyline", contentScale = ContentScale.Crop) },
)
HLightbox(open = open, items = items, onOpenChange = { open = it })`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.media.HLightbox
import com.dokdo2013.hana.ui.media.HLightboxItem
import com.dokdo2013.hana.ui.tokens.HanaControlSize

@Composable
fun GalleryViewer(
    open: Boolean,
    items: List<HLightboxItem>,
    initialIndex: Int,
    onOpenChange: (Boolean) -> Unit,
    onDownload: (HLightboxItem) -> Unit,
) {
    HLightbox(
        open = open,
        items = items,
        onOpenChange = onOpenChange,
        initialIndex = initialIndex,
        actions = { current ->
            HIconButton(
                icon = HIconName.Download,
                contentDescription = "Download original",
                onClick = { onDownload(current) },
                variant = HButtonVariant.Ghost,
                tone = HButtonTone.OnMedia,
                shape = HShape.Pill,
                size = HanaControlSize.Sm,
            )
        },
    )
}`,
      examples: {
        Controlled: `var open by remember { mutableStateOf(false) }
var startIndex by remember { mutableIntStateOf(0) }

HMediaGrid(items = photos, maxColumns = 3) { photo ->
    HMediaThumbnail(
        onClick = {
            startIndex = photos.indexOf(photo)
            open = true
        },
        image = { AsyncImage(model = photo.url, contentDescription = photo.title, contentScale = ContentScale.Crop) },
    )
}
HLightbox(open = open, items = lightboxItems, initialIndex = startIndex, onOpenChange = { open = it })`,
        'Loading And Error': `val items = listOf(
    HLightboxItem(id = "loading", title = "Loading sample") {
        HSpinner(size = HSpinnerSize.Lg, color = HanaTheme.color.textOnMedia)
    },
    HLightboxItem(id = "broken", title = "Unavailable image", caption = "Could not load media") {
        HIcon(name = HIconName.ImageBroken, size = HanaTheme.size.iconLg, tint = HanaTheme.color.textOnMediaSecondary)
    },
)
HLightbox(open = open, items = items, onOpenChange = { open = it })`,
        'Original Link': `HLightbox(
    open = open,
    items = items,
    onOpenChange = { open = it },
    actions = { current ->
        HIconButton(
            icon = HIconName.ExternalLink,
            contentDescription = "Open original",
            onClick = { openExternalUrl(current.id) },
            variant = HButtonVariant.Ghost,
            tone = HButtonTone.OnMedia,
            shape = HShape.Pill,
            size = HanaControlSize.Sm,
        )
    },
)`,
      },
      props: [
        ['open', 'Boolean', '', { en: 'Controls whether the fullscreen lightbox Dialog is visible', ko: '전체 화면 라이트박스 표시 여부' }],
        ['items', 'List<HLightboxItem>', '', { en: 'Slides rendered in HorizontalPager; each has id, title, caption, and content composable', ko: 'HorizontalPager로 넘기는 HLightboxItem 목록' }],
        ['onOpenChange', '(Boolean) -> Unit', '', { en: 'Called on Close button or system Back', ko: '닫기 버튼 또는 시스템 뒤로가기 시 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the fullscreen backdrop Box', ko: '전체 화면 배경 Box에 적용되는 Modifier' }],
        ['initialIndex', 'Int', '0', { en: 'Initial slide index coerced safely into items bounds', ko: '처음 열릴 슬라이드 인덱스 (범위 자동 보정)' }],
        ['actions', '(@Composable (HLightboxItem) -> Unit)?', 'null', { en: 'Optional top-end action buttons receiving the currently active HLightboxItem', ko: '현재 표시 중인 항목을 받아 우측 상단에 배치하는 액션 슬롯' }],
      ],
      notes: [
        {
          en: 'Android On-Media Tokens: HLightbox renders over colors.mediaScrimStrong, uses HButtonTone.OnMedia for top/prev/next buttons, and renders counter/caption text with HTextTone.OnMedia so controls remain legible in both Light and Dark themes.',
          ko: 'Android On-Media 토큰: colors.mediaScrimStrong 배경 위에 HButtonTone.OnMedia와 HTextTone.OnMedia를 적용해 라이트·다크 테마 모두에서 컨트롤 가독성을 보장합니다.',
        },
        {
          en: 'Supports native touch swiping via HorizontalPager plus on-screen Previous/Next pill buttons for foldables, tablets, and mouse users. System Back dismisses immediately.',
          ko: 'HorizontalPager 터치 스와이프와 함께 폴더블·태블릿·마우스 사용자를 위한 이전/다음 버튼을 제공하며, 시스템 뒤로가기로 즉시 닫힙니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HLightbox, HLightboxItem',
      module: 'media',
      preview: `struct LightboxPreview: View {
    @State private var isOpen = false
    @State private var currentIndex = 0
    let items = [
        HLightboxItem(url: photoURL1, title: "Seoul skyline", caption: "Taken at dusk"),
        HLightboxItem(url: photoURL2, title: "Han River", caption: "Evening reflection"),
    ]

    var body: some View {
        ZStack {
            HMediaThumbnail(url: photoURL1, accessibilityLabel: "Seoul skyline")
                .onTapGesture { isOpen = true }
            HLightbox(isOpen: $isOpen, items: items, currentIndex: $currentIndex)
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIMedia

struct PhotoGalleryView: View {
    let items: [HLightboxItem]
    @State private var isOpen = false
    @State private var index = 0

    var body: some View {
        ZStack {
            HMediaGrid(items: items, minItemWidth: 160) { item in
                HMediaThumbnail(url: item.url, accessibilityLabel: item.title)
                    .onTapGesture {
                        if let i = items.firstIndex(where: { $0.id == item.id }) {
                            index = i
                            isOpen = true
                        }
                    }
            }
            HLightbox(isOpen: $isOpen, items: items, currentIndex: $index)
        }
    }
}`,
      examples: {
        Controlled: `@State private var isOpen = false
@State private var currentIndex = 1

HButton("Open slide 2", variant: .secondary) {
    currentIndex = 1
    isOpen = true
}
HLightbox(isOpen: $isOpen, items: galleryItems, currentIndex: $currentIndex)`,
        'Loading And Error': `// AsyncImage inside HLightbox automatically shows HSpinner (.empty) and HIcon(.imageBroken) on failure
let items = [
    HLightboxItem(url: slowImageURL, title: "High-res render"),
    HLightboxItem(url: brokenImageURL, title: "Missing asset", caption: "Falls back to imageBroken icon"),
]
HLightbox(isOpen: $isOpen, items: items, currentIndex: $currentIndex)`,
        'Original Link': `// Pair HLightbox with openURL in a custom top overlay or pass the source URL in caption
let items = [
    HLightboxItem(url: originalURL, title: "Original 4K photo", caption: originalURL.absoluteString),
]
HLightbox(isOpen: $isOpen, items: items, currentIndex: $currentIndex)`,
      },
      props: [
        ['isOpen', 'Binding<Bool>', '', { en: 'Binding controlling fullscreen lightbox overlay visibility', ko: '전체 화면 라이트박스 표시 여부 바인딩' }],
        ['items', '[HLightboxItem]', '', { en: 'Media items with id, url: URL?, title: String?, caption: String?', ko: 'id, url, title, caption을 담은 HLightboxItem 배열' }],
        ['currentIndex', 'Binding<Int>', '', { en: 'Two-way binding to the active slide index (wraps safely on prev/next)', ko: '현재 슬라이드 인덱스 양방향 바인딩' }],
      ],
      notes: [
        {
          en: 'macOS & iPadOS Keyboard: Built-in .onKeyPress handlers bind Escape to close and Left/Right arrow keys to wrap between slides while resetting zoom.',
          ko: 'macOS 및 iPadOS 키보드: Escape 닫기와 좌/우 화살표 슬라이드 이동(확대 초기화 포함)이 .onKeyPress로 기본 연결되어 있습니다.',
        },
        {
          en: 'Zoom & On-Media Tokens: Double-tapping the image or clicking the Zoom/Reset button toggles 1.8x scale; all chrome uses mediaScrimStrong, surfaceOnMedia, and textOnMedia tokens.',
          ko: '확대 및 On-Media 토큰: 이미지를 더블탭하거나 Zoom/Reset 버튼으로 1.8배 확대를 토글하며, 모든 크롬 UI는 mediaScrimStrong·surfaceOnMedia·textOnMedia 토큰을 사용합니다.',
        },
      ],
    },
  },

  'load-more': {
    compose: {
      symbol: 'HLoadMore',
      module: 'media',
      preview: `HLoadMore(
    hasMore = hasMore,
    loading = loading,
    onLoadMore = { loadNextPage() },
    endLabel = "All items loaded",
)`,
      usage: `import com.dokdo2013.hana.ui.media.HLoadMore

@Composable
fun PaginatedFooter(
    hasMore: Boolean,
    loading: Boolean,
    error: String?,
    onLoadMore: () -> Unit,
) {
    HLoadMore(
        hasMore = hasMore,
        loading = loading,
        onLoadMore = onLoadMore,
        label = "Load more",
        endLabel = "End of list",
        error = error,
    )
}`,
      examples: {
        States: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HLoadMore(hasMore = true, loading = false, onLoadMore = { loadNext() })
    HLoadMore(hasMore = true, loading = true, onLoadMore = {})
    HLoadMore(hasMore = true, loading = false, error = "Connection failed", label = "Retry", onLoadMore = { loadNext() })
    HLoadMore(hasMore = false, loading = false, endLabel = "No more results", onLoadMore = {})
}`,
        Labels: `HLoadMore(
    hasMore = hasMore,
    loading = loading,
    onLoadMore = { loadNext() },
    label = "Show 20 more",
    endLabel = "You have reached the end",
)`,
      },
      props: [
        ['hasMore', 'Boolean', '', { en: 'When true renders an Outline Sm HButton; when false renders endLabel if provided', ko: 'true면 Outline Sm 버튼, false면 endLabel 표시' }],
        ['loading', 'Boolean', '', { en: 'Forwards loading state to the inner HButton spinner and disables duplicate taps', ko: '내부 HButton에 로딩 스피너 표시 및 중복 클릭 방지' }],
        ['onLoadMore', '() -> Unit', '', { en: 'Callback invoked when the button is tapped', ko: '더 보기 버튼 클릭 시 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the centered Column', ko: '가운데 정렬 Column에 적용되는 Modifier' }],
        ['label', 'String', '"Load more"', { en: 'Button label text', ko: '버튼에 표시되는 텍스트' }],
        ['endLabel', 'String?', 'null', { en: 'Tertiary caption shown when hasMore is false', ko: '더 이상 항목이 없을 때 표시되는 종료 문구' }],
        ['error', 'String?', 'null', { en: 'Optional Danger caption rendered above the button on fetch failure', ko: '불러오기 실패 시 버튼 위에 표시되는 오류 문구' }],
      ],
      notes: [
        {
          en: 'Android: Prefer HLoadMore over HInfiniteScroll when users need predictable access to page footers or when requests are metered.',
          ko: 'Android: 하단 푸터 접근이 필요하거나 API 호출 횟수를 제어해야 할 때는 HInfiniteScroll 대신 HLoadMore를 사용하세요.',
        },
        {
          en: 'When error is non-blank, HLoadMore displays the message in HTextTone.Danger right above the button so users can tap again to retry.',
          ko: 'error 문자열이 있으면 버튼 바로 위에 HTextTone.Danger 캡션을 표시해 사용자가 같은 버튼으로 바로 재시도할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HLoadMore',
      module: 'media',
      preview: `HLoadMore(
    hasMore: hasMore,
    loading: isLoading,
    endLabel: "All items loaded",
    onLoadMore: { loadNextPage() }
)`,
      usage: `import SwiftUI
import HanaUIMedia

struct PaginatedFooterView: View {
    var hasMore: Bool
    var isLoading: Bool
    var errorMessage: String?
    var onLoadMore: () -> Void

    var body: some View {
        HLoadMore(
            hasMore: hasMore,
            loading: isLoading,
            errorMessage: errorMessage,
            moreLabel: "Load more",
            loadingLabel: "Loading…",
            retryLabel: "Retry",
            endLabel: "End of list",
            onLoadMore: onLoadMore
        )
    }
}`,
      examples: {
        States: `VStack(spacing: 8) {
    HLoadMore(hasMore: true, loading: false, onLoadMore: { loadNext() })
    HLoadMore(hasMore: true, loading: true, onLoadMore: {})
    HLoadMore(hasMore: true, errorMessage: "Connection failed", onLoadMore: { loadNext() }, onRetry: { retry() })
    HLoadMore(hasMore: false, endLabel: "No more results", onLoadMore: {})
}`,
        Labels: `HLoadMore(
    hasMore: hasMore,
    loading: isLoading,
    moreLabel: "Show 20 more",
    loadingLabel: "Fetching next page…",
    retryLabel: "Try again",
    endLabel: "You have reached the end",
    onLoadMore: { loadNext() }
)`,
      },
      props: [
        ['hasMore', 'Bool', '', { en: 'Shows the secondary load-more button when true and idle', ko: '대기 상태에서 더 보기 버튼 표시 여부' }],
        ['loading', 'Bool', 'false', { en: 'Replaces button with inline HSpinner(.sm) + loadingLabel', ko: '로딩 중 HSpinner(.sm) + loadingLabel 표시' }],
        ['errorMessage', 'String?', 'nil', { en: 'Shows dangerText message beside a retry button', ko: '오류 문구와 재시도 버튼 표시' }],
        ['moreLabel', 'String', '"Load more"', { en: 'Label for the idle load-more HButton', ko: '기본 더 보기 버튼 텍스트' }],
        ['loadingLabel', 'String', '"Loading…"', { en: 'Label displayed beside the spinner while loading', ko: '로딩 중 표시 텍스트' }],
        ['retryLabel', 'String', '"Retry"', { en: 'Label for the retry HButton in error state', ko: '오류 상태 재시도 버튼 텍스트' }],
        ['endLabel', 'String?', 'nil', { en: 'Tertiary caption shown when hasMore is false', ko: '마지막 페이지 도달 시 표시되는 종료 텍스트' }],
        ['onLoadMore', '() -> Void', '', { en: 'Invoked when the load-more button is clicked', ko: '더 보기 버튼 탭 시 호출됨' }],
        ['onRetry', '(() -> Void)?', 'nil', { en: 'Optional dedicated retry handler; falls back to onLoadMore', ko: '재시도 전용 콜백 (미지정 시 onLoadMore 호출)' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: HLoadMore centers its state inside a full-width HStack with vertical padding (theme.space.s5) so it drops directly beneath a LazyVStack or HMediaGrid.',
          ko: 'iOS 및 macOS: LazyVStack이나 HMediaGrid 바로 아래에 배치할 수 있도록 전체 너비 중앙 정렬 HStack과 세로 여백(theme.space.s5)을 내장합니다.',
        },
        {
          en: 'HInfiniteScroll reuses HLoadMore internally for its loading, error+retry, and end-of-feed presentation.',
          ko: 'HInfiniteScroll은 로딩·오류 재시도·종료 표시 UI를 내부적으로 HLoadMore에 위임합니다.',
        },
      ],
    },
  },

  'media-card': {
    compose: {
      symbol: 'HMediaCard',
      module: 'media',
      preview: `HMediaCard(
    title = "Hana Design Tokens Walkthrough",
    subtitle = "Engineering",
    meta = "12m ago · 4.2K views",
    onClick = { openVideo() },
    thumbnail = {
        HMediaThumbnail(
            durationLabel = "12:34",
            progress = 0.45f,
            image = { AsyncImage(model = thumbUrl, contentDescription = null, contentScale = ContentScale.Crop) },
        )
    },
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.media.HMediaCard
import com.dokdo2013.hana.ui.media.HMediaThumbnail
import com.dokdo2013.hana.ui.tokens.HanaControlSize

@Composable
fun VideoItemCard(video: VideoItem, onOpen: () -> Unit, onMore: () -> Unit) {
    HMediaCard(
        title = video.title,
        subtitle = video.channelName,
        meta = "\${video.views} · \${video.publishedAt}",
        leading = { HAvatar(name = video.channelName, size = HAvatarSize.Sm) },
        trailing = {
            HIconButton(
                icon = HIconName.MoreVertical,
                contentDescription = "More options",
                onClick = onMore,
                size = HanaControlSize.Xs,
            )
        },
        onClick = onOpen,
        onLongPress = onMore,
        thumbnail = {
            HMediaThumbnail(
                durationLabel = video.duration,
                progress = video.watchProgress,
                topStartBadge = if (video.isLive) {
                    { HTag(label = "LIVE", tone = HTone.Danger) }
                } else null,
                image = { AsyncImage(model = video.thumbUrl, contentDescription = video.title, contentScale = ContentScale.Crop) },
            )
        },
    )
}`,
      examples: {
        Layout: `HMediaCard(
    title = "Compose Architecture Deep Dive",
    subtitle = "Hana Mobile Team",
    meta = "2 hours ago",
    thumbnail = {
        HMediaThumbnail(durationLabel = "18:05")
    },
)`,
        Link: `HMediaCard(
    title = "Release Notes 0.4.0",
    subtitle = "docs.hana.dev",
    onClick = { openExternal("https://docs.hana.dev") },
    thumbnail = {
        HMediaThumbnail(
            topEndBadge = { HIcon(name = HIconName.ExternalLink, size = HanaTheme.size.iconSm, tint = HanaTheme.color.textOnMedia) },
        )
    },
)`,
        'Meta slots': `HMediaCard(
    title = "Live Stream Recording",
    subtitle = "Channel Hana",
    meta = "1.4K views · 3 days ago",
    leading = { HAvatar(name = "Hana", size = HAvatarSize.Sm) },
    trailing = {
        HIconButton(icon = HIconName.MoreVertical, contentDescription = "Options", onClick = { showMenu() }, size = HanaControlSize.Xs)
    },
    thumbnail = { HMediaThumbnail(durationLabel = "42:10", progress = 0.7f) },
)`,
        'Selected and dimmed': `HMediaCard(
    title = "Selected clip",
    subtitle = "Queued for export",
    modifier = Modifier.border(
        HanaTheme.border.focusRing,
        HanaTheme.color.accent,
        RoundedCornerShape(HanaTheme.radius.lg),
    ),
    thumbnail = { HMediaThumbnail(durationLabel = "03:20") },
)`,
        'Long press': `var menuOpen by remember { mutableStateOf(false) }
HMediaCard(
    title = "Long press for actions",
    subtitle = "Hold to open action sheet",
    onClick = { play() },
    onLongPress = { menuOpen = true },
    thumbnail = { HMediaThumbnail(durationLabel = "08:15") },
)`,
        Skeleton: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HMediaThumbnail(loading = true)
    HSkeleton(variant = HSkeletonVariant.Text, lines = 2)
}`,
      },
      props: [
        ['title', 'String', '', { en: 'Card title clamped to 2 lines with ellipsis', ko: '최대 2줄 말줄임이 적용되는 카드 제목' }],
        ['thumbnail', '@Composable () -> Unit', '', { en: 'Top media slot, typically an HMediaThumbnail', ko: '상단 미디어 슬롯 (일반적으로 HMediaThumbnail)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the card Column container', ko: '카드 Column 컨테이너에 적용되는 Modifier' }],
        ['subtitle', 'String?', 'null', { en: 'Single-line secondary caption below title', ko: '제목 아래 1줄 보조 설명' }],
        ['meta', 'String?', 'null', { en: 'Single-line tertiary metadata caption (views, timestamp)', ko: '조회수·시간 등 1줄 메타데이터 텍스트' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Optional leading slot in the metadata row (e.g. HAvatar)', ko: '메타 영역 앞쪽 슬롯 (예: HAvatar)' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Optional trailing slot in the metadata row (e.g. HIconButton)', ko: '메타 영역 뒤쪽 슬롯 (예: HIconButton)' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Click handler applied to the whole card with Role.Button semantics', ko: '카드 전체 클릭 핸들러 (Role.Button 시맨틱)' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Long-press handler for opening a context menu or HActionSheet', ko: '컨텍스트 메뉴·HActionSheet를 여는 롱프레스 핸들러' }],
      ],
      notes: [
        {
          en: 'Android: HMediaCard composes the thumbnail slot flush against the top rounded border (radius.lg) with a 1dp border and padded metadata row below.',
          ko: 'Android: 상단 썸네일이 radius.lg 모서리에 딱 맞게 클리핑되며 1dp 테두리와 하단 메타데이터 행이 조합됩니다.',
        },
        {
          en: 'Pass an explicit HMediaThumbnail into thumbnail so you can combine durationLabel, progress, topStartBadge, and your preferred image loader (Coil/Glide).',
          ko: 'thumbnail 슬롯에 HMediaThumbnail을 직접 넘기므로 Coil·Glide 등 이미지 로더와 durationLabel·progress·배지를 자유롭게 조합할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMediaCard',
      module: 'media',
      preview: `HMediaCard(
    thumbnailURL: thumbURL,
    duration: "12:34",
    progress: 0.45,
    title: "Hana Design Tokens Walkthrough",
    description: "Engineering",
    meta: "12m ago · 4.2K views",
    onTap: { openVideo() }
)`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIMedia

struct VideoCardView: View {
    let video: VideoItem
    var onOpen: () -> Void
    var onMore: () -> Void

    var body: some View {
        HMediaCard(
            thumbnailURL: video.thumbURL,
            aspectRatio: .landscape16x9,
            duration: video.duration,
            badge: video.isLive ? "LIVE" : nil,
            progress: video.watchProgress,
            title: video.title,
            description: video.channelName,
            meta: "\\(video.views) · \\(video.publishedAt)",
            onTap: onOpen,
            onLongPress: onMore
        ) {
            HIconButton(icon: .moreVertical, label: "More", size: .xs, action: onMore)
        }
    }
}`,
      examples: {
        Layout: `HMediaCard(
    thumbnailURL: thumbURL,
    aspectRatio: .landscape16x9,
    duration: "18:05",
    title: "SwiftUI Architecture Deep Dive",
    description: "Hana Apple Team",
    meta: "2 hours ago"
)`,
        Link: `HMediaCard(
    thumbnailURL: thumbURL,
    badge: "DOCS",
    title: "Release Notes 0.4.0",
    description: "docs.hana.dev",
    onTap: { openURL(releaseURL) }
)`,
        'Meta slots': `HMediaCard(
    thumbnailURL: thumbURL,
    duration: "42:10",
    progress: 0.7,
    title: "Live Stream Recording",
    description: "Channel Hana",
    meta: "1.4K views · 3 days ago",
    onTap: { openVideo() }
) {
    HIconButton(icon: .moreVertical, label: "More", size: .xs) { showMenu() }
}`,
        'Selected and dimmed': `HMediaCard(
    thumbnailURL: thumbURL,
    duration: "03:20",
    title: "Selected clip",
    description: "Queued for export"
)
.overlay(
    RoundedRectangle(cornerRadius: 12, style: .continuous)
        .stroke(theme.color.accent, lineWidth: 2)
)`,
        'Long press': `HMediaCard(
    thumbnailURL: thumbURL,
    duration: "08:15",
    title: "Long press for actions",
    description: "Hold to trigger options",
    onTap: { play() },
    onLongPress: { showActionSheet = true }
)`,
        Skeleton: `VStack(alignment: .leading, spacing: 8) {
    HSkeleton(shape: .rect, height: 140)
    HSkeleton(shape: .text, lines: 2)
}`,
      },
      props: [
        ['thumbnailURL', 'URL?', 'nil', { en: 'Remote image URL loaded by the embedded HMediaThumbnail', ko: '내장 HMediaThumbnail이 불러오는 이미지 URL' }],
        ['aspectRatio', 'HMediaAspectRatio', '.landscape16x9', { en: 'Thumbnail aspect ratio (.landscape16x9, .standard4x3, .square, .portrait3x4, .custom)', ko: '썸네일 종횡비 프리셋 또는 커스텀 비율' }],
        ['duration', 'String?', 'nil', { en: 'Bottom-trailing duration pill using surfaceOnMedia and textOnMedia', ko: '우측 하단 재생 시간 배지 (onMedia 토큰 사용)' }],
        ['badge', 'String?', 'nil', { en: 'Top-leading overlay HTag badge', ko: '좌측 상단 오버레이 HTag 배지' }],
        ['progress', 'Double?', 'nil', { en: 'Watch progress fraction in 0.0...1.0 rendered along the thumbnail bottom', ko: '0.0...1.0 범위의 시청 진행률 바' }],
        ['title', 'String', '', { en: 'Primary card title (up to 2 lines)', ko: '카드 제목 (최대 2줄)' }],
        ['description', 'String?', 'nil', { en: 'Secondary description text (up to 2 lines)', ko: '보조 설명 텍스트 (최대 2줄)' }],
        ['meta', 'String?', 'nil', { en: 'Single-line tertiary metadata caption', ko: '1줄 메타데이터 캡션' }],
        ['onTap', '(() -> Void)?', 'nil', { en: 'Tap/click action forwarded to HCard', ko: '카드 탭/클릭 핸들러' }],
        ['onLongPress', '(() -> Void)?', 'nil', { en: 'Long-press handler with haptic feedback on iOS', ko: '롱프레스 핸들러 (iOS 햅틱 피드백 포함)' }],
        ['action', '@ViewBuilder () -> ActionView', 'EmptyView', { en: 'Optional trailing action view in the metadata row', ko: '메타데이터 우측 선택적 액션 뷰' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: HMediaCard wraps an embedded HMediaThumbnail inside HCard(padding: .none) so border, corner radius, press scale, and hover/focus states stay aligned with all other cards.',
          ko: 'iOS 및 macOS: HCard(padding: .none) 내부에 HMediaThumbnail을 조합해 테두리·모서리·눌림 스케일·호버 상태가 다른 카드와 일관되게 동작합니다.',
        },
        {
          en: 'Use the convenience initializer without the trailing action closure when no overflow button is needed.',
          ko: '우측 오버플로 버튼이 필요 없을 때는 action 클로저를 생략하는 편의 생성자를 바로 호출할 수 있습니다.',
        },
      ],
    },
  },

  'media-grid': {
    compose: {
      symbol: 'HMediaGrid',
      module: 'media',
      preview: `HMediaGrid(
    items = videos,
    minColumnWidth = 180.dp,
    maxColumns = 4,
) { video ->
    HMediaCard(
        title = video.title,
        subtitle = video.channel,
        onClick = { open(video) },
        thumbnail = { HMediaThumbnail(durationLabel = video.duration) },
    )
}`,
      usage: `import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.media.HMediaCard
import com.dokdo2013.hana.ui.media.HMediaGrid
import com.dokdo2013.hana.ui.media.HMediaThumbnail

@Composable
fun VideoLibraryGrid(videos: List<VideoItem>, loading: Boolean, onOpen: (VideoItem) -> Unit) {
    HMediaGrid(
        items = videos,
        minColumnWidth = 200.dp,
        maxColumns = 4,
        loading = loading,
        skeletonCount = 6,
    ) { video ->
        HMediaCard(
            title = video.title,
            subtitle = video.channel,
            meta = video.meta,
            onClick = { onOpen(video) },
            thumbnail = {
                HMediaThumbnail(
                    durationLabel = video.duration,
                    progress = video.progress,
                )
            },
        )
    }
}`,
      examples: {
        Loading: `HMediaGrid(
    items = emptyList<VideoItem>(),
    loading = true,
    skeletonCount = 6,
) { video ->
    HMediaCard(title = video.title, thumbnail = { HMediaThumbnail() })
}`,
        Columns: `HMediaGrid(
    items = photos,
    minColumnWidth = 140.dp,
    maxColumns = 3,
) { photo ->
    HMediaThumbnail(aspectRatio = 1f)
}`,
        'Custom skeleton': `if (loading && videos.isEmpty()) {
    HMediaGrid(items = List(6) { it }, maxColumns = 3) {
        Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
            HMediaThumbnail(loading = true)
            HSkeleton(variant = HSkeletonVariant.Text, lines = 2)
        }
    }
} else {
    HMediaGrid(items = videos, maxColumns = 3) { video ->
        HMediaCard(title = video.title, thumbnail = { HMediaThumbnail() })
    }
}`,
      },
      props: [
        ['items', 'List<T>', '', { en: 'Data items laid out in adaptive rows', ko: '반응형 행으로 배치할 항목 목록' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the BoxWithConstraints container', ko: '루트 BoxWithConstraints에 적용되는 Modifier' }],
        ['minColumnWidth', 'Dp?', 'null', { en: 'Minimum width per column; defaults to space.s12 * 3 (144dp)', ko: '열당 최소 너비 (기본값 space.s12 * 3)' }],
        ['maxColumns', 'Int', '4', { en: 'Upper cap on computed column count', ko: '최대 열 개수 상한' }],
        ['loading', 'Boolean', 'false', { en: 'When true and items is empty, renders skeletonCount loading HMediaThumbnail placeholders', ko: 'true이고 items가 비어 있을 때 skeletonCount만큼 로딩 썸네일 표시' }],
        ['skeletonCount', 'Int', '6', { en: 'Number of placeholder cells shown during initial loading', ko: '초기 로딩 시 표시할 스켈레톤 셀 개수' }],
        ['itemContent', '@Composable (T) -> Unit', '', { en: 'Composable rendered for each item inside an equal-weight cell', ko: '각 셀에 렌더링되는 아이템 컴포저블' }],
      ],
      notes: [
        {
          en: 'Android: HMediaGrid computes column count dynamically via BoxWithConstraints and computeMediaGridColumns(availableWidthDp, minColumnWidthDp, maxColumns), adapting smoothly from phones to foldables and tablets.',
          ko: 'Android: BoxWithConstraints와 computeMediaGridColumns로 가용 너비에 맞춰 열 개수를 계산하므로 폰·폴더블·태블릿 화면 크기에 자동 대응합니다.',
        },
        {
          en: 'Because HMediaGrid uses non-lazy chunked Rows, wrap it inside a scrollable Column for short sections or use LazyVerticalGrid with computeMediaGridColumns for very large feeds.',
          ko: 'HMediaGrid는 chunked Row 기반이므로 일반 섹션에서는 스크롤 가능한 Column 안에 두고, 수백 개 이상의 대용량 피드에는 computeMediaGridColumns를 LazyVerticalGrid와 함께 사용하세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMediaGrid',
      module: 'media',
      preview: `HMediaGrid(items: videos, minItemWidth: 200) { video in
    HMediaCard(
        thumbnailURL: video.thumbURL,
        duration: video.duration,
        title: video.title,
        description: video.channel
    )
}`,
      usage: `import SwiftUI
import HanaUIMedia

struct VideoLibraryGridView: View {
    let videos: [VideoItem]
    var isLoading: Bool
    var onSelect: (VideoItem) -> Void

    var body: some View {
        ScrollView {
            HMediaGrid(
                items: videos,
                minItemWidth: 220,
                loading: isLoading,
                skeletonCount: 6
            ) { video in
                HMediaCard(
                    thumbnailURL: video.thumbURL,
                    duration: video.duration,
                    progress: video.progress,
                    title: video.title,
                    description: video.channel,
                    meta: video.meta,
                    onTap: { onSelect(video) }
                )
            }
            .padding(16)
        }
    }
}`,
      examples: {
        Loading: `HMediaGrid(
    items: [] as [VideoItem],
    minItemWidth: 200,
    loading: true,
    skeletonCount: 6
) { video in
    HMediaCard(title: video.title)
}`,
        Columns: `// Adjust minItemWidth to target denser 2-column mobile or multi-column macOS grids
HMediaGrid(items: photos, minItemWidth: 140, spacing: 12) { photo in
    HMediaThumbnail(url: photo.url, aspectRatio: .square)
}`,
        'Custom skeleton': `if isLoading && videos.isEmpty {
    HMediaGrid(items: (0..<6).map { PlaceholderItem(id: $0) }, minItemWidth: 200) { _ in
        VStack(alignment: .leading, spacing: 8) {
            HSkeleton(shape: .rect, height: 120)
            HSkeleton(shape: .text, lines: 1, width: 120)
        }
    }
} else {
    HMediaGrid(items: videos, minItemWidth: 200) { video in
        HMediaCard(thumbnailURL: video.thumbURL, title: video.title)
    }
}`,
      },
      props: [
        ['items', '[Item]', '', { en: 'Identifiable items rendered inside a LazyVGrid', ko: 'LazyVGrid에 배치되는 Identifiable 항목 배열' }],
        ['minItemWidth', 'CGFloat', '220', { en: 'Minimum adaptive column width passed to GridItem(.adaptive(minimum:))', ko: 'GridItem(.adaptive(minimum:))에 전달되는 최소 열 너비' }],
        ['spacing', 'CGFloat?', 'nil', { en: 'Row and column gap; defaults to theme.space.s5', ko: '행·열 간격 (기본값 theme.space.s5)' }],
        ['loading', 'Bool', 'false', { en: 'When true and items is empty, renders built-in skeleton card placeholders', ko: 'true이고 items가 비어 있을 때 내장 스켈레톤 카드 표시' }],
        ['skeletonCount', 'Int', '6', { en: 'Number of placeholder cards shown during loading', ko: '로딩 중 표시할 스켈레톤 개수' }],
        ['content', '@ViewBuilder (Item) -> Content', '', { en: 'Cell view builder for each item', ko: '각 항목을 그리는 셀 뷰 빌더' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: Built directly on LazyVGrid with GridItem(.adaptive(minimum: minItemWidth)), so resizing a macOS window or rotating an iPad automatically reflows columns with lazy view recycling.',
          ko: 'iOS 및 macOS: LazyVGrid의 .adaptive(minimum:)을 사용해 macOS 창 크기 조절이나 iPad 화면 회전 시 지연 렌더링을 유지하면서 열 수가 자동 재조정됩니다.',
        },
        {
          en: 'Built-in loading skeletons render a 140pt HSkeleton(.rect) paired with 2 lines of HSkeleton(.text) matching HMediaCard proportions.',
          ko: '기본 로딩 스켈레톤은 HMediaCard 비율에 맞춰 140pt 사각형과 2줄 텍스트 스켈레톤을 함께 표시합니다.',
        },
      ],
    },
  },

  'media-thumbnail': {
    compose: {
      symbol: 'HMediaThumbnail',
      module: 'media',
      preview: `HMediaThumbnail(
    aspectRatio = 16f / 9f,
    durationLabel = "12:34",
    progress = 0.6f,
    topStartBadge = { HTag(label = "4K", tone = HTone.Neutral) },
    image = {
        AsyncImage(
            model = imageUrl,
            contentDescription = "Preview",
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize(),
        )
    },
)`,
      usage: `import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.media.HMediaThumbnail

@Composable
fun EpisodeThumbnail(url: String?, duration: String, progress: Float?, onClick: () -> Unit) {
    HMediaThumbnail(
        aspectRatio = 16f / 9f,
        durationLabel = duration,
        progress = progress,
        onClick = onClick,
        image = url?.let {
            {
                AsyncImage(
                    model = it,
                    contentDescription = "Episode cover",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize(),
                )
            }
        },
    )
}`,
      examples: {
        'Aspect ratio': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HMediaThumbnail(aspectRatio = 16f / 9f, modifier = Modifier.weight(1f), durationLabel = "16:9")
    HMediaThumbnail(aspectRatio = 4f / 3f, modifier = Modifier.weight(1f), durationLabel = "4:3")
    HMediaThumbnail(aspectRatio = 1f, modifier = Modifier.weight(1f), durationLabel = "1:1")
}`,
        Fit: `// Control fit inside your image composable with ContentScale.Crop or ContentScale.Fit
HMediaThumbnail(
    aspectRatio = 16f / 9f,
    image = {
        AsyncImage(
            model = photoUrl,
            contentDescription = "Contain fit",
            contentScale = ContentScale.Fit,
            modifier = Modifier.fillMaxSize(),
        )
    },
)`,
        'Loading and fallback': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HMediaThumbnail(loading = true, modifier = Modifier.weight(1f))
    HMediaThumbnail(
        modifier = Modifier.weight(1f),
        fallback = {
            HIcon(name = HIconName.ImageBroken, size = HanaTheme.size.iconLg, tint = HanaTheme.color.iconSecondary)
        },
    )
}`,
        Overlays: `HMediaThumbnail(
    durationLabel = "08:42",
    progress = 0.65f,
    topStartBadge = { HTag(label = "LIVE", tone = HTone.Danger) },
    topEndBadge = { HTag(label = "HD", tone = HTone.Neutral) },
)`,
        'Hover preview': `// Swap the image slot when hovered or focused on desktop/tablet
var previewing by remember { mutableStateOf(false) }
HMediaThumbnail(
    onClick = { previewing = !previewing },
    image = {
        if (previewing) AnimatedPreviewFrame() else StaticPosterImage()
    },
)`,
        'Corner tags': `HMediaThumbnail(
    topStartBadge = { HTag(label = "NEW", tone = HTone.Accent) },
    topEndBadge = { HTag(label = "SUB", tone = HTone.Neutral) },
    durationLabel = "14:20",
)`,
        'Selected and dimmed': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HMediaThumbnail(
        modifier = Modifier
            .weight(1f)
            .border(HanaTheme.border.focusRing, HanaTheme.color.accent, RoundedCornerShape(HanaTheme.radius.md)),
        durationLabel = "Selected",
    )
    HMediaThumbnail(
        modifier = Modifier.weight(1f).alpha(0.55f),
        durationLabel = "Watched",
    )
}`,
        'Controlled preview': `var showPreview by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HSwitch(checked = showPreview, onCheckedChange = { showPreview = it }, label = "Preview active")
    HMediaThumbnail(
        durationLabel = if (showPreview) "PREVIEW" else "04:12",
        image = { if (showPreview) PreviewPlayer() else PosterImage() },
    )
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the aspect-ratio Box', ko: '비율 컨테이너 Box에 적용되는 Modifier' }],
        ['aspectRatio', 'Float', '16f / 9f', { en: 'Width-to-height aspect ratio (e.g. 16f/9f, 4f/3f, 1f, 3f/4f)', ko: '가로/세로 종횡비 (예: 16f/9f, 4f/3f, 1f)' }],
        ['loading', 'Boolean', 'false', { en: 'Shows a full-bleed HSkeleton shimmer while true', ko: 'true일 때 전체 영역 HSkeleton 쉬머 표시' }],
        ['durationLabel', 'String?', 'null', { en: 'Bottom-end tabular-numeral badge styled with surfaceOnMedia and textOnMedia', ko: '우측 하단 재생 시간 배지 (surfaceOnMedia·textOnMedia)' }],
        ['progress', 'Float?', 'null', { en: 'Optional bottom watch-progress bar in 0f..1f', ko: '하단 0f..1f 시청 진행률 바' }],
        ['topStartBadge', '(@Composable () -> Unit)?', 'null', { en: 'Optional badge slot pinned to top-start corner', ko: '좌측 상단 코너 배지 슬롯' }],
        ['topEndBadge', '(@Composable () -> Unit)?', 'null', { en: 'Optional badge slot pinned to top-end corner', ko: '우측 상단 코너 배지 슬롯' }],
        ['onClick / onLongPress', '(() -> Unit)?', 'null', { en: 'Optional tap and long-press handlers (adds Role.Image clickable modifier)', ko: '선택적 클릭·롱프레스 핸들러' }],
        ['fallback', '(@Composable () -> Unit)?', 'null', { en: 'Custom fallback when image is null; defaults to HIconName.Image', ko: 'image가 null일 때 표시할 폴백 (기본 HIconName.Image)' }],
        ['image', '(@Composable () -> Unit)?', 'null', { en: 'Slot for your image composable (Coil AsyncImage, Image, etc.)', ko: '이미지 컴포저블 슬롯 (Coil AsyncImage 등)' }],
      ],
      notes: [
        {
          en: 'Android On-Media Tokens: The duration badge uses colors.surfaceOnMedia with HTextTone.OnMedia and tabularNums = true, while the progress track uses colors.mediaScrim and colors.accent.',
          ko: 'Android On-Media 토큰: 시간 배지는 colors.surfaceOnMedia와 HTextTone.OnMedia(tabularNums = true)를, 진행률 트랙은 colors.mediaScrim과 colors.accent를 사용합니다.',
        },
        {
          en: 'Image loading is slot-based by design so apps can bring Coil 3, Glide, or local painterResource without extra library dependencies in hana-ui-media.',
          ko: 'hana-ui-media에 외부 이미지 라이브러리 의존성을 강제하지 않기 위해 image 슬롯 방식으로 설계되어 Coil·Glide·로컬 리소스를 자유롭게 쓸 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMediaThumbnail, HMediaAspectRatio',
      module: 'media',
      preview: `HMediaThumbnail(
    url: imageURL,
    aspectRatio: .landscape16x9,
    duration: "12:34",
    badge: "4K",
    progress: 0.6,
    accessibilityLabel: "Preview"
)`,
      usage: `import SwiftUI
import HanaUIMedia

struct EpisodeThumbView: View {
    let url: URL?
    let duration: String
    let progress: Double?

    var body: some View {
        HMediaThumbnail(
            url: url,
            aspectRatio: .landscape16x9,
            duration: duration,
            badge: "HD",
            progress: progress,
            fallbackIcon: .image,
            accessibilityLabel: "Episode thumbnail"
        )
    }
}`,
      examples: {
        'Aspect ratio': `HStack(spacing: 12) {
    HMediaThumbnail(url: url, aspectRatio: .landscape16x9, duration: "16:9")
    HMediaThumbnail(url: url, aspectRatio: .standard4x3, duration: "4:3")
    HMediaThumbnail(url: url, aspectRatio: .square, duration: "1:1")
    HMediaThumbnail(url: url, aspectRatio: .portrait3x4, duration: "3:4")
}`,
        Fit: `// Custom aspect ratios use .custom(CGFloat) while images scale-to-fill and clip cleanly
HMediaThumbnail(url: url, aspectRatio: .custom(21.0 / 9.0), duration: "21:9")`,
        'Loading and fallback': `HStack(spacing: 12) {
    HMediaThumbnail(url: nil, fallbackIcon: .image, accessibilityLabel: "Placeholder")
    HMediaThumbnail(url: invalidURL, fallbackIcon: .imageBroken, accessibilityLabel: "Broken image")
}`,
        Overlays: `HMediaThumbnail(
    url: url,
    duration: "08:42",
    badge: "LIVE",
    progress: 0.65
)`,
        'Hover preview': `@State private var hovering = false

HMediaThumbnail(
    url: hovering ? previewURL : posterURL,
    duration: hovering ? "PREVIEW" : "04:12"
)
.onHover { hovering = $0 }`,
        'Corner tags': `HMediaThumbnail(
    url: url,
    badge: "NEW",
    duration: "14:20"
)`,
        'Selected and dimmed': `HStack(spacing: 12) {
    HMediaThumbnail(url: url, duration: "Selected")
        .overlay(RoundedRectangle(cornerRadius: 10).stroke(theme.color.accent, lineWidth: 2))
    HMediaThumbnail(url: url, duration: "Watched")
        .opacity(0.55)
}`,
        'Controlled preview': `@State private var showPreview = false

VStack(alignment: .leading, spacing: 8) {
    HSwitch("Preview active", isOn: $showPreview)
    HMediaThumbnail(url: showPreview ? previewURL : posterURL, duration: "04:12")
}`,
      },
      props: [
        ['url', 'URL?', 'nil', { en: 'Image URL fetched via SwiftUI AsyncImage (shows HSkeleton while loading, fallbackIcon on nil/failure)', ko: 'SwiftUI AsyncImage로 불러오는 이미지 URL (로딩 중 HSkeleton, 실패 시 fallbackIcon)' }],
        ['aspectRatio', 'HMediaAspectRatio', '.landscape16x9', { en: '.landscape16x9, .standard4x3, .square, .portrait3x4, or .custom(CGFloat)', ko: '종횡비 프리셋 또는 .custom(CGFloat)' }],
        ['cornerRadius', 'CGFloat?', 'nil', { en: 'Overrides corner radius; defaults to theme.radius.md', ko: '모서리 반경 재정의 (기본 theme.radius.md)' }],
        ['duration', 'String?', 'nil', { en: 'Bottom-trailing duration pill styled with surfaceOnMedia and textOnMedia', ko: '우측 하단 재생 시간 배지' }],
        ['badge', 'String?', 'nil', { en: 'Top-leading overlay HTag(variant: .overlay, size: .sm)', ko: '좌측 상단 오버레이 HTag 배지' }],
        ['progress', 'Double?', 'nil', { en: 'Bottom 3pt watch-progress bar clamped to 0.0...1.0', ko: '하단 3pt 시청 진행률 바 (0.0...1.0)' }],
        ['fallbackIcon', 'HIconName', '.image', { en: 'Icon shown when url is nil or fails to load', ko: 'URL이 없거나 로드 실패 시 표시되는 폴백 아이콘' }],
        ['accessibilityLabel', 'String?', 'nil', { en: 'VoiceOver label; defaults to "Media thumbnail"', ko: 'VoiceOver 레이블 (기본 "Media thumbnail")' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: AsyncImage phases automatically transition from an edge-to-edge HSkeleton(.rect) to the clipped image or fallbackIcon without layout shift.',
          ko: 'iOS 및 macOS: AsyncImage 상태에 따라 HSkeleton(.rect)에서 이미지 또는 fallbackIcon으로 레이아웃 흔들림 없이 전환됩니다.',
        },
        {
          en: 'All overlay chrome (HTag overlay badge, duration pill, progress scrim) uses semantic onMedia tokens so contrast holds over bright and dark frames alike.',
          ko: '오버레이 배지·재생 시간 필·진행률 트랙 모두 onMedia 시맨틱 토큰을 사용해 밝은 프레임과 어두운 프레임 위에서도 대비가 유지됩니다.',
        },
      ],
    },
  },

  menu: {
    compose: {
      symbol: 'HMenu, HMenuEntry',
      module: 'core',
      preview: `HMenu(
    entries = listOf(
        HMenuEntry.Item("edit", "Edit", icon = HIconName.Edit, shortcut = listOf("⌘", "E")) { edit() },
        HMenuEntry.Item("copy", "Duplicate", icon = HIconName.Copy) { duplicate() },
        HMenuEntry.Separator,
        HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true) { delete() },
    ),
    trigger = { toggle ->
        HButton(text = "Actions", onClick = toggle, variant = HButtonVariant.Secondary)
    },
)`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun DocumentMenu(onRename: () -> Unit, onShare: () -> Unit, onDelete: () -> Unit) {
    HMenu(
        entries = listOf(
            HMenuEntry.Label("Document"),
            HMenuEntry.Item("rename", "Rename", icon = HIconName.Edit, onClick = onRename),
            HMenuEntry.Item("share", "Share link", icon = HIconName.Share, onClick = onShare),
            HMenuEntry.Separator,
            HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true, onClick = onDelete),
        ),
        trigger = { toggle ->
            HIconButton(
                icon = HIconName.MoreHorizontal,
                contentDescription = "Document actions",
                onClick = toggle,
            )
        },
    )
}`,
      examples: {
        Compound: `HMenu(
    entries = listOf(
        HMenuEntry.Label("Options"),
        HMenuEntry.Item("edit", "Edit", icon = HIconName.Edit) { edit() },
        HMenuEntry.Item("copy", "Copy", icon = HIconName.Copy, shortcut = listOf("⌘", "C")) { copy() },
        HMenuEntry.Separator,
        HMenuEntry.Item("delete", "Delete", icon = HIconName.Delete, destructive = true) { delete() },
    ),
    trigger = { toggle -> HButton(text = "Open menu", onClick = toggle, variant = HButtonVariant.Secondary) },
)`,
        'Controlled Radio': `var sort by remember { mutableStateOf("recent") }
val options = listOf("recent" to "Most recent", "name" to "Name", "size" to "File size")

HMenu(
    entries = options.map { (id, label) ->
        HMenuEntry.Item(
            id = id,
            label = label,
            icon = if (sort == id) HIconName.Check else null,
            onClick = { sort = id },
        )
    },
    trigger = { toggle -> HButton(text = "Sort", onClick = toggle, variant = HButtonVariant.Secondary) },
)`,
        'Controlled Without Trigger': `var open by remember { mutableStateOf(false) }

Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HButton(text = "Open externally", onClick = { open = true }, variant = HButtonVariant.Secondary)
    HMenu(
        open = open,
        onOpenChange = { open = it },
        entries = listOf(
            HMenuEntry.Item("refresh", "Refresh", icon = HIconName.Refresh) { refresh() },
            HMenuEntry.Item("settings", "Settings", icon = HIconName.Settings) { openSettings() },
        ),
    )
}`,
        'Links, Header And Max Height': `HMenu(
    entries = listOf(
        HMenuEntry.Label("Resources"),
        HMenuEntry.Item("docs", "Documentation", icon = HIconName.ExternalLink) { openDocs() },
        HMenuEntry.Item("api", "API Reference", icon = HIconName.ExternalLink) { openApi() },
        HMenuEntry.Separator,
        HMenuEntry.Label("Account"),
        HMenuEntry.Item("settings", "Preferences", icon = HIconName.Settings) { openSettings() },
    ),
    trigger = { toggle -> HButton(text = "Help", onClick = toggle, variant = HButtonVariant.Secondary) },
)`,
        'Side And Align': `// Anchor HMenu inside an aligned Box to position relative to toolbar icons
Box(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.CenterEnd) {
    HMenu(
        entries = listOf(
            HMenuEntry.Item("copy", "Copy", icon = HIconName.Copy) {},
            HMenuEntry.Item("share", "Share", icon = HIconName.Share) {},
        ),
        trigger = { toggle -> HIconButton(icon = HIconName.MoreVertical, contentDescription = "More", onClick = toggle) },
    )
}`,
        'Non-modal': `// Selecting any enabled HMenuEntry.Item dismisses automatically before invoking onClick
HMenu(
    entries = listOf(
        HMenuEntry.Item("pin", "Pin to top", icon = HIconName.Star) { pin() },
        HMenuEntry.Item("archive", "Archive", icon = HIconName.Archive) { archive() },
    ),
    trigger = { toggle -> HButton(text = "Quick menu", onClick = toggle, variant = HButtonVariant.Ghost) },
)`,
      },
      props: [
        ['entries', 'List<HMenuEntry>', '', { en: 'Menu items, section labels (HMenuEntry.Label), and dividers (HMenuEntry.Separator)', ko: '메뉴 항목, 섹션 레이블, 구분선 목록' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the anchor Box', ko: '앵커 Box에 적용되는 Modifier' }],
        ['open', 'Boolean?', 'null', { en: 'Optional controlled open state; omit for internal toggle state', ko: '제어형 열림 상태 (생략 시 내부 상태로 토글)' }],
        ['onOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Called whenever menu opens or closes', ko: '메뉴 열림·닫힘 시 호출되는 콜백' }],
        ['trigger', '(@Composable (toggle: () -> Unit) -> Unit)?', 'null', { en: 'Anchor trigger composable receiving a toggle lambda', ko: 'toggle 콜백을 전달받는 트리거 슬롯' }],
      ],
      notes: [
        {
          en: 'Android: HMenu opens a focusable Popup with surfaceOverlay, 1dp overlay border, and hanaShadow(md). Outside clicks and system Back dismiss automatically.',
          ko: 'Android: focusable Popup으로 열리며 surfaceOverlay·오버레이 테두리·hanaShadow(md)를 적용합니다. 바깥 클릭과 시스템 뒤로가기로 자동 닫힙니다.',
        },
        {
          en: 'Shortcut hints on HMenuEntry.Item render via HKbd for tablet and desktop keyboard users.',
          ko: 'HMenuEntry.Item의 shortcut 리스트는 HKbd로 표시되어 태블릿·데스크톱 외장 키보드 사용자에게 단축키를 안내합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMenu, HMenuItem',
      module: 'core',
      preview: `HMenu(
    items: [
        HMenuItem(title: "Edit", icon: .edit, shortcut: "⌘E") { edit() },
        HMenuItem(title: "Duplicate", icon: .copy, dividerAfter: true) { duplicate() },
        HMenuItem(title: "Delete", icon: .delete, destructive: true) { delete() },
    ]
) {
    HButton("Actions", variant: .secondary) {}
}`,
      usage: `import SwiftUI
import HanaUICore

struct DocumentMenuView: View {
    var onRename: () -> Void
    var onShare: () -> Void
    var onDelete: () -> Void

    var body: some View {
        HMenu(
            items: [
                HMenuItem(title: "Rename", icon: .edit, action: onRename),
                HMenuItem(title: "Share link", icon: .share, dividerAfter: true, action: onShare),
                HMenuItem(title: "Delete", icon: .delete, destructive: true, action: onDelete),
            ]
        ) {
            HIconButton(icon: .moreHorizontal, label: "Document actions") {}
        }
    }
}`,
      examples: {
        Compound: `HMenu(
    items: [
        HMenuItem(title: "Edit", icon: .edit) { edit() },
        HMenuItem(title: "Copy", icon: .copy, shortcut: "⌘C", dividerAfter: true) { copy() },
        HMenuItem(title: "Delete", icon: .delete, destructive: true) { delete() },
    ]
) {
    HButton("Open menu", variant: .secondary) {}
}`,
        'Controlled Radio': `@State private var sort = "recent"

HMenu(
    items: [
        HMenuItem(title: "Most recent", checked: sort == "recent") { sort = "recent" },
        HMenuItem(title: "Name", checked: sort == "name") { sort = "name" },
        HMenuItem(title: "File size", checked: sort == "size") { sort = "size" },
    ]
) {
    HButton("Sort", variant: .secondary) {}
}`,
        'Controlled Without Trigger': `@State private var isOpen = false

HStack(spacing: 8) {
    HButton("Open externally", variant: .secondary) { isOpen = true }
    HMenu(
        items: [
            HMenuItem(title: "Refresh", icon: .refresh) { refresh() },
            HMenuItem(title: "Settings", icon: .settings) { openSettings() },
        ],
        isOpen: $isOpen
    ) {
        HIcon(.moreHorizontal, size: .sm)
    }
}`,
        'Links, Header And Max Height': `HMenu(
    items: [
        HMenuItem(title: "Documentation", icon: .externalLink) { openDocs() },
        HMenuItem(title: "API Reference", icon: .externalLink, dividerAfter: true) { openApi() },
        HMenuItem(title: "Preferences", icon: .settings, shortcut: "⌘,") { openSettings() },
    ]
) {
    HButton("Help", variant: .secondary) {}
}`,
        'Side And Align': `HStack {
    Spacer()
    HMenu(
        items: [
            HMenuItem(title: "Copy", icon: .copy) {},
            HMenuItem(title: "Share", icon: .share) {},
        ]
    ) {
        HIconButton(icon: .moreVertical, label: "More") {}
    }
}`,
        'Non-modal': `// Selecting an item plays HanaHaptics.light(), closes the popover, and executes item.action()
HMenu(
    items: [
        HMenuItem(title: "Pin to top", icon: .star) { pin() },
        HMenuItem(title: "Archive", icon: .archive) { archive() },
    ]
) {
    HButton("Quick menu", variant: .ghost) {}
}`,
      },
      props: [
        ['items', '[HMenuItem]', '', { en: 'Menu items supporting icon, shortcut, checked checkmark, dividerAfter, disabled, and destructive', ko: '아이콘·단축키·체크 표시·구분선·비활성·위험 스타일을 지원하는 HMenuItem 배열' }],
        ['isOpen', 'Binding<Bool>?', 'nil', { en: 'Optional external Binding<Bool>; uses internal state when nil', ko: '외부 제어용 열림 바인딩 (nil이면 내부 상태 사용)' }],
        ['trigger', '@ViewBuilder () -> Trigger', '', { en: 'Trigger view wrapped in a plain button that toggles the popover', ko: '팝오버를 토글하는 트리거 뷰' }],
      ],
      notes: [
        {
          en: 'macOS & iPadOS: Backed by native SwiftUI .popover(isPresented:) anchored cleanly to the trigger with minWidth 200pt and HKbd shortcut badges.',
          ko: 'macOS 및 iPadOS: 네이티브 SwiftUI .popover(isPresented:)로 트리거에 정확히 앵커링되며 최소 너비 200pt와 HKbd 단축키 배지를 표시합니다.',
        },
        {
          en: 'iOS: Plays HanaHaptics.selection() on trigger tap and HanaHaptics.light() when choosing an item. Compact iPhones present .popover as a sheet unless .presentationCompactAdaptation(.popover) is applied.',
          ko: 'iOS: 트리거 탭 시 selection, 항목 선택 시 light 햅틱이 울립니다. 컴팩트 iPhone에서 팝오버가 시트로 적응되는 SwiftUI 기본 동작을 따릅니다.',
        },
      ],
    },
  },

  meter: {
    compose: {
      symbol: 'HMeter, HMeterRings',
      module: 'charts',
      preview: `HMeter(
    value = 68f,
    label = "Storage",
    valueLabel = "68 / 100 GB",
    tone = HTone.Accent,
)`,
      usage: `import com.dokdo2013.hana.ui.charts.*
import com.dokdo2013.hana.ui.core.HTone

@Composable
fun QuotaOverview() {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s5)) {
        HMeter(
            value = 82f,
            max = 100f,
            label = "Monthly tokens",
            valueLabel = "82%",
            tone = HTone.Warning,
            marker = 80f,
        )
        HMeterRings(
            rings = listOf(
                HMeterRing(label = "Compute", value = 72f, max = 100f),
                HMeterRing(label = "Storage", value = 48f, max = 100f),
                HMeterRing(label = "Bandwidth", value = 90f, max = 100f),
            ),
        )
    }
}`,
      examples: {
        Thresholds: `val used = 86f
val tone = when {
    used >= 90f -> HTone.Danger
    used >= 75f -> HTone.Warning
    else -> HTone.Success
}
HMeter(value = used, label = "API quota", valueLabel = "\${used.toInt()}%", tone = tone)`,
        'Fixed Tone': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HMeter(value = 40f, label = "Accent", tone = HTone.Accent)
    HMeter(value = 65f, label = "Success", tone = HTone.Success)
    HMeter(value = 80f, label = "Warning", tone = HTone.Warning)
    HMeter(value = 95f, label = "Danger", tone = HTone.Danger)
}`,
        'Marker and Size': `HMeter(
    value = 74f,
    min = 0f,
    max = 100f,
    label = "Target budget",
    valueLabel = "74%",
    marker = 80f,
)`,
        Ring: `HMeterRings(
    rings = listOf(HMeterRing(label = "Disk", value = 64f, max = 100f)),
    diameter = 88.dp,
    showLegend = false,
    centerContent = {
        HText(text = "64%", variant = HTextVariant.Label, tabularNums = true)
    },
)`,
        Segments: `HMeter(
    value = 85f,
    max = 100f,
    label = "Disk breakdown",
    valueLabel = "85 / 100 GB",
    segments = listOf(
        HMeterSegment(label = "Models", value = 45f),
        HMeterSegment(label = "Media", value = 25f),
        HMeterSegment(label = "Logs", value = 15f),
    ),
    showLegend = true,
)`,
        Rings: `HMeterRings(
    rings = listOf(
        HMeterRing(label = "Move", value = 84f, max = 100f),
        HMeterRing(label = "Exercise", value = 62f, max = 100f),
        HMeterRing(label = "Stand", value = 92f, max = 100f),
    ),
    diameter = 120.dp,
    showLegend = true,
)`,
      },
      props: [
        ['value', 'Float', '', { en: 'Current scalar measurement within [min, max]', ko: 'min..max 범위의 현재 측정값' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the meter Column', ko: '루트 Column에 적용되는 Modifier' }],
        ['min / max', 'Float', '0f / 100f', { en: 'Lower and upper bounds normalized via normalizeMeterFraction', ko: '측정값의 최솟값과 최댓값 범위' }],
        ['label', 'String?', 'null', { en: 'Optional leading label above the bar', ko: '바 왼쪽 위에 표시되는 레이블' }],
        ['valueLabel', 'String?', 'null', { en: 'Formatted trailing value; defaults to rounded percentage when label is set', ko: '오른쪽 값 텍스트 (미지정 시 백분율 표시)' }],
        ['tone', 'HTone', 'HTone.Accent', { en: 'Fill tone for single-value bars', ko: '단일 바 채움 색상의 시맨틱 톤' }],
        ['marker', 'Float?', 'null', { en: 'Optional vertical reference tick drawn at this value along the track', ko: '트랙 위에 수직 기준선으로 표시할 목표/임계값' }],
        ['segments', 'List<HMeterSegment>?', 'null', { en: 'Stacked multi-category breakdown segments (defaults to dataColorAt(idx))', ko: '누적 분할 막대 세그먼트 목록 (색상 미지정 시 dataColorAt 자동 할당)' }],
        ['showLegend', 'Boolean', 'false', { en: 'Renders a wrapping FlowRow legend when segments are provided', ko: '세그먼트 범례 FlowRow 표시 여부' }],
        ['HMeterRings rings', 'List<HMeterRing>', '', { en: 'Concentric rings rendered from outer to inner with optional diameter, showLegend, and centerContent', ko: '바깥쪽부터 안쪽으로 그리는 동심원 링 목록 (diameter·showLegend·centerContent 지원)' }],
      ],
      notes: [
        {
          en: 'Android: HMeter and HMeterRings live in hana-ui-charts (com.dokdo2013.hana.ui.charts) so segmented and concentric meters share the semantic dataColorAt palette with HChart.',
          ko: 'Android: HMeter와 HMeterRings는 hana-ui-charts 모듈에 속해 HChart와 동일한 dataColorAt 시맨틱 팔레트를 공유합니다.',
        },
        {
          en: 'Use HMeter for bounded quantities (quota, storage, battery) and HProgress for task completion over time.',
          ko: '저장 공간·할당량처럼 정해진 한도 대비 현재 수치는 HMeter를, 시간에 따라 진행되는 작업 완료율은 HProgress를 사용하세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMeter, HMeterRings',
      module: 'charts',
      preview: `HMeter(
    value: 68,
    label: "Storage",
    valueLabel: "68 / 100 GB",
    tone: .accent
)`,
      usage: `import SwiftUI
import HanaUICore
import HanaUICharts

struct QuotaOverviewView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            HMeter(
                value: 82,
                max: 100,
                tone: .warning,
                label: "Monthly tokens",
                valueLabel: "82%",
                marker: HMeterMarker(value: 80, label: "Alert")
            )
            HMeterRings(
                rings: [
                    HMeterRingItem(label: "Compute", value: 72, max: 100),
                    HMeterRingItem(label: "Storage", value: 48, max: 100),
                    HMeterRingItem(label: "Bandwidth", value: 90, max: 100),
                ]
            )
        }
    }
}`,
      examples: {
        Thresholds: `let used = 86.0
let tone: HTone = used >= 90 ? .danger : (used >= 75 ? .warning : .success)
HMeter(value: used, tone: tone, label: "API quota", valueLabel: "\\(Int(used))%")`,
        'Fixed Tone': `VStack(spacing: 12) {
    HMeter(value: 40, tone: .accent, label: "Accent", valueLabel: "40%")
    HMeter(value: 65, tone: .success, label: "Success", valueLabel: "65%")
    HMeter(value: 80, tone: .warning, label: "Warning", valueLabel: "80%")
    HMeter(value: 95, tone: .danger, label: "Danger", valueLabel: "95%")
}`,
        'Marker and Size': `HMeter(
    value: 74,
    min: 0,
    max: 100,
    label: "Target budget",
    valueLabel: "74%",
    marker: HMeterMarker(value: 80, label: "Target"),
    trackHeight: 10
)`,
        Ring: `HMeter(
    value: 64,
    shape: .ring,
    tone: .accent,
    label: "Disk",
    valueLabel: "64%",
    ringSize: 80
)`,
        Segments: `HMeter(
    max: 100,
    label: "Disk breakdown",
    valueLabel: "85 / 100 GB",
    segments: [
        HMeterSegment(label: "Models", value: 45, tone: .accent),
        HMeterSegment(label: "Media", value: 25, tone: .info),
        HMeterSegment(label: "Logs", value: 15, tone: .warning),
    ],
    showLegend: true
)`,
        Rings: `HMeterRings(
    rings: [
        HMeterRingItem(label: "Move", value: 84, max: 100),
        HMeterRingItem(label: "Exercise", value: 62, max: 100),
        HMeterRingItem(label: "Stand", value: 92, max: 100),
    ],
    size: 120,
    ringWidth: 8,
    ringGap: 4,
    showLegend: true
)`,
      },
      props: [
        ['value', 'Double?', 'nil', { en: 'Current value (ignored when segments is provided; sums segments instead)', ko: '현재 측정값 (segments 전달 시 세그먼트 합계 사용)' }],
        ['min / max', 'Double', '0 / 100', { en: 'Lower and upper range bounds', ko: '최솟값과 최댓값 범위' }],
        ['shape', 'HMeterShape', '.bar', { en: 'Linear capsule .bar or circular .ring', ko: '가로 바(.bar) 또는 단일 링(.ring)' }],
        ['tone', 'HTone', '.accent', { en: 'Semantic tone for bar or ring fill', ko: '채움 색상 시맨틱 톤' }],
        ['label / valueLabel', 'String?', 'nil', { en: 'Optional leading label and tabular-numeral trailing/center value text', ko: '레이블과 고정폭 숫자 값 표시 텍스트' }],
        ['segments', '[HMeterSegment]?', 'nil', { en: 'Multi-segment bar breakdown items (label, value, tone, color)', ko: '분할 막대 세그먼트 배열' }],
        ['marker', 'HMeterMarker?', 'nil', { en: 'Reference tick mark (value, optional label) overlaid on bar', ko: '바 위에 표시하는 수직 기준 마커' }],
        ['showLegend', 'Bool', 'false', { en: 'Displays HFlowLayout legend beneath segmented meters', ko: '세그먼트 하단 HFlowLayout 범례 표시 여부' }],
        ['trackHeight / ringSize', 'CGFloat', '8 / 68', { en: 'Stroke/track thickness and ring diameter', ko: '트랙 두께와 링 지름' }],
        ['HMeterRings', 'struct', '', { en: 'rings: [HMeterRingItem], size (120), ringWidth (8), ringGap (4), showLegend (true)', ko: '동심원 멀티 링 미터 (rings, size, ringWidth, ringGap, showLegend)' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: HMeter lives in HanaUICharts, combines VoiceOver label + value via .accessibilityElement(children: .combine), and animates transitions smoothly while respecting accessibilityReduceMotion.',
          ko: 'iOS 및 macOS: HanaUICharts에 포함되며 .accessibilityElement(children: .combine)로 VoiceOver 읽기를 통합하고 accessibilityReduceMotion을 준수합니다.',
        },
        {
          en: 'All numeric readouts enable tabular numerals (tabular: true) so live-updating quota and telemetry bars never jitter horizontally.',
          ko: '모든 수치 텍스트에 tabular: true 고정폭 숫자를 적용해 실시간 사용량이 변해도 가로 폭이 흔들리지 않습니다.',
        },
      ],
    },
  },

  popover: {
    compose: {
      symbol: 'HPopover',
      module: 'core',
      preview: `var open by remember { mutableStateOf(false) }

HPopover(
    open = open,
    onOpenChange = { open = it },
    anchor = { toggle ->
        HButton(text = "Filter", onClick = toggle, variant = HButtonVariant.Secondary)
    },
) {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
        HText(text = "Display options", variant = HTextVariant.Headline)
        HSwitch(checked = showArchived, onCheckedChange = { showArchived = it }, label = "Show archived")
    }
}`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun FilterPopover(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    onlyUnread: Boolean,
    onOnlyUnreadChange: (Boolean) -> Unit,
) {
    HPopover(
        open = open,
        onOpenChange = onOpenChange,
        anchor = { toggle ->
            HButton(
                text = "Filters",
                icon = HIconName.Filter,
                variant = HButtonVariant.Secondary,
                onClick = toggle,
            )
        },
    ) {
        Column(
            modifier = Modifier.width(240.dp),
            verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3),
        ) {
            HText(text = "Filters", variant = HTextVariant.Label)
            HSwitch(checked = onlyUnread, onCheckedChange = onOnlyUnreadChange, label = "Unread only")
            HButton(text = "Done", onClick = { onOpenChange(false) }, block = true, size = HanaControlSize.Sm)
        }
    }
}`,
      examples: {
        'Free Content': `var open by remember { mutableStateOf(false) }
HPopover(
    open = open,
    onOpenChange = { open = it },
    anchor = { toggle -> HButton(text = "Account", onClick = toggle, variant = HButtonVariant.Secondary) },
) {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
        HText(text = "Hana Workspace", variant = HTextVariant.Headline)
        HText(text = "Synced 1m ago", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
        HButton(text = "Close", onClick = { open = false }, variant = HButtonVariant.Secondary, size = HanaControlSize.Sm)
    }
}`,
        'Controlled Without Trigger': `var open by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HButton(text = "Open popover", onClick = { open = true }, variant = HButtonVariant.Secondary)
    HPopover(open = open, onOpenChange = { open = it }) {
        HText(text = "Anchored without an internal trigger slot.")
    }
}`,
        'Side, Align And Arrow': `// Compose Popup automatically keeps the popover within viewport edges
Box(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.CenterEnd) {
    HPopover(
        open = open,
        onOpenChange = { open = it },
        anchor = { toggle -> HIconButton(icon = HIconName.Info, contentDescription = "Info", onClick = toggle) },
    ) {
        HText(text = "Popup repositions to avoid clipping off-screen.", modifier = Modifier.widthIn(max = 220.dp))
    }
}`,
        'Collision Padding': `HPopover(
    open = open,
    onOpenChange = { open = it },
    modifier = Modifier.padding(HanaTheme.space.s3),
    anchor = { toggle -> HButton(text = "Near edge", onClick = toggle, variant = HButtonVariant.Secondary) },
) {
    HText(text = "Stays padded from window bounds.", modifier = Modifier.widthIn(max = 240.dp))
}`,
      },
      props: [
        ['open', 'Boolean', '', { en: 'Controls whether the anchored popover is visible', ko: '팝오버 열림 여부' }],
        ['onOpenChange', '(Boolean) -> Unit', '', { en: 'Invoked when toggling anchor, tapping outside, or pressing system Back', ko: '앵커 토글, 바깥 탭, 시스템 뒤로가기 시 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the anchor wrapper Box', ko: '앵커 래퍼 Box에 적용되는 Modifier' }],
        ['anchor', '(@Composable (toggle: () -> Unit) -> Unit)?', 'null', { en: 'Optional trigger composable receiving a toggle callback', ko: 'toggle 람다를 받는 선택적 트리거 슬롯' }],
        ['content', '@Composable ColumnScope.() -> Unit', '', { en: 'Popover content rendered inside surfaceOverlay with radius.lg and space.s5 padding', ko: 'surfaceOverlay·radius.lg 패널 안에 표시되는 콘텐츠' }],
      ],
      notes: [
        {
          en: 'Android: HPopover mounts a focusable Popup so tapping outside or pressing Back calls onOpenChange(false) while keeping focusable inputs inside the popover interactive.',
          ko: 'Android: focusable Popup을 사용해 바깥 탭과 뒤로가기로 닫히면서도 팝오버 내부의 스위치·입력 필드를 정상 조작할 수 있습니다.',
        },
        {
          en: 'On compact phone viewports, prefer HBottomSheet when the popover content grows beyond a few compact controls.',
          ko: '모바일 소형 화면에서 컨트롤이 많아질 경우에는 HPopover 대신 HBottomSheet 사용을 권장합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HPopover',
      module: 'core',
      preview: `struct PopoverPreview: View {
    @State private var showArchived = false

    var body: some View {
        HPopover(arrowEdge: .bottom) {
            HButton("Filter", variant: .secondary) {}
        } content: {
            VStack(alignment: .leading, spacing: 12) {
                HText("Display options", style: .headline)
                HSwitch("Show archived", isOn: $showArchived)
            }
            .frame(width: 240)
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct FilterPopoverView: View {
    @State private var isOpen = false
    @State private var onlyUnread = false

    var body: some View {
        HPopover(isOpen: $isOpen, arrowEdge: .bottom) {
            HButton("Filters", variant: .secondary, icon: .filter) {}
        } content: {
            VStack(alignment: .leading, spacing: 12) {
                HText("Filters", style: .label)
                HSwitch("Unread only", isOn: $onlyUnread)
                HButton("Done", size: .sm, block: true) { isOpen = false }
            }
            .frame(width: 240)
        }
    }
}`,
      examples: {
        'Free Content': `HPopover {
    HButton("Account", variant: .secondary) {}
} content: {
    VStack(alignment: .leading, spacing: 8) {
        HText("Hana Workspace", style: .headline)
        HText("Synced 1m ago", style: .caption, tone: .secondary)
    }
    .frame(width: 220)
}`,
        'Controlled Without Trigger': `@State private var isOpen = false

HStack(spacing: 8) {
    HButton("Open popover", variant: .secondary) { isOpen = true }
    HPopover(isOpen: $isOpen) {
        Color.clear.frame(width: 1, height: 1)
    } content: {
        HText("Controlled externally via Binding<Bool>.")
    }
}`,
        'Side, Align And Arrow': `HStack(spacing: 8) {
    HPopover(arrowEdge: .top) {
        HButton("Top", variant: .secondary) {}
    } content: {
        HText("Anchored above trigger")
    }
    HPopover(arrowEdge: .trailing) {
        HButton("Trailing", variant: .secondary) {}
    } content: {
        HText("Anchored to trailing edge")
    }
}`,
        'Collision Padding': `// Native SwiftUI .popover automatically flips arrowEdge to stay inside screen bounds
HPopover(arrowEdge: .bottom) {
    HButton("Near edge", variant: .secondary) {}
} content: {
    HText("System popover avoids viewport clipping automatically.")
        .frame(width: 220)
}`,
      },
      props: [
        ['isOpen', 'Binding<Bool>?', 'nil', { en: 'Optional external open Binding; uses internal state when nil', ko: '외부 제어용 열림 바인딩 (nil이면 내부 상태 사용)' }],
        ['arrowEdge', 'Edge', '.bottom', { en: 'Preferred native popover arrow attachment edge (.top, .bottom, .leading, .trailing)', ko: '네이티브 팝오버 화살표 기준 방향' }],
        ['trigger', '@ViewBuilder () -> Trigger', '', { en: 'Anchor view wrapped in a plain button with HanaHaptics.light()', ko: 'light 햅틱과 함께 팝오버를 여는 트리거 뷰' }],
        ['content', '@ViewBuilder () -> PopoverContent', '', { en: 'Content rendered inside padded surfaceOverlay with hanaTheme re-injected', ko: 'hanaTheme가 재주입된 surfaceOverlay 내부 콘텐츠' }],
      ],
      notes: [
        {
          en: 'macOS & iPadOS: Uses SwiftUI native .popover(isPresented:arrowEdge:) with automatic collision flipping, Escape key dismissal, and click-outside dismissal.',
          ko: 'macOS 및 iPadOS: 네이티브 .popover(isPresented:arrowEdge:)를 사용해 화면 경계 자동 반전, Escape 닫기, 바깥 클릭 닫기를 지원합니다.',
        },
        {
          en: 'iOS: On compact iPhones, SwiftUI adapts .popover into a sheet automatically; add .presentationCompactAdaptation(.popover) inside content if you explicitly want a compact floating bubble.',
          ko: 'iOS: 컴팩트 iPhone에서는 기본적으로 시트로 자동 적응되며, 작은 말풍선 팝오버를 유지하려면 content에 .presentationCompactAdaptation(.popover)를 붙일 수 있습니다.',
        },
      ],
    },
  },

  progress: {
    compose: {
      symbol: 'HProgress, HProgressVariant, HProgressSegment',
      module: 'core',
      preview: `HProgress(
    value = 0.64f,
    label = "Uploading",
    showValue = true,
)`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun UploadProgressCard(fraction: Float) {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
        HProgress(
            value = fraction,
            max = 1f,
            label = "Uploading archive",
            showValue = true,
            tone = HTone.Accent,
        )
        HProgress(
            value = fraction,
            variant = HProgressVariant.Circular,
            showValue = true,
            circularSize = 56.dp,
        )
    }
}`,
      examples: {
        Tone: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HProgress(value = 0.6f, tone = HTone.Accent, label = "Accent")
    HProgress(value = 0.8f, tone = HTone.Success, label = "Success")
    HProgress(value = 0.7f, tone = HTone.Warning, label = "Warning")
    HProgress(value = 0.4f, tone = HTone.Danger, label = "Danger")
}`,
        Sizes: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4), verticalAlignment = Alignment.CenterVertically) {
    HProgress(value = 0.65f, variant = HProgressVariant.Circular, circularSize = 36.dp)
    HProgress(value = 0.65f, variant = HProgressVariant.Circular, circularSize = 52.dp, showValue = true)
    HProgress(value = 0.65f, variant = HProgressVariant.Circular, circularSize = 72.dp, showValue = true)
}`,
        Ring: `HProgress(
    value = 0.72f,
    variant = HProgressVariant.Circular,
    tone = HTone.Success,
    circularSize = 60.dp,
)`,
        'Ring Center': `HProgress(
    value = 0.72f,
    variant = HProgressVariant.Circular,
    showValue = true,
    circularSize = 64.dp,
)`,
        Segments: `HProgress(
    max = 100f,
    label = "Build pipeline",
    segments = listOf(
        HProgressSegment(label = "Passed", value = 58f, tone = HTone.Success),
        HProgressSegment(label = "Running", value = 18f, tone = HTone.Info),
        HProgressSegment(label = "Failed", value = 6f, tone = HTone.Danger),
    ),
    showLegend = true,
)`,
        Marker: `// For bounded quantities with a reference marker tick, use HMeter from hana-ui-charts
HMeter(value = 72f, max = 100f, label = "Target", marker = 80f)`,
        Indeterminate: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HProgress(value = null, label = "Preparing build…")
    HProgress(value = null, variant = HProgressVariant.Circular, circularSize = 44.dp)
}`,
        'Small Values': `HProgress(
    value = 0.02f,
    max = 1f,
    label = "Starting transfer",
    showValue = true,
)`,
      },
      props: [
        ['value', 'Float?', 'null', { en: 'Current progress; pass null (with no segments) for indeterminate animation', ko: '현재 진행값 (segments 없이 null이면 무한 진행 애니메이션)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the root Column or circular Box', ko: '루트 컨테이너에 적용되는 Modifier' }],
        ['max', 'Float', '1f', { en: 'Upper bound used to normalize value and segments (e.g. 1f or 100f)', ko: 'value 및 segments 정규화에 사용하는 최댓값 (기본 1f)' }],
        ['variant', 'HProgressVariant', 'HProgressVariant.Linear', { en: 'HProgressVariant.Linear bar or HProgressVariant.Circular ring', ko: '선형(Linear) 또는 원형(Circular)' }],
        ['tone', 'HTone', 'HTone.Accent', { en: 'Semantic fill tone', ko: '채움 색상 시맨틱 톤' }],
        ['label', 'String?', 'null', { en: 'Optional leading caption above the linear track', ko: '선형 트랙 위에 표시되는 레이블' }],
        ['showValue', 'Boolean', 'false', { en: 'Displays tabular-numeral percentage next to label or centered inside the ring', ko: '고정폭 백분율 텍스트 표시 여부' }],
        ['segments', 'List<HProgressSegment>?', 'null', { en: 'Multi-segment breakdown (label, value, tone, optional color)', ko: '다중 구간 세그먼트 목록' }],
        ['showLegend', 'Boolean', 'false', { en: 'Shows a legend row under segmented linear bars', ko: '세그먼트 범례 행 표시 여부' }],
        ['circularSize', 'Dp?', 'null', { en: 'Circular diameter; defaults to HanaTheme.size.controlMd', ko: '원형 진행 표시 지름 (기본 controlMd)' }],
      ],
      notes: [
        {
          en: 'Android: Note the default max is 1f in Compose (0f..1f fraction) while SwiftUI defaults max to 100. Always pass max explicitly when supplying percentage values like 64f.',
          ko: 'Android: Compose 기본 max는 1f(0f..1f 비율)이고 SwiftUI 기본 max는 100입니다. 64 같은 백분율 숫자를 넘길 때는 max = 100f를 명시하세요.',
        },
        {
          en: 'Indeterminate linear and circular modes automatically pause continuous sweep animations when rememberReducedMotion() is active.',
          ko: '시스템 애니메이션 축소(rememberReducedMotion)가 켜져 있으면 무한 회전·슬라이드 애니메이션이 정적 상태로 전환됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HProgress, HProgressShape, HProgressSegment',
      module: 'core',
      preview: `HProgress(
    value: 64,
    label: "Uploading",
    valueLabel: "64%"
)`,
      usage: `import SwiftUI
import HanaUICore

struct UploadProgressView: View {
    var percent: Double

    var body: some View {
        VStack(spacing: 16) {
            HProgress(
                value: percent,
                max: 100,
                tone: .accent,
                label: "Uploading archive",
                valueLabel: "\\(Int(percent))%"
            )
            HProgress(
                value: percent,
                max: 100,
                shape: .circular,
                ringSize: 56
            )
        }
    }
}`,
      examples: {
        Tone: `VStack(spacing: 12) {
    HProgress(value: 60, tone: .accent, label: "Accent", valueLabel: "60%")
    HProgress(value: 80, tone: .success, label: "Success", valueLabel: "80%")
    HProgress(value: 70, tone: .warning, label: "Warning", valueLabel: "70%")
    HProgress(value: 40, tone: .danger, label: "Danger", valueLabel: "40%")
}`,
        Sizes: `HStack(spacing: 16) {
    HProgress(value: 65, shape: .circular, trackHeight: 4, ringSize: 40)
    HProgress(value: 65, shape: .circular, trackHeight: 6, ringSize: 56)
    HProgress(value: 65, shape: .circular, trackHeight: 8, ringSize: 72)
}`,
        Ring: `HProgress(value: 72, shape: .circular, tone: .success, ringSize: 60)`,
        'Ring Center': `HProgress(value: 72, shape: .circular, label: "Sync", valueLabel: "72%", ringSize: 64)`,
        Segments: `HProgress(
    max: 100,
    label: "Build pipeline",
    segments: [
        HProgressSegment(label: "Passed", value: 58, tone: .success),
        HProgressSegment(label: "Running", value: 18, tone: .info),
        HProgressSegment(label: "Failed", value: 6, tone: .danger),
    ],
    showLegend: true
)`,
        Marker: `// For bounded quantities with a reference marker tick, use HMeter from HanaUICharts
HMeter(value: 72, max: 100, label: "Target", marker: HMeterMarker(value: 80))`,
        Indeterminate: `VStack(spacing: 16) {
    HProgress(value: nil, label: "Preparing build…")
    HProgress(value: nil, shape: .circular, ringSize: 44)
}`,
        'Small Values': `HProgress(value: 2, max: 100, label: "Starting transfer", valueLabel: "2%")`,
      },
      props: [
        ['value', 'Double?', 'nil', { en: 'Current value; omit or pass nil (with segments nil) for indeterminate mode', ko: '현재 값 (segments 없이 nil이면 무한 진행 모드)' }],
        ['max', 'Double', '100', { en: 'Upper bound used to compute progress fraction', ko: '진행률 계산 최댓값 (기본 100)' }],
        ['shape', 'HProgressShape', '.linear', { en: '.linear bar or .circular ring', ko: '선형 바(.linear) 또는 원형 링(.circular)' }],
        ['tone', 'HTone', '.accent', { en: 'Semantic tone for fill', ko: '채움 색상 시맨틱 톤' }],
        ['label / valueLabel', 'String?', 'nil', { en: 'Optional heading label and tabular-numeral readout', ko: '레이블 및 고정폭 숫자 값 표시' }],
        ['segments', '[HProgressSegment]?', 'nil', { en: 'Multi-segment breakdown (supported in both linear and circular shapes)', ko: '선형·원형 모두 지원하는 다중 세그먼트 배열' }],
        ['showLegend', 'Bool', 'false', { en: 'Shows HFlowLayout legend for segments', ko: '세그먼트 범례 표시 여부' }],
        ['trackHeight / ringSize', 'CGFloat', '6 / 56', { en: 'Bar height / circular stroke width and ring diameter', ko: '트랙 두께(또는 링 선 굵기)와 링 지름' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: Combines label and percentage into a single VoiceOver element (.accessibilityElement(children: .combine)) and speaks "In progress" for indeterminate state.',
          ko: 'iOS 및 macOS: 레이블과 백분율을 하나의 VoiceOver 요소로 묶어 읽으며, 무한 진행 상태에서는 "In progress"로 안내합니다.',
        },
        {
          en: 'Indeterminate circular progress delegates to HSpinner(.lg), and all bar/ring animations honor accessibilityReduceMotion.',
          ko: '무한 원형 진행 표시는 내부적으로 HSpinner(.lg)를 사용하며, 모든 바·링 애니메이션이 accessibilityReduceMotion을 존수합니다.',
        },
      ],
    },
  },

  'pull-to-refresh': {
    compose: {
      symbol: 'HPullToRefresh',
      module: 'media',
      preview: `var refreshing by remember { mutableStateOf(false) }

HPullToRefresh(
    refreshing = refreshing,
    onRefresh = {
        refreshing = true
        scope.launch {
            reloadFeed()
            refreshing = false
        }
    },
) {
    LazyColumn(modifier = Modifier.fillMaxSize()) {
        items(items, key = { it.id }) { item ->
            HListRow(title = item.title)
        }
    }
}`,
      usage: `import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.HListRow
import com.dokdo2013.hana.ui.media.HPullToRefresh

@Composable
fun RefreshableList(
    items: List<FeedItem>,
    refreshing: Boolean,
    onRefresh: () -> Unit,
) {
    HPullToRefresh(
        refreshing = refreshing,
        onRefresh = onRefresh,
        modifier = Modifier.fillMaxSize(),
    ) {
        LazyColumn(modifier = Modifier.fillMaxSize()) {
            items(items, key = { it.id }) { item ->
                HListRow(title = item.title, description = item.subtitle)
            }
        }
    }
}`,
      examples: {
        Controlled: `var refreshing by remember { mutableStateOf(false) }
val scope = rememberCoroutineScope()

Column {
    HButton(
        text = "Trigger refresh",
        variant = HButtonVariant.Secondary,
        onClick = {
            scope.launch {
                refreshing = true
                delay(1200)
                refreshing = false
            }
        },
    )
    HPullToRefresh(
        refreshing = refreshing,
        onRefresh = {
            scope.launch {
                refreshing = true
                delay(1200)
                refreshing = false
            }
        },
    ) {
        LazyColumn {
            items(20) { idx -> HListRow(title = "Item #\${idx + 1}") }
        }
    }
}`,
        Threshold: `// Trigger threshold is built from tokens (space.s12 + space.s4); disable gesture via enabled = false
HPullToRefresh(
    refreshing = refreshing,
    enabled = !isEditing,
    onRefresh = { refresh() },
) {
    LazyColumn {
        items(items, key = { it.id }) { item -> HListRow(title = item.title) }
    }
}`,
      },
      props: [
        ['refreshing', 'Boolean', '', { en: 'Shows the floating top HSpinner pill while true and pauses pull tracking', ko: 'true 동안 상단 플로팅 HSpinner를 표시하고 추가 당김을 막음' }],
        ['onRefresh', '() -> Unit', '', { en: 'Called on release once pull distance reaches the token threshold (space.s12 + space.s4)', ko: '당긴 거리가 임계값(space.s12 + space.s4) 이상일 때 손을 놓으면 호출됨' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the nestedScroll container Box', ko: 'nestedScroll 컨테이너 Box에 적용되는 Modifier' }],
        ['enabled', 'Boolean', 'true', { en: 'Temporarily disables pull gesture (e.g. during drag-reorder or selection mode)', ko: '편집·드래그 정렬 중 당김 제스처를 임시 비활성화' }],
        ['content', '@Composable () -> Unit', '', { en: 'Scrollable child such as LazyColumn, LazyVerticalGrid, or verticalScroll Column', ko: 'LazyColumn·LazyVerticalGrid 등 스크롤 가능한 자식 콘텐츠' }],
      ],
      notes: [
        {
          en: 'Android: Implemented with Compose NestedScrollConnection, applying 0.5x pull resistance and tinting the refresh icon to colors.accent once the trigger threshold is reached.',
          ko: 'Android: NestedScrollConnection으로 구현되어 0.5배 당김 저항감을 제공하며, 임계값에 도달하면 새로고침 아이콘이 colors.accent 색으로 바뀝니다.',
        },
        {
          en: 'Ensure the child fills available bounds (Modifier.fillMaxSize()) and is vertically scrollable so nested scroll events propagate cleanly to HPullToRefresh.',
          ko: '중첩 스크롤 이벤트가 정상 전달되도록 자식 스크롤 컨테이너에 Modifier.fillMaxSize()를 지정하세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HPullToRefresh',
      module: 'media',
      preview: `HPullToRefresh(isRefreshing: isRefreshing) {
    await reloadFeed()
} content: {
    LazyVStack(spacing: 0) {
        ForEach(items) { item in
            HListRow(title: item.title)
        }
    }
}`,
      usage: `import SwiftUI
import HanaUICore
import HanaUIMedia

struct RefreshableFeedView: View {
    @State private var items: [FeedItem] = []
    @State private var isRefreshing = false

    var body: some View {
        HPullToRefresh(
            isRefreshing: isRefreshing,
            refreshingLabel: "Refreshing…"
        ) {
            isRefreshing = true
            defer { isRefreshing = false }
            await fetchLatest()
        } content: {
            LazyVStack(spacing: 0) {
                ForEach(items) { item in
                    HListRow(title: item.title, description: item.subtitle)
                }
            }
        }
    }
}`,
      examples: {
        Controlled: `@State private var isRefreshing = false

VStack {
    HButton("Refresh now", variant: .secondary) {
        Task {
            isRefreshing = true
            try? await Task.sleep(for: .seconds(1))
            isRefreshing = false
        }
    }
    HPullToRefresh(isRefreshing: isRefreshing, refreshingLabel: "Syncing…") {
        isRefreshing = true
        try? await Task.sleep(for: .seconds(1))
        isRefreshing = false
    } content: {
        LazyVStack(spacing: 0) {
            ForEach(0..<15, id: \\.self) { i in
                HListRow(title: "Item #\\(i + 1)")
            }
        }
    }
}`,
        Threshold: `// Native .refreshable uses the OS pull threshold on iOS/iPadOS and triggers HanaHaptics.light()
HPullToRefresh(isRefreshing: isRefreshing, refreshingLabel: "Updating feed…") {
    await reloadFeed()
} content: {
    FeedRows(items: items)
}`,
      },
      props: [
        ['isRefreshing', 'Bool', 'false', { en: 'Displays the inline Hana HSpinner + refreshingLabel header while true (useful on macOS or programmatic refreshes)', ko: 'true일 때 상단에 HSpinner + refreshingLabel 헤더 표시 (macOS 및 수동 새로고침에 유용)' }],
        ['refreshingLabel', 'String', '"Refreshing…"', { en: 'Caption displayed beside HSpinner while isRefreshing is true', ko: '새로고침 중 스피너 옆에 표시되는 텍스트' }],
        ['onRefresh', '@MainActor @Sendable () async -> Void', '', { en: 'Async refresh handler invoked by SwiftUI native .refreshable', ko: '네이티브 .refreshable로 실행되는 비동기 새로고침 클로저' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Content placed inside HPullToRefresh internal ScrollView', ko: '내부 ScrollView 안에 렌더링되는 콘텐츠' }],
      ],
      notes: [
        {
          en: 'iOS & iPadOS: Uses SwiftUI native .refreshable on its internal ScrollView and fires HanaHaptics.light() when the pull gesture commits.',
          ko: 'iOS 및 iPadOS: 내부 ScrollView에 네이티브 .refreshable을 연결해 OS 표준 당김 물리 효과를 쓰며, 새로고침 시작 시 HanaHaptics.light() 햅틱이 울립니다.',
        },
        {
          en: 'macOS: Pull gestures are touch-only, so pair HPullToRefresh(isRefreshing:) with a toolbar Refresh button or ⌘R shortcut that toggles isRefreshing and calls the same async loader.',
          ko: 'macOS: 당겨서 새로고침은 터치 전용이므로 툴바 새로고침 버튼이나 ⌘R 단축키로 isRefreshing을 토글해 동일한 비동기 로더를 실행하세요.',
        },
      ],
    },
  },

  skeleton: {
    compose: {
      symbol: 'HSkeleton, HSkeletonVariant',
      module: 'core',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4), verticalAlignment = Alignment.CenterVertically) {
    HSkeleton(variant = HSkeletonVariant.Circle, width = 40.dp)
    HSkeleton(variant = HSkeletonVariant.Text, lines = 2, modifier = Modifier.weight(1f))
}`,
      usage: `import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.HSkeleton
import com.dokdo2013.hana.ui.core.HSkeletonVariant

@Composable
fun CardSkeleton() {
    Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
        HSkeleton(variant = HSkeletonVariant.Rect, height = 140.dp)
        Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3), verticalAlignment = Alignment.CenterVertically) {
            HSkeleton(variant = HSkeletonVariant.Circle, width = 36.dp)
            HSkeleton(variant = HSkeletonVariant.Text, lines = 2, modifier = Modifier.weight(1f))
        }
    }
}`,
      examples: {
        Variants: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HSkeleton(variant = HSkeletonVariant.Text, lines = 3)
    HSkeleton(variant = HSkeletonVariant.Circle, width = 44.dp)
    HSkeleton(variant = HSkeletonVariant.Rect, height = 96.dp)
}`,
        'Aspect ratio': `HSkeleton(
    variant = HSkeletonVariant.Rect,
    modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f),
)`,
        'Text size': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HSkeleton(variant = HSkeletonVariant.Text, lines = 1, height = 24.dp)
    HSkeleton(variant = HSkeletonVariant.Text, lines = 2, height = 14.dp)
    HSkeleton(variant = HSkeletonVariant.Text, lines = 1, height = 10.dp)
}`,
        Static: `// Shimmer stops automatically when the Android reduced-motion setting is enabled
HSkeleton(variant = HSkeletonVariant.Rect, height = 64.dp)`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the skeleton shape (supports aspectRatio, weight, etc.)', ko: '스켈레톤 도형에 적용되는 Modifier' }],
        ['variant', 'HSkeletonVariant', 'HSkeletonVariant.Rect', { en: 'HSkeletonVariant.Rect, Text, or Circle', ko: '모양 변형: Rect, Text, Circle' }],
        ['width', 'Dp?', 'null', { en: 'Explicit width (or diameter for Circle); Rect fills max width when null', ko: '명시적 너비 (Circle에서는 지름, Rect는 null일 때 전체 너비)' }],
        ['height', 'Dp?', 'null', { en: 'Explicit height (line height for Text, height for Rect, fallback diameter for Circle)', ko: '명시적 높이 (Text는 줄 높이, Rect는 블록 높이)' }],
        ['lines', 'Int', '3', { en: 'Number of lines rendered in HSkeletonVariant.Text (last line narrows to 65%)', ko: 'Text 변형의 줄 수 (마지막 줄은 65% 너비)' }],
      ],
      notes: [
        {
          en: 'Android: HSkeleton animates a 1300ms linear gradient sweep across colors.skeleton and colors.skeletonHighlight, falling back to a flat colors.skeleton fill when rememberReducedMotion() is true.',
          ko: 'Android: colors.skeleton과 colors.skeletonHighlight 사이를 1300ms 선형 그라디언트로 스윕하며, 시스템 모션 축소(rememberReducedMotion) 시 정적 채움으로 자동 전환됩니다.',
        },
        {
          en: 'In Text variant with lines > 1, the final line automatically shortens to 65% width to mirror natural paragraph endings.',
          ko: 'Text 변형에서 lines가 2 이상이면 마지막 줄 너비가 65%로 자동 축소되어 자연스러운 문단 형태를 표현합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSkeleton, HSkeletonShape',
      module: 'core',
      preview: `HStack(spacing: 12) {
    HSkeleton(shape: .circle, width: 40)
    HSkeleton(shape: .text, lines: 2)
}`,
      usage: `import SwiftUI
import HanaUICore

struct CardSkeletonView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HSkeleton(shape: .rect, height: 140)
            HStack(spacing: 10) {
                HSkeleton(shape: .circle, width: 36)
                HSkeleton(shape: .text, lines: 2)
            }
        }
    }
}`,
      examples: {
        Variants: `VStack(alignment: .leading, spacing: 16) {
    HSkeleton(shape: .text, lines: 3)
    HSkeleton(shape: .circle, width: 44)
    HSkeleton(shape: .rect, height: 96)
}`,
        'Aspect ratio': `HSkeleton(shape: .rect, height: nil)
    .aspectRatio(16 / 9, contentMode: .fit)`,
        'Text size': `VStack(alignment: .leading, spacing: 10) {
    HSkeleton(shape: .text, height: 24, lines: 1)
    HSkeleton(shape: .text, height: 14, lines: 2)
    HSkeleton(shape: .text, height: 10, lines: 1)
}`,
        Static: `// Shimmer overlay is automatically omitted when Reduce Motion is enabled in iOS/macOS settings
HSkeleton(shape: .rect, height: 64)`,
      },
      props: [
        ['shape', 'HSkeletonShape', '.rect', { en: '.rect, .text, or .circle placeholder geometry', ko: '도형 형태 (.rect, .text, .circle)' }],
        ['width', 'CGFloat?', 'nil', { en: 'Optional fixed width (or circle diameter; defaults to 40pt for .circle)', ko: '고정 너비 (원형은 지름, 기본 40pt)' }],
        ['height', 'CGFloat?', 'nil', { en: 'Optional height (defaults to 80pt for .rect, 14pt per line for .text)', ko: '높이 (기본 .rect 80pt, .text 줄당 14pt)' }],
        ['lines', 'Int', '1', { en: 'Line count for .text shape (last line caps at 180pt when lines > 1)', ko: '.text 변형의 줄 수 (2줄 이상이면 마지막 줄 180pt)' }],
        ['cornerRadius', 'CGFloat?', 'nil', { en: 'Custom corner radius (defaults to theme.radius.sm for .rect, .xs for .text)', ko: '커스텀 모서리 반경 (기본 .rect sm, .text xs)' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: HSkeleton marks itself .accessibilityHidden(true) so VoiceOver skips decorative placeholders while the container announces loading state.',
          ko: 'iOS 및 macOS: .accessibilityHidden(true)가 적용되어 VoiceOver가 장식용 스켈레톤 블록을 불필요하게 읽지 않습니다.',
        },
        {
          en: 'The shimmer gradient automatically disables itself when @Environment(\\.accessibilityReduceMotion) is true.',
          ko: '@Environment(\\.accessibilityReduceMotion)이 켜져 있으면 쉬머 오버레이가 자동으로 비활성화됩니다.',
        },
      ],
    },
  },

  spinner: {
    compose: {
      symbol: 'HSpinner, HSpinnerSize',
      module: 'core',
      preview: `HSpinner(size = HSpinnerSize.Md)`,
      usage: `import com.dokdo2013.hana.ui.core.*

@Composable
fun LoadingRow(message: String) {
    Row(
        horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        HSpinner(size = HSpinnerSize.Sm, label = message)
        HText(text = message, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
    }
}`,
      examples: {
        Sizes: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s5),
    verticalAlignment = Alignment.CenterVertically,
) {
    HSpinner(size = HSpinnerSize.Xs)
    HSpinner(size = HSpinnerSize.Sm)
    HSpinner(size = HSpinnerSize.Md)
    HSpinner(size = HSpinnerSize.Lg)
}`,
        Color: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s5),
    verticalAlignment = Alignment.CenterVertically,
) {
    HSpinner(color = HanaTheme.color.accent)
    HSpinner(color = HanaTheme.color.successText)
    HSpinner(color = HanaTheme.color.dangerText)
    HSpinner(color = HanaTheme.color.textSecondary)
}`,
        Inline: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2),
    verticalAlignment = Alignment.CenterVertically,
) {
    HSpinner(size = HSpinnerSize.Xs, label = "Saving")
    HText(text = "Saving changes…", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the Canvas spinner', ko: 'Canvas 스피너에 적용되는 Modifier' }],
        ['size', 'HSpinnerSize', 'HSpinnerSize.Md', { en: 'Xs, Sm, Md, or Lg token-scaled diameter and stroke width', ko: '토큰 기반 크기 (Xs, Sm, Md, Lg)' }],
        ['color', 'Color', 'HanaTheme.color.accent', { en: 'Active arc stroke color', ko: '회전 호(arc) 색상' }],
        ['trackColor', 'Color', 'HanaTheme.color.border', { en: 'Background circular track stroke color', ko: '배경 원형 트랙 색상' }],
        ['label', 'String', '"Loading"', { en: 'Accessibility contentDescription announced by TalkBack', ko: 'TalkBack 접근성 설명(contentDescription)' }],
      ],
      notes: [
        {
          en: 'Android: Drawn with Jetpack Compose Canvas (900ms linear 360-degree rotation) and stops rotating when rememberReducedMotion() is enabled.',
          ko: 'Android: Compose Canvas로 직접 그려 900ms 선형 회전을 수행하며, 시스템 애니메이션 축소 시 회전을 멈춥니다.',
        },
        {
          en: 'HButton(loading = true) already embeds an HSpinner internally, so you do not need to compose HSpinner manually inside buttons.',
          ko: 'HButton(loading = true) 내부에 HSpinner가 기본 포함되어 있으므로 버튼 안에 별도로 중첩할 필요가 없습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSpinner, HSpinnerSize',
      module: 'core',
      preview: `HSpinner(size: .md)`,
      usage: `import SwiftUI
import HanaUICore

struct LoadingRowView: View {
    var message: String

    var body: some View {
        HStack(spacing: 8) {
            HSpinner(size: .sm, label: message)
            HText(message, style: .callout, tone: .secondary)
        }
    }
}`,
      examples: {
        Sizes: `HStack(spacing: 16) {
    HSpinner(size: .xs)
    HSpinner(size: .sm)
    HSpinner(size: .md)
    HSpinner(size: .lg)
}`,
        Color: `HStack(spacing: 16) {
    HSpinner(color: theme.color.accent)
    HSpinner(color: theme.color.successText)
    HSpinner(color: theme.color.dangerText)
    HSpinner(color: theme.color.textSecondary)
}`,
        Inline: `HStack(spacing: 6) {
    HSpinner(size: .xs, label: "Saving")
    HText("Saving changes…", style: .caption, tone: .secondary)
}`,
      },
      props: [
        ['size', 'HSpinnerSize', '.md', { en: '.xs (12pt), .sm (16pt), .md (22pt), .lg (32pt)', ko: '지름 프리셋: .xs(12pt), .sm(16pt), .md(22pt), .lg(32pt)' }],
        ['color', 'Color?', 'nil', { en: 'Arc stroke color (track uses 22% opacity); defaults to theme.color.textSecondary', ko: '호 색상 (트랙은 22% 투명도, 기본값 textSecondary)' }],
        ['label', 'String', '"Loading"', { en: 'VoiceOver .accessibilityLabel text', ko: 'VoiceOver 접근성 레이블' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: Respects @Environment(\\.accessibilityReduceMotion) by rendering a static trimmed arc instead of continuous 0.85s rotation.',
          ko: 'iOS 및 macOS: @Environment(\\.accessibilityReduceMotion)이 켜져 있으면 0.85초 연속 회전 대신 정적 호를 표시합니다.',
        },
        {
          en: 'For full-card or list placeholders, prefer HSkeleton over a centered HSpinner to minimize perceived wait time.',
          ko: '카드나 목록 전체 로딩에는 중앙 HSpinner보다 HSkeleton을 사용하는 편이 체감 대기 시간을 줄입니다.',
        },
      ],
    },
  },

  toast: {
    compose: {
      symbol: 'HToastState, rememberHToastState, HToastHost, HToast',
      module: 'core',
      preview: `val toastState = rememberHToastState()

Box(modifier = Modifier.fillMaxSize()) {
    Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
        HButton(
            text = "Archive",
            variant = HButtonVariant.Secondary,
            onClick = {
                toastState.show(
                    title = "Archived",
                    actionLabel = "Undo",
                    onAction = { toastState.show("Restored") },
                )
            },
        )
        HButton(
            text = "Save",
            variant = HButtonVariant.Secondary,
            onClick = { toastState.show("Saved", tone = HTone.Success) },
        )
    }
    HToastHost(state = toastState, modifier = Modifier.align(Alignment.BottomCenter))
}`,
      usage: `import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.*

@Composable
fun AppRoot() {
    val toastState = rememberHToastState(maxVisible = 3)

    Box(modifier = Modifier.fillMaxSize()) {
        MainContent(
            onSaved = {
                toastState.show(
                    title = "Saved",
                    tone = HTone.Success,
                )
            },
            onError = {
                toastState.show(
                    title = "Failed to send",
                    description = "Connection lost",
                    tone = HTone.Danger,
                )
            },
        )
        HToastHost(
            state = toastState,
            placement = HToastPlacement.Bottom,
            modifier = Modifier.align(Alignment.BottomCenter),
        )
    }
}`,
      examples: {
        Tones: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HButton(text = "Neutral", variant = HButtonVariant.Secondary, onClick = { toastState.show("Copied") })
    HButton(text = "Success", variant = HButtonVariant.Secondary, onClick = { toastState.show("Saved", tone = HTone.Success) })
    HButton(text = "Warning", variant = HButtonVariant.Secondary, onClick = { toastState.show("Quota 90%", tone = HTone.Warning) })
    HButton(
        text = "Danger",
        variant = HButtonVariant.Secondary,
        onClick = { toastState.show("Failed to send", description = "Connection lost", tone = HTone.Danger) },
    )
    HButton(text = "Info", variant = HButtonVariant.Secondary, onClick = { toastState.show("Update ready", tone = HTone.Info) })
}`,
        Action: `var items by remember { mutableStateOf(listOf("Weekly summary", "Travel plan", "Diet log")) }

Column {
    items.forEach { name ->
        HListRow(
            title = name,
            trailing = {
                HButton(
                    text = "Archive",
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                    onClick = {
                        items = items - name
                        toastState.show(
                            id = "archive",
                            title = "Archived",
                            actionLabel = "Undo",
                            onAction = { items = items + name },
                        )
                    },
                )
            },
        )
    }
}`,
        'Top Placement': `HToastHost(
    state = topToastState,
    placement = HToastPlacement.Top,
    modifier = Modifier.align(Alignment.TopCenter),
)

HButton(
    text = "Incoming reply",
    variant = HButtonVariant.Secondary,
    onClick = {
        topToastState.show(
            title = "Weekly summary",
            description = "Summarized 12 threads from this week.",
            tone = HTone.Info,
        )
    },
)`,
        'Deduplicate By Id': `var count by remember { mutableIntStateOf(0) }
HButton(
    text = "Copy multiple times",
    variant = HButtonVariant.Secondary,
    onClick = {
        count += 1
        toastState.show(id = "copy", title = "Copied \$count items")
    },
)`,
        'Duration And Close': `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
    HButton(text = "1s", variant = HButtonVariant.Secondary, onClick = { toastState.show("1 second", durationMs = 1000L) })
    HButton(
        text = "Persistent",
        variant = HButtonVariant.Secondary,
        onClick = { toastState.show(id = "upload", title = "Uploading", durationMs = 0L) },
    )
    HButton(text = "Clear all", variant = HButtonVariant.Ghost, onClick = { toastState.clear() })
}`,
        Promise: `val scope = rememberCoroutineScope()
HButton(
    text = "Send",
    variant = HButtonVariant.Secondary,
    onClick = {
        scope.launch {
            toastState.show(id = "send", title = "Sending…", durationMs = 0L)
            runCatching { sendRequest() }
                .onSuccess { toastState.show(id = "send", title = "Sent", tone = HTone.Success) }
                .onFailure { toastState.show(id = "send", title = "Failed to send", tone = HTone.Danger) }
        }
    },
)`,
        'Outside React': `// Hoist HToastState in your ViewModel or CompositionLocal to trigger toasts from repositories or coroutines
val LocalToastState = staticCompositionLocalOf<HToastState> { error("Missing HToastState") }

LaunchedEffect(networkOnline) {
    if (!networkOnline) {
        toastState.show(id = "net", title = "Offline", tone = HTone.Warning, durationMs = 0L)
    } else {
        toastState.show(id = "net", title = "Connected", tone = HTone.Info)
    }
}`,
      },
      props: [
        ['HToastState.show title', 'String', '', { en: 'Short single-line result headline', ko: '짧은 한 줄 결과 제목' }],
        ['HToastState.show description', 'String?', 'null', { en: 'Optional secondary caption text', ko: '선택적 보조 설명 텍스트' }],
        ['HToastState.show tone', 'HTone', 'HTone.Neutral', { en: 'Renders a leading HStatusDot for non-Neutral tones', ko: 'Neutral 외 톤에서 앞쪽 HStatusDot 표시' }],
        ['HToastState.show durationMs', 'Long', '3500L', { en: 'Auto-dismiss delay in ms; pass 0L to stay open until dismissed', ko: '자동 닫힘 지연 시간(ms), 0L이면 수동 닫기까지 유지' }],
        ['HToastState.show id', 'String?', 'null', { en: 'When matching an active toast id, updates it in place instead of stacking', ko: '같은 id가 이미 열려 있으면 새로 쌓지 않고 제자리 교체' }],
        ['HToastState.show actionLabel / onAction', 'String? / (() -> Unit)?', 'null', { en: 'Optional inline Ghost Xs action button (invokes action then dismisses)', ko: '선택적 인라인 액션 버튼 (실행 후 자동 닫힘)' }],
        ['rememberHToastState maxVisible', 'Int', '3', { en: 'Maximum stacked toasts kept in state (oldest evicted first)', ko: '동시에 표시할 최대 토스트 개수 (기본 3)' }],
        ['HToastHost placement', 'HToastPlacement', 'HToastPlacement.Bottom', { en: 'HToastPlacement.Bottom or HToastPlacement.Top', ko: '토스트 표시 위치 (Bottom 또는 Top)' }],
      ],
      notes: [
        {
          en: 'Android: HToast sets LiveRegionMode.Polite semantics so TalkBack announces new toasts without interrupting focus. Add Modifier.navigationBarsPadding() / imePadding() to HToastHost when placing at BottomCenter.',
          ko: 'Android: LiveRegionMode.Polite 시맨틱이 적용되어 TalkBack이 포커스를 빼앗지 않고 알림을 읽습니다. 하단 배치 시 navigationBarsPadding() 또는 imePadding()을 함께 쓰세요.',
        },
        {
          en: 'Pass a stable id (for example id = "send") to transition an in-flight toast from loading (durationMs = 0L) to Success or Danger without stacking duplicates.',
          ko: '동일한 id(예: id = "send")로 show()를 다시 부르면 진행 중(durationMs = 0L) 토스트를 성공·실패 결과로 깔끔하게 교체할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HToastManager, HToastHost, HToast, HToastItem',
      module: 'core',
      preview: `struct ToastPreview: View {
    @State private var toasts = HToastManager()

    var body: some View {
        HStack(spacing: 8) {
            HButton("Archive", variant: .secondary) {
                toasts.show(
                    "Archived",
                    action: HToastAction(label: "Undo") {
                        toasts.show("Restored")
                    }
                )
            }
            HButton("Save", variant: .secondary) {
                toasts.show("Saved", tone: .success)
            }
        }
        .hanaToastHost(toasts)
    }
}`,
      usage: `import SwiftUI
import HanaUICore

struct AppRootView: View {
    @State private var toasts = HToastManager()

    var body: some View {
        MainContent()
            .environment(toasts)
            .hanaToastHost(toasts)
    }
}

// Inside any descendant view or @MainActor action:
// toasts.show("Saved", tone: .success)
// toasts.show("Failed to send", description: "Connection lost", tone: .danger)`,
      examples: {
        Tones: `HStack(spacing: 8) {
    HButton("Neutral", variant: .secondary) { toasts.show("Copied") }
    HButton("Success", variant: .secondary) { toasts.show("Saved", tone: .success) }
    HButton("Warning", variant: .secondary) { toasts.show("Quota 90%", tone: .warning) }
    HButton("Danger", variant: .secondary) { toasts.show("Failed to send", description: "Connection lost", tone: .danger) }
    HButton("Info", variant: .secondary) { toasts.show("Update ready", tone: .info) }
}`,
        Action: `toasts.show(
    HToastItem(
        id: "archive",
        title: "Archived",
        action: HToastAction(label: "Undo") {
            restoreItem()
        }
    )
)`,
        'Top Placement': `HButton("Incoming reply", variant: .secondary) {
    toasts.show(
        "Weekly summary",
        description: "Summarized 12 threads from this week.",
        tone: .info,
        placement: .top
    )
}`,
        'Deduplicate By Id': `count += 1
toasts.show(HToastItem(id: "copy", title: "Copied \\(count) items"))`,
        'Duration And Close': `HStack(spacing: 8) {
    HButton("1s", variant: .secondary) { toasts.show("1 second", duration: 1.0) }
    HButton("Persistent", variant: .secondary) {
        toasts.show(HToastItem(id: "up", title: "Uploading", duration: 0, showClose: true))
    }
    HButton("Clear all", variant: .ghost) { toasts.dismissAll() }
}`,
        Promise: `Task {
    toasts.show(HToastItem(id: "send", title: "Sending…", duration: 0))
    do {
        try await sendRequest()
        toasts.show(HToastItem(id: "send", title: "Sent", tone: .success))
    } catch {
        toasts.show(HToastItem(id: "send", title: "Failed to send", tone: .danger))
    }
}`,
        'Outside React': `// Share a @MainActor HToastManager instance across services or SwiftUI .environment(toasts)
@MainActor final class AppServices {
    let toasts = HToastManager()
    func notifyOffline() {
        toasts.show(HToastItem(id: "net", title: "Offline", tone: .warning, duration: 0, showClose: true))
    }
}`,
      },
      props: [
        ['HToastManager', '@MainActor @Observable', '', { en: 'Observable state manager with show(_:), dismiss(id:), and dismissAll()', ko: 'show, dismiss, dismissAll을 제공하는 @Observable 매니저' }],
        ['HToastItem.id', 'String', 'UUID().uuidString', { en: 'Unique id; passing an existing id updates the toast in place and resets its timer', ko: '고유 id (동일 id 재호출 시 제자리 업데이트 및 타이머 재설정)' }],
        ['HToastItem.title / description', 'String / String?', '"" / nil', { en: 'Headline and optional secondary caption', ko: '제목과 선택적 보조 설명' }],
        ['HToastItem.tone', 'HTone', '.neutral', { en: 'Semantic tone driving leading filled icon (.success, .warning, .danger, .info)', ko: '앞쪽 아이콘과 색상을 결정하는 시맨틱 톤' }],
        ['HToastItem.placement', 'HToastPlacement', '.bottom', { en: '.bottom or .top stack inside the same HToastHost', ko: '동일 HToastHost 내 상단(.top) 또는 하단(.bottom) 배치' }],
        ['HToastItem.duration', 'TimeInterval', '5.0', { en: 'Auto-dismiss duration in seconds; 0 keeps the toast open until dismissed', ko: '자동 닫힘 시간(초), 0이면 수동 닫기까지 유지' }],
        ['HToastItem.action', 'HToastAction?', 'nil', { en: 'Optional HToastAction(label:handler:) button', ko: '선택적 액션 버튼 (실행 후 토스트 자동 닫힘)' }],
        ['HToastItem.showClose', 'Bool?', 'placement == .top', { en: 'Shows trailing close button (defaults to true for .top, false for .bottom)', ko: '닫기 버튼 표시 여부 (기본값 .top true, .bottom false)' }],
        ['.hanaToastHost(_:)', 'View modifier', '', { en: 'Convenience overlay modifier mounting HToastHost(manager:)', ko: 'HToastHost(manager:)를 오버레이로 붙이는 편의 모디파이어' }],
      ],
      notes: [
        {
          en: 'iOS & macOS: A single .hanaToastHost(manager) overlay handles both .top and .bottom placements simultaneously with edge-matched slide + opacity transitions.',
          ko: 'iOS 및 macOS: .hanaToastHost(manager) 하나만 최상위에 붙이면 .top과 .bottom 토스트 스택을 모두 처리하며 방향에 맞는 슬라이드·투명도 전환이 적용됩니다.',
        },
        {
          en: 'Because HToastManager uses Swift 5.9+ @Observable on @MainActor, you can pass it via .environment(toasts) or call it directly from ViewModels and async Tasks.',
          ko: '@MainActor @Observable 기반이므로 .environment(toasts)로 하위 뷰에 공유하거나 ViewModel·비동기 Task에서 바로 호출할 수 있습니다.',
        },
      ],
    },
  },

  tooltip: {
    compose: {
      symbol: 'HTooltip',
      module: 'core',
      preview: `HTooltip(text = "Copy link") {
    HIconButton(
        icon = HIconName.Copy,
        contentDescription = "Copy link",
        onClick = { copyLink() },
    )
}`,
      usage: `import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun ToolbarCopyButton(onCopy: () -> Unit) {
    HTooltip(text = "Copy link") {
        HIconButton(
            icon = HIconName.Copy,
            contentDescription = "Copy link",
            onClick = onCopy,
        )
    }
}`,
      examples: {
        Side: `// HTooltip anchors above the target (Alignment.TopCenter) in a non-focusable Popup
HTooltip(text = "Share document") {
    HButton(text = "Share", variant = HButtonVariant.Secondary, onClick = {})
}`,
        Delay: `// Trigger manually after a custom delay using open + onOpenChange
var open by remember { mutableStateOf(false) }
HTooltip(text = "Delayed hint", open = open, onOpenChange = { open = it }) {
    HButton(text = "Hold or tap", variant = HButtonVariant.Secondary, onClick = { open = !open })
}`,
        'Multiple Lines': `HTooltip(text = "Syncs workspace notes\\nacross all signed-in devices.") {
    HIconButton(icon = HIconName.Info, contentDescription = "Sync info", onClick = {})
}`,
        Controlled: `var open by remember { mutableStateOf(false) }

Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HButton(text = if (open) "Hide" else "Show", variant = HButtonVariant.Secondary, onClick = { open = !open })
    HTooltip(text = "Controlled tooltip", open = open, onOpenChange = { open = it }) {
        HTag(label = "Target")
    }
}`,
      },
      props: [
        ['text', 'String', '', { en: 'Short hint string rendered in HTextTone.Inverse on surfaceInverse', ko: 'surfaceInverse 배경 위 반전 텍스트로 표시되는 짧은 힌트 문구' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the wrapper Box', ko: '래퍼 Box에 적용되는 Modifier' }],
        ['open', 'Boolean?', 'null', { en: 'Optional controlled visibility state; omit for built-in long-press/tap toggle', ko: '제어형 표시 상태 (생략 시 롱프레스/탭 토글)' }],
        ['onOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Callback invoked when tooltip visibility changes', ko: '툴팁 표시 상태 변경 시 호출되는 콜백' }],
        ['content', '@Composable () -> Unit', '', { en: 'Anchor composable that triggers the tooltip', ko: '툴팁이 부착되는 대상 컴포저블' }],
      ],
      notes: [
        {
          en: 'Android: Touch devices do not have hover, so HTooltip activates via long-press (or tap) and displays a non-focusable Popup above the anchor. Always provide a matching contentDescription on icon-only triggers.',
          ko: 'Android: 터치 환경에는 호버가 없으므로 롱프레스(또는 탭)로 앵커 위에 비포커스 Popup을 띄웁니다. 아이콘 버튼에는 반드시 contentDescription도 함께 지정하세요.',
        },
        {
          en: 'Keep tooltips brief and non-interactive; use HPopover whenever the floating surface contains links, switches, or buttons.',
          ko: '툴팁은 짧은 안내 문구에만 쓰고, 링크·스위치·버튼 같은 인터랙션이 필요하면 HPopover를 사용하세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTooltip, HTooltipPlacement',
      module: 'core',
      preview: `HIconButton(icon: .copy, label: "Copy link") {
    copyLink()
}
.hanaTooltip("Copy link", shortcut: "⌘C")`,
      usage: `import SwiftUI
import HanaUICore

struct ToolbarActionsView: View {
    var onCopy: () -> Void
    var onShare: () -> Void

    var body: some View {
        HStack(spacing: 8) {
            HTooltip("Copy link", shortcut: "⌘C", placement: .top) {
                HIconButton(icon: .copy, label: "Copy link", action: onCopy)
            }
            HIconButton(icon: .share, label: "Share", action: onShare)
                .hanaTooltip("Share", placement: .bottom)
        }
    }
}`,
      examples: {
        Side: `HStack(spacing: 12) {
    HButton("Top", variant: .secondary) {}
        .hanaTooltip("Shown above", placement: .top)
    HButton("Bottom", variant: .secondary) {}
        .hanaTooltip("Shown below", placement: .bottom)
}`,
        Delay: `// HTooltip displays immediately on pointer hover with theme.motion.instant easeOut,
// and attaches native .help(text) for standard macOS delayed system tooltip fallback
HButton("Hover me", variant: .secondary) {}
    .hanaTooltip("Keyboard shortcut", shortcut: "⌘K")`,
        'Multiple Lines': `HIconButton(icon: .info, label: "Sync info") {}
    .hanaTooltip("Syncs notes across signed-in devices.")`,
        Controlled: `// For a manually controlled floating surface on iOS/macOS, use HPopover(isOpen:)
@State private var open = false

HPopover(isOpen: $open, arrowEdge: .top) {
    HButton("Toggle hint", variant: .secondary) {}
} content: {
    HText("Controlled hint popover", style: .caption)
}`,
      },
      props: [
        ['_ text', 'String', '', { en: 'Tooltip copy displayed on hover and forwarded to .help() and .accessibilityHint()', ko: '호버 시 표시되며 .help()와 .accessibilityHint()에도 연결되는 문구' }],
        ['shortcut', 'String?', 'nil', { en: 'Optional trailing keyboard shortcut badge rendered inside the inverse pill', ko: '선택적 단축키 표시 텍스트 (예: "⌘C")' }],
        ['placement', 'HTooltipPlacement', '.top', { en: '.top or .bottom relative to the target view', ko: '대상 기준 표시 위치 (.top 또는 .bottom)' }],
        ['content', '@ViewBuilder () -> Content', '', { en: 'Target view receiving hover tracking and accessibility hint', ko: '호버 감지와 접근성 힌트가 적용되는 대상 뷰' }],
        ['.hanaTooltip(_:shortcut:placement:)', 'View modifier', '', { en: 'Ergonomic modifier shorthand wrapping self in HTooltip', ko: '뷰를 HTooltip으로 감싸는 편의 모디파이어' }],
      ],
      notes: [
        {
          en: 'macOS & iPadOS Pointer: Tracks pointer hover via .onHover and floats an inverse-surface pill at zIndex(theme.zIndex.tooltip) with .allowsHitTesting(false), plus native .help(text).',
          ko: 'macOS 및 iPadOS 포인터: .onHover로 포인터를 감지해 zIndex(theme.zIndex.tooltip)에 반전 배지를 띄우며(.allowsHitTesting(false)), 네이티브 .help(text)도 함께 붙습니다.',
        },
        {
          en: 'iOS Touch: Hover is unavailable on touchscreens, so HTooltip still exposes text through .accessibilityHint(text) for VoiceOver without blocking taps.',
          ko: 'iOS 터치: 터치스크린에서는 호버가 없지만 .accessibilityHint(text)로 VoiceOver 보조 설명을 제공하고 탭 동작을 방해하지 않습니다.',
        },
      ],
    },
  },
};
