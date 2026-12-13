import type { ComponentNativeEntry } from '../types';
import { tr } from '../l10n';

export const ACTIONS_FORMS_NATIVE: Record<string, ComponentNativeEntry> = {
  button: {
    compose: {
      symbol: 'HButton',
      module: 'core',
      preview: tr(`Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
  HButton(text = "«Save|저장»", onClick = { save() })
  HButton(text = "«Cancel|취소»", variant = HButtonVariant.Secondary, onClick = { cancel() })
  HButton(
    text = "«Refresh|새로고침»",
    variant = HButtonVariant.Outline,
    icon = HIconName.Refresh,
    onClick = { refresh() },
  )
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.icons.HIconName

// Convenience string overload
HButton(text = "«Save|저장»", onClick = { save() })

// Custom composable content overload
HButton(
  onClick = { refresh() },
  variant = HButtonVariant.Outline,
  icon = HIconName.Refresh,
) {
  HText("«Refresh|새로고침»")
}`),
      examples: {
        Variants: `FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(text = "Primary", variant = HButtonVariant.Primary, onClick = {})
  HButton(text = "Secondary", variant = HButtonVariant.Secondary, onClick = {})
  HButton(text = "Outline", variant = HButtonVariant.Outline, onClick = {})
  HButton(text = "Ghost", variant = HButtonVariant.Ghost, onClick = {})
  HButton(text = "Danger", variant = HButtonVariant.Danger, onClick = {})
  HButton(text = "Inverse", variant = HButtonVariant.Inverse, onClick = {})
}`,
        Sizes: `Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
  HButton(text = "XSmall", size = HanaControlSize.Xs, variant = HButtonVariant.Outline, onClick = {})
  HButton(text = "Small", size = HanaControlSize.Sm, variant = HButtonVariant.Outline, onClick = {})
  HButton(text = "Medium", size = HanaControlSize.Md, variant = HButtonVariant.Outline, onClick = {})
  HButton(text = "Large", size = HanaControlSize.Lg, variant = HButtonVariant.Outline, onClick = {})
}`,
        Pill: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
  HButton(text = "«Open|열기»", size = HanaControlSize.Xs, shape = HShape.Pill, variant = HButtonVariant.Outline, onClick = {})
  HButton(text = "«Allow|허용»", size = HanaControlSize.Xs, shape = HShape.Pill, onClick = {})
  HButton(text = "«Deny|거절»", size = HanaControlSize.Sm, shape = HShape.Pill, variant = HButtonVariant.Secondary, onClick = {})
}`),
        'Danger Text': tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(text = "«Clear history|기록 초기화»", variant = HButtonVariant.Ghost, tone = HButtonTone.Danger, onClick = {})
  HButton(text = "«Delete|삭제»", variant = HButtonVariant.Outline, tone = HButtonTone.Danger, icon = HIconName.Delete, onClick = {})
  HButton(text = "«Disconnect|연결 끊기»", variant = HButtonVariant.Secondary, tone = HButtonTone.Danger, onClick = {})
}`),
        Link: tr(`val uriHandler = LocalUriHandler.current
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(
    text = "«Open docs|문서 열기»",
    variant = HButtonVariant.Outline,
    iconEnd = HIconName.ExternalLink,
    onClick = { uriHandler.openUri("https://hana.dev/docs") },
  )
  HButton(
    text = "Icon Button",
    variant = HButtonVariant.Ghost,
    onClick = { navController.navigate("icon-button") },
  )
}`),
        'With Icon': tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(text = "«New|새로 만들기»", icon = HIconName.Add, onClick = {})
  HButton(text = "«Next|다음»", variant = HButtonVariant.Secondary, iconEnd = HIconName.ChevronRight, onClick = {})
}`),
        Shortcut: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(text = "«Keep|보존»", variant = HButtonVariant.Outline, shortcut = listOf("K"), onClick = {})
  HButton(text = "«Find|찾기»", variant = HButtonVariant.Secondary, icon = HIconName.Search, shortcut = listOf("Ctrl", "K"), onClick = {})
  HButton(text = "«Send|보내기»", shortcut = listOf("Enter"), onClick = {})
}`),
        Pressed: tr(`var autopilot by remember { mutableStateOf(true) }
HButton(
  text = "«Autopilot|자율 주행»",
  variant = HButtonVariant.Outline,
  icon = HIconName.Sparkle,
  pressed = autopilot,
  onClick = { autopilot = !autopilot },
)`),
        'On Media': tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(text = "«Play|재생»", size = HanaControlSize.Sm, shape = HShape.Pill, variant = HButtonVariant.Secondary, tone = HButtonTone.OnMedia, icon = HIconName.Play, onClick = {})
  HButton(text = "1.5x", size = HanaControlSize.Sm, shape = HShape.Pill, variant = HButtonVariant.Outline, tone = HButtonTone.OnMedia, onClick = {})
  HButton(text = "«Skip|건너뛰기»", size = HanaControlSize.Sm, variant = HButtonVariant.Ghost, tone = HButtonTone.OnMedia, onClick = {})
}`),
        Loading: tr(`var saving by remember { mutableStateOf(true) }
HButton(
  text = "«Saving|저장 중»",
  loading = saving,
  onClick = { saving = true },
)`),
        Disabled: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HButton(text = "«Save|저장»", enabled = false, onClick = {})
  HButton(text = "«Cancel|취소»", variant = HButtonVariant.Outline, enabled = false, onClick = {})
}`),
        'Full Width': tr(`HButton(
  text = "«Continue|계속하기»",
  block = true,
  size = HanaControlSize.Lg,
  onClick = { submit() },
)`),
      },
      props: [
        ['text', 'String', '-', { en: 'Button label (convenience overload; omit when passing custom content lambda)', ko: '버튼 레이블(편의 오버로드; 커스텀 content 람다를 넘길 때는 생략)' }],
        ['onClick', '() -> Unit', '-', { en: 'Callback invoked on tap when enabled and not loading', ko: '활성 상태이고 로딩 중이 아닐 때 탭 시 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the root Row container', ko: '루트 Row 컨테이너에 적용되는 Modifier' }],
        ['variant', 'HButtonVariant', 'HButtonVariant.Primary', { en: 'Visual emphasis: Primary, Secondary, Outline, Ghost, Danger, or Inverse', ko: '시각적 강조: Primary, Secondary, Outline, Ghost, Danger, Inverse' }],
        ['tone', 'HButtonTone', 'HButtonTone.Neutral', { en: 'Semantic tone: Neutral, Danger (red text on non-filled variants), or OnMedia', ko: '의미 톤: Neutral, Danger(채움 없는 변형의 빨간 텍스트), OnMedia' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Control height scale: Xs (28dp), Sm (32dp), Md (40dp), Lg (52dp)', ko: '컨트롤 높이 스케일: Xs(28dp), Sm(32dp), Md(40dp), Lg(52dp)' }],
        ['shape', 'HShape', 'HShape.Default', { en: 'Corner geometry: Default (size-scaled radius) or Pill (fully rounded)', ko: '모서리 모양: Default(크기별 반경) 또는 Pill(완전 둥근 캡슐)' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables interaction and dims opacity to 0.45 when false', ko: 'false면 상호작용을 비활성화하고 불투명도를 0.45로 낮춤' }],
        ['loading', 'Boolean', 'false', { en: 'Replaces leading icon with HSpinner and blocks clicks while true', ko: 'true면 앞 아이콘을 HSpinner로 바꾸고 클릭을 막음' }],
        ['block', 'Boolean', 'false', { en: 'Expands button width to fillMaxWidth() when true', ko: 'true면 버튼 너비를 fillMaxWidth()로 확장' }],
        ['pressed', 'Boolean', 'false', { en: 'Applies active/pressed palette and scale state', ko: '눌림(활성) 팔레트와 축소 스케일 상태를 적용' }],
        ['icon', 'HIconName?', 'null', { en: 'Leading icon rendered before label (hidden while loading)', ko: '레이블 앞에 표시되는 아이콘(loading 중에는 스피너로 대체)' }],
        ['iconEnd', 'HIconName?', 'null', { en: 'Trailing icon rendered after label (hidden while loading)', ko: '레이블 뒤에 표시되는 아이콘(loading 중에는 숨김)' }],
        ['shortcut', 'List<String>?', 'null', { en: 'Optional keyboard shortcut keycaps rendered with HKbd', ko: 'HKbd로 렌더링되는 선택적 단축키 키캡 목록' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Optional long-press callback with Android LongPress haptic feedback', ko: 'Android LongPress 햅틱 피드백과 함께 실행되는 길게 누르기 콜백' }],
        ['contentPadding', 'PaddingValues?', 'null', { en: 'Overrides default horizontal padding (custom content overload only)', ko: '기본 좌우 여백을 덮어씀(커스텀 content 오버로드 전용)' }],
        ['content', '@Composable () -> Unit', '-', { en: 'Custom composable body with LocalHanaContentColor provided', ko: 'LocalHanaContentColor가 주입되는 커스텀 본문 슬롯' }],
      ],
      notes: [
        {
          en: 'TalkBack announces Role.Button through hanaClickable; long-press triggers HapticFeedbackType.LongPress automatically when onLongPress is provided.',
          ko: 'hanaClickable을 통해 TalkBack에 Role.Button이 전달되며, onLongPress를 지정하면 길게 누를 때 HapticFeedbackType.LongPress 햅틱이 자동 발생합니다.',
        },
        {
          en: 'Press scale feedback (HanaTheme.motion.scalePressed) respects Android "Remove animations" (ANIMATOR_DURATION_SCALE == 0) via rememberReducedMotion().',
          ko: '눌림 축소 피드백(HanaTheme.motion.scalePressed)은 rememberReducedMotion()으로 Android 애니메이션 제거 설정을 존중합니다.',
        },
        {
          en: 'Use size = HanaControlSize.Lg (52dp) or add vertical spacing around Xs/Sm buttons on touch screens to maintain comfortable 48dp Android touch targets.',
          ko: '터치 화면에서 48dp 터치 타깃을 확보하려면 주요 CTA에는 Lg(52dp)를 쓰거나 Xs/Sm 버튼 주변에 충분한 여백을 둡니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HButton',
      module: 'core',
      preview: tr(`HStack(spacing: 8) {
  HButton("«Save|저장»") { save() }
  HButton("«Cancel|취소»", variant: .secondary) { cancel() }
  HButton("«Refresh|새로고침»", variant: .outline, icon: .refresh) { refresh() }
}`),
      usage: tr(`import SwiftUI
import HanaUICore

HButton("«Save|저장»") { save() }
HButton("«Refresh|새로고침»", variant: .outline, icon: .refresh) { refresh() }`),
      examples: {
        Variants: `HFlowLayout(spacing: 8, lineSpacing: 8) {
  HButton("Primary", variant: .primary) {}
  HButton("Secondary", variant: .secondary) {}
  HButton("Outline", variant: .outline) {}
  HButton("Ghost", variant: .ghost) {}
  HButton("Danger", variant: .danger) {}
  HButton("Inverse", variant: .inverse) {}
}`,
        Sizes: `HStack(spacing: 8) {
  HButton("XSmall", variant: .outline, size: .xs) {}
  HButton("Small", variant: .outline, size: .sm) {}
  HButton("Medium", variant: .outline, size: .md) {}
  HButton("Large", variant: .outline, size: .lg) {}
}`,
        Pill: tr(`HStack(spacing: 8) {
  HButton("«Open|열기»", variant: .outline, size: .xs, shape: .pill) {}
  HButton("«Allow|허용»", size: .xs, shape: .pill) {}
  HButton("«Deny|거절»", variant: .secondary, size: .sm, shape: .pill) {}
}`),
        'Danger Text': tr(`HStack(spacing: 8) {
  HButton("«Clear history|기록 초기화»", variant: .ghost, tone: .danger) {}
  HButton("«Delete|삭제»", variant: .outline, tone: .danger, icon: .delete) {}
  HButton("«Disconnect|연결 끊기»", variant: .secondary, tone: .danger) {}
}`),
        Link: tr(`@Environment(\\.openURL) private var openURL

HStack(spacing: 8) {
  HButton("«Open docs|문서 열기»", variant: .outline, iconEnd: .externalLink) {
    openURL(URL(string: "https://hana.dev/docs")!)
  }
  NavigationLink(value: Route.iconButton) {
    HText("Icon Button", style: .label, tone: .accent)
  }
}`),
        'With Icon': tr(`HStack(spacing: 8) {
  HButton("«New|새로 만들기»", icon: .add) {}
  HButton("«Next|다음»", variant: .secondary, iconEnd: .chevronRight) {}
}`),
        Shortcut: tr(`HStack(spacing: 8) {
  HButton("«Keep|보존»", variant: .outline, shortcut: "K") {}
    .keyboardShortcut("k", modifiers: [])
  HButton("«Find|찾기»", variant: .secondary, icon: .search, shortcut: "⌘K") {}
    .keyboardShortcut("k", modifiers: .command)
  HButton("«Send|보내기»", shortcut: "↵") {}
    .keyboardShortcut(.return, modifiers: [])
}`),
        Pressed: tr(`// On Apple platforms, use HToggle for stateful pressed buttons.
@State private var autopilot = true

HToggle("«Autopilot|자율 주행»", isPressed: $autopilot, icon: .sparkle, variant: .outline)`),
        'On Media': tr(`HStack(spacing: 8) {
  HButton("«Play|재생»", variant: .secondary, tone: .onMedia, size: .sm, shape: .pill, icon: .play) {}
  HButton("1.5x", variant: .outline, tone: .onMedia, size: .sm, shape: .pill) {}
  HButton("«Skip|건너뛰기»", variant: .ghost, tone: .onMedia, size: .sm) {}
}`),
        Loading: tr(`@State private var saving = true

HButton("«Saving|저장 중»", loading: saving) {
  saving = true
}`),
        Disabled: tr(`HStack(spacing: 8) {
  HButton("«Save|저장»", disabled: true) {}
  HButton("«Cancel|취소»", variant: .outline, disabled: true) {}
}`),
        'Full Width': tr(`HButton("«Continue|계속하기»", size: .lg, block: true) {
  submit()
}`),
      },
      props: [
        ['_ title', 'String', '-', { en: 'Unlabeled positional button title text', ko: '위치 인자로 전달하는 버튼 제목 텍스트' }],
        ['variant', 'HButtonVariant', '.primary', { en: 'Visual style: .primary, .secondary, .outline, .ghost, .danger, or .inverse', ko: '시각 스타일: .primary, .secondary, .outline, .ghost, .danger, .inverse' }],
        ['tone', 'HButtonTone', '.neutral', { en: 'Semantic tone: .neutral, .danger, or .onMedia', ko: '의미 톤: .neutral, .danger, .onMedia' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Height scale (.xs, .sm, .md, .lg). Defaults to .sm (32pt) on macOS and .md (40pt) on iOS', ko: '높이 스케일(.xs, .sm, .md, .lg). macOS 기본 .sm(32pt), iOS 기본 .md(40pt)' }],
        ['shape', 'HShape', '.default', { en: 'Corner shape: .default (continuous rounded rect) or .pill', ko: '모서리 모양: .default(연속 곡률 라운드) 또는 .pill' }],
        ['loading', 'Bool', 'false', { en: 'Displays HSpinner in place of leading icon and disables tap actions', ko: '앞 아이콘 자리에 HSpinner를 표시하고 탭 동작을 비활성화' }],
        ['block', 'Bool', 'false', { en: 'Stretches frame maxWidth to .infinity when true', ko: 'true면 프레임 maxWidth를 .infinity로 확장' }],
        ['disabled', 'Bool', 'false', { en: 'Disables button in addition to SwiftUI environment isEnabled', ko: 'SwiftUI 환경 isEnabled와 함께 버튼을 비활성화' }],
        ['icon', 'HIconName?', 'nil', { en: 'Leading icon from HanaUIIcons', ko: 'HanaUIIcons의 앞쪽 아이콘' }],
        ['iconEnd', 'HIconName?', 'nil', { en: 'Trailing icon shown when not loading', ko: '로딩 중이 아닐 때 표시되는 뒤쪽 아이콘' }],
        ['shortcut', 'String?', 'nil', { en: 'Visual shortcut badge rendered via HKbd (pair with .keyboardShortcut for binding)', ko: 'HKbd로 표시되는 단축키 힌트(실제 바인딩은 .keyboardShortcut과 병행)' }],
        ['onLongPress', '(() -> Void)?', 'nil', { en: '0.5s long-press handler with medium haptic feedback on iOS', ko: 'iOS 중간 햅틱과 함께 실행되는 0.5초 길게 누르기 핸들러' }],
        ['action', '@escaping () -> Void', '{}', { en: 'Action closure invoked on tap with light haptic feedback', ko: '탭 시 가벼운 햅틱 피드백과 함께 실행되는 액션 클로저' }],
      ],
      notes: [
        {
          en: 'Adaptive density: when size is nil, HButton resolves to theme.defaultControlSize (.sm / 32pt on macOS, .md / 40pt on iOS and iPadOS).',
          ko: '적응형 밀도: size를 생략하면 theme.defaultControlSize(macOS .sm 32pt, iOS/iPadOS .md 40pt)를 자동 적용합니다.',
        },
        {
          en: 'iOS fires HanaHaptics.light() on tap and HanaHaptics.medium() on long press; VoiceOver receives .accessibilityLabel(title) and .isButton traits with Dynamic Type text scaling.',
          ko: 'iOS에서는 탭 시 light, 길게 누를 때 medium 햅틱을 발생시키며 VoiceOver에 레이블과 .isButton 특성, Dynamic Type 텍스트 스케일링을 제공합니다.',
        },
        {
          en: 'macOS tracks pointer hover (.onHover) for hover backgrounds, respects Reduce Motion on press scale animations, and pairs cleanly with SwiftUI .keyboardShortcut().',
          ko: 'macOS에서는 .onHover로 포인터 호버 배경을 전환하고 동작 줄이기(Reduce Motion)를 존중하며 SwiftUI .keyboardShortcut()과 자연스럽게 연동됩니다.',
        },
      ],
    },
  },

  'icon-button': {
    compose: {
      symbol: 'HIconButton',
      module: 'core',
      preview: tr(`Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
  HIconButton(icon = HIconName.Search, contentDescription = "«Search|검색»", onClick = {})
  HIconButton(icon = HIconName.Bell, contentDescription = "«Notifications|알림»", variant = HButtonVariant.Secondary, badgeCount = 3, onClick = {})
  HIconButton(icon = HIconName.Settings, contentDescription = "«Settings|설정»", variant = HButtonVariant.Outline, onClick = {})
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HIconButton
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.icons.HIconName

HIconButton(
  icon = HIconName.Bell,
  contentDescription = "«Notifications|알림»",
  variant = HButtonVariant.Ghost,
  badgeCount = 3,
  onClick = { openInbox() },
)`),
      examples: {
        Variants: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HIconButton(icon = HIconName.Search, contentDescription = "«Ghost|고스트»", variant = HButtonVariant.Ghost, onClick = {})
  HIconButton(icon = HIconName.Search, contentDescription = "«Secondary|보조»", variant = HButtonVariant.Secondary, onClick = {})
  HIconButton(icon = HIconName.Search, contentDescription = "«Outline|외곽선»", variant = HButtonVariant.Outline, onClick = {})
  HIconButton(icon = HIconName.Search, contentDescription = "«Primary|기본»", variant = HButtonVariant.Primary, onClick = {})
  HIconButton(icon = HIconName.Search, contentDescription = "«Inverse|반전»", variant = HButtonVariant.Inverse, onClick = {})
}`),
        Sizes: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
  HIconButton(icon = HIconName.Settings, contentDescription = "XS", size = HanaControlSize.Xs, variant = HButtonVariant.Outline, onClick = {})
  HIconButton(icon = HIconName.Settings, contentDescription = "SM", size = HanaControlSize.Sm, variant = HButtonVariant.Outline, onClick = {})
  HIconButton(icon = HIconName.Settings, contentDescription = "MD", size = HanaControlSize.Md, variant = HButtonVariant.Outline, onClick = {})
  HIconButton(icon = HIconName.Settings, contentDescription = "LG", size = HanaControlSize.Lg, variant = HButtonVariant.Outline, onClick = {})
}`),
        Badge: tr(`Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
  HIconButton(icon = HIconName.Bell, contentDescription = "«Unread alerts|읽지 않은 알림»", variant = HButtonVariant.Secondary, badgeDot = true, onClick = {})
  HIconButton(icon = HIconName.Mail, contentDescription = "«Messages|메시지»", variant = HButtonVariant.Secondary, badgeCount = 12, onClick = {})
}`),
        'Send And Stop': tr(`var streaming by remember { mutableStateOf(false) }
HIconButton(
  icon = if (streaming) HIconName.Stop else HIconName.Send,
  contentDescription = if (streaming) "«Stop|중지»" else "«Send|보내기»",
  variant = if (streaming) HButtonVariant.Inverse else HButtonVariant.Primary,
  shape = HShape.Pill,
  onClick = { streaming = !streaming },
)`),
        Link: tr(`val uriHandler = LocalUriHandler.current
HIconButton(
  icon = HIconName.ExternalLink,
  contentDescription = "«Open external link|외부 링크 열기»",
  variant = HButtonVariant.Outline,
  onClick = { uriHandler.openUri("https://hana.dev") },
)`),
      },
      props: [
        ['icon', 'HIconName', '-', { en: 'Monochrome icon rendered inside the square button', ko: '정사각형 버튼 안에 렌더링되는 단색 아이콘' }],
        ['contentDescription', 'String', '-', { en: 'Required TalkBack accessibility label describing the action', ko: '동작을 설명하는 필수 TalkBack 접근성 레이블' }],
        ['onClick', '() -> Unit', '-', { en: 'Tap callback invoked when enabled and not loading', ko: '활성 상태이며 로딩 중이 아닐 때 호출되는 탭 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer Box wrapper (includes badge anchor)', ko: '배지 앵커를 포함한 바깥 Box에 적용되는 Modifier' }],
        ['variant', 'HButtonVariant', 'HButtonVariant.Ghost', { en: 'Visual surface style shared with HButton', ko: 'HButton과 공유하는 시각 스타일 변형' }],
        ['tone', 'HButtonTone', 'HButtonTone.Neutral', { en: 'Semantic tone: Neutral, Danger, or OnMedia', ko: '의미 톤: Neutral, Danger, OnMedia' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Square dimension matched to size.height (28/32/40/52dp)', ko: 'size.height(28/32/40/52dp)와 일치하는 정사각형 크기' }],
        ['shape', 'HShape', 'HShape.Default', { en: 'Default rounded square or Pill (circle)', ko: '기본 둥근 사각형 또는 Pill(원형)' }],
        ['iconWeight', 'HIconWeight', 'HIconWeight.Regular', { en: 'Icon stroke weight', ko: '아이콘 선 굵기' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables interaction and dims opacity to 0.45 when false', ko: 'false면 비활성화 및 불투명도 0.45 적용' }],
        ['loading', 'Boolean', 'false', { en: 'Replaces icon with HSpinner and disables taps', ko: '아이콘 대신 HSpinner를 표시하고 탭을 막음' }],
        ['pressed', 'Boolean', 'false', { en: 'Applies active/pressed surface and scale feedback', ko: '눌림(활성) 배경과 축소 피드백 적용' }],
        ['badgeCount', 'Int?', 'null', { en: 'Numeric HBadge anchored at TopEnd when non-null', ko: '지정 시 우상단(TopEnd)에 숫자 HBadge 표시' }],
        ['badgeDot', 'Boolean', 'false', { en: 'Dot-only HBadge anchored at TopEnd when badgeCount is null', ko: 'badgeCount가 없을 때 우상단에 점 HBadge 표시' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Optional long-press callback with LongPress haptic', ko: 'LongPress 햅틱이 동반되는 길게 누르기 콜백' }],
      ],
      notes: [
        {
          en: 'contentDescription is a non-null required parameter so TalkBack always announces a meaningful action label while the inner HIcon uses contentDescription = null to prevent duplicate speech.',
          ko: 'contentDescription을 필수 non-null 인자로 받아 TalkBack이 항상 의미 있는 동작명을 읽으며, 내부 HIcon은 null로 두어 중복 낭독을 막습니다.',
        },
        {
          en: 'Wrap small Xs/Sm icon buttons in a minimum 48dp touch region or use Md/Lg in primary toolbars to satisfy Android touch-target accessibility guidelines.',
          ko: 'Android 터치 타깃 접근성 기준(48dp)을 맞추려면 주요 툴바에서는 Md/Lg를 쓰거나 Xs/Sm 주변에 여유 터치 영역을 확보합니다.',
        },
        {
          en: 'Press scale animation honors Android system reduced motion via rememberReducedMotion().',
          ko: '눌림 축소 애니메이션은 rememberReducedMotion()을 통해 Android 애니메이션 제거 설정을 따릅니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HIconButton',
      module: 'core',
      preview: tr(`HStack(spacing: 8) {
  HIconButton(icon: .search, label: "«Search|검색»") {}
  HIconButton(icon: .bell, label: "«Notifications|알림»", variant: .soft, badgeCount: 3) {}
  HIconButton(icon: .settings, label: "«Settings|설정»", variant: .filled) {}
}`),
      usage: tr(`import SwiftUI
import HanaUICore

HIconButton(
  icon: .bell,
  label: "«Notifications|알림»",
  variant: .soft,
  badgeCount: 3
) {
  openInbox()
}`),
      examples: {
        Variants: tr(`HStack(spacing: 8) {
  HIconButton(icon: .search, label: "«Plain|플레인»", variant: .plain) {}
  HIconButton(icon: .search, label: "«Soft|소프트»", variant: .soft) {}
  HIconButton(icon: .search, label: "«Filled|채움»", variant: .filled) {}
  HIconButton(icon: .search, label: "«Inverse|반전»", variant: .inverse) {}
  HIconButton(icon: .search, label: "«Accent|강조»", variant: .accent) {}
}`),
        Sizes: tr(`HStack(spacing: 8) {
  HIconButton(icon: .settings, label: "XS", variant: .filled, size: .xs) {}
  HIconButton(icon: .settings, label: "SM", variant: .filled, size: .sm) {}
  HIconButton(icon: .settings, label: "MD", variant: .filled, size: .md) {}
  HIconButton(icon: .settings, label: "LG", variant: .filled, size: .lg) {}
}`),
        Badge: tr(`HStack(spacing: 12) {
  HIconButton(icon: .bell, label: "«Unread alerts|읽지 않은 알림»", variant: .soft, badgeDot: true) {}
  HIconButton(icon: .mail, label: "«Messages|메시지»", variant: .soft, badgeCount: 12) {}
}`),
        'Send And Stop': tr(`@State private var streaming = false

HIconButton(
  icon: streaming ? .stop : .send,
  label: streaming ? "«Stop|중지»" : "«Send|보내기»",
  variant: streaming ? .inverse : .accent
) {
  streaming.toggle()
}`),
        Link: tr(`@Environment(\\.openURL) private var openURL

HIconButton(icon: .externalLink, label: "«Open external link|외부 링크 열기»", variant: .filled) {
  openURL(URL(string: "https://hana.dev")!)
}`),
      },
      props: [
        ['icon', 'HIconName', '-', { en: 'Monochrome icon rendered inside the circular button', ko: '원형 버튼 안에 표시되는 단색 아이콘' }],
        ['label', 'String', '-', { en: 'Required VoiceOver accessibilityLabel describing the icon action', ko: '아이콘 동작을 설명하는 필수 VoiceOver accessibilityLabel' }],
        ['variant', 'HIconButtonVariant', '.plain', { en: 'Circular style: .plain, .soft, .filled (bordered + shadow), .inverse, or .accent', ko: '원형 스타일: .plain, .soft, .filled(테두리+그림자), .inverse, .accent' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Visual diameter (.xs 24pt, .sm 28pt, .md 36pt, .lg 40pt). macOS defaults to .sm, iOS to .md', ko: '시각 지름(.xs 24pt, .sm 28pt, .md 36pt, .lg 40pt). macOS 기본 .sm, iOS 기본 .md' }],
        ['weight', 'HIconWeight', '.regular', { en: 'Icon weight (.regular, .bold, or .fill)', ko: '아이콘 굵기(.regular, .bold, .fill)' }],
        ['badgeCount', 'Int?', 'nil', { en: 'Numeric HBadge overlaid at topTrailing', ko: '우상단(topTrailing)에 표시되는 숫자 HBadge' }],
        ['badgeDot', 'Bool', 'false', { en: 'Small danger dot indicator overlaid at topTrailing', ko: '우상단에 표시되는 작은 점 배지' }],
        ['disabled', 'Bool', 'false', { en: 'Disables interaction and reduces opacity to 0.45', ko: '상호작용 비활성화 및 불투명도 0.45 적용' }],
        ['onLongPress', '(() -> Void)?', 'nil', { en: '0.5s long-press callback with medium haptic on iOS', ko: 'iOS 중간 햅틱이 동반되는 0.5초 길게 누르기 콜백' }],
        ['action', '@escaping () -> Void', '{}', { en: 'Tap closure firing HanaHaptics.light() on iOS', ko: 'iOS에서 HanaHaptics.light()를 발생시키는 탭 클로저' }],
      ],
      notes: [
        {
          en: 'On iOS, HIconButton automatically expands its hit area to theme.size.touchTarget (44pt) even when visualDiameter is 24pt or 28pt, ensuring Apple HIG touch ergonomics.',
          ko: 'iOS에서는 시각 지름이 24pt나 28pt여도 히트 영역을 theme.size.touchTarget(44pt)으로 자동 확장해 Apple HIG 터치 기준을 충족합니다.',
        },
        {
          en: 'On macOS, the hit frame matches visualDiameter with default .sm (28pt) density, pointer hover highlighting, and tooltip pairing via HTooltip.',
          ko: 'macOS에서는 히트 영역이 시각 지름과 일치하며 기본 .sm(28pt) 밀도, 포인터 호버 하이라이트, HTooltip 조합을 지원합니다.',
        },
        {
          en: 'label is required and bound directly to .accessibilityLabel(label) for VoiceOver and Switch Control.',
          ko: 'label 인자는 필수이며 VoiceOver 및 스위치 제어를 위해 .accessibilityLabel(label)에 직접 연결됩니다.',
        },
      ],
    },
  },

  link: {
    compose: {
      symbol: 'HLink',
      module: 'core',
      preview: tr(`Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s5)) {
  HLink(text = "«Release notes|릴리스 노트»", onClick = { openNotes() })
  HLink(text = "«Documentation|문서 보기»", external = true, onClick = { openDocs() })
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HLink
import com.dokdo2013.hana.ui.core.HLinkTone

HLink(
  text = "«Open status page|상태 페이지 열기»",
  tone = HLinkTone.Accent,
  external = true,
  onClick = { uriHandler.openUri("https://status.hana.dev") },
)`),
      examples: {
        Variants: tr(`Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
  HLink(text = "«Accent underlined|강조 밑줄 링크»", tone = HLinkTone.Accent, underline = true, onClick = {})
  HLink(text = "«Quiet link|밑줄 없는 링크»", tone = HLinkTone.Primary, underline = false, onClick = {})
  HLink(text = "«Secondary link|보조 링크»", tone = HLinkTone.Secondary, onClick = {})
  HLink(text = "«Danger link|위험 동작 링크»", tone = HLinkTone.Danger, onClick = {})
  HLink(text = "«External link|외부 링크»", external = true, onClick = {})
}`),
      },
      props: [
        ['text', 'String', '-', { en: 'Visible link text', ko: '화면에 표시되는 링크 텍스트' }],
        ['onClick', '() -> Unit', '-', { en: 'Callback invoked when tapped (route navigation or LocalUriHandler.openUri)', ko: '탭 시 실행되는 콜백(화면 이동 또는 LocalUriHandler.openUri)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the link Row', ko: '링크 Row에 적용되는 Modifier' }],
        ['tone', 'HLinkTone', 'HLinkTone.Accent', { en: 'Color tone: Accent, Primary, Secondary, or Danger', ko: '색상 톤: Accent, Primary, Secondary, Danger' }],
        ['variant', 'HTextVariant', 'HTextVariant.Body', { en: 'Typography scale applied to the link text', ko: '링크 텍스트에 적용되는 타이포그래피 변형' }],
        ['underline', 'Boolean', 'true', { en: 'Draws TextDecoration.Underline when true', ko: 'true면 TextDecoration.Underline 밑줄을 표시' }],
        ['external', 'Boolean', 'false', { en: 'Appends a trailing ExternalLink icon when true', ko: 'true면 뒤에 ExternalLink 아이콘을 붙임' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables clicks and dims opacity to 0.45 when false', ko: 'false면 클릭 비활성화 및 불투명도 0.45 적용' }],
      ],
      notes: [
        {
          en: 'Use LocalUriHandler.current.openUri(...) inside onClick for external URLs so Android opens the user default browser or Custom Tabs safely.',
          ko: '외부 URL은 onClick 안에서 LocalUriHandler.current.openUri(...)를 호출해 Android 기본 브라우저나 Custom Tabs로 안전하게 엽니다.',
        },
        {
          en: 'Ensure inline links in dense lists have adequate padding so TalkBack focus boxes and touch targets remain easy to activate.',
          ko: '조밀한 목록에 배치하는 인라인 링크는 TalkBack 포커스 박스와 터치 타깃이 겹치지 않도록 적절한 패딩을 줍니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HLink',
      module: 'core',
      preview: tr(`HStack(spacing: 16) {
  HLink("«Release notes|릴리스 노트»", destination: URL(string: "https://hana.dev/releases")!)
  HLink("«Documentation|문서 보기»", destination: URL(string: "https://hana.dev/docs")!, external: true)
}`),
      usage: tr(`import SwiftUI
import HanaUICore

// URL destination initializer (uses @Environment(\\.openURL))
HLink("«Documentation|문서 보기»", destination: URL(string: "https://hana.dev/docs")!, external: true)

// Custom action initializer
HLink("«View details|상세 보기»", variant: .quiet) {
  showDetails = true
}`),
      examples: {
        Variants: tr(`VStack(alignment: .leading, spacing: 10) {
  HLink("«Underlined link|밑줄 링크»", variant: .underline) { openPrimary() }
  HLink("«Quiet link (underlines on hover)|조용한 링크 (호버 시 밑줄)»", variant: .quiet) { openQuiet() }
  HLink("«External URL|외부 URL»", destination: URL(string: "https://hana.dev")!, external: true)
}`),
      },
      props: [
        ['_ title', 'String', '-', { en: 'Unlabeled link text', ko: '링크 텍스트' }],
        ['destination', 'URL', '-', { en: 'URL opened via @Environment(\\.openURL) (URL overload)', ko: '@Environment(\\.openURL)로 여는 목적지 URL(URL 오버로드)' }],
        ['variant', 'HLinkVariant', '.underline', { en: 'Underline behavior: .underline (always underlined) or .quiet (underlines on hover)', ko: '밑줄 동작: .underline(항상 표시) 또는 .quiet(호버 시 표시)' }],
        ['external', 'Bool', 'false', { en: 'Appends a 13pt .externalLink icon next to the title', ko: '제목 옆에 13pt .externalLink 아이콘을 추가' }],
        ['action', '@escaping () -> Void', '-', { en: 'Custom tap closure (action overload instead of destination)', ko: 'destination 대신 사용하는 커스텀 탭 클로저(액션 오버로드)' }],
      ],
      notes: [
        {
          en: 'VoiceOver announces HLink with the .isLink accessibility trait so users can navigate by Links in the VoiceOver rotor on iOS and macOS.',
          ko: 'VoiceOver에 .isLink 특성을 부여하므로 iOS와 macOS의 VoiceOver 로터에서 링크 단위 탐색이 가능합니다.',
        },
        {
          en: 'On macOS, pointer hover switches text color to primary and reveals the underline on .quiet links automatically.',
          ko: 'macOS에서는 포인터 호버 시 텍스트 색이 primary로 바뀌고 .quiet 링크에도 밑줄이 자동으로 나타납니다.',
        },
        {
          en: 'Text scales dynamically with Dynamic Type via .hanaText(theme.typography.body).',
          ko: '.hanaText(theme.typography.body)를 통해 Dynamic Type 글자 크기 설정에 연동됩니다.',
        },
      ],
    },
  },

  toggle: {
    compose: {
      symbol: 'HToggle',
      module: 'core',
      preview: tr(`var starred by remember { mutableStateOf(true) }
HToggle(
  pressed = starred,
  onPressedChange = { starred = it },
  icon = HIconName.Star,
) {
  HText(text = if (starred) "«Starred|즐겨찾기됨»" else "«Star|즐겨찾기»", variant = HTextVariant.Label, tone = HTextTone.Inherit)
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HToggle
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.icons.HIconName

var muted by remember { mutableStateOf(false) }
HToggle(
  pressed = muted,
  onPressedChange = { muted = it },
  icon = if (muted) HIconName.MicrophoneOff else HIconName.Microphone,
) {
  HText(text = if (muted) "«Muted|음소거됨»" else "«Mute|음소거»", variant = HTextVariant.Label, tone = HTextTone.Inherit)
}`),
      examples: {
        Controlled: tr(`var pinned by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HToggle(pressed = pinned, onPressedChange = { pinned = it }, icon = HIconName.Star) {
    HText(text = "«Pin thread|스레드 고정»", variant = HTextVariant.Label, tone = HTextTone.Inherit)
  }
  HText(text = if (pinned) "«Pinned|고정됨»" else "«Not pinned|고정 안 됨»", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
        Variants: tr(`var bold by remember { mutableStateOf(true) }
var compact by remember { mutableStateOf(false) }
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HToggle(pressed = bold, onPressedChange = { bold = it }, size = HanaControlSize.Sm, icon = HIconName.Edit) {
    HText(text = "«Small|작게»", variant = HTextVariant.Callout, tone = HTextTone.Inherit)
  }
  HToggle(pressed = compact, onPressedChange = { compact = it }, size = HanaControlSize.Md, icon = HIconName.Rows) {
    HText(text = "«Medium|중간»", variant = HTextVariant.Label, tone = HTextTone.Inherit)
  }
}`),
        'Icon Only': tr(`var liked by remember { mutableStateOf(false) }
HToggle(
  pressed = liked,
  onPressedChange = { liked = it },
  icon = HIconName.Heart,
  modifier = Modifier.semantics { contentDescription = "«Favorite|좋아요»" },
)`),
        Disabled: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HToggle(pressed = false, onPressedChange = {}, enabled = false, icon = HIconName.BellOff) {
    HText(text = "«Off|꺼짐»", variant = HTextVariant.Label, tone = HTextTone.Inherit)
  }
  HToggle(pressed = true, onPressedChange = {}, enabled = false, icon = HIconName.Bell) {
    HText(text = "«On|켜짐»", variant = HTextVariant.Label, tone = HTextTone.Inherit)
  }
}`),
      },
      props: [
        ['pressed', 'Boolean', '-', { en: 'Current pressed (selected) state', ko: '현재 눌림(선택) 상태' }],
        ['onPressedChange', '(Boolean) -> Unit', '-', { en: 'Callback invoked with the toggled boolean value', ko: '전환된 불리언 값과 함께 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the toggle Row container', ko: '토글 Row 컨테이너에 적용되는 Modifier' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Control height and horizontal padding scale', ko: '컨트롤 높이와 좌우 여백 스케일' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables interaction and dims opacity to 0.45 when false', ko: 'false면 비활성화 및 불투명도 0.45 적용' }],
        ['icon', 'HIconName?', 'null', { en: 'Optional leading icon; switches automatically from Regular to Fill weight when pressed', ko: '선택적 아이콘; pressed일 때 Regular에서 Fill 굵기로 자동 전환' }],
        ['content', '(@Composable () -> Unit)?', 'null', { en: 'Optional label slot receiving LocalHanaContentColor', ko: 'LocalHanaContentColor를 상속받는 선택적 레이블 슬롯' }],
      ],
      notes: [
        {
          en: 'HToggle exposes Role.Checkbox and stateDescription ("pressed" / "unpressed") so TalkBack clearly conveys pressed state changes.',
          ko: 'HToggle은 Role.Checkbox와 stateDescription("pressed" / "unpressed")을 설정해 TalkBack이 눌림 상태 변화를 명확히 안내합니다.',
        },
        {
          en: 'For icon-only HToggle (content = null), always attach Modifier.semantics { contentDescription = "..." } so screen readers announce the button purpose.',
          ko: 'content 없이 아이콘만 쓰는 HToggle에는 스크린 리더가 용도를 읽을 수 있도록 Modifier.semantics { contentDescription = "..." }을 반드시 지정합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HToggle',
      module: 'core',
      preview: tr(`@State private var starred = true

HToggle(starred ? "«Starred|즐겨찾기됨»" : "«Star|즐겨찾기»", isPressed: $starred, icon: .star, variant: .outline)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct MuteButton: View {
  @State private var muted = false

  var body: some View {
    HToggle(
      muted ? "«Muted|음소거됨»" : "«Mute|음소거»",
      isPressed: $muted,
      icon: muted ? .microphoneOff : .microphone,
      variant: .outline
    )
  }
}`),
      examples: {
        Controlled: tr(`@State private var pinned = false

VStack(alignment: .leading, spacing: 8) {
  HToggle("«Pin thread|스레드 고정»", isPressed: $pinned, icon: .star, variant: .outline)
  HText(pinned ? "«Pinned|고정됨»" : "«Not pinned|고정 안 됨»", style: .caption, tone: .secondary)
}`),
        Variants: tr(`@State private var ghost = false
@State private var outline = true
@State private var secondary = false

HStack(spacing: 8) {
  HToggle("Ghost", isPressed: $ghost, variant: .ghost)
  HToggle("Outline", isPressed: $outline, variant: .outline)
  HToggle("Secondary", isPressed: $secondary, variant: .secondary)
}`),
        'Icon Only': tr(`@State private var liked = false

HToggle(isPressed: $liked, icon: .heart, variant: .outline, accessibilityLabel: "«Favorite|좋아요»")`),
        Disabled: tr(`HStack(spacing: 8) {
  HToggle("«Off|꺼짐»", isPressed: .constant(false), icon: .bellOff, variant: .outline, disabled: true)
  HToggle("«On|켜짐»", isPressed: .constant(true), icon: .bell, variant: .outline, disabled: true)
}`),
      },
      props: [
        ['_ title', 'String?', 'nil', { en: 'Optional positional text label (omit for icon-only square toggle)', ko: '선택적 텍스트 레이블(생략 시 정사각형 아이콘 전용 토글)' }],
        ['isPressed', 'Binding<Bool>', '-', { en: 'Two-way binding controlling pressed state', ko: '눌림 상태를 제어하는 양방향 바인딩' }],
        ['icon', 'HIconName?', 'nil', { en: 'Optional leading icon; shifts to .bold weight when pressed', ko: '선택적 아이콘; 눌림 상태에서 .bold 굵기로 전환' }],
        ['variant', 'HToggleVariant', '.ghost', { en: 'Unpressed surface style: .ghost, .outline, or .secondary', ko: '비선택 상태 스타일: .ghost, .outline, .secondary' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale. Defaults to .sm on macOS and .md on iOS', ko: '컨트롤 크기 스케일. macOS 기본 .sm, iOS 기본 .md' }],
        ['shape', 'HShape', '.default', { en: 'Corner style: .default or .pill', ko: '모서리 모양: .default 또는 .pill' }],
        ['disabled', 'Bool', 'false', { en: 'Disables toggling and dims opacity to 0.45', ko: '토글 비활성화 및 불투명도 0.45 적용' }],
        ['accessibilityLabel', 'String?', 'nil', { en: 'Custom VoiceOver label (strongly recommended for icon-only toggles)', ko: '커스텀 VoiceOver 레이블(아이콘 전용 토글에 강력 권장)' }],
      ],
      notes: [
        {
          en: 'Triggers HanaHaptics.selection() on iOS when toggled and updates VoiceOver traits between .isButton and [.isButton, .isSelected].',
          ko: 'iOS에서 전환 시 HanaHaptics.selection() 햅틱을 발생시키며 VoiceOver 특성을 .isButton과 [.isButton, .isSelected] 사이로 갱신합니다.',
        },
        {
          en: 'macOS defaults to .sm density with pointer hover highlights and respects Reduce Motion for state transitions.',
          ko: 'macOS에서는 .sm 밀도를 기본으로 쓰며 포인터 호버 하이라이트와 동작 줄이기(Reduce Motion)를 지원합니다.',
        },
      ],
    },
  },

  'toggle-group': {
    compose: {
      symbol: 'HToggleGroup',
      module: 'core',
      preview: tr(`var viewMode by remember { mutableStateOf(setOf("list")) }
HToggleGroup(
  items = listOf(
    HToggleGroupItem(value = "list", label = "«List|목록»", icon = HIconName.ListBullets),
    HToggleGroupItem(value = "grid", label = "«Grid|그리드»", icon = HIconName.Grid),
    HToggleGroupItem(value = "rows", label = "«Rows|행»", icon = HIconName.Rows),
  ),
  value = viewMode,
  onValueChange = { viewMode = it },
  allowEmpty = false,
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HToggleGroup
import com.dokdo2013.hana.ui.core.HToggleGroupItem
import com.dokdo2013.hana.ui.icons.HIconName

var selected by remember { mutableStateOf(setOf("audio")) }
HToggleGroup(
  items = listOf(
    HToggleGroupItem("audio", "«Audio|오디오»", HIconName.Volume),
    HToggleGroupItem("video", "«Video|비디오»", HIconName.Video),
    HToggleGroupItem("screen", "«Screen|화면»", HIconName.Monitor),
  ),
  value = selected,
  onValueChange = { selected = it },
  multiple = true,
)`),
      examples: {
        Single: tr(`var align by remember { mutableStateOf(setOf("list")) }
HToggleGroup(
  items = listOf(
    HToggleGroupItem("list", "«List|목록»", HIconName.ListBullets),
    HToggleGroupItem("grid", "«Grid|그리드»", HIconName.Grid),
    HToggleGroupItem("rows", "«Compact|조밀»", HIconName.Rows),
  ),
  value = align,
  onValueChange = { align = it },
  multiple = false,
  allowEmpty = false,
)`),
        Multiple: tr(`var channels by remember { mutableStateOf(setOf("email", "push")) }
HToggleGroup(
  items = listOf(
    HToggleGroupItem("email", "«Email|이메일»", HIconName.Mail),
    HToggleGroupItem("push", "«Push|푸시»", HIconName.Bell),
    HToggleGroupItem("sms", "«SMS|문자»", HIconName.Chat),
  ),
  value = channels,
  onValueChange = { channels = it },
  multiple = true,
)`),
        Wrap: tr(`// Compose HToggleGroup renders in a horizontal Row; combine with horizontalScroll for overflow
var filters by remember { mutableStateOf(setOf("open")) }
HToggleGroup(
  items = listOf(
    HToggleGroupItem("open", "«Open|열림»"),
    HToggleGroupItem("review", "«In review|검토 중»"),
    HToggleGroupItem("merged", "«Merged|병합됨»"),
    HToggleGroupItem("closed", "«Closed|닫힘»"),
  ),
  value = filters,
  onValueChange = { filters = it },
  multiple = true,
  modifier = Modifier.horizontalScroll(rememberScrollState()),
)`),
        Look: tr(`var mode by remember { mutableStateOf(setOf("day")) }
HToggleGroup(
  items = listOf(
    HToggleGroupItem("day", "«Day|일간»"),
    HToggleGroupItem("week", "«Week|주간»"),
    HToggleGroupItem("month", "«Month|월간»"),
  ),
  value = mode,
  onValueChange = { mode = it },
  size = HanaControlSize.Sm,
  allowEmpty = false,
)`),
      },
      props: [
        ['items', 'List<HToggleGroupItem>', '-', { en: 'Toggle options with value, optional label, optional icon, and enabled flag', ko: 'value, 선택적 label/icon, enabled를 가진 토글 항목 목록' }],
        ['value', 'Set<String>', '-', { en: 'Currently selected item value set (single mode holds 0 or 1 item)', ko: '현재 선택된 항목의 value 집합(단일 모드에서는 0~1개)' }],
        ['onValueChange', '(Set<String>) -> Unit', '-', { en: 'Updated selection set computed via toggleGroupSelection()', ko: 'toggleGroupSelection()으로 계산된 새 선택 집합 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the enclosing Row', ko: '바깥 Row에 적용되는 Modifier' }],
        ['multiple', 'Boolean', 'false', { en: 'Allows selecting multiple items simultaneously when true', ko: 'true면 여러 항목 동시 선택 허용' }],
        ['allowEmpty', 'Boolean', 'true', { en: 'Prevents deselecting the last active item when false', ko: 'false면 마지막 활성 항목 해제를 방지' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Shared control size forwarded to every HToggle child', ko: '모든 하위 HToggle에 전달되는 컨트롤 크기' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables the entire group when false', ko: 'false면 그룹 전체를 비활성화' }],
      ],
      notes: [
        {
          en: 'Selection updates delegate to the pure helper toggleGroupSelection(current, toggled, multiple, allowEmpty), making unit testing and ViewModel state syncing straightforward.',
          ko: '선택 로직이 순수 함수 toggleGroupSelection(current, toggled, multiple, allowEmpty)으로 분리되어 있어 단위 테스트와 ViewModel 연동이 간편합니다.',
        },
        {
          en: 'Each item renders an HToggle with TalkBack Role.Checkbox and pressed/unpressed state descriptions.',
          ko: '각 항목은 TalkBack Role.Checkbox와 pressed/unpressed 상태 설명을 갖춘 HToggle로 렌더링됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HToggleGroup',
      module: 'core',
      preview: tr(`@State private var viewMode: String? = "list"

HToggleGroup(
  options: [
    HToggleOption(value: "list", label: "«List|목록»", icon: .listBullets),
    HToggleOption(value: "grid", label: "«Grid|그리드»", icon: .grid),
    HToggleOption(value: "rows", label: "«Rows|행»", icon: .rows),
  ],
  selection: $viewMode,
  allowsEmpty: false
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct ChannelFilter: View {
  @State private var selected: Set<String> = ["audio"]

  var body: some View {
    HToggleGroup(
      options: [
        HToggleOption(value: "audio", label: "«Audio|오디오»", icon: .volume),
        HToggleOption(value: "video", label: "«Video|비디오»", icon: .video),
        HToggleOption(value: "screen", label: "«Screen|화면»", icon: .monitor),
      ],
      selection: $selected
    )
  }
}`),
      examples: {
        Single: tr(`@State private var layout: String? = "list"

HToggleGroup(
  options: [
    HToggleOption(value: "list", label: "«List|목록»", icon: .listBullets),
    HToggleOption(value: "grid", label: "«Grid|그리드»", icon: .grid),
    HToggleOption(value: "rows", label: "«Compact|조밀»", icon: .rows),
  ],
  selection: $layout,
  allowsEmpty: false
)`),
        Multiple: tr(`@State private var channels: Set<String> = ["email", "push"]

HToggleGroup(
  options: [
    HToggleOption(value: "email", label: "«Email|이메일»", icon: .mail),
    HToggleOption(value: "push", label: "«Push|푸시»", icon: .bell),
    HToggleOption(value: "sms", label: "«SMS|문자»", icon: .chat),
  ],
  selection: $channels
)`),
        Wrap: tr(`@State private var statuses: Set<String> = ["open"]

HToggleGroup(
  options: [
    HToggleOption(value: "open", label: "«Open|열림»"),
    HToggleOption(value: "review", label: "«In review|검토 중»"),
    HToggleOption(value: "merged", label: "«Merged|병합됨»"),
    HToggleOption(value: "closed", label: "«Closed|닫힘»"),
  ],
  selection: $statuses,
  wrap: true
)`),
        Look: tr(`@State private var period: String? = "week"

HToggleGroup(
  options: [
    HToggleOption(value: "day", label: "«Day|일간»"),
    HToggleOption(value: "week", label: "«Week|주간»"),
    HToggleOption(value: "month", label: "«Month|월간»"),
  ],
  selection: $period,
  allowsEmpty: false,
  size: .sm,
  variant: .secondary,
  shape: .default
)`),
      },
      props: [
        ['options', '[HToggleOption<Value>]', '-', { en: 'Generic Hashable options with value, optional label, icon, and disabled flag', ko: 'value, 선택적 label/icon, disabled를 가진 제네릭 Hashable 옵션 배열' }],
        ['selection', 'Binding<Set<Value>> | Binding<Value?>', '-', { en: 'Set binding enables multi-select; optional Value? binding enables single-select', ko: 'Set 바인딩은 다중 선택, Optional Value? 바인딩은 단일 선택 모드로 동작' }],
        ['allowsEmpty', 'Bool', 'true', { en: 'Allows clearing the last active selection when true', ko: 'true면 마지막 선택 항목도 해제 가능' }],
        ['size', 'HanaControlSize', '.sm', { en: 'Control size forwarded to child HToggle items', ko: '하위 HToggle 항목에 전달되는 크기' }],
        ['variant', 'HToggleVariant', '.outline', { en: 'Visual variant forwarded to child HToggle items', ko: '하위 HToggle 항목에 전달되는 시각 변형' }],
        ['shape', 'HShape', '.pill', { en: 'Shape forwarded to child HToggle items (.pill or .default)', ko: '하위 HToggle에 전달되는 모서리 모양(.pill 또는 .default)' }],
        ['wrap', 'Bool', 'true', { en: 'Uses HFlowLayout wrapping when true, or single-line HStack when false', ko: 'true면 HFlowLayout 줄바꿈, false면 한 줄 HStack 배치' }],
      ],
      notes: [
        {
          en: 'Overloaded initializers distinguish multi-select (Binding<Set<Value>>) and single-select (Binding<Value?>) at compile time with full generic Value safety.',
          ko: '컴파일 타임에 오버로드된 이니셜라이저로 다중 선택(Binding<Set<Value>>)과 단일 선택(Binding<Value?>)을 타입 안전하게 구분합니다.',
        },
        {
          en: 'Each toggle fires selection haptics on iOS and exposes .isSelected to VoiceOver; macOS supports pointer hover on every option.',
          ko: '각 토글은 iOS 선택 햅틱과 VoiceOver .isSelected 특성을 제공하며, macOS에서는 모든 옵션에 포인터 호버를 지원합니다.',
        },
      ],
    },
  },

  'slide-to-confirm': {
    compose: {
      symbol: 'HSlideToConfirm',
      module: 'core',
      preview: tr(`var deleted by remember { mutableStateOf(false) }
HSlideToConfirm(
  label = "«Slide to delete workspace|밀어서 워크스페이스 삭제»",
  confirmedLabel = "«Workspace deleted|워크스페이스 삭제됨»",
  confirmed = deleted,
  onConfirm = { deleted = true },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSlideToConfirm
import com.dokdo2013.hana.ui.core.HTone

var confirmed by remember { mutableStateOf(false) }
HSlideToConfirm(
  label = "«Slide to deploy production|밀어서 프로덕션 배포»",
  confirmedLabel = "«Deployment started|배포 시작됨»",
  tone = HTone.Danger,
  confirmed = confirmed,
  onConfirm = {
    confirmed = true
    triggerDeploy()
  },
)`),
      examples: {
        Default: tr(`var confirmed by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
  HSlideToConfirm(
    label = "«Slide to erase all data|밀어서 모든 데이터 지우기»",
    confirmedLabel = "«Erased|삭제 완료»",
    tone = HTone.Danger,
    confirmed = confirmed,
    onConfirm = { confirmed = true },
  )
  if (confirmed) {
    HButton(text = "«Reset|초기화»", variant = HButtonVariant.Outline, size = HanaControlSize.Sm, onClick = { confirmed = false })
  }
}`),
      },
      props: [
        ['label', 'String', '-', { en: 'Instructional text centered inside the track before confirmation', ko: '확정 전 트랙 중앙에 표시되는 안내 텍스트' }],
        ['onConfirm', '() -> Unit', '-', { en: 'Callback invoked once the thumb passes threshold on drag release', ko: '드래그 종료 시 임계값(threshold)을 넘으면 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the BoxWithConstraints track', ko: 'BoxWithConstraints 트랙에 적용되는 Modifier' }],
        ['confirmedLabel', 'String', 'label', { en: 'Label shown after confirmation completes', ko: '확정 완료 후 표시되는 레이블' }],
        ['tone', 'HTone', 'HTone.Danger', { en: 'Semantic color palette (defaults to Danger for destructive actions)', ko: '의미 색상 팔레트(파괴적 동작을 위해 기본값 Danger)' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables dragging and lowers opacity to 0.45 when false', ko: 'false면 드래그 비활성화 및 불투명도 0.45 적용' }],
        ['confirmed', 'Boolean', 'false', { en: 'Controlled confirmation state; resetting to false snaps the thumb back to start', ko: '제어형 확정 상태; false로 되돌리면 썸이 시작 위치로 복귀' }],
        ['threshold', 'Float', '0.85f', { en: 'Normalized drag fraction (0f..1f) required to trigger confirmation', ko: '확정을 트리거하는 데 필요한 드래그 비율(0f..1f)' }],
      ],
      notes: [
        {
          en: 'When the drag crosses threshold on release, HSlideToConfirm fires HapticFeedbackType.LongPress and locks the thumb at the trailing end.',
          ko: '드래그를 놓을 때 임계값을 넘으면 HapticFeedbackType.LongPress 햅틱이 발생하고 썸이 끝 위치에 고정됩니다.',
        },
        {
          en: 'The draggable thumb uses HanaTheme.size.touchTarget (48dp) inside a controlLg (52dp) track so high-intent gestures remain comfortable on touch screens.',
          ko: 'controlLg(52dp) 트랙 안에 HanaTheme.size.touchTarget(48dp) 크기의 썸을 배치해 터치 화면에서 오작동 없이 안전하게 밀 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSlideToConfirm',
      module: 'core',
      preview: tr(`HSlideToConfirm(
  label: "«Slide to delete workspace|밀어서 워크스페이스 삭제»",
  doneLabel: "«Workspace deleted|워크스페이스 삭제됨»",
  tone: .danger
) {
  deleteWorkspace()
}`),
      usage: tr(`import SwiftUI
import HanaUICore

HSlideToConfirm(
  label: "«Slide to deploy production|밀어서 프로덕션 배포»",
  doneLabel: "«Deployment started|배포 시작됨»",
  tone: .danger
) {
  triggerDeploy()
}`),
      examples: {
        Default: tr(`@State private var resetId = UUID()

VStack(alignment: .leading, spacing: 12) {
  HSlideToConfirm(
    label: "«Slide to erase all data|밀어서 모든 데이터 지우기»",
    doneLabel: "«Erased|삭제 완료»",
    tone: .danger
  ) {
    eraseData()
  }
  .id(resetId)

  HButton("«Reset|초기화»", variant: .outline, size: .sm) {
    resetId = UUID()
  }
}`),
      },
      props: [
        ['label', 'String', '-', { en: 'Prompt text shown along the track before sliding', ko: '밀기 전에 트랙에 표시되는 안내 문구' }],
        ['doneLabel', 'String', '"Confirmed"', { en: 'Label displayed once confirmation succeeds', ko: '확정 완료 후 표시되는 문구' }],
        ['tone', 'HTone', '.accent', { en: 'Semantic tone for thumb, border, and progress fill (use .danger for destructive actions)', ko: '썸, 테두리, 진행 채움의 의미 톤(파괴적 동작에는 .danger 권장)' }],
        ['disabled', 'Bool', 'false', { en: 'Disables drag and VoiceOver activation, dimming opacity to 0.45', ko: '드래그와 VoiceOver 실행을 막고 불투명도를 0.45로 낮춤' }],
        ['onConfirm', '@escaping () -> Void', '-', { en: 'Callback invoked once drag exceeds 86% of track travel or via accessibilityAction', ko: '드래그가 86%를 넘거나 accessibilityAction으로 실행될 때 호출되는 콜백' }],
      ],
      notes: [
        {
          en: 'VoiceOver and Switch Control users do not have to perform a horizontal drag: HSlideToConfirm exposes .accessibilityAddTraits(.isButton) and .accessibilityAction so double-tap activates confirmation directly.',
          ko: 'VoiceOver와 스위치 제어 사용자는 가로 드래그 없이도 .accessibilityAction을 통해 이중 탭으로 즉시 확정할 수 있습니다.',
        },
        {
          en: 'Fires HanaHaptics.success() on iOS when confirmed, and respects Reduce Motion by skipping snap-back and completion spring animations.',
          ko: 'iOS에서 확정 시 HanaHaptics.success() 햅틱을 발생시키며, 동작 줄이기(Reduce Motion)가 켜져 있으면 복귀 및 완료 애니메이션을 생략합니다.',
        },
        {
          en: 'Track height is fixed at 52pt with a 44pt thumb for consistent ergonomics on iOS and comfortable mouse dragging on macOS.',
          ko: 'iOS 터치와 macOS 마우스 드래그 모두에서 일관된 조작감을 위해 트랙 52pt, 썸 44pt 규격을 사용합니다.',
        },
      ],
    },
  },

  field: {
    compose: {
      symbol: 'HField, HFieldset',
      module: 'core',
      preview: tr(`var name by remember { mutableStateOf("") }
HField(
  label = "«Display name|표시 이름»",
  description = "«Shown to teammates in chat threads.|대화 스레드에서 팀원에게 표시됩니다.»",
  required = true,
) {
  HTextField(value = name, onValueChange = { name = it }, placeholder = "«Hana|하나»")
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HField
import com.dokdo2013.hana.ui.core.HFieldset
import com.dokdo2013.hana.ui.core.HTextField

HFieldset(
  legend = "«Profile|프로필»",
  description = "«Basic account identity.|기본 계정 정보입니다.»",
) {
  HField(label = "«Handle|핸들»", description = "«Lowercase letters and numbers only.|소문자와 숫자만 사용할 수 있습니다.»", required = true) {
    HTextField(value = handle, onValueChange = { handle = it }, placeholder = "hana")
  }
}`),
      examples: {
        Error: tr(`var token by remember { mutableStateOf("invalid") }
HField(
  label = "«API Token|API 토큰»",
  error = "«Token must start with hana_.|토큰은 hana_로 시작해야 합니다.»",
  required = true,
) {
  HTextField(value = token, onValueChange = { token = it }, error = " ")
}`),
        'Any Control': tr(`var plan by remember { mutableStateOf("pro") }
HField(
  label = "«Billing cycle|결제 주기»",
  description = "«Switch any time from workspace settings.|워크스페이스 설정에서 언제든 바꿀 수 있습니다.»",
) {
  HSegmentedControl(
    items = listOf(
      HSegmentItem("monthly", "«Monthly|월간»"),
      HSegmentItem("pro", "«Annual|연간»"),
    ),
    value = plan,
    onValueChange = { plan = it },
  )
}`),
        'Sizes Match': tr(`var query by remember { mutableStateOf("") }
HField(
  label = "«Webhook URL|웹훅 URL»",
  trailing = { HText(text = "HTTPS", variant = HTextVariant.Caption, tone = HTextTone.Tertiary) },
) {
  Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
    HTextField(value = query, onValueChange = { query = it }, size = HanaControlSize.Md, modifier = Modifier.weight(1f), placeholder = "https://...")
    HButton(text = "«Test|테스트»", size = HanaControlSize.Md, variant = HButtonVariant.Outline, onClick = {})
  }
}`),
        'Native Control': tr(`var notes by remember { mutableStateOf("") }
HField(
  label = "«Custom BasicTextField|기본 BasicTextField»",
  description = "«HField wraps any custom Compose input slot.|HField는 어떤 커스텀 Compose 입력 슬롯도 감쌀 수 있습니다.»",
) {
  BasicTextField(
    value = notes,
    onValueChange = { notes = it },
    modifier = Modifier
      .fillMaxWidth()
      .border(HanaTheme.border.thin, HanaTheme.color.borderControl, RoundedCornerShape(HanaTheme.radius.md))
      .padding(HanaTheme.space.s4),
  )
}`),
        Fieldset: tr(`var name by remember { mutableStateOf("Hana") }
var email by remember { mutableStateOf("hana@example.com") }
HFieldset(
  legend = "«Workspace owner|워크스페이스 소유자»",
  description = "«Receives billing alerts and audit digests.|결제 알림과 감사 요약을 받습니다.»",
) {
  HTextField(value = name, onValueChange = { name = it }, label = "«Name|이름»")
  HTextField(value = email, onValueChange = { email = it }, label = "«Email|이메일»")
}`),
      },
      props: [
        ['label', 'String?', 'null', { en: 'Field label rendered above content in HTextVariant.Label', ko: '콘텐츠 위에 HTextVariant.Label로 표시되는 필드 레이블' }],
        ['description', 'String?', 'null', { en: 'Helper text shown below content when error is null or blank', ko: 'error가 비어 있을 때 콘텐츠 아래에 표시되는 도움말 텍스트' }],
        ['error', 'String?', 'null', { en: 'Danger-toned validation message that replaces description when non-blank', ko: '값이 있으면 description 대신 표시되는 위험 톤 오류 메시지' }],
        ['required', 'Boolean', 'false', { en: 'Appends a danger-toned asterisk (*) next to the label', ko: '레이블 옆에 빨간 별표(*)를 표시' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Optional header trailing slot (e.g. character counter or badge)', ko: '레이블 행 오른쪽에 배치되는 선택적 슬롯(예: 글자 수 카운터)' }],
        ['content', '@Composable () -> Unit', '-', { en: 'Form control slot wrapped by the field frame', ko: '필드 프레임이 감싸는 폼 컨트롤 슬롯' }],
        ['HFieldset.legend', 'String', '-', { en: 'Section heading rendered inside the bordered HFieldset card', ko: '테두리가 있는 HFieldset 카드 상단 제목' }],
        ['HFieldset.description', 'String?', 'null', { en: 'Optional subtitle under the fieldset legend', ko: 'HFieldset 제목 아래의 선택적 설명 문구' }],
      ],
      notes: [
        {
          en: 'HTextField, HTextarea, HNumberField, HTagInput, HSelect, and HCombobox compose HField internally; use standalone HField to frame custom controls like HSegmentedControl or HSlider.',
          ko: 'HTextField, HTextarea, HNumberField, HTagInput, HSelect, HCombobox는 내부적으로 HField를 사용합니다. HSegmentedControl이나 HSlider 같은 컨트롤에 레이블과 오류를 붙일 때 단독 HField를 씁니다.',
        },
        {
          en: 'When error is non-blank, HField hides description automatically to prevent vertical layout jitter and keep TalkBack error reading concise.',
          ko: 'error가 비어 있지 않으면 description을 자동으로 가려 세로 레이아웃 흔들림을 막고 TalkBack 오류 낭독을 간결하게 유지합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HField, HFieldset',
      module: 'core',
      preview: tr(`@State private var name = ""

HField(
  label: "«Display name|표시 이름»",
  description: "«Shown to teammates in chat threads.|대화 스레드에서 팀원에게 표시됩니다.»",
  required: true
) {
  HTextField(value: $name, placeholder: "«Hana|하나»")
}`),
      usage: tr(`import SwiftUI
import HanaUICore

HFieldset(
  legend: "«Profile|프로필»",
  description: "«Basic account identity.|기본 계정 정보입니다.»"
) {
  HField(label: "«Handle|핸들»", description: "«Lowercase letters and numbers only.|소문자와 숫자만 사용할 수 있습니다.»", required: true) {
    HTextField(value: $handle, placeholder: "hana")
  }
}`),
      examples: {
        Error: tr(`@State private var token = "invalid"

HField(
  label: "«API Token|API 토큰»",
  error: "«Token must start with hana_.|토큰은 hana_로 시작해야 합니다.»",
  required: true
) {
  HTextField(value: $token, error: " ")
}`),
        'Any Control': tr(`@State private var plan = "annual"

HField(
  label: "«Billing cycle|결제 주기»",
  description: "«Switch any time from workspace settings.|워크스페이스 설정에서 언제든 바꿀 수 있습니다.»"
) {
  HSegmentedControl(
    options: [
      HSegmentOption(value: "monthly", label: "«Monthly|월간»"),
      HSegmentOption(value: "annual", label: "«Annual|연간»"),
    ],
    selection: $plan,
    block: true
  )
}`),
        'Sizes Match': tr(`@State private var url = ""

HField(label: "«Webhook URL|웹훅 URL»") {
  HStack(spacing: 8) {
    HTextField(value: $url, placeholder: "https://...", size: .md)
    HButton("«Test|테스트»", variant: .outline, size: .md) {}
  }
}`),
        'Native Control': tr(`@State private var date = Date()

HField(
  label: "«Schedule date|예약 날짜»",
  description: "«Wraps native SwiftUI DatePicker seamlessly.|네이티브 SwiftUI DatePicker도 자연스럽게 감쌉니다.»"
) {
  DatePicker("", selection: $date, displayedComponents: .date)
    .labelsHidden()
}`),
        Fieldset: tr(`@State private var name = "Hana"
@State private var email = "hana@example.com"

HFieldset(
  legend: "«Workspace owner|워크스페이스 소유자»",
  description: "«Receives billing alerts and audit digests.|결제 알림과 감사 요약을 받습니다.»"
) {
  HTextField(value: $name, label: "«Name|이름»")
  HTextField(value: $email, label: "«Email|이메일»")
}`),
      },
      props: [
        ['label', 'String?', 'nil', { en: 'Field label displayed above the control slot', ko: '컨트롤 슬롯 위에 표시되는 필드 레이블' }],
        ['description', 'String?', 'nil', { en: 'Secondary helper caption shown when error is nil or empty', ko: 'error가 비어 있을 때 표시되는 보조 설명 캡션' }],
        ['error', 'String?', 'nil', { en: 'Danger-colored error caption replacing description when non-empty', ko: '비어 있지 않으면 description을 대체해 표시되는 오류 메시지' }],
        ['required', 'Bool', 'false', { en: 'Displays a danger-colored asterisk (*) next to label', ko: '레이블 옆에 빨간 별표(*)를 표시' }],
        ['content', '@ViewBuilder () -> Content', '-', { en: 'ViewBuilder closure for any Hana or native SwiftUI control', ko: 'Hana 또는 네이티브 SwiftUI 컨트롤을 넣는 ViewBuilder 클로저' }],
        ['HFieldset.legend', 'String?', 'nil', { en: 'Headline title grouping related fields', ko: '연관된 필드를 묶는 헤드라인 제목' }],
        ['HFieldset.description', 'String?', 'nil', { en: 'Optional callout text below the legend', ko: 'legend 아래에 표시되는 선택적 설명' }],
      ],
      notes: [
        {
          en: 'HFieldset applies .accessibilityElement(children: .contain) so VoiceOver on iOS and macOS groups related fields cleanly without flattening inner inputs.',
          ko: 'HFieldset은 .accessibilityElement(children: .contain)을 적용해 iOS와 macOS VoiceOver에서 내부 입력 요소의 포커스를 유지하면서 논리적으로 묶습니다.',
        },
        {
          en: 'Labels, descriptions, and errors all use .hanaText(...) so they scale smoothly with Dynamic Type across iOS and macOS.',
          ko: '레이블, 설명, 오류 문구 모두 .hanaText(...)를 사용해 iOS와 macOS에서 Dynamic Type 크기 조절에 부드럽게 대응합니다.',
        },
      ],
    },
  },

  'text-field': {
    compose: {
      symbol: 'HTextField',
      module: 'core',
      preview: tr(`var name by remember { mutableStateOf("") }
HTextField(
  value = name,
  onValueChange = { name = it },
  label = "«Name|이름»",
  placeholder = "«Jane Doe|홍길동»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HTextField

var name by remember { mutableStateOf("") }
HTextField(
  value = name,
  onValueChange = { name = it },
  label = "«Name|이름»",
  placeholder = "«Jane Doe|홍길동»",
)`),
      examples: {
        Sizes: tr(`Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
  HTextField(value = "", onValueChange = {}, size = HanaControlSize.Lg, placeholder = "lg 52dp")
  HTextField(value = "", onValueChange = {}, size = HanaControlSize.Md, placeholder = "md 40dp")
  HTextField(value = "", onValueChange = {}, size = HanaControlSize.Sm, placeholder = "sm 32dp")
}`),
        'Without Label': tr(`var filter by remember { mutableStateOf("opus") }
HTextField(
  value = filter,
  onValueChange = { filter = it },
  size = HanaControlSize.Sm,
  placeholder = "«Filter by title, ID, or model|제목, ID, 모델로 필터»",
  leading = { HIcon(HIconName.Search, size = HanaTheme.size.iconSm, tint = HanaTheme.color.iconSecondary) },
  trailing = if (filter.isNotEmpty()) {
    { HIconButton(icon = HIconName.Close, contentDescription = "«Clear|지우기»", size = HanaControlSize.Xs, onClick = { filter = "" }) }
  } else null,
)`),
        Password: tr(`var secret by remember { mutableStateOf("sessionid=abc123") }
var reveal by remember { mutableStateOf(false) }
HTextField(
  value = secret,
  onValueChange = { secret = it },
  label = "«Account cookie|계정 쿠키»",
  visualTransformation = if (reveal) VisualTransformation.None else PasswordVisualTransformation(),
  keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
  trailing = {
    HIconButton(
      icon = if (reveal) HIconName.EyeOff else HIconName.Eye,
      contentDescription = if (reveal) "«Hide|숨기기»" else "«Show|보기»",
      size = HanaControlSize.Xs,
      onClick = { reveal = !reveal },
    )
  },
)`),
        'Suffix and inputMode': tr(`var minutes by remember { mutableStateOf("60") }
HTextField(
  value = minutes,
  onValueChange = { minutes = it.filter(Char::isDigit) },
  label = "«Hot water timer|온수 시간»",
  keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
  trailing = { HText(text = "«min|분»", variant = HTextVariant.Callout, tone = HTextTone.Secondary) },
)`),
        'Leading and Trailing': tr(`var user by remember { mutableStateOf("") }
var repo by remember { mutableStateOf("hana-ui") }
Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
  HTextField(
    value = user,
    onValueChange = { user = it },
    placeholder = "«Username|사용자»",
    leading = { HIcon(HIconName.User, size = HanaTheme.size.iconSm, tint = HanaTheme.color.iconSecondary) },
  )
  HTextField(
    value = repo,
    onValueChange = { repo = it },
    trailing = { HSpinner(size = HSpinnerSize.Sm) },
  )
}`),
        Controlled: tr(`var commit by remember { mutableStateOf("ee2ffad") }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HTextField(
    value = commit,
    onValueChange = { commit = it },
    label = "«Commit|커밋»",
    trailing = if (commit.isNotEmpty()) {
      { HIconButton(icon = HIconName.Close, contentDescription = "«Clear|지우기»", size = HanaControlSize.Xs, onClick = { commit = "" }) }
    } else null,
  )
  HText(text = "\${commit.length} «chars|자»", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
        'Error and Disabled': tr(`Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
  HTextField(value = "abc", onValueChange = {}, label = "«Code|코드»", error = "«Digits only.|숫자만 입력할 수 있습니다.»")
  HTextField(value = "me@example.com", onValueChange = {}, label = "«Account|계정»", enabled = false)
}`),
      },
      props: [
        ['value', 'String', '-', { en: 'Controlled text value', ko: '제어형 입력 문자열' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback fired whenever text changes', ko: '텍스트가 바뀔 때마다 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer HField wrapper', ko: '바깥 HField 래퍼에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional field label rendered by HField', ko: 'HField로 표시되는 선택적 레이블' }],
        ['placeholder', 'String?', 'null', { en: 'Placeholder shown when value is empty', ko: '값이 비어 있을 때 표시되는 플레이스홀더' }],
        ['description', 'String?', 'null', { en: 'Helper text rendered below the input', ko: '입력창 아래 표시되는 보조 설명' }],
        ['error', 'String?', 'null', { en: 'Error message; switches border to danger token when non-blank', ko: '오류 메시지; 비어 있지 않으면 테두리를 danger 토큰으로 변경' }],
        ['required', 'Boolean', 'false', { en: 'Displays required indicator (*) next to label', ko: '레이블 옆 필수 표시(*) 렌더링' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables editing and dims background/opacity when false', ko: 'false면 편집 불가 및 비활성 배경/불투명도 적용' }],
        ['readOnly', 'Boolean', 'false', { en: 'Allows focus and selection without modifying value', ko: '포커스와 텍스트 선택은 허용하되 값 변경을 막음' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Input height scale: Xs, Sm, Md, or Lg', ko: '입력 높이 스케일: Xs, Sm, Md, Lg' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Leading slot inside the field border (icon or prefix)', ko: '테두리 안쪽 앞 슬롯(아이콘 또는 접두어)' }],
        ['trailing', '(@Composable () -> Unit)?', 'null', { en: 'Trailing slot inside the field border (unit, spinner, or clear button)', ko: '테두리 안쪽 뒤 슬롯(단위, 스피너, 지우기 버튼)' }],
        ['visualTransformation', 'VisualTransformation', 'VisualTransformation.None', { en: 'Visual mask such as PasswordVisualTransformation()', ko: 'PasswordVisualTransformation() 같은 시각적 변환' }],
        ['keyboardOptions', 'KeyboardOptions', 'KeyboardOptions.Default', { en: 'Android IME keyboardType, capitalization, and imeAction configuration', ko: 'Android IME keyboardType, 대문자화, imeAction 설정' }],
        ['keyboardActions', 'KeyboardActions', 'KeyboardActions.Default', { en: 'IME action callbacks (onDone, onNext, onSearch)', ko: 'IME 액션 콜백(onDone, onNext, onSearch)' }],
      ],
      notes: [
        {
          en: 'Configure keyboardOptions (KeyboardType.Email, Number, Password, ImeAction.Next/Done) and keyboardActions to match Android soft-keyboard ergonomics and focus traversal.',
          ko: 'Android 소프트 키보드 경험과 포커스 이동을 최적화하려면 keyboardOptions(KeyboardType, ImeAction)와 keyboardActions를 함께 지정합니다.',
        },
        {
          en: 'Focus changes thicken the border from border.thin to border.thick with HanaTheme.color.focusRing, keeping hardware-keyboard and TalkBack focus unmistakable.',
          ko: '포커스를 받으면 테두리가 border.thin에서 border.thick(focusRing)으로 강조되어 물리 키보드와 TalkBack 탐색 시 현재 위치가 분명합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTextField',
      module: 'core',
      preview: tr(`@State private var name = ""

HTextField(value: $name, label: "«Name|이름»", placeholder: "«Jane Doe|홍길동»")`),
      usage: tr(`import SwiftUI
import HanaUICore

struct ProfileInput: View {
  @State private var name = ""

  var body: some View {
    HTextField(
      value: $name,
      label: "«Name|이름»",
      placeholder: "«Jane Doe|홍길동»",
      clearable: true
    )
  }
}`),
      examples: {
        Sizes: tr(`VStack(spacing: 12) {
  HTextField(value: .constant(""), placeholder: "lg 52pt", size: .lg)
  HTextField(value: .constant(""), placeholder: "md 40pt", size: .md)
  HTextField(value: .constant(""), placeholder: "sm 32pt", size: .sm)
}`),
        'Without Label': tr(`@State private var filter = "opus"

HTextField(
  value: $filter,
  placeholder: "«Filter by title, ID, or model|제목, ID, 모델로 필터»",
  size: .sm,
  leadingIcon: .search,
  clearable: true
)`),
        Password: tr(`@State private var secret = "sessionid=abc123"

HTextField(
  value: $secret,
  label: "«Account cookie|계정 쿠키»",
  secure: true
)`),
        'Suffix and inputMode': tr(`@State private var minutes = "60"

HTextField(
  value: $minutes,
  label: "«Hot water timer (min)|온수 시간 (분)»",
  placeholder: "60"
)
#if os(iOS)
.keyboardType(.numberPad)
#endif`),
        'Leading and Trailing': tr(`@State private var user = ""
@State private var email = "hana@example.com"

VStack(spacing: 12) {
  HTextField(value: $user, placeholder: "«Username|사용자»", leadingIcon: .user)
  HTextField(value: $email, placeholder: "«Email|이메일»", leadingIcon: .mail, trailingIcon: .checkCircle)
}`),
        Controlled: tr(`@State private var commit = "ee2ffad"

VStack(alignment: .leading, spacing: 8) {
  HTextField(value: $commit, label: "«Commit|커밋»", clearable: true)
  HText("\\(commit.count) «chars|자»", style: .caption, tone: .secondary)
}`),
        'Error and Disabled': tr(`VStack(spacing: 16) {
  HTextField(value: .constant("abc"), label: "«Code|코드»", error: "«Digits only.|숫자만 입력할 수 있습니다.»")
  HTextField(value: .constant("me@example.com"), label: "«Account|계정»", disabled: true)
}`),
      },
      props: [
        ['value', 'Binding<String>', '-', { en: 'Two-way string binding for the text input', ko: '입력 문자열의 양방향 바인딩' }],
        ['label', 'String?', 'nil', { en: 'Optional field label wrapped via HField', ko: 'HField로 감싸는 선택적 필드 레이블' }],
        ['placeholder', 'String', '""', { en: 'Prompt text shown when empty', ko: '비어 있을 때 표시되는 플레이스홀더' }],
        ['description', 'String?', 'nil', { en: 'Helper caption rendered below the input', ko: '입력창 아래 보조 설명 캡션' }],
        ['error', 'String?', 'nil', { en: 'Error message that highlights the border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale (.sm default on macOS, .md default on iOS)', ko: '컨트롤 높이 스케일(macOS 기본 .sm, iOS 기본 .md)' }],
        ['shape', 'HShape', '.default', { en: 'Corner geometry: .default or .pill', ko: '모서리 모양: .default 또는 .pill' }],
        ['leadingIcon', 'HIconName?', 'nil', { en: 'Optional icon displayed before the text field', ko: '입력창 앞쪽에 표시되는 선택적 아이콘' }],
        ['trailingIcon', 'HIconName?', 'nil', { en: 'Optional trailing icon (hidden when secure is true)', ko: '입력창 뒤쪽에 표시되는 아이콘(secure가 true면 눈 아이콘으로 대체)' }],
        ['secure', 'Bool', 'false', { en: 'Uses SwiftUI SecureField with a built-in eye reveal toggle button', ko: 'SwiftUI SecureField와 비밀번호 보기 토글 버튼을 자동 제공' }],
        ['clearable', 'Bool', 'false', { en: 'Shows a clear button when value is non-empty and enabled', ko: '값이 있고 활성 상태일 때 지우기 버튼 표시' }],
        ['disabled', 'Bool', 'false', { en: 'Disables editing and dims opacity to 0.5', ko: '편집 비활성화 및 불투명도 0.5 적용' }],
        ['required', 'Bool', 'false', { en: 'Marks label as required with an asterisk (*)', ko: '레이블 옆에 필수 별표(*) 표시' }],
        ['onSubmit', '(() -> Void)?', 'nil', { en: 'Callback triggered when user presses Return/Submit', ko: 'Return/Submit 키 입력 시 실행되는 콜백' }],
      ],
      notes: [
        {
          en: 'On iOS, chain standard SwiftUI modifiers like .keyboardType(.emailAddress), .textContentType(.oneTimeCode), or .submitLabel(.done) directly on HTextField.',
          ko: 'iOS에서는 HTextField에 .keyboardType(), .textContentType(), .submitLabel() 같은 표준 SwiftUI 수정자를 바로 체이닝할 수 있습니다.',
        },
        {
          en: 'macOS defaults to .sm (32pt) height with crisp Hana focusRing border styling via @FocusState and supports Tab/Shift-Tab focus ring traversal.',
          ko: 'macOS에서는 @FocusState 기반 focusRing 테두리와 기본 .sm(32pt) 밀도를 적용하며 Tab/Shift-Tab 포커스 이동을 지원합니다.',
        },
        {
          en: 'Built-in Clear and Show/Hide Password buttons carry dedicated VoiceOver labels ("Clear", "Show password", "Hide password").',
          ko: '내장된 지우기 및 비밀번호 보기/숨기기 버튼에 전용 VoiceOver 레이블이 기본 연결되어 있습니다.',
        },
      ],
    },
  },

  textarea: {
    compose: {
      symbol: 'HTextarea',
      module: 'core',
      preview: tr(`var bio by remember { mutableStateOf("") }
HTextarea(
  value = bio,
  onValueChange = { bio = it },
  label = "«Notes|메모»",
  placeholder = "«Write release highlights...|릴리스 핵심 내용을 적어주세요...»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HTextarea

var notes by remember { mutableStateOf("") }
HTextarea(
  value = notes,
  onValueChange = { notes = it },
  label = "«Notes|메모»",
  placeholder = "«Write details...|세부 내용을 입력하세요...»",
  maxLength = 280,
)`),
      examples: {
        'Auto Height': tr(`var summary by remember { mutableStateOf("") }
HTextarea(
  value = summary,
  onValueChange = { summary = it },
  label = "«Summary|요약»",
  placeholder = "«Grows from 3 up to 8 lines|3줄에서 최대 8줄까지 자동으로 늘어납니다»",
  minLines = 3,
  maxLines = 8,
)`),
        Controlled: tr(`var comment by remember { mutableStateOf("Checked deploy logs.") }
HTextarea(
  value = comment,
  onValueChange = { comment = it },
  label = "«Review comment|리뷰 코멘트»",
  description = "«Markdown is supported.|마크다운을 지원합니다.»",
  maxLength = 200,
)`),
        'Fixed Height': tr(`var prompt by remember { mutableStateOf("") }
HTextarea(
  value = prompt,
  onValueChange = { prompt = it },
  label = "«System prompt|시스템 프롬프트»",
  minLines = 5,
  maxLines = 5,
)`),
      },
      props: [
        ['value', 'String', '-', { en: 'Controlled multi-line text value', ko: '제어형 여러 줄 텍스트 값' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback invoked when text changes (enforces maxLength cap if set)', ko: '텍스트 변경 콜백(maxLength 설정 시 상한 이내만 전달)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer HField wrapper', ko: '바깥 HField에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String?', 'null', { en: 'Placeholder text displayed when value is empty', ko: '값이 비어 있을 때 표시되는 플레이스홀더' }],
        ['description', 'String?', 'null', { en: 'Helper description below the input box', ko: '입력 상자 아래 보조 설명' }],
        ['error', 'String?', 'null', { en: 'Validation error message; highlights border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['required', 'Boolean', 'false', { en: 'Appends required asterisk (*) next to label', ko: '레이블 옆 필수 별표(*) 표시' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables editing and dims surface when false', ko: 'false면 편집 비활성화 및 비활성 배경 적용' }],
        ['readOnly', 'Boolean', 'false', { en: 'Permits selection and scrolling without editing', ko: '편집은 막고 텍스트 선택과 스크롤만 허용' }],
        ['minLines', 'Int', '3', { en: 'Minimum visible line count', ko: '최소 표시 줄 수' }],
        ['maxLines', 'Int', '8', { en: 'Maximum visible lines before internal vertical scrolling', ko: '내부 스크롤이 시작되기 전 최대 표시 줄 수' }],
        ['maxLength', 'Int?', 'null', { en: 'Optional character cap; displays live tabular counter in the label row', ko: '선택적 글자 수 제한; 레이블 행 오른쪽에 고정폭 카운터를 표시' }],
      ],
      notes: [
        {
          en: 'When maxLength is set, HTextarea blocks input beyond the limit and renders a tabular-numeral counter (e.g. 42/200) in HField trailing slot.',
          ko: 'maxLength를 지정하면 제한을 넘는 입력을 막고 HField 우측 슬롯에 고정폭 숫자 카운터(예: 42/200)를 자동 표시합니다.',
        },
        {
          en: 'Multi-line Android IME enters newlines on Return automatically; place primary form submit buttons outside the textarea rather than hijacking Return.',
          ko: 'Android 여러 줄 IME에서는 Return 키가 줄바꿈으로 동작하므로 제출 버튼은 Textarea 밖에 별도로 배치합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTextarea',
      module: 'core',
      preview: tr(`@State private var notes = ""

HTextarea(
  value: $notes,
  label: "«Notes|메모»",
  placeholder: "«Write release highlights...|릴리스 핵심 내용을 적어주세요...»"
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct NoteEditor: View {
  @State private var notes = ""

  var body: some View {
    HTextarea(
      value: $notes,
      label: "«Notes|메모»",
      placeholder: "«Write details...|세부 내용을 입력하세요...»",
      maxLength: 280
    )
  }
}`),
      examples: {
        'Auto Height': tr(`@State private var summary = ""

HTextarea(
  value: $summary,
  label: "«Summary|요약»",
  placeholder: "«Starts at 96pt minHeight and scrolls when content grows|기본 96pt 높이로 시작하며 내용이 늘어나면 스크롤됩니다»",
  minHeight: 96
)`),
        Controlled: tr(`@State private var comment = "Checked deploy logs."

HTextarea(
  value: $comment,
  label: "«Review comment|리뷰 코멘트»",
  description: "«Markdown is supported.|마크다운을 지원합니다.»",
  maxLength: 200
)`),
        'Fixed Height': tr(`@State private var prompt = ""

HTextarea(
  value: $prompt,
  label: "«System prompt|시스템 프롬프트»",
  minHeight: 160
)`),
      },
      props: [
        ['value', 'Binding<String>', '-', { en: 'Two-way binding for multi-line text content', ko: '여러 줄 텍스트의 양방향 바인딩' }],
        ['label', 'String?', 'nil', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '""', { en: 'Overlay placeholder hidden once text is non-empty', ko: '텍스트가 비어 있을 때 표시되는 오버레이 플레이스홀더' }],
        ['description', 'String?', 'nil', { en: 'Secondary helper caption below the editor', ko: '에디터 아래 표시되는 보조 설명' }],
        ['error', 'String?', 'nil', { en: 'Error caption highlighting the editor border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['minHeight', 'CGFloat', '96', { en: 'Minimum editor height in points', ko: '에디터의 최소 높이(pt)' }],
        ['maxLength', 'Int?', 'nil', { en: 'Optional character cap; truncates overflow and shows a tabular counter below the editor', ko: '선택적 글자 수 제한; 초과 입력을 자르고 하단에 고정폭 카운터 표시' }],
        ['disabled', 'Bool', 'false', { en: 'Disables editing and reduces opacity to 0.5', ko: '편집 비활성화 및 불투명도 0.5 적용' }],
        ['required', 'Bool', 'false', { en: 'Shows required asterisk (*) next to label', ko: '레이블 옆 필수 별표(*) 표시' }],
      ],
      notes: [
        {
          en: 'HTextarea hides SwiftUI TextEditor default system background via .scrollContentBackground(.hidden) so light and dark theme surfaces stay consistent on both iOS 17+ and macOS 14+.',
          ko: '.scrollContentBackground(.hidden)으로 SwiftUI TextEditor 기본 배경을 제거해 iOS 17+와 macOS 14+ 라이트/다크 테마에서 일관된 표면을 유지합니다.',
        },
        {
          en: 'On iOS, pair with .scrollDismissesKeyboard(.interactively) on the enclosing ScrollView so users can swipe down to dismiss the keyboard naturally.',
          ko: 'iOS에서는 감싸는 ScrollView에 .scrollDismissesKeyboard(.interactively)를 붙여 아래로 스와이프해 키보드를 자연스럽게 닫을 수 있게 합니다.',
        },
        {
          en: 'On macOS, @FocusState drives the focusRing border and supports native Undo/Redo and text services.',
          ko: 'macOS에서는 @FocusState로 focusRing 테두리를 표시하며 네이티브 실행 취소/다시 실행과 텍스트 서비스를 지원합니다.',
        },
      ],
    },
  },

  'search-field': {
    compose: {
      symbol: 'HSearchField',
      module: 'core',
      preview: tr(`var query by remember { mutableStateOf("") }
HSearchField(
  value = query,
  onValueChange = { query = it },
  placeholder = "«Search components...|컴포넌트 검색...»",
  onSearch = { runSearch(it) },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSearchField

var query by remember { mutableStateOf("") }
HSearchField(
  value = query,
  onValueChange = { query = it },
  placeholder = "«Search|검색»",
  onSearch = { submitQuery(it) },
)`),
      examples: {
        'Sizes and Shape': tr(`var q by remember { mutableStateOf("") }
Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
  HSearchField(value = q, onValueChange = { q = it }, size = HanaControlSize.Sm, placeholder = "«Small search|작은 검색창»")
  HSearchField(value = q, onValueChange = { q = it }, size = HanaControlSize.Md, placeholder = "«Medium search|중간 검색창»")
  HSearchField(value = q, onValueChange = { q = it }, size = HanaControlSize.Lg, placeholder = "«Large search|큰 검색창»")
}`),
        'Submit and Clear': tr(`var query by remember { mutableStateOf("button") }
var submitted by remember { mutableStateOf("") }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HSearchField(
    value = query,
    onValueChange = { query = it },
    placeholder = "«Type and press Search|입력 후 검색 키»",
    onSearch = { submitted = it },
  )
  if (submitted.isNotEmpty()) {
    HText(text = "«Searched|검색됨»: $submitted", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
  }
}`),
        Trailing: tr(`var query by remember { mutableStateOf("hana") }
var isFetching by remember { mutableStateOf(true) }
HSearchField(
  value = query,
  onValueChange = { query = it },
  loading = isFetching,
  placeholder = "«Searching index...|인덱스 검색 중...»",
)`),
        Chips: tr(`var query by remember { mutableStateOf("") }
var filters by remember { mutableStateOf(setOf("open")) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HSearchField(value = query, onValueChange = { query = it }, placeholder = "«Search issues|이슈 검색»")
  HChipGroup(
    items = listOf(
      HChipGroupItem("open", "«Open|열림»"),
      HChipGroupItem("assigned", "«Assigned|담당»"),
      HChipGroupItem("bug", "«Bug|버그»"),
    ),
    value = filters,
    onValueChange = { filters = it },
  )
}`),
      },
      props: [
        ['value', 'String', '-', { en: 'Current search query string', ko: '현재 검색어 문자열' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback fired as the user types or taps the clear button', ko: '입력하거나 지우기 버튼을 눌렀을 때 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the underlying HTextField', ko: '내부 HTextField에 적용되는 Modifier' }],
        ['placeholder', 'String', '"Search"', { en: 'Placeholder hint shown when query is empty', ko: '검색어가 비어 있을 때 표시되는 힌트' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Control height scale', ko: '컨트롤 높이 스케일' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables typing and hides the clear button when false', ko: 'false면 입력 비활성화 및 지우기 버튼 숨김' }],
        ['loading', 'Boolean', 'false', { en: 'Swaps the leading Search icon for an HSpinner while fetching', ko: '로딩 중 앞쪽 Search 아이콘을 HSpinner로 교체' }],
        ['onSearch', '((String) -> Unit)?', 'null', { en: 'Callback invoked when the Android IME Search action is triggered', ko: 'Android IME 검색(Search) 키를 눌렀을 때 실행되는 콜백' }],
      ],
      notes: [
        {
          en: 'Sets KeyboardOptions(imeAction = ImeAction.Search) automatically so the Android soft keyboard displays the magnifying-glass Search key.',
          ko: 'KeyboardOptions(imeAction = ImeAction.Search)를 자동 설정해 Android 소프트 키보드에 돋보기 검색 키가 표시됩니다.',
        },
        {
          en: 'The trailing clear button appears only when value is non-empty and enabled, with contentDescription = "Clear search" for TalkBack.',
          ko: '오른쪽 지우기 버튼은 값이 있고 활성 상태일 때만 나타나며 TalkBack용 "Clear search" 설명을 제공합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSearchField',
      module: 'core',
      preview: tr(`@State private var query = ""

HSearchField(value: $query, placeholder: "«Search components...|컴포넌트 검색...»") {
  runSearch(query)
}`),
      usage: tr(`import SwiftUI
import HanaUICore

struct SearchBar: View {
  @State private var query = ""

  var body: some View {
    HSearchField(
      value: $query,
      placeholder: "«Search|검색»",
      shortcut: "⌘K"
    ) {
      submitQuery(query)
    }
  }
}`),
      examples: {
        'Sizes and Shape': tr(`@State private var q = ""

VStack(spacing: 10) {
  HSearchField(value: $q, placeholder: "«Pill (default)|캡슐형 (기본)»", size: .md, shape: .pill)
  HSearchField(value: $q, placeholder: "«Rounded rectangle|둥근 사각형»", size: .md, shape: .default)
  HSearchField(value: $q, placeholder: "«Small|작게»", size: .sm)
}`),
        'Submit and Clear': tr(`@State private var query = "button"
@State private var submitted = ""

VStack(alignment: .leading, spacing: 8) {
  HSearchField(value: $query, placeholder: "«Type and press Return|입력 후 Return»") {
    submitted = query
  }
  if !submitted.isEmpty {
    HText("«Searched|검색됨»: \\(submitted)", style: .caption, tone: .secondary)
  }
}`),
        Trailing: tr(`@State private var query = ""

VStack(spacing: 10) {
  HSearchField(value: $query, placeholder: "«Quick find|빠른 찾기»", shortcut: "⌘F")
  HSearchField(value: .constant("hana"), placeholder: "«Searching...|검색 중...»", loading: true)
}`),
        Chips: tr(`@State private var query = ""
@State private var filters: Set<String> = ["open"]

VStack(alignment: .leading, spacing: 8) {
  HSearchField(value: $query, placeholder: "«Search issues|이슈 검색»")
  HChipGroup(
    options: [
      HChipOption(value: "open", label: "«Open|열림»"),
      HChipOption(value: "assigned", label: "«Assigned|담당»"),
      HChipOption(value: "bug", label: "«Bug|버그»"),
    ],
    selection: $filters
  )
}`),
      },
      props: [
        ['value', 'Binding<String>', '-', { en: 'Two-way binding for the search query string', ko: '검색어 문자열의 양방향 바인딩' }],
        ['placeholder', 'String', '"Search"', { en: 'Placeholder text shown when empty', ko: '비어 있을 때 표시되는 플레이스홀더' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale (.sm default on macOS, .md default on iOS)', ko: '컨트롤 높이 스케일(macOS 기본 .sm, iOS 기본 .md)' }],
        ['shape', 'HShape', '.pill', { en: 'Corner geometry: defaults to .pill; pass .default for rounded rectangle', ko: '모서리 모양: 기본값 .pill, 둥근 사각형은 .default' }],
        ['shortcut', 'String?', 'nil', { en: 'Optional HKbd keycap hint shown on the trailing side while value is empty', ko: '값이 비어 있을 때 오른쪽에 표시되는 HKbd 단축키 힌트' }],
        ['loading', 'Bool', 'false', { en: 'Replaces the leading magnifying glass with HSpinner while fetching', ko: '로딩 중 앞쪽 돋보기 아이콘을 HSpinner로 대체' }],
        ['disabled', 'Bool', 'false', { en: 'Disables interaction and reduces opacity to 0.5', ko: '상호작용 비활성화 및 불투명도 0.5 적용' }],
        ['onSubmit', '(() -> Void)?', 'nil', { en: 'Callback triggered when user submits with Return/Search key', ko: 'Return/검색 키 제출 시 실행되는 콜백' }],
      ],
      notes: [
        {
          en: 'On iOS, attach .submitLabel(.search) to show the blue Search key on the software keyboard; the built-in clear button announces "Clear search" to VoiceOver.',
          ko: 'iOS에서는 .submitLabel(.search)를 붙여 소프트웨어 키보드에 검색 키를 표시할 수 있으며, 지우기 버튼은 VoiceOver에 "Clear search"로 안내됩니다.',
        },
        {
          en: 'On macOS, pass shortcut (such as "⌘K" or "/") to hint keyboard focus while the field is empty; the hint automatically swaps to a clear button as soon as the user types.',
          ko: 'macOS에서는 shortcut(예: "⌘K", "/")으로 단축키 힌트를 표시할 수 있으며, 텍스트 입력을 시작하면 지우기 버튼으로 자동 전환됩니다.',
        },
      ],
    },
  },

  'number-field': {
    compose: {
      symbol: 'HNumberField',
      module: 'core',
      preview: tr(`var retries by remember { mutableStateOf(3.0) }
HNumberField(
  value = retries,
  onValueChange = { retries = it },
  label = "«Max retries|최대 재시도»",
  min = 0.0,
  max = 10.0,
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HNumberField

var temp by remember { mutableStateOf(22.5) }
HNumberField(
  value = temp,
  onValueChange = { temp = it },
  label = "«Target temperature|목표 온도»",
  min = 16.0,
  max = 30.0,
  step = 0.5,
  formatValue = { "%.1f".format(it) },
  unit = "°C",
)`),
      examples: {
        Stepper: tr(`var workers by remember { mutableStateOf(4.0) }
HNumberField(
  value = workers,
  onValueChange = { workers = it },
  label = "«Concurrency|동시 작업 수»",
  min = 1.0,
  max = 16.0,
  step = 1.0,
)`),
        Plain: tr(`// For numeric-only input without stepper buttons, use HTextField with KeyboardType.Number
var port by remember { mutableStateOf("8080") }
HTextField(
  value = port,
  onValueChange = { port = it.filter(Char::isDigit) },
  label = "«Port|포트»",
  keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
)`),
        Controlled: tr(`var ratio by remember { mutableStateOf(0.5) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HNumberField(
    value = ratio,
    onValueChange = { ratio = it },
    label = "«Temperature|온도 계수»",
    min = 0.0,
    max = 2.0,
    step = 0.1,
    formatValue = { "%.1f".format(it) },
  )
  HText(text = "«Current|현재값»: \${"%.1f".format(ratio)}", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
        'Error and Disabled': tr(`Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
  HNumberField(value = 120.0, onValueChange = {}, label = "«Limit|한도»", max = 100.0, error = "«Must be 100 or less.|100 이하로 입력하세요.»")
  HNumberField(value = 5.0, onValueChange = {}, label = "«Locked quota|고정 할당량»", enabled = false)
}`),
      },
      props: [
        ['value', 'Double', '-', { en: 'Current numeric value', ko: '현재 숫자 값' }],
        ['onValueChange', '(Double) -> Unit', '-', { en: 'Callback invoked with the clamped Double value on step or direct edit', ko: '증감 버튼이나 직접 입력 시 범위 내로 보정된 Double 값을 전달하는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer HField wrapper', ko: '바깥 HField에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['description', 'String?', 'null', { en: 'Helper text rendered below the stepper', ko: '스테퍼 아래 보조 설명' }],
        ['error', 'String?', 'null', { en: 'Error message; highlights the border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['min', 'Double?', 'null', { en: 'Minimum bound; disables Decrement button when reached', ko: '하한값; 도달 시 감소 버튼 비활성화' }],
        ['max', 'Double?', 'null', { en: 'Maximum bound; disables Increment button when reached', ko: '상한값; 도달 시 증가 버튼 비활성화' }],
        ['step', 'Double', '1.0', { en: 'Increment/decrement delta used by stepNumberValue()', ko: 'stepNumberValue()가 사용하는 증감 단위' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables both stepper buttons and text editing when false', ko: 'false면 증감 버튼과 텍스트 입력 모두 비활성화' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Control height scale', ko: '컨트롤 높이 스케일' }],
        ['formatValue', '(Double) -> String', 'integer or toString()', { en: 'Formatter converting Double to displayed numeric string (keep units in the unit slot so direct typing stays parseable)', ko: 'Double을 표시 숫자 문자열로 바꾸는 포매터(직접 입력 파싱을 위해 단위는 unit 슬롯에 지정)' }],
        ['unit', 'String?', 'null', { en: 'Optional trailing unit label rendered beside the numeric input (e.g. "°C", "ms", "%")', ko: '숫자 입력 오른쪽에 표시되는 선택적 단위 레이블(예: "°C", "ms", "%")' }],
        ['onValueCommitted', '((Double) -> Unit)?', 'null', { en: 'Optional callback fired on step tap, IME Done, or focus loss after clamping', ko: '증감 버튼 탭, IME Done 또는 포커스 해제 시 범위 보정 후 호출되는 콜백' }],
      ],
      notes: [
        {
          en: 'Uses KeyboardType.Decimal and tabular numerals (fontFeatureSettings = "tnum") so Android opens the numeric keypad and digits never jitter horizontally while stepping.',
          ko: 'KeyboardType.Decimal과 고정폭 숫자(tnum)를 적용해 Android 숫자 키패드가 열리고 증감 시 숫자가 좌우로 흔들리지 않습니다.',
        },
        {
          en: 'The minus and plus buttons carry explicit TalkBack contentDescription ("Decrement" and "Increment") and automatically disable at min/max bounds.',
          ko: '감소/증가 버튼에 TalkBack용 "Decrement", "Increment" 설명이 설정되며 min/max 경계에 닿으면 자동 비활성화됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HNumberField',
      module: 'core',
      preview: tr(`@State private var retries = 3.0

HNumberField(
  value: $retries,
  label: "«Max retries|최대 재시도»",
  in: 0...10
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct ThermostatControl: View {
  @State private var temp = 22.5

  var body: some View {
    HNumberField(
      value: $temp,
      label: "«Target temperature|목표 온도»",
      in: 16...30,
      step: 0.5,
      fractionDigits: 1,
      unit: "°C"
    )
  }
}`),
      examples: {
        Stepper: tr(`@State private var workers = 4.0

HNumberField(
  value: $workers,
  label: "«Concurrency|동시 작업 수»",
  in: 1...16,
  step: 1
)`),
        Plain: tr(`// For numeric-only entry without stepper buttons, use HTextField
@State private var port = "8080"

HTextField(value: $port, label: "«Port|포트»")
#if os(iOS)
.keyboardType(.numberPad)
#endif`),
        Controlled: tr(`@State private var ratio = 0.5

VStack(alignment: .leading, spacing: 8) {
  HNumberField(
    value: $ratio,
    label: "«Temperature|온도 계수»",
    in: 0...2,
    step: 0.1,
    fractionDigits: 1
  )
  HText("«Current|현재값»: \\(String(format: "%.1f", ratio))", style: .caption, tone: .secondary)
}`),
        'Error and Disabled': tr(`VStack(spacing: 12) {
  HNumberField(value: .constant(120), label: "«Limit|한도»", error: "«Must be 100 or less.|100 이하로 입력하세요.»", in: 0...100)
  HNumberField(value: .constant(5), label: "«Locked quota|고정 할당량»", disabled: true)
}`),
      },
      props: [
        ['value', 'Binding<Double>', '-', { en: 'Two-way Double binding', ko: 'Double 값의 양방향 바인딩' }],
        ['label', 'String?', 'nil', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['description', 'String?', 'nil', { en: 'Helper caption below the control', ko: '컨트롤 아래 보조 설명' }],
        ['error', 'String?', 'nil', { en: 'Validation error message rendered by HField', ko: 'HField로 표시되는 오류 메시지' }],
        ['in range', 'ClosedRange<Double>?', 'nil', { en: 'Optional closed min...max range used to clamp edits and disable boundary buttons', ko: '입력값을 제한하고 경계 버튼을 비활성화하는 선택적 min...max 범위' }],
        ['step', 'Double', '1', { en: 'Increment/decrement amount (clamped to >= 0.0001)', ko: '증감 단위(최소 0.0001)' }],
        ['fractionDigits', 'Int', '0', { en: 'Number of decimal places formatted in the input', ko: '표시할 소수점 자릿수' }],
        ['unit', 'String?', 'nil', { en: 'Optional trailing unit label (e.g. "°C", "ms", "%")', ko: '입력값 옆에 표시되는 단위 텍스트(예: "°C", "ms", "%")' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale (.sm default on macOS, .md default on iOS)', ko: '컨트롤 높이 스케일(macOS 기본 .sm, iOS 기본 .md)' }],
        ['disabled', 'Bool', 'false', { en: 'Disables stepper buttons and text field when true', ko: 'true면 버튼과 입력창 모두 비활성화' }],
      ],
      notes: [
        {
          en: 'Direct text edits commit and clamp automatically on Return (.onSubmit) or focus loss, while stepper buttons fire HanaHaptics.selection() on iOS.',
          ko: '직접 입력한 숫자는 Return(.onSubmit) 또는 포커스 해제 시 자동으로 범위 보정되며, iOS에서 증감 버튼은 HanaHaptics.selection() 햅틱을 발생시킵니다.',
        },
        {
          en: 'Uses tabular numerals (.hanaText(..., tabular: true)) and explicit VoiceOver labels ("Decrease" and "Increase") on both iOS and macOS.',
          ko: 'iOS와 macOS 모두 고정폭 숫자(tabular: true)와 VoiceOver용 "Decrease", "Increase" 레이블을 기본 제공합니다.',
        },
      ],
    },
  },

  'tag-input': {
    compose: {
      symbol: 'HTagInput',
      module: 'core',
      preview: tr(`var tags by remember { mutableStateOf(listOf("android", "compose")) }
HTagInput(
  value = tags,
  onValueChange = { tags = it },
  label = "«Topics|주제»",
  placeholder = "«Add topic...|주제 추가...»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HTagInput

var tags by remember { mutableStateOf(listOf("release", "mobile")) }
HTagInput(
  value = tags,
  onValueChange = { tags = it },
  label = "«Labels|라벨»",
  description = "«Separate tags with comma or Done key.|쉼표나 완료 키로 태그를 추가합니다.»",
  maxTags = 5,
)`),
      examples: {
        Controlled: tr(`var tags by remember { mutableStateOf(listOf("hana", "tokens")) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HTagInput(value = tags, onValueChange = { tags = it }, label = "«Keywords|키워드»")
  HText(text = "\${tags.size} «tags|개 태그»", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
        Max: tr(`var tags by remember { mutableStateOf(listOf("ios", "macos", "android")) }
HTagInput(
  value = tags,
  onValueChange = { tags = it },
  label = "«Platforms (max 3)|플랫폼 (최대 3개)»",
  maxTags = 3,
  description = "«Input hides once the limit is reached.|최대 개수에 도달하면 입력창이 숨겨집니다.»",
)`),
        Invalid: tr(`var tags by remember { mutableStateOf(emptyList<String>()) }
HTagInput(
  value = tags,
  onValueChange = { tags = it },
  label = "«Required tags|필수 태그»",
  error = "«Add at least one tag.|태그를 1개 이상 추가하세요.»",
)`),
        'Small And Disabled': tr(`HTagInput(
  value = listOf("readonly", "archived"),
  onValueChange = {},
  label = "«Locked labels|잠긴 라벨»",
  enabled = false,
)`),
      },
      props: [
        ['value', 'List<String>', '-', { en: 'Ordered list of committed tag strings', ko: '등록된 태그 문자열 목록' }],
        ['onValueChange', '(List<String>) -> Unit', '-', { en: 'Callback invoked when tags are added or removed', ko: '태그 추가 또는 삭제 시 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer HField wrapper', ko: '바깥 HField에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '"Add tag"', { en: 'Hint displayed in the inline draft input', ko: '인라인 입력창에 표시되는 힌트' }],
        ['description', 'String?', 'null', { en: 'Helper text below the FlowRow box', ko: '입력 상자 아래 보조 설명' }],
        ['error', 'String?', 'null', { en: 'Error text; highlights the container border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 텍스트' }],
        ['maxTags', 'Int?', 'null', { en: 'Maximum tag count; hides inline input once value.size >= maxTags', ko: '최대 태그 개수; 도달 시 인라인 입력창을 숨김' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables adding/removing tags and dims opacity to 0.5 when false', ko: 'false면 태그 추가/삭제 비활성화 및 불투명도 0.5 적용' }],
      ],
      notes: [
        {
          en: 'Typing a comma (","), newline, or pressing the Android IME Done key commits the trimmed tag via addTagValue() while automatically ignoring blanks and duplicates.',
          ko: '쉼표(","), 줄바꿈 또는 Android IME 완료(Done) 키를 누르면 addTagValue()로 공백과 중복을 제거해 태그를 확정합니다.',
        },
        {
          en: 'Tags wrap inside a Compose FlowRow and render as removable HTag chips with accessible remove controls.',
          ko: '태그는 FlowRow 안에서 자동 줄바꿈되며 삭제 버튼이 포함된 HTag 칩으로 렌더링됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTagInput',
      module: 'core',
      preview: tr(`@State private var tags = ["swiftui", "macos"]

HTagInput(
  tags: $tags,
  label: "«Topics|주제»",
  placeholder: "«Add topic...|주제 추가...»"
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct LabelPicker: View {
  @State private var tags = ["release", "apple"]

  var body: some View {
    HTagInput(
      tags: $tags,
      label: "«Labels|라벨»",
      description: "«Press comma or Return to add a tag.|쉼표나 Return 키로 태그를 추가합니다.»",
      maxTags: 5,
      leadingIcon: .tag
    )
  }
}`),
      examples: {
        Controlled: tr(`@State private var tags = ["hana", "tokens"]

VStack(alignment: .leading, spacing: 8) {
  HTagInput(tags: $tags, label: "«Keywords|키워드»")
  HText("\\(tags.count) «tags|개 태그»", style: .caption, tone: .secondary)
}`),
        Max: tr(`@State private var tags = ["ios", "macos", "ipados"]

HTagInput(
  tags: $tags,
  label: "«Platforms (max 3)|플랫폼 (최대 3개)»",
  description: "«Input hides once the limit is reached.|최대 개수에 도달하면 입력창이 숨겨집니다.»",
  maxTags: 3
)`),
        Invalid: tr(`@State private var tags: [String] = []

HTagInput(
  tags: $tags,
  label: "«Required tags|필수 태그»",
  error: "«Add at least one tag.|태그를 1개 이상 추가하세요.»"
)`),
        'Small And Disabled': tr(`HTagInput(
  tags: .constant(["readonly", "archived"]),
  label: "«Locked labels|잠긴 라벨»",
  disabled: true
)`),
      },
      props: [
        ['tags', 'Binding<[String]>', '-', { en: 'Two-way array binding of tag strings', ko: '태그 문자열 배열의 양방향 바인딩' }],
        ['label', 'String?', 'nil', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '"Add tag..."', { en: 'Prompt shown while tags is empty', ko: 'tags가 비어 있을 때 표시되는 플레이스홀더' }],
        ['description', 'String?', 'nil', { en: 'Helper caption below the field', ko: '필드 아래 보조 설명' }],
        ['error', 'String?', 'nil', { en: 'Validation error message highlighting the border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['maxTags', 'Int?', 'nil', { en: 'Maximum allowed tags; hides the text input at capacity', ko: '최대 허용 태그 수; 도달 시 텍스트 입력 숨김' }],
        ['allowDuplicates', 'Bool', 'false', { en: 'Permits duplicate tag values when true', ko: 'true면 중복 태그 추가를 허용' }],
        ['delimiters', 'Set<Character>', '[","]', { en: 'Characters that split and commit tags on input (supports pasted comma lists)', ko: '입력 또는 붙여넣기 시 태그를 분리하고 확정하는 구분자 집합' }],
        ['leadingIcon', 'HIconName?', 'nil', { en: 'Optional leading icon aligned to the top-leading corner', ko: '좌상단에 정렬되는 선택적 앞 아이콘' }],
        ['disabled', 'Bool', 'false', { en: 'Disables adding or removing tags and dims opacity to 0.5', ko: '태그 추가/삭제 비활성화 및 불투명도 0.5 적용' }],
      ],
      notes: [
        {
          en: 'Pasting a delimiter-separated string (such as "ios, macos, visionos") splits and appends all valid tokens in one step while respecting maxTags and allowDuplicates.',
          ko: '구분자가 포함된 문자열(예: "ios, macos, visionos")을 붙여넣으면 maxTags와 allowDuplicates 규칙을 지키며 한 번에 여러 태그로 분리 추가됩니다.',
        },
        {
          en: 'Uses HFlowLayout for responsive wrapping and @FocusState focusRing styling on both iOS and macOS.',
          ko: 'iOS와 macOS 모두에서 HFlowLayout 줄바꿈과 @FocusState 기반 focusRing 테두리를 지원합니다.',
        },
      ],
    },
  },

  select: {
    compose: {
      symbol: 'HSelect',
      module: 'core',
      preview: tr(`var region by remember { mutableStateOf<String?>("ap-northeast-2") }
HSelect(
  options = listOf(
    HSelectOption("ap-northeast-2", "«Seoul|서울»", description = "ap-northeast-2"),
    HSelectOption("us-east-1", "«Virginia|버지니아»", description = "us-east-1"),
    HSelectOption("eu-central-1", "«Frankfurt|프랑크푸르트»", description = "eu-central-1"),
  ),
  value = region,
  onValueChange = { region = it },
  label = "«Region|리전»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSelect
import com.dokdo2013.hana.ui.core.HSelectOption

var role by remember { mutableStateOf<String?>("editor") }
HSelect(
  options = listOf(
    HSelectOption("admin", "«Admin|관리자»"),
    HSelectOption("editor", "«Editor|편집자»"),
    HSelectOption("viewer", "«Viewer|뷰어»"),
  ),
  value = role,
  onValueChange = { role = it },
  label = "«Role|역할»",
)`),
      examples: {
        Controlled: tr(`var model by remember { mutableStateOf<String?>("opus") }
var open by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HSelect(
    options = listOf(
      HSelectOption("opus", "Claude Opus"),
      HSelectOption("sonnet", "Claude Sonnet"),
      HSelectOption("gemini", "Gemini Pro"),
    ),
    value = model,
    onValueChange = { model = it },
    label = "«Default model|기본 모델»",
    open = open,
    onOpenChange = { open = it },
  )
  HButton(text = "«Open picker|선택창 열기»", size = HanaControlSize.Sm, variant = HButtonVariant.Outline, onClick = { open = true })
}`),
        Groups: tr(`var tz by remember { mutableStateOf<String?>("Asia/Seoul") }
HSelect(
  options = listOf(
    HSelectOption("Asia/Seoul", "«Seoul (KST)|서울 (KST)»", description = "UTC+09:00", group = "Asia", icon = HIconName.Globe),
    HSelectOption("Asia/Tokyo", "«Tokyo (JST)|도쿄 (JST)»", description = "UTC+09:00", group = "Asia", icon = HIconName.Globe),
    HSelectOption("America/New_York", "«New York (EST)|뉴욕 (EST)»", description = "UTC-05:00", group = "America", icon = HIconName.Globe),
  ),
  value = tz,
  onValueChange = { tz = it },
  label = "«Timezone|시간대»",
)`),
        'Sizes and Width': tr(`var v by remember { mutableStateOf<String?>("md") }
val opts = listOf(HSelectOption("sm", "Small"), HSelectOption("md", "Medium"), HSelectOption("lg", "Large"))
Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
  HSelect(options = opts, value = v, onValueChange = { v = it }, size = HanaControlSize.Sm)
  HSelect(options = opts, value = v, onValueChange = { v = it }, size = HanaControlSize.Md)
  HSelect(options = opts, value = v, onValueChange = { v = it }, size = HanaControlSize.Lg)
}`),
        'Value Not In List': tr(`// When value does not match any option, placeholder is shown until the user selects a valid option
var env by remember { mutableStateOf<String?>("legacy-staging") }
HSelect(
  options = listOf(
    HSelectOption("prod", "Production"),
    HSelectOption("staging", "Staging"),
  ),
  value = env,
  onValueChange = { env = it },
  label = "«Environment|환경»",
  placeholder = "«Select environment|환경 선택»",
)`),
        'Error and Disabled': tr(`val opts = listOf(HSelectOption("a", "«Option A|옵션 A»"), HSelectOption("b", "«Option B|옵션 B»", enabled = false))
Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
  HSelect(options = opts, value = null, onValueChange = {}, label = "«Category|카테고리»", error = "«Please choose a category.|카테고리를 선택하세요.»")
  HSelect(options = opts, value = "a", onValueChange = {}, label = "«Locked plan|고정 요금제»", enabled = false)
}`),
      },
      props: [
        ['options', 'List<HSelectOption>', '-', { en: 'List of options (value, label, optional description, group, icon, enabled)', ko: '선택지 목록(value, label, 선택적 description, group, icon, enabled)' }],
        ['value', 'String?', '-', { en: 'Currently selected option value, or null for placeholder', ko: '현재 선택된 옵션 value(null이면 placeholder 표시)' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback invoked with the chosen option value (auto-closes popup)', ko: '옵션 선택 시 호출되는 콜백(팝업 자동 닫힘)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer HField wrapper', ko: '바깥 HField에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '"Select"', { en: 'Placeholder shown when value is null or unmatched', ko: '값이 없거나 목록에 없을 때 표시되는 힌트' }],
        ['description', 'String?', 'null', { en: 'Helper text below the trigger', ko: '트리거 아래 보조 설명' }],
        ['error', 'String?', 'null', { en: 'Error text highlighting the trigger border in danger color', ko: '트리거 테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables opening the menu when false', ko: 'false면 메뉴 열기 비활성화' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Trigger control height scale', ko: '트리거 컨트롤 높이 스케일' }],
        ['open', 'Boolean?', 'null', { en: 'Optional controlled open state (uncontrolled when null)', ko: '선택적 제어형 열림 상태(null이면 내부 상태 사용)' }],
        ['onOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Notified when the popup opens or dismisses', ko: '팝업 열림/닫힘 시 호출되는 콜백' }],
      ],
      notes: [
        {
          en: 'The trigger exposes Role.DropdownList for TalkBack and opens a focusable Compose Popup (PopupProperties(focusable = true)) so Android Back press dismisses the menu cleanly.',
          ko: '트리거에 TalkBack용 Role.DropdownList가 지정되며 포커스 가능한 Compose Popup으로 열려 Android 뒤로가기 키로 메뉴를 자연스럽게 닫을 수 있습니다.',
        },
        {
          en: 'Disabled options render at 0.45 opacity and ignore taps while keeping the dropdown open.',
          ko: '비활성 옵션은 불투명도 0.45로 표시되며 탭해도 팝업이 닫히지 않습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSelect',
      module: 'core',
      preview: tr(`@State private var region: String? = "ap-northeast-2"

HSelect(
  options: [
    HSelectOption(value: "ap-northeast-2", label: "«Seoul|서울»", description: "ap-northeast-2"),
    HSelectOption(value: "us-east-1", label: "«Virginia|버지니아»", description: "us-east-1"),
    HSelectOption(value: "eu-central-1", label: "«Frankfurt|프랑크푸르트»", description: "eu-central-1"),
  ],
  selection: $region,
  label: "«Region|리전»"
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct RolePicker: View {
  @State private var role: String? = "editor"

  var body: some View {
    HSelect(
      options: [
        HSelectOption(value: "admin", label: "«Admin|관리자»"),
        HSelectOption(value: "editor", label: "«Editor|편집자»"),
        HSelectOption(value: "viewer", label: "«Viewer|뷰어»"),
      ],
      selection: $role,
      label: "«Role|역할»"
    )
  }
}`),
      examples: {
        Controlled: tr(`@State private var model: String? = "opus"

VStack(alignment: .leading, spacing: 8) {
  HSelect(
    options: [
      HSelectOption(value: "opus", label: "Claude Opus", trailing: "1M"),
      HSelectOption(value: "sonnet", label: "Claude Sonnet", trailing: "200K"),
      HSelectOption(value: "gemini", label: "Gemini Pro", trailing: "1M"),
    ],
    selection: $model,
    label: "«Default model|기본 모델»"
  )
  HText("«Selected|선택값»: \\(model ?? "none")", style: .caption, tone: .secondary)
}`),
        Groups: tr(`@State private var tz: String? = "Asia/Seoul"

HSelect(
  options: [
    HSelectOption(value: "Asia/Seoul", label: "«Seoul|서울»", description: "Asia", trailing: "UTC+9", icon: .globe, group: "Asia"),
    HSelectOption(value: "Asia/Tokyo", label: "«Tokyo|도쿄»", description: "Asia", trailing: "UTC+9", icon: .globe, group: "Asia"),
    HSelectOption(value: "America/New_York", label: "«New York|뉴욕»", description: "America", trailing: "UTC-5", icon: .globe, group: "America"),
  ],
  selection: $tz,
  label: "«Timezone|시간대»"
)`),
        'Sizes and Width': tr(`@State private var v: String? = "md"
let opts = [
  HSelectOption(value: "sm", label: "Small"),
  HSelectOption(value: "md", label: "Medium"),
  HSelectOption(value: "lg", label: "Large"),
]

VStack(spacing: 10) {
  HSelect(options: opts, selection: $v, size: .sm)
  HSelect(options: opts, selection: $v, size: .md)
  HSelect(options: opts, selection: $v, size: .lg)
}`),
        'Value Not In List': tr(`@State private var env: String? = "legacy-staging"

HSelect(
  options: [
    HSelectOption(value: "prod", label: "Production"),
    HSelectOption(value: "staging", label: "Staging"),
  ],
  selection: $env,
  label: "«Environment|환경»",
  placeholder: "«Select environment...|환경 선택...»"
)`),
        'Error and Disabled': tr(`let opts = [
  HSelectOption(value: "a", label: "«Option A|옵션 A»"),
  HSelectOption(value: "b", label: "«Option B|옵션 B»", disabled: true),
]

VStack(spacing: 12) {
  HSelect(options: opts, selection: .constant(nil), label: "«Category|카테고리»", error: "«Please choose a category.|카테고리를 선택하세요.»")
  HSelect(options: opts, selection: .constant("a"), label: "«Locked plan|고정 요금제»", disabled: true)
}`),
      },
      props: [
        ['options', '[HSelectOption<Value>]', '-', { en: 'Generic Hashable options supporting label, description, trailing, icon, group, and disabled', ko: 'label, description, trailing, icon, group, disabled를 지원하는 제네릭 Hashable 옵션 배열' }],
        ['selection', 'Binding<Value?>', '-', { en: 'Optional two-way selection binding', ko: '선택적 값의 양방향 바인딩' }],
        ['label', 'String?', 'nil', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '"Select..."', { en: 'Placeholder displayed when selection is nil or unmatched', ko: '선택값이 없거나 목록에 없을 때 표시되는 문구' }],
        ['description', 'String?', 'nil', { en: 'Helper caption below the trigger', ko: '트리거 아래 보조 설명' }],
        ['error', 'String?', 'nil', { en: 'Validation error highlighting the border in danger color', ko: '테두리를 danger 색으로 강조하는 오류 메시지' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale (.sm on macOS, .md on iOS)', ko: '컨트롤 높이 스케일(macOS 기본 .sm, iOS 기본 .md)' }],
        ['disabled', 'Bool', 'false', { en: 'Disables trigger interaction and dims opacity to 0.5', ko: '트리거 비활성화 및 불투명도 0.5 적용' }],
      ],
      notes: [
        {
          en: 'Presents options via SwiftUI .popover(isPresented:) so macOS and iPadOS display an anchored floating popover while compact iOS automatically adapts into a native sheet presentation.',
          ko: 'SwiftUI .popover(isPresented:)를 사용해 macOS와 iPadOS에서는 앵커 팝오버로, 좁은 iOS 화면에서는 시트로 자연스럽게 적응합니다.',
        },
        {
          en: 'Opening the picker and choosing an option both fire HanaHaptics.selection() on iOS; HSelectOption supports rich trailing metadata (e.g. context window or UTC offset) alongside icons.',
          ko: 'iOS에서 메뉴 열기와 항목 선택 시 HanaHaptics.selection() 햅틱이 발생하며, HSelectOption은 아이콘과 오른쪽 trailing 메타텍스트를 함께 지원합니다.',
        },
      ],
    },
  },

  combobox: {
    compose: {
      symbol: 'HCombobox, HAutocomplete',
      module: 'core',
      preview: tr(`var assignee by remember { mutableStateOf<String?>("hana") }
HCombobox(
  options = listOf(
    HSelectOption("hana", "«Hana|하나»", description = "Coordinator"),
    HSelectOption("minsu", "«Minsu|민수»", description = "Android"),
    HSelectOption("jiyoon", "«Jiyoon|지윤»", description = "iOS / macOS"),
  ),
  value = assignee,
  onValueChange = { assignee = it },
  label = "«Assignee|담당자»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HCombobox
import com.dokdo2013.hana.ui.core.HAutocomplete
import com.dokdo2013.hana.ui.core.HSelectOption

var selected by remember { mutableStateOf<String?>(null) }
HCombobox(
  options = options,
  value = selected,
  onValueChange = { selected = it },
  label = "«Repository|저장소»",
  placeholder = "«Search repositories|저장소 검색»",
)`),
      examples: {
        Multiple: tr(`var reviewers by remember { mutableStateOf(setOf("hana", "minsu")) }
HCombobox(
  options = listOf(
    HSelectOption("hana", "«Hana|하나»"),
    HSelectOption("minsu", "«Minsu|민수»"),
    HSelectOption("jiyoon", "«Jiyoon|지윤»"),
    HSelectOption("seojun", "«Seojun|서준»"),
  ),
  values = reviewers,
  onValuesChange = { reviewers = it },
  label = "«Reviewers|리뷰어»",
  placeholder = "«Search teammates|팀원 검색»",
)`),
        'Groups and Highlight': tr(`var city by remember { mutableStateOf<String?>(null) }
HCombobox(
  options = listOf(
    HSelectOption("icn", "«Seoul (ICN)|서울 (ICN)»", description = "Korea", group = "East Asia"),
    HSelectOption("nrt", "«Tokyo (NRT)|도쿄 (NRT)»", description = "Japan", group = "East Asia"),
    HSelectOption("sfo", "«San Francisco (SFO)|샌프란시스코 (SFO)»", description = "USA", group = "North America"),
  ),
  value = city,
  onValueChange = { city = it },
  label = "«Airport|공항»",
  emptyText = "«No matching airports|일치하는 공항이 없습니다»",
)`),
        Async: tr(`// Feed options from ViewModel state and filter locally or server-side
val uiOptions by viewModel.results.collectAsState()
var picked by remember { mutableStateOf<String?>(null) }
HCombobox(
  options = uiOptions,
  value = picked,
  onValueChange = { picked = it },
  label = "«Package|패키지»",
  placeholder = "«Search Maven artifacts|Maven 아티팩트 검색»",
  emptyText = "«No packages found|패키지를 찾지 못했습니다»",
)`),
        Autocomplete: tr(`var query by remember { mutableStateOf("") }
HAutocomplete(
  value = query,
  onValueChange = { query = it },
  suggestions = listOf(
    HSelectOption("btn", "HButton", description = "Actions"),
    HSelectOption("tf", "HTextField", description = "Forms"),
    HSelectOption("dlg", "HDialog", description = "Overlays"),
  ),
  onSelect = { opt -> openDoc(opt.value) },
  label = "«Quick jump|빠른 이동»",
  placeholder = "«Type a component name...|컴포넌트 이름 입력...»",
)`),
      },
      props: [
        ['options', 'List<HSelectOption>', '-', { en: 'Searchable list of HSelectOption items (matched by label, description, and group)', ko: 'label, description, group으로 검색되는 HSelectOption 목록' }],
        ['value / values', 'String? | Set<String>', '-', { en: 'Single-select overload takes value: String?; multi-select overload takes values: Set<String>', ko: '단일 선택 오버로드는 value: String?, 다중 선택 오버로드는 values: Set<String>' }],
        ['onValueChange / onValuesChange', '(String?) -> Unit | (Set<String>) -> Unit', '-', { en: 'Selection callback matching single or multi-select overload', ko: '단일 또는 다중 선택 오버로드에 대응하는 선택 콜백' }],
        ['label', 'String?', 'null', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '"Search or select" / "Search options"', { en: 'Placeholder text inside the embedded HSearchField', ko: '내장 HSearchField의 플레이스홀더' }],
        ['emptyText', 'String', '"No matches"', { en: 'Message shown when filterSelectOptions() returns empty', ko: 'filterSelectOptions() 결과가 없을 때 표시되는 문구' }],
        ['description', 'String?', 'null', { en: 'Helper description below the combobox', ko: '콤보박스 아래 보조 설명' }],
        ['error', 'String?', 'null', { en: 'Validation error message', ko: '유효성 오류 메시지' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables search input and tag removal when false', ko: 'false면 검색 입력과 태그 삭제를 비활성화' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Height scale forwarded to the search input', ko: '검색 입력창에 전달되는 크기 스케일' }],
        ['HAutocomplete.suggestions', 'List<HSelectOption>', '-', { en: 'Free-text suggestion items filtered live as the user types', ko: '자유 입력 중 실시간 필터링되는 추천 항목 목록' }],
        ['HAutocomplete.onSelect', '((HSelectOption) -> Unit)?', 'null', { en: 'Optional callback fired when a suggestion row is tapped', ko: '추천 항목 탭 시 호출되는 선택적 콜백' }],
      ],
      notes: [
        {
          en: 'Multi-select HCombobox renders selected values above the search input as removable HTag chips inside a FlowRow, while single-select clears value to null when the search text is cleared.',
          ko: '다중 선택 HCombobox는 선택된 값을 검색창 위 FlowRow의 삭제 가능한 HTag로 표시하며, 단일 선택에서는 검색어를 지우면 값이 null로 초기화됩니다.',
        },
        {
          en: 'Filtering uses the pure case-insensitive helper filterSelectOptions(options, query) across label, description, and group.',
          ko: '필터링은 label, description, group 전반을 대소문자 구분 없이 검사하는 순수 함수 filterSelectOptions()를 사용합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HCombobox, HAutocomplete',
      module: 'core',
      preview: tr(`@State private var assignee: String? = "hana"

HCombobox(
  options: [
    HSelectOption(value: "hana", label: "«Hana|하나»", description: "Coordinator"),
    HSelectOption(value: "minsu", label: "«Minsu|민수»", description: "Android"),
    HSelectOption(value: "jiyoon", label: "«Jiyoon|지윤»", description: "iOS / macOS"),
  ],
  selection: $assignee,
  label: "«Assignee|담당자»"
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct RepoCombobox: View {
  @State private var selected: String? = nil

  var body: some View {
    HCombobox(
      options: options,
      selection: $selected,
      label: "«Repository|저장소»",
      placeholder: "«Search repositories...|저장소 검색...»"
    )
  }
}`),
      examples: {
        Multiple: tr(`@State private var reviewers: Set<String> = ["hana", "minsu"]

HCombobox(
  options: [
    HSelectOption(value: "hana", label: "«Hana|하나»"),
    HSelectOption(value: "minsu", label: "«Minsu|민수»"),
    HSelectOption(value: "jiyoon", label: "«Jiyoon|지윤»"),
    HSelectOption(value: "seojun", label: "«Seojun|서준»"),
  ],
  selection: $reviewers,
  label: "«Reviewers|리뷰어»",
  placeholder: "«Search teammates...|팀원 검색...»"
)`),
        'Groups and Highlight': tr(`@State private var city: String? = nil

// Matching substrings are automatically highlighted with HHighlight inside the popover
HCombobox(
  options: [
    HSelectOption(value: "icn", label: "«Seoul (ICN)|서울 (ICN)»", description: "Korea", group: "East Asia"),
    HSelectOption(value: "nrt", label: "«Tokyo (NRT)|도쿄 (NRT)»", description: "Japan", group: "East Asia"),
    HSelectOption(value: "sfo", label: "«San Francisco (SFO)|샌프란시스코 (SFO)»", description: "USA", group: "North America"),
  ],
  selection: $city,
  label: "«Airport|공항»",
  emptyText: "«No matching airports|일치하는 공항이 없습니다»"
)`),
        Async: tr(`@State private var selected: String? = nil
@State private var isLoading = true

HCombobox(
  options: remoteOptions,
  selection: $selected,
  label: "«Package|패키지»",
  placeholder: "«Search Swift packages...|Swift 패키지 검색...»",
  loading: isLoading
)`),
        Autocomplete: tr(`@State private var query = ""

HAutocomplete(
  value: $query,
  suggestions: ["HButton", "HTextField", "HDialog", "HCombobox", "HSlider"],
  label: "«Quick jump|빠른 이동»",
  placeholder: "«Type a component name...|컴포넌트 이름 입력...»",
  emptyText: "«No matching components|일치하는 컴포넌트 없음»"
) { selected in
  openDoc(selected)
}`),
      },
      props: [
        ['options', '[HSelectOption<Value>]', '-', { en: 'Generic Hashable option list filtered by label and description', ko: 'label과 description으로 필터링되는 제네릭 Hashable 옵션 배열' }],
        ['selection', 'Binding<Value?> | Binding<Set<Value>>', '-', { en: 'Single-select optional binding or multi-select Set binding', ko: '단일 선택 Optional 바인딩 또는 다중 선택 Set 바인딩' }],
        ['label', 'String?', 'nil', { en: 'Optional field label', ko: '선택적 필드 레이블' }],
        ['placeholder', 'String', '"Search & select..."', { en: 'Trigger placeholder when nothing is selected', ko: '선택된 항목이 없을 때의 트리거 문구' }],
        ['emptyText', 'String', '"No matches"', { en: 'Empty state text shown inside the popover when filter matches nothing', ko: '필터 일치 항목이 없을 때 팝오버에 표시되는 문구' }],
        ['description', 'String?', 'nil', { en: 'Helper caption below the field', ko: '필드 아래 보조 설명' }],
        ['error', 'String?', 'nil', { en: 'Validation error message', ko: '유효성 오류 메시지' }],
        ['loading', 'Bool', 'false', { en: 'Shows HSpinner in both the trigger and the popover search bar', ko: '트리거와 팝오버 검색창 모두에 HSpinner 표시' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale (.sm on macOS, .md on iOS)', ko: '컨트롤 높이 스케일(macOS 기본 .sm, iOS 기본 .md)' }],
        ['disabled', 'Bool', 'false', { en: 'Disables interaction and dims opacity to 0.5', ko: '상호작용 비활성화 및 불투명도 0.5 적용' }],
        ['HAutocomplete.suggestions', '[String]', '-', { en: 'String suggestion list capped to 8 visible matches with HHighlight', ko: 'HHighlight로 강조하며 최대 8개까지 표시하는 문자열 추천 목록' }],
        ['HAutocomplete.onSubmit', '((String) -> Void)?', 'nil', { en: 'Callback fired on Return key or suggestion tap', ko: 'Return 키 또는 추천 항목 선택 시 호출되는 콜백' }],
      ],
      notes: [
        {
          en: 'Both HCombobox and HAutocomplete highlight matching query substrings automatically via HHighlight and trigger HanaHaptics.selection() on iOS when picking an item.',
          ko: 'HCombobox와 HAutocomplete 모두 HHighlight로 일치하는 검색어를 자동 강조하며, iOS에서 항목 선택 시 HanaHaptics.selection() 햅틱을 발생시킵니다.',
        },
        {
          en: 'On macOS and iPadOS, HCombobox opens a searchable floating popover (minWidth 260pt) with .sm search input; on compact iOS it adapts to a sheet automatically.',
          ko: 'macOS와 iPadOS에서는 검색창(.sm)을 포함한 플로팅 팝오버(최소 너비 260pt)로 열리고, 좁은 iOS 화면에서는 시트로 자동 적응합니다.',
        },
      ],
    },
  },

  checkbox: {
    compose: {
      symbol: 'HCheckbox, HTriStateCheckbox, HCheckboxGroup',
      module: 'core',
      preview: tr(`var agreed by remember { mutableStateOf(true) }
HCheckbox(
  checked = agreed,
  onCheckedChange = { agreed = it },
  label = "«Receive release alerts|릴리스 알림 받기»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HCheckbox
import com.dokdo2013.hana.ui.core.HTriStateCheckbox
import com.dokdo2013.hana.ui.core.HCheckboxGroup
import com.dokdo2013.hana.ui.core.HCheckboxGroupItem

var checked by remember { mutableStateOf(false) }
HCheckbox(
  checked = checked,
  onCheckedChange = { checked = it },
  label = "«Auto-archive completed tasks|완료된 작업 자동 보관»",
  description = "«Moves finished threads after 7 days.|완료 후 7일이 지나면 스레드를 보관함으로 옮깁니다.»",
)`),
      examples: {
        Description: tr(`var digest by remember { mutableStateOf(true) }
HCheckbox(
  checked = digest,
  onCheckedChange = { digest = it },
  label = "«Daily summary|일간 요약»",
  description = "«Sent at 09:00 KST with open tasks and deploys.|매일 오전 9시에 미완료 작업과 배포 내역을 보냅니다.»",
)`),
        States: tr(`Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
  HCheckbox(checked = false, onCheckedChange = {}, label = "«Unchecked|선택 안 됨»")
  HCheckbox(checked = true, onCheckedChange = {}, label = "«Checked|선택됨»")
  HTriStateCheckbox(state = ToggleableState.Indeterminate, onClick = {}, label = "«Indeterminate|부분 선택»")
  HCheckbox(checked = true, onCheckedChange = {}, enabled = false, label = "«Disabled|비활성»")
}`),
        Controlled: tr(`var enabled by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HCheckbox(checked = enabled, onCheckedChange = { enabled = it }, label = "«Enable webhook|웹훅 사용»")
  HText(text = if (enabled) "«Active|활성»" else "«Inactive|비활성»", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
        CheckboxGroup: tr(`var selected by remember { mutableStateOf(setOf("android")) }
HCheckboxGroup(
  label = "«Target platforms|대상 플랫폼»",
  selectAllLabel = "«Select all|전체 선택»",
  items = listOf(
    HCheckboxGroupItem("android", "Android (Compose)", description = "API 26+"),
    HCheckboxGroupItem("ios", "iOS (SwiftUI)", description = "iOS 17+"),
    HCheckboxGroupItem("macos", "macOS (SwiftUI)", description = "macOS 14+"),
  ),
  value = selected,
  onValueChange = { selected = it },
)`),
        'Horizontal Group': tr(`var days by remember { mutableStateOf(setOf("mon", "wed", "fri")) }
Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
  listOf("mon" to "«Mon|월»", "wed" to "«Wed|수»", "fri" to "«Fri|금»").forEach { (id, text) ->
    HCheckbox(
      checked = id in days,
      onCheckedChange = { checked -> days = if (checked) days + id else days - id },
      label = text,
    )
  }
}`),
      },
      props: [
        ['checked', 'Boolean', '-', { en: 'Controlled checked state (HCheckbox)', ko: '제어형 체크 상태(HCheckbox)' }],
        ['onCheckedChange', '(Boolean) -> Unit', '-', { en: 'Callback with toggled boolean value (HCheckbox)', ko: '전환된 불리언 값을 받는 콜백(HCheckbox)' }],
        ['state', 'ToggleableState', '-', { en: 'On, Off, or Indeterminate state (HTriStateCheckbox)', ko: 'On, Off, Indeterminate 상태(HTriStateCheckbox)' }],
        ['label', 'String?', 'null', { en: 'Primary text label beside the checkbox', ko: '체크박스 옆 기본 레이블' }],
        ['description', 'String?', 'null', { en: 'Optional secondary caption under label', ko: '레이블 아래 표시되는 보조 설명' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables interaction and dims opacity to 0.45 when false', ko: 'false면 비활성화 및 불투명도 0.45 적용' }],
        ['HCheckboxGroup.items', 'List<HCheckboxGroupItem>', '-', { en: 'Group items with value, label, optional description, and enabled flag', ko: 'value, label, 선택적 description, enabled를 가진 그룹 항목 목록' }],
        ['HCheckboxGroup.value', 'Set<String>', '-', { en: 'Selected item values set', ko: '선택된 항목의 value 집합' }],
        ['HCheckboxGroup.onValueChange', '(Set<String>) -> Unit', '-', { en: 'Callback returning the updated selection set', ko: '갱신된 선택 집합을 반환하는 콜백' }],
        ['HCheckboxGroup.selectAllLabel', 'String?', 'null', { en: 'When set, renders a parent HTriStateCheckbox with divider above items', ko: '지정 시 항목 위에 구분선과 함께 전체 선택 HTriStateCheckbox 표시' }],
      ],
      notes: [
        {
          en: 'HTriStateCheckbox and HCheckbox publish Role.Checkbox and ToggleableState (On / Off / Indeterminate) to TalkBack semantics so assistive services announce mixed states accurately.',
          ko: 'HTriStateCheckbox와 HCheckbox는 TalkBack 시맨틱에 Role.Checkbox와 ToggleableState(On/Off/Indeterminate)를 정확히 전달합니다.',
        },
        {
          en: 'HCheckboxGroup computes its parent indeterminate state via checkboxGroupParentState() while ignoring disabled items.',
          ko: 'HCheckboxGroup은 비활성 항목을 제외한 활성 항목 기준으로 checkboxGroupParentState()를 계산해 부모 부분 선택 상태를 자동 동기화합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HCheckbox, HCheckboxGroup',
      module: 'core',
      preview: tr(`@State private var agreed = true

HCheckbox("«Receive release alerts|릴리스 알림 받기»", isChecked: $agreed)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct NotificationPrefs: View {
  @State private var autoArchive = false

  var body: some View {
    HCheckbox(
      "«Auto-archive completed tasks|완료된 작업 자동 보관»",
      isChecked: $autoArchive,
      description: "«Moves finished threads after 7 days.|완료 후 7일이 지나면 스레드를 보관함으로 옮깁니다.»"
    )
  }
}`),
      examples: {
        Description: tr(`@State private var digest = true

HCheckbox(
  "«Daily summary|일간 요약»",
  isChecked: $digest,
  description: "«Sent at 09:00 KST with open tasks and deploys.|매일 오전 9시에 미완료 작업과 배포 내역을 보냅니다.»"
)`),
        States: tr(`VStack(alignment: .leading, spacing: 12) {
  HCheckbox("«Unchecked|선택 안 됨»", isChecked: .constant(false))
  HCheckbox("«Checked|선택됨»", isChecked: .constant(true))
  HCheckbox("«Indeterminate|부분 선택»", isChecked: .constant(false), indeterminate: true)
  HCheckbox("«Disabled|비활성»", isChecked: .constant(true), disabled: true)
}`),
        Controlled: tr(`@State private var enabled = false

VStack(alignment: .leading, spacing: 8) {
  HCheckbox("«Enable webhook|웹훅 사용»", isChecked: $enabled)
  HText(enabled ? "«Active|활성»" : "«Inactive|비활성»", style: .caption, tone: .secondary)
}`),
        CheckboxGroup: tr(`@State private var selected: Set<String> = ["ios"]

HCheckboxGroup(
  label: "«Target platforms|대상 플랫폼»",
  options: [
    HCheckboxOption(value: "android", label: "Android (Compose)", description: "API 26+"),
    HCheckboxOption(value: "ios", label: "iOS (SwiftUI)", description: "iOS 17+"),
    HCheckboxOption(value: "macos", label: "macOS (SwiftUI)", description: "macOS 14+"),
  ],
  selection: $selected,
  selectAllLabel: "«Select all|전체 선택»"
)`),
        'Horizontal Group': tr(`@State private var mon = true
@State private var wed = true
@State private var fri = false

HStack(spacing: 16) {
  HCheckbox("«Mon|월»", isChecked: $mon)
  HCheckbox("«Wed|수»", isChecked: $wed)
  HCheckbox("«Fri|금»", isChecked: $fri)
}`),
      },
      props: [
        ['_ label', 'String?', 'nil', { en: 'Optional positional checkbox title', ko: '위치 인자로 전달하는 선택적 체크박스 레이블' }],
        ['isChecked', 'Binding<Bool>', '-', { en: 'Two-way boolean binding', ko: '체크 상태의 양방향 불리언 바인딩' }],
        ['description', 'String?', 'nil', { en: 'Optional secondary caption beneath label', ko: '레이블 아래 표시되는 보조 설명' }],
        ['indeterminate', 'Bool', 'false', { en: 'Displays a minus icon and VoiceOver "Mixed" value', ko: '빼기 아이콘과 VoiceOver "Mixed" 값을 표시' }],
        ['disabled', 'Bool', 'false', { en: 'Disables interaction and dims opacity to 0.45', ko: '상호작용 비활성화 및 불투명도 0.45 적용' }],
        ['HCheckboxGroup.options', '[HCheckboxOption<Value>]', '-', { en: 'Generic Hashable options with value, label, description, and disabled flag', ko: 'value, label, description, disabled를 가진 제네릭 옵션 배열' }],
        ['HCheckboxGroup.selection', 'Binding<Set<Value>>', '-', { en: 'Two-way Set binding of selected values', ko: '선택된 값 집합의 양방향 바인딩' }],
        ['HCheckboxGroup.selectAllLabel', 'String?', 'nil', { en: 'Adds an indeterminate-aware parent checkbox and divider above options', ko: '옵션 위에 부분 선택을 지원하는 전체 선택 체크박스와 구분선 추가' }],
        ['HCheckboxGroup.error', 'String?', 'nil', { en: 'Validation error message rendered via HField', ko: 'HField로 표시되는 그룹 오류 메시지' }],
      ],
      notes: [
        {
          en: 'Combines checkbox box, label, and description into a single VoiceOver element (.accessibilityElement(children: .combine)) with explicit "Checked", "Unchecked", or "Mixed" accessibilityValue.',
          ko: '체크박스, 레이블, 설명을 하나의 VoiceOver 요소로 묶고 "Checked", "Unchecked", "Mixed" 값을 정확히 제공합니다.',
        },
        {
          en: 'Tapping triggers HanaHaptics.selection() on iOS and honors Reduce Motion; HCheckboxGroup wraps automatically in HField so label, description, and error match all other form controls.',
          ko: 'iOS에서 탭 시 HanaHaptics.selection() 햅틱이 발생하고 동작 줄이기를 준수하며, HCheckboxGroup은 HField를 내장해 다른 폼 컨트롤과 일관된 오류 표시를 제공합니다.',
        },
      ],
    },
  },

  'radio-group': {
    compose: {
      symbol: 'HRadioGroup',
      module: 'core',
      preview: tr(`var density by remember { mutableStateOf("comfortable") }
HRadioGroup(
  label = "«Density|밀도»",
  options = listOf(
    HRadioOption("compact", "«Compact|조밀하게»"),
    HRadioOption("comfortable", "«Comfortable|보통»"),
    HRadioOption("spacious", "«Spacious|여유롭게»"),
  ),
  value = density,
  onValueChange = { density = it },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HRadioGroup
import com.dokdo2013.hana.ui.core.HRadioOption

var plan by remember { mutableStateOf("pro") }
HRadioGroup(
  label = "«Workspace plan|워크스페이스 요금제»",
  options = listOf(
    HRadioOption("free", "«Free|무료»", description = "«Up to 3 projects|최대 3개 프로젝트»"),
    HRadioOption("pro", "«Pro|프로»", description = "«Unlimited projects and priority support|무제한 프로젝트와 우선 지원»"),
  ),
  value = plan,
  onValueChange = { plan = it },
)`),
      examples: {
        Description: tr(`var mode by remember { mutableStateOf("auto") }
HRadioGroup(
  label = "«Deployment mode|배포 방식»",
  options = listOf(
    HRadioOption("auto", "«Automatic|자동»", description = "«Deploys immediately after CI passes.|CI 통과 직후 자동으로 배포합니다.»"),
    HRadioOption("manual", "«Manual|수동»", description = "«Waits for explicit release approval.|직접 릴리스를 실행할 때까지 대기합니다.»"),
    HRadioOption("canary", "«Canary|카나리»", description = "«Rolls out to 10% of traffic first.|트래픽의 10%에만 먼저 배포합니다.»", enabled = false),
  ),
  value = mode,
  onValueChange = { mode = it },
)`),
        Card: tr(`var selected by remember { mutableStateOf("fast") }
val plans = listOf(
  HRadioOption("fast", "«Standard|표준»", description = "«Balanced latency and cost|속도와 비용의 균형»"),
  HRadioOption("deep", "«Deep thinking|심층 추론»", description = "«Longer reasoning for hard tasks|복잡한 작업을 위한 깊은 추론»"),
)
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  plans.forEach { opt ->
    HCard(
      variant = if (selected == opt.value) HCardVariant.Outlined else HCardVariant.Subtle,
      padding = HCardPadding.Sm,
      onClick = { selected = opt.value },
    ) {
      HRadioGroup(options = listOf(opt), value = selected, onValueChange = { selected = it })
    }
  }
}`),
        'Image Choices': tr(`var theme by remember { mutableStateOf("system") }
HField(label = "«Appearance|화면 테마»") {
  Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
    listOf("system" to "«System|시스템»", "light" to "«Light|라이트»", "dark" to "«Dark|다크»").forEach { (id, label) ->
      HCard(
        modifier = Modifier.weight(1f),
        variant = if (theme == id) HCardVariant.Outlined else HCardVariant.Subtle,
        padding = HCardPadding.Sm,
        onClick = { theme = id },
      ) {
        HText(text = label, variant = HTextVariant.Label, tone = if (theme == id) HTextTone.Accent else HTextTone.Primary)
      }
    }
  }
}`),
        Controlled: tr(`var channel by remember { mutableStateOf("stable") }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HRadioGroup(
    label = "«Release channel|릴리스 채널»",
    options = listOf(
      HRadioOption("stable", "«Stable|안정판»"),
      HRadioOption("beta", "«Beta|베타»"),
    ),
    value = channel,
    onValueChange = { channel = it },
  )
  HText(text = "«Selected|선택값»: $channel", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
      },
      props: [
        ['options', 'List<HRadioOption>', '-', { en: 'Exclusive options with value, label, optional description, and enabled flag', ko: 'value, label, 선택적 description, enabled를 가진 단일 선택 옵션 목록' }],
        ['value', 'String?', '-', { en: 'Currently selected option value (nullable when no option is picked yet)', ko: '현재 선택된 옵션 value(미선택 시 null 허용)' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback invoked with the tapped option value', ko: '옵션 탭 시 해당 value를 전달하는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the enclosing Column', ko: '바깥 Column에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional group heading rendered in HTextVariant.Label', ko: 'HTextVariant.Label로 표시되는 선택적 그룹 제목' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables all rows when false (individual rows can also set option.enabled = false)', ko: 'false면 전체 행을 비활성화(개별 행은 option.enabled로 제어)' }],
      ],
      notes: [
        {
          en: 'Each option row uses full-width clickable bounds and Role.RadioButton so TalkBack announces radio semantics and touch targets stay generous across the entire row.',
          ko: '각 옵션 행이 전체 너비 클릭 영역과 Role.RadioButton을 사용해 TalkBack이 라디오 버튼 역할을 안내하고 터치 영역이 넉넉합니다.',
        },
        {
          en: 'Wrap HRadioGroup inside HField when you also need a group-level description or validation error message.',
          ko: '그룹 단위의 보조 설명이나 유효성 오류 메시지가 필요하면 HField로 감싸서 사용합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HRadioGroup',
      module: 'core',
      preview: tr(`@State private var density = "comfortable"

HRadioGroup(
  label: "«Density|밀도»",
  options: [
    HRadioOption(value: "compact", label: "«Compact|조밀하게»"),
    HRadioOption(value: "comfortable", label: "«Comfortable|보통»"),
    HRadioOption(value: "spacious", label: "«Spacious|여유롭게»"),
  ],
  selection: $density
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct PlanPicker: View {
  @State private var plan = "pro"

  var body: some View {
    HRadioGroup(
      label: "«Workspace plan|워크스페이스 요금제»",
      options: [
        HRadioOption(value: "free", label: "«Free|무료»", description: "«Up to 3 projects|최대 3개 프로젝트»"),
        HRadioOption(value: "pro", label: "«Pro|프로»", description: "«Unlimited projects and priority support|무제한 프로젝트와 우선 지원»"),
      ],
      selection: $plan
    )
  }
}`),
      examples: {
        Description: tr(`@State private var mode = "auto"

HRadioGroup(
  label: "«Deployment mode|배포 방식»",
  options: [
    HRadioOption(value: "auto", label: "«Automatic|자동»", description: "«Deploys immediately after CI passes.|CI 통과 직후 자동으로 배포합니다.»"),
    HRadioOption(value: "manual", label: "«Manual|수동»", description: "«Waits for explicit release approval.|직접 릴리스를 실행할 때까지 대기합니다.»"),
    HRadioOption(value: "canary", label: "«Canary|카나리»", description: "«Rolls out to 10% of traffic first.|트래픽의 10%에만 먼저 배포합니다.»", disabled: true),
  ],
  selection: $mode
)`),
        Card: tr(`@State private var selected = "fast"

VStack(spacing: 8) {
  ForEach([
    HRadioOption(value: "fast", label: "«Standard|표준»", description: "«Balanced latency and cost|속도와 비용의 균형»"),
    HRadioOption(value: "deep", label: "«Deep thinking|심층 추론»", description: "«Longer reasoning for hard tasks|복잡한 작업을 위한 깊은 추론»"),
  ]) { opt in
    HCard(variant: selected == opt.value ? .outlined : .subtle, padding: .sm, onTap: { selected = opt.value }) {
      HRadioGroup(options: [opt], selection: $selected)
    }
  }
}`),
        'Image Choices': tr(`@State private var theme = "system"

HField(label: "«Appearance|화면 테마»") {
  HStack(spacing: 12) {
    ForEach(["system", "light", "dark"], id: \\.self) { id in
      HCard(variant: theme == id ? .outlined : .subtle, padding: .sm, onTap: { theme = id }) {
        HText(id.capitalized, style: .label, tone: theme == id ? .accent : .primary)
      }
    }
  }
}`),
        Controlled: tr(`@State private var channel = "stable"

VStack(alignment: .leading, spacing: 8) {
  HRadioGroup(
    label: "«Release channel|릴리스 채널»",
    options: [
      HRadioOption(value: "stable", label: "«Stable|안정판»"),
      HRadioOption(value: "beta", label: "«Beta|베타»"),
    ],
    selection: $channel
  )
  HText("«Selected|선택값»: \\(channel)", style: .caption, tone: .secondary)
}`),
      },
      props: [
        ['label', 'String?', 'nil', { en: 'Optional group label rendered through HField', ko: 'HField로 표시되는 선택적 그룹 레이블' }],
        ['description', 'String?', 'nil', { en: 'Optional helper caption below the radio group', ko: '라디오 그룹 아래 보조 설명' }],
        ['error', 'String?', 'nil', { en: 'Optional validation error caption', ko: '선택적 유효성 오류 메시지' }],
        ['options', '[HRadioOption<Value>]', '-', { en: 'Generic Hashable options with value, label, optional description, and disabled flag', ko: 'value, label, 선택적 description, disabled를 가진 제네릭 옵션 배열' }],
        ['selection', 'Binding<Value>', '-', { en: 'Two-way binding holding the single selected Value', ko: '선택된 단일 값을 보관하는 양방향 바인딩' }],
      ],
      notes: [
        {
          en: 'Replaces SwiftUI Picker(.radioGroup) across both iOS and macOS with identical Hana radio rings, selection haptics (HanaHaptics.selection()), and Reduce Motion support.',
          ko: 'iOS와 macOS 모두에서 SwiftUI Picker(.radioGroup) 대신 동일한 하나 라디오 링, iOS 선택 햅틱, 동작 줄이기(Reduce Motion)를 제공합니다.',
        },
        {
          en: 'Each option sets .accessibilityAddTraits(isSelected ? [.isButton, .isSelected] : .isButton) and expands its hit area across the entire label and description via .contentShape(Rectangle()).',
          ko: '각 옵션에 .isSelected 접근성 특성을 부여하고 .contentShape(Rectangle())로 레이블과 설명 전체 영역을 터치 및 클릭할 수 있게 합니다.',
        },
      ],
    },
  },

  switch: {
    compose: {
      symbol: 'HSwitch',
      module: 'core',
      preview: tr(`var enabled by remember { mutableStateOf(true) }
HSwitch(
  checked = enabled,
  onCheckedChange = { enabled = it },
  label = "«Auto-sync|자동 동기화»",
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSwitch
import com.dokdo2013.hana.ui.core.HSwitchSize

var darkMode by remember { mutableStateOf(false) }
HSwitch(
  checked = darkMode,
  onCheckedChange = { darkMode = it },
  label = "«High-contrast borders|고대비 테두리»",
  description = "«Increases border visibility on low-brightness screens.|어두운 화면에서 테두리 대비를 높입니다.»",
  size = HSwitchSize.Md,
)`),
      examples: {
        Alone: tr(`var on by remember { mutableStateOf(true) }
Row(horizontalArrangement = Arrangement.spacedBy(16.dp), verticalAlignment = Alignment.CenterVertically) {
  HSwitch(checked = on, onCheckedChange = { on = it }, size = HSwitchSize.Sm)
  HSwitch(checked = on, onCheckedChange = { on = it }, size = HSwitchSize.Md)
  HSwitch(checked = true, onCheckedChange = {}, enabled = false)
}`),
        Rows: tr(`var alerts by remember { mutableStateOf(true) }
var digest by remember { mutableStateOf(false) }
HList {
  HListRow(
    title = "«Push alerts|푸시 알림»",
    description = "«Notify immediately on build failure|빌드 실패 시 즉시 알림»",
    trailing = { HSwitch(checked = alerts, onCheckedChange = { alerts = it }) },
  )
  HDivider(inset = true)
  HListRow(
    title = "«Weekly digest|주간 요약»",
    description = "«Every Monday at 09:00|매주 월요일 오전 9시»",
    trailing = { HSwitch(checked = digest, onCheckedChange = { digest = it }) },
  )
}`),
        Controlled: tr(`var live by remember { mutableStateOf(false) }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HSwitch(
    checked = live,
    onCheckedChange = { live = it },
    label = "«Streaming mode|스트리밍 모드»",
    description = if (live) "«Receiving live tokens.|실시간 토큰을 수신 중입니다.»" else "«Waits for full response.|전체 응답이 끝난 뒤 표시합니다.»",
  )
}`),
      },
      props: [
        ['checked', 'Boolean', '-', { en: 'Current on/off state', ko: '현재 켜짐/꺼짐 상태' }],
        ['onCheckedChange', '(Boolean) -> Unit', '-', { en: 'Callback invoked with the toggled boolean value', ko: '전환된 불리언 값을 전달하는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the enclosing Row', ko: '바깥 Row에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional primary label rendered beside the switch track', ko: '스위치 트랙 옆에 표시되는 선택적 레이블' }],
        ['description', 'String?', 'null', { en: 'Optional secondary caption beneath label', ko: '레이블 아래 표시되는 보조 설명' }],
        ['size', 'HSwitchSize', 'HSwitchSize.Md', { en: 'Track size: HSwitchSize.Sm or HSwitchSize.Md', ko: '트랙 크기: HSwitchSize.Sm 또는 HSwitchSize.Md' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables interaction and dims opacity to 0.45 when false', ko: 'false면 비활성화 및 불투명도 0.45 적용' }],
      ],
      notes: [
        {
          en: 'Exposes Role.Switch and ToggleableState (On / Off) in semantics so TalkBack announces native switch state transitions.',
          ko: '시맨틱에 Role.Switch와 ToggleableState(On/Off)를 설정해 TalkBack이 네이티브 스위치 상태 전환을 정확히 안내합니다.',
        },
        {
          en: 'Thumb slide animation automatically collapses duration to 0ms when Android Remove Animations is enabled via rememberReducedMotion().',
          ko: 'rememberReducedMotion()으로 Android 애니메이션 제거가 켜져 있으면 썸 슬라이드 시간을 0ms로 즉시 전환합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSwitch',
      module: 'core',
      preview: tr(`@State private var enabled = true

HSwitch("«Auto-sync|자동 동기화»", isOn: $enabled)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct ContrastToggle: View {
  @State private var highContrast = false

  var body: some View {
    HSwitch(
      "«High-contrast borders|고대비 테두리»",
      isOn: $highContrast,
      description: "«Increases border visibility on low-brightness screens.|어두운 화면에서 테두리 대비를 높입니다.»"
    )
  }
}`),
      examples: {
        Alone: tr(`@State private var on = true

HStack(spacing: 16) {
  HSwitch(isOn: $on, size: .sm)
  HSwitch(isOn: $on, size: .md)
  HSwitch(isOn: .constant(true), disabled: true)
}`),
        Rows: tr(`@State private var alerts = true
@State private var digest = false

HList {
  HSwitch(
    "«Push alerts|푸시 알림»",
    isOn: $alerts,
    description: "«Notify immediately on build failure|빌드 실패 시 즉시 알림»"
  )
  .padding(.horizontal, 16)
  .padding(.vertical, 12)
  HDivider(inset: 16)
  HSwitch(
    "«Weekly digest|주간 요약»",
    isOn: $digest,
    description: "«Every Monday at 09:00|매주 월요일 오전 9시»"
  )
  .padding(.horizontal, 16)
  .padding(.vertical, 12)
}`),
        Controlled: tr(`@State private var live = false

HSwitch(
  "«Streaming mode|스트리밍 모드»",
  isOn: $live,
  description: live ? "«Receiving live tokens.|실시간 토큰을 수신 중입니다.»" : "«Waits for full response.|전체 응답이 끝난 뒤 표시합니다.»"
)`),
      },
      props: [
        ['_ label', 'String?', 'nil', { en: 'Optional positional switch title (placed on the leading side with trailing switch track)', ko: '선택적 스위치 제목(왼쪽에 레이블, 오른쪽에 스위치 트랙 배치)' }],
        ['isOn', 'Binding<Bool>', '-', { en: 'Two-way boolean binding', ko: '켜짐/꺼짐 상태의 양방향 바인딩' }],
        ['description', 'String?', 'nil', { en: 'Optional secondary description below label', ko: '레이블 아래 표시되는 보조 설명' }],
        ['size', 'HanaControlSize', '.md', { en: 'Track dimensions (.xs/.sm: 36x20pt, .md: 44x24pt, .lg: 52x28pt)', ko: '트랙 크기(.xs/.sm 36x20pt, .md 44x24pt, .lg 52x28pt)' }],
        ['disabled', 'Bool', 'false', { en: 'Disables interaction and reduces opacity to 0.45', ko: '상호작용 비활성화 및 불투명도 0.45 적용' }],
      ],
      notes: [
        {
          en: 'Combines label, description, and track into one VoiceOver element with accessibilityValue("On" / "Off") and fires HanaHaptics.selection() on iOS when toggled.',
          ko: '레이블, 설명, 트랙을 하나의 VoiceOver 요소로 합치고 accessibilityValue("On"/"Off")를 제공하며 iOS에서 전환 시 선택 햅틱을 발생시킵니다.',
        },
        {
          en: 'Uses Spacer between text and switch when label or description is present so settings rows align cleanly on both iOS and macOS.',
          ko: '레이블이나 설명이 있을 때 텍스트와 스위치 사이에 Spacer를 자동 배치해 iOS와 macOS 설정 행에서 깔끔하게 정렬됩니다.',
        },
      ],
    },
  },

  slider: {
    compose: {
      symbol: 'HSlider',
      module: 'core',
      preview: tr(`var volume by remember { mutableStateOf(65f) }
HSlider(
  value = volume,
  onValueChange = { volume = it },
  valueRange = 0f..100f,
  step = 1f,
  label = "«Volume|음량»",
  showValue = true,
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSlider

var brightness by remember { mutableStateOf(0.75f) }
HSlider(
  value = brightness,
  onValueChange = { brightness = it },
  label = "«Brightness|밝기»",
  showValue = true,
)`),
      examples: {
        Marks: tr(`var speed by remember { mutableStateOf(1f) }
HSlider(
  value = speed,
  onValueChange = { speed = it },
  valueRange = 0.5f..2.0f,
  step = 0.25f,
  label = "«Playback speed|재생 속도»",
  showValue = true,
)`),
        'Uneven Stops': tr(`// Map integer stop index to custom uneven values
val stops = listOf(1, 5, 15, 30, 60, 120)
var index by remember { mutableStateOf(2f) }
HSlider(
  value = index,
  onValueChange = { index = it },
  valueRange = 0f..(stops.lastIndex.toFloat()),
  step = 1f,
  label = "«Auto-lock|자동 잠금»: \${stops[index.toInt()]} «min|분»",
)`),
        'Commit on Release': tr(`var temp by remember { mutableStateOf(22f) }
HSlider(
  value = temp,
  onValueChange = { temp = it },
  valueRange = 16f..30f,
  step = 1f,
  label = "«Boiler target|보일러 목표 온도»",
  showValue = true,
)`),
        'Unknown Value': tr(`var calibrated by remember { mutableStateOf(false) }
var level by remember { mutableStateOf(50f) }
HSlider(
  value = level,
  onValueChange = {
    calibrated = true
    level = it
  },
  valueRange = 0f..100f,
  step = 1f,
  label = if (calibrated) "«Level|레벨»" else "«Level (uncalibrated)|레벨 (미설정)»",
  showValue = calibrated,
)`),
        Range: tr(`var priceRange by remember { mutableStateOf(20f..80f) }
Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
  HSlider(
    values = priceRange,
    onValuesChange = { priceRange = it },
    valueRange = 0f..100f,
    step = 5f,
    label = "«Budget range|예산 범위»",
  )
  HText(
    text = "\${priceRange.start.toInt()} - \${priceRange.endInclusive.toInt()}",
    variant = HTextVariant.Caption,
    tone = HTextTone.Secondary,
    tabularNums = true,
  )
}`),
        Media: tr(`var position by remember { mutableStateOf(42f) }
HSlider(
  value = position,
  onValueChange = { position = it },
  valueRange = 0f..180f,
  step = 1f,
  label = "«Timeline (sec)|타임라인 (초)»",
  showValue = true,
)`),
      },
      props: [
        ['value / values', 'Float | ClosedFloatingPointRange<Float>', '-', { en: 'Single-value overload takes value: Float; dual-thumb range overload takes values: ClosedFloatingPointRange<Float>', ko: '단일 오버로드는 value: Float, 범위 오버로드는 values: ClosedFloatingPointRange<Float>' }],
        ['onValueChange / onValuesChange', '(Float) -> Unit | (ClosedFloatingPointRange<Float>) -> Unit', '-', { en: 'Callback invoked during tap or horizontal drag with snapped values', ko: '탭이나 가로 드래그 시 스냅된 값을 전달하는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer Column', ko: '바깥 Column에 적용되는 Modifier' }],
        ['valueRange', 'ClosedFloatingPointRange<Float>', '0f..1f', { en: 'Minimum and maximum bounds for the track', ko: '트랙의 최소/최대 범위' }],
        ['step', 'Float', '0f', { en: 'Optional step increment (0f = continuous, >0f snaps via snapSliderValue())', ko: '선택적 스냅 간격(0f는 연속, 0보다 크면 snapSliderValue()로 스냅)' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables tap and drag gestures and dims opacity to 0.45 when false', ko: 'false면 제스처 비활성화 및 불투명도 0.45 적용' }],
        ['label', 'String?', 'null', { en: 'Optional label displayed above the track', ko: '트랙 위에 표시되는 선택적 레이블' }],
        ['showValue', 'Boolean', 'false', { en: 'Shows current tabular value readout beside label (single overload)', ko: '레이블 옆에 고정폭 현재 값 표시(단일 오버로드 전용)' }],
      ],
      notes: [
        {
          en: 'Both single and range overloads support tap-to-jump and horizontal drag gestures, snapping cleanly via the pure helper snapSliderValue(raw, range, step).',
          ko: '단일 및 범위 오버로드 모두 탭 이동과 가로 드래그를 지원하며 순수 함수 snapSliderValue()로 정밀하게 스냅합니다.',
        },
        {
          en: 'The value readout uses tabularNums = true so rapidly changing numbers never cause horizontal jitter during drag.',
          ko: '값 표시 텍스트에 tabularNums = true를 적용해 드래그 중 숫자가 빠르게 바뀌어도 레이아웃이 흔들리지 않습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSlider',
      module: 'core',
      preview: tr(`@State private var volume = 65.0

HSlider(
  value: $volume,
  in: 0...100,
  step: 1,
  label: "«Volume|음량»",
  valueLabel: "\\(Int(volume))%"
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct VolumeSlider: View {
  @State private var volume = 65.0

  var body: some View {
    HSlider(
      value: $volume,
      in: 0...100,
      step: 1,
      label: "«Volume|음량»",
      valueLabel: "\\(Int(volume))%"
    )
  }
}`),
      examples: {
        Marks: tr(`@State private var speed = 1.0

HSlider(
  value: $speed,
  in: 0.5...2.0,
  step: 0.25,
  label: "«Playback speed|재생 속도»",
  valueLabel: String(format: "%.2fx", speed)
)`),
        'Uneven Stops': tr(`let stops = [1, 5, 15, 30, 60, 120]
@State private var index = 2.0

HSlider(
  value: $index,
  in: 0...Double(stops.count - 1),
  step: 1,
  label: "«Auto-lock|자동 잠금»",
  valueLabel: "\\(stops[Int(index)]) «min|분»"
)`),
        'Commit on Release': tr(`@State private var temp = 22.0

HSlider(
  value: $temp,
  in: 16...30,
  step: 1,
  label: "«Boiler target|보일러 목표 온도»",
  valueLabel: "\\(Int(temp))°C"
)`),
        'Unknown Value': tr(`@State private var calibrated = false
@State private var level = 50.0

HSlider(
  value: Binding(
    get: { level },
    set: { calibrated = true; level = $0 }
  ),
  in: 0...100,
  step: 1,
  label: "«Level|레벨»",
  valueLabel: calibrated ? "\\(Int(level))%" : "«Unset|미설정»"
)`),
        Range: tr(`@State private var budget = 20.0...80.0

HSlider(
  range: $budget,
  in: 0...100,
  step: 5,
  label: "«Budget range|예산 범위»",
  valueLabel: "\\(Int(budget.lowerBound)) - \\(Int(budget.upperBound))"
)`),
        Media: tr(`@State private var position = 42.0

HSlider(
  value: $position,
  in: 0...180,
  step: 1,
  label: "«Timeline|타임라인»",
  valueLabel: String(format: "%d:%02d", Int(position) / 60, Int(position) % 60)
)`),
      },
      props: [
        ['value / range', 'Binding<Double> | Binding<ClosedRange<Double>>', '-', { en: 'Single-thumb Binding<Double> or dual-thumb Binding<ClosedRange<Double>>', ko: '단일 썸 Binding<Double> 또는 양방향 범위 Binding<ClosedRange<Double>>' }],
        ['in bounds', 'ClosedRange<Double>', '0...100', { en: 'Lower and upper numeric bounds for the slider track', ko: '슬라이더 트랙의 최소...최대 범위' }],
        ['step', 'Double?', 'nil', { en: 'Optional step interval (nil = continuous dragging)', ko: '선택적 스냅 간격(nil이면 연속 드래그)' }],
        ['label', 'String?', 'nil', { en: 'Optional leading header label', ko: '상단 왼쪽 레이블' }],
        ['valueLabel', 'String?', 'nil', { en: 'Optional trailing formatted readout rendered with tabular numerals', ko: '상단 오른쪽에 고정폭 숫자로 표시되는 포맷된 값 레이블' }],
        ['disabled', 'Bool', 'false', { en: 'Disables drag gestures and dims opacity to 0.45', ko: '드래그 비활성화 및 불투명도 0.45 적용' }],
      ],
      notes: [
        {
          en: 'Supports both single-value and dual-thumb range selection with independent low/high DragGestures that prevent thumbs from crossing.',
          ko: '단일 값과 양방향 범위 선택을 모두 지원하며, 두 썸이 서로 교차하지 않도록 독립 드래그 경계를 자동 보정합니다.',
        },
        {
          en: 'Pass valueLabel with your unit or formatting (e.g. "65%", "22°C") to keep Dynamic Type and tabular numerals crisp on iOS and macOS.',
          ko: '단위나 포맷 문자열을 valueLabel로 넘기면 iOS와 macOS에서 Dynamic Type과 고정폭 숫자가 깔끔하게 정렬됩니다.',
        },
      ],
    },
  },

  'segmented-control': {
    compose: {
      symbol: 'HSegmentedControl',
      module: 'core',
      preview: tr(`var view by remember { mutableStateOf("day") }
HSegmentedControl(
  items = listOf(
    HSegmentItem("day", "«Day|일간»"),
    HSegmentItem("week", "«Week|주간»"),
    HSegmentItem("month", "«Month|월간»"),
  ),
  value = view,
  onValueChange = { view = it },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSegmentedControl
import com.dokdo2013.hana.ui.core.HSegmentItem
import com.dokdo2013.hana.ui.icons.HIconName

var mode by remember { mutableStateOf("list") }
HSegmentedControl(
  items = listOf(
    HSegmentItem("list", "«List|목록»", icon = HIconName.ListBullets),
    HSegmentItem("grid", "«Grid|그리드»", icon = HIconName.Grid),
  ),
  value = mode,
  onValueChange = { mode = it },
)`),
      examples: {
        'Full Width': tr(`var tab by remember { mutableStateOf("all") }
HSegmentedControl(
  items = listOf(
    HSegmentItem("all", "«All|전체»"),
    HSegmentItem("active", "«Active|진행 중»"),
    HSegmentItem("done", "«Done|완료»"),
  ),
  value = tab,
  onValueChange = { tab = it },
)`),
        'Icon and Count': tr(`var filter by remember { mutableStateOf("inbox") }
HSegmentedControl(
  items = listOf(
    HSegmentItem("inbox", "«Inbox (4)|받은함 (4)»", icon = HIconName.Inbox),
    HSegmentItem("archive", "«Archive|보관함»", icon = HIconName.Archive),
  ),
  value = filter,
  onValueChange = { filter = it },
)`),
        Small: tr(`var scale by remember { mutableStateOf("1d") }
HSegmentedControl(
  items = listOf(
    HSegmentItem("1d", "1D"),
    HSegmentItem("7d", "7D"),
    HSegmentItem("30d", "30D"),
  ),
  value = scale,
  onValueChange = { scale = it },
  size = HanaControlSize.Sm,
)`),
        Scrollable: tr(`var scope by remember { mutableStateOf("core") }
HSegmentedControl(
  items = listOf(
    HSegmentItem("core", "Core"),
    HSegmentItem("chat", "Chat"),
    HSegmentItem("media", "Media"),
    HSegmentItem("charts", "Charts"),
  ),
  value = scope,
  onValueChange = { scope = it },
  size = HanaControlSize.Sm,
)`),
        Controlled: tr(`var env by remember { mutableStateOf("prod") }
Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
  HSegmentedControl(
    items = listOf(
      HSegmentItem("dev", "Dev"),
      HSegmentItem("staging", "Staging"),
      HSegmentItem("prod", "Prod"),
    ),
    value = env,
    onValueChange = { env = it },
  )
  HText(text = "«Active|활성»: $env", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
}`),
      },
      props: [
        ['items', 'List<HSegmentItem>', '-', { en: 'Segment options with value, label, optional icon, and enabled flag', ko: 'value, label, 선택적 icon, enabled를 가진 세그먼트 항목 목록' }],
        ['value', 'String', '-', { en: 'Currently selected segment value', ko: '현재 선택된 세그먼트 value' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback invoked when an enabled segment is tapped', ko: '활성 세그먼트 탭 시 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer container Row', ko: '바깥 컨테이너 Row에 적용되는 Modifier' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Track height, corner radius, and icon size scale', ko: '트랙 높이, 모서리 반경, 아이콘 크기 스케일' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables all segments and dims opacity to 0.5 when false', ko: 'false면 전체 세그먼트 비활성화 및 불투명도 0.5 적용' }],
      ],
      notes: [
        {
          en: 'Each segment uses Role.Tab for TalkBack and equal Modifier.weight(1f) distribution across the track width with an elevated surface pill (HanaTheme.shadow.sm) behind the active item.',
          ko: '각 세그먼트에 TalkBack용 Role.Tab과 균등 너비(weight(1f))가 적용되며 선택 항목 뒤에 그림자(shadow.sm)가 있는 표면 캡슐을 그립니다.',
        },
        {
          en: 'Keep labels short (1 to 2 words) and limit to 2 to 4 segments on compact mobile widths so text does not clip at maxLines = 1.',
          ko: '좁은 모바일 화면에서 maxLines = 1 잘림을 막으려면 2~4개 이내의 짧은 레이블로 구성합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSegmentedControl',
      module: 'core',
      preview: tr(`@State private var view = "day"

HSegmentedControl(
  options: [
    HSegmentOption(value: "day", label: "«Day|일간»"),
    HSegmentOption(value: "week", label: "«Week|주간»"),
    HSegmentOption(value: "month", label: "«Month|월간»"),
  ],
  selection: $view
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct ViewModeSwitcher: View {
  @State private var mode = "list"

  var body: some View {
    HSegmentedControl(
      options: [
        HSegmentOption(value: "list", label: "«List|목록»", icon: .listBullets),
        HSegmentOption(value: "grid", label: "«Grid|그리드»", icon: .grid),
      ],
      selection: $mode,
      block: true
    )
  }
}`),
      examples: {
        'Full Width': tr(`@State private var tab = "all"

HSegmentedControl(
  options: [
    HSegmentOption(value: "all", label: "«All|전체»"),
    HSegmentOption(value: "active", label: "«Active|진행 중»"),
    HSegmentOption(value: "done", label: "«Done|완료»"),
  ],
  selection: $tab,
  block: true
)`),
        'Icon and Count': tr(`@State private var filter = "inbox"

HSegmentedControl(
  options: [
    HSegmentOption(value: "inbox", label: "«Inbox (4)|받은함 (4)»", icon: .inbox),
    HSegmentOption(value: "archive", label: "«Archive|보관함»", icon: .archive),
  ],
  selection: $filter
)`),
        Small: tr(`@State private var scale = "1d"

HSegmentedControl(
  options: [
    HSegmentOption(value: "1d", label: "1D"),
    HSegmentOption(value: "7d", label: "7D"),
    HSegmentOption(value: "30d", label: "30D"),
  ],
  selection: $scale,
  size: .sm
)`),
        Scrollable: tr(`@State private var scope = "core"

ScrollView(.horizontal, showsIndicators: false) {
  HSegmentedControl(
    options: [
      HSegmentOption(value: "core", label: "Core"),
      HSegmentOption(value: "chat", label: "Chat"),
      HSegmentOption(value: "media", label: "Media"),
      HSegmentOption(value: "charts", label: "Charts"),
    ],
    selection: $scope,
    size: .sm
  )
}`),
        Controlled: tr(`@State private var env = "prod"

VStack(alignment: .leading, spacing: 8) {
  HSegmentedControl(
    options: [
      HSegmentOption(value: "dev", label: "Dev"),
      HSegmentOption(value: "staging", label: "Staging"),
      HSegmentOption(value: "prod", label: "Prod"),
    ],
    selection: $env,
    block: true
  )
  HText("«Active|활성»: \\(env)", style: .caption, tone: .secondary)
}`),
      },
      props: [
        ['options', '[HSegmentOption<Value>]', '-', { en: 'Generic Hashable options with value, label, optional icon, and disabled flag', ko: 'value, label, 선택적 icon, disabled를 가진 제네릭 옵션 배열' }],
        ['selection', 'Binding<Value>', '-', { en: 'Two-way binding holding the active segment value', ko: '활성 세그먼트 값의 양방향 바인딩' }],
        ['size', 'HanaControlSize?', 'nil (platformDefault)', { en: 'Control height scale (.sm on macOS, .md on iOS)', ko: '컨트롤 높이 스케일(macOS 기본 .sm, iOS 기본 .md)' }],
        ['block', 'Bool', 'false', { en: 'Stretches every segment equally across available width when true', ko: 'true면 모든 세그먼트를 가용 너비에 균등 확장' }],
      ],
      notes: [
        {
          en: 'Uses SwiftUI matchedGeometryEffect for a smooth sliding thumb indicator between segments, skipping animation automatically when Reduce Motion is active.',
          ko: 'SwiftUI matchedGeometryEffect로 세그먼트 사이를 부드럽게 이동하는 인디케이터를 그리며, 동작 줄이기(Reduce Motion) 시 애니메이션을 생략합니다.',
        },
        {
          en: 'Fires HanaHaptics.selection() on iOS when switching segments and reports .isSelected to VoiceOver; macOS defaults to compact .sm height.',
          ko: 'iOS에서 전환 시 선택 햅틱과 VoiceOver .isSelected 특성을 제공하며, macOS에서는 컴팩트한 .sm 높이가 기본 적용됩니다.',
        },
      ],
    },
  },

  chip: {
    compose: {
      symbol: 'HChip, HChipGroup',
      module: 'core',
      preview: tr(`var selected by remember { mutableStateOf(setOf("android", "compose")) }
HChipGroup(
  items = listOf(
    HChipGroupItem("android", "Android"),
    HChipGroupItem("compose", "Compose"),
    HChipGroupItem("swiftui", "SwiftUI"),
  ),
  value = selected,
  onValueChange = { selected = it },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HChip
import com.dokdo2013.hana.ui.core.HChipGroup
import com.dokdo2013.hana.ui.core.HChipGroupItem
import com.dokdo2013.hana.ui.core.HChipVariant
import com.dokdo2013.hana.ui.icons.HIconName

var filters by remember { mutableStateOf(setOf("open")) }
HChipGroup(
  items = listOf(
    HChipGroupItem("open", "«Open|열림»"),
    HChipGroupItem("mine", "«Assigned to me|내 담당»"),
    HChipGroupItem("urgent", "«Urgent|긴급»"),
  ),
  value = filters,
  onValueChange = { filters = it },
  multiple = true,
)`),
      examples: {
        'Filter Group': tr(`var category by remember { mutableStateOf(setOf("all")) }
HChipGroup(
  items = listOf(
    HChipGroupItem("all", "«All|전체»"),
    HChipGroupItem("actions", "«Actions|동작»"),
    HChipGroupItem("forms", "«Forms|입력»"),
    HChipGroupItem("overlays", "«Overlays|오버레이»"),
  ),
  value = category,
  onValueChange = { category = it },
  multiple = false,
)`),
        Multiple: tr(`var tags by remember { mutableStateOf(setOf("light", "dark")) }
HChipGroup(
  items = listOf(
    HChipGroupItem("light", "«Light|라이트»", icon = HIconName.Sun),
    HChipGroupItem("dark", "«Dark|다크»", icon = HIconName.Moon),
    HChipGroupItem("hc", "«High contrast|고대비»"),
  ),
  value = tags,
  onValueChange = { tags = it },
  multiple = true,
)`),
        Scroll: tr(`var selected by remember { mutableStateOf("all") }
Row(
  modifier = Modifier.horizontalScroll(rememberScrollState()),
  horizontalArrangement = Arrangement.spacedBy(8.dp),
) {
  listOf("all" to "«All|전체»", "core" to "Core", "chat" to "Chat", "media" to "Media", "charts" to "Charts").forEach { (id, label) ->
    HChip(label = label, selected = selected == id, onClick = { selected = id })
  }
}`),
        'Standalone Filter': tr(`var onlyFailed by remember { mutableStateOf(true) }
HChip(
  label = "«Failed only|실패만 보기»",
  selected = onlyFailed,
  variant = HChipVariant.Filter,
  onClick = { onlyFailed = !onlyFailed },
)`),
        Input: tr(`var recipients by remember { mutableStateOf(listOf("hana@example.com", "minsu@example.com")) }
FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
  recipients.forEach { email ->
    HChip(
      label = email,
      variant = HChipVariant.Input,
      icon = HIconName.User,
      onClick = {},
      onRemove = { recipients = recipients - email },
    )
  }
}`),
        Assist: tr(`Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
  HChip(label = "«Summarize thread|스레드 요약»", variant = HChipVariant.Assist, icon = HIconName.Sparkle, onClick = { summarize() })
  HChip(label = "«Schedule reminder|리마인더 예약»", variant = HChipVariant.Assist, icon = HIconName.Calendar, onClick = { schedule() })
}`),
        'Leading Avatar': tr(`// Pair HChip with icon = HIconName.User or compose an HAvatar beside an assist chip
HChip(
  label = "«Assigned: Hana|담당: 하나»",
  variant = HChipVariant.Input,
  icon = HIconName.UserCircle,
  selected = true,
  onClick = {},
  onRemove = { clearAssignee() },
)`),
      },
      props: [
        ['label', 'String', '-', { en: 'Chip text label', ko: '칩 텍스트 레이블' }],
        ['onClick', '() -> Unit', '-', { en: 'Tap callback invoked when enabled', ko: '활성 상태일 때 탭 시 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the pill Row', ko: '캡슐 Row에 적용되는 Modifier' }],
        ['selected', 'Boolean', 'false', { en: 'Applies accentSubtle background, accent border, and check icon (for Filter variant without icon)', ko: 'accentSubtle 배경, accent 테두리, 체크 아이콘(아이콘 없는 Filter 변형)을 적용' }],
        ['variant', 'HChipVariant', 'HChipVariant.Filter', { en: 'Chip behavior: Filter (checkmark when selected), Input (removable), or Assist', ko: '칩 동작 변형: Filter(선택 시 체크), Input(삭제 가능), Assist' }],
        ['icon', 'HIconName?', 'null', { en: 'Optional leading icon', ko: '선택적 앞쪽 아이콘' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables clicks and dims opacity to 0.45 when false', ko: 'false면 클릭 비활성화 및 불투명도 0.45 적용' }],
        ['onRemove', '(() -> Unit)?', 'null', { en: 'Shows a close button when variant == HChipVariant.Input', ko: 'variant == HChipVariant.Input일 때 닫기 버튼을 표시하는 콜백' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Optional long-press callback with Android LongPress haptic', ko: 'Android LongPress 햅틱이 동반되는 길게 누르기 콜백' }],
        ['HChipGroup.items', 'List<HChipGroupItem>', '-', { en: 'Flow-wrapped chip items with value, label, optional icon, and enabled flag', ko: 'FlowRow로 줄바꿈되는 칩 항목 목록' }],
        ['HChipGroup.multiple', 'Boolean', 'true', { en: 'Allows multi-selection when true or single-select toggle when false', ko: 'true면 다중 선택, false면 단일 선택 토글' }],
      ],
      notes: [
        {
          en: 'HChipGroup lays chips out inside Compose FlowRow with HanaTheme.space.s3 horizontal and vertical gaps; for single-row horizontal scrolling, place HChip items inside a horizontalScroll Row.',
          ko: 'HChipGroup은 Compose FlowRow로 자동 줄바꿈하며, 한 줄 가로 스크롤이 필요하면 horizontalScroll Row 안에 HChip을 배치합니다.',
        },
        {
          en: 'The Input chip remove button announces "Remove <label>" to TalkBack automatically so users know which chip will be dismissed.',
          ko: 'Input 칩의 삭제 버튼은 TalkBack에 "Remove <label>"을 자동 설정해 어떤 항목이 제거되는지 명확히 알려줍니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HChip, HChipGroup',
      module: 'core',
      preview: tr(`@State private var selected: Set<String> = ["ios", "macos"]

HChipGroup(
  options: [
    HChipOption(value: "ios", label: "iOS"),
    HChipOption(value: "macos", label: "macOS"),
    HChipOption(value: "android", label: "Android"),
  ],
  selection: $selected
)`),
      usage: tr(`import SwiftUI
import HanaUICore

struct IssueFilters: View {
  @State private var filters: Set<String> = ["open"]

  var body: some View {
    HChipGroup(
      options: [
        HChipOption(value: "open", label: "«Open|열림»", count: 14),
        HChipOption(value: "mine", label: "«Assigned to me|내 담당»", count: 3),
        HChipOption(value: "urgent", label: "«Urgent|긴급»", icon: .warning),
      ],
      selection: $filters
    )
  }
}`),
      examples: {
        'Filter Group': tr(`@State private var category: String? = "all"

HChipGroup(
  options: [
    HChipOption(value: "all", label: "«All|전체»"),
    HChipOption(value: "actions", label: "«Actions|동작»"),
    HChipOption(value: "forms", label: "«Forms|입력»"),
    HChipOption(value: "overlays", label: "«Overlays|오버레이»"),
  ],
  selection: $category
)`),
        Multiple: tr(`@State private var themes: Set<String> = ["light", "dark"]

HChipGroup(
  options: [
    HChipOption(value: "light", label: "«Light|라이트»", icon: .sun),
    HChipOption(value: "dark", label: "«Dark|다크»", icon: .moon),
    HChipOption(value: "hc", label: "«High contrast|고대비»"),
  ],
  selection: $themes
)`),
        Scroll: tr(`@State private var selected = "all"

ScrollView(.horizontal, showsIndicators: false) {
  HStack(spacing: 8) {
    ForEach(["all", "core", "chat", "media", "charts"], id: \\.self) { id in
      HChip(id.capitalized, selected: selected == id) {
        selected = id
      }
    }
  }
}`),
        'Standalone Filter': tr(`@State private var onlyFailed = true

HChip("«Failed only|실패만 보기»", selected: onlyFailed, icon: .filter, count: 2) {
  onlyFailed.toggle()
}`),
        Input: tr(`@State private var recipients = ["hana@example.com", "minsu@example.com"]

HFlowLayout(spacing: 8, lineSpacing: 8) {
  ForEach(recipients, id: \\.self) { email in
    HChip(email, icon: .user, onRemove: {
      recipients.removeAll { $0 == email }
    })
  }
}`),
        Assist: tr(`HStack(spacing: 8) {
  HChip("«Summarize thread|스레드 요약»", icon: .sparkle) { summarize() }
  HChip("«Schedule reminder|리마인더 예약»", icon: .calendar) { schedule() }
}`),
        'Leading Avatar': tr(`HChip("«Assigned: Hana|담당: 하나»", selected: true, icon: .userCircle, onRemove: {
  clearAssignee()
})`),
      },
      props: [
        ['_ label', 'String', '-', { en: 'Unlabeled positional chip label', ko: '위치 인자로 전달하는 칩 레이블' }],
        ['selected', 'Bool', 'false', { en: 'Switches background to accentSubtle, border to accent, and icon weight to .bold', ko: 'accentSubtle 배경, accent 테두리, .bold 아이콘 굵기를 적용' }],
        ['icon', 'HIconName?', 'nil', { en: 'Optional leading icon', ko: '선택적 앞쪽 아이콘' }],
        ['count', 'Int?', 'nil', { en: 'Optional trailing tabular count badge inside the chip', ko: '칩 안쪽 오른쪽에 고정폭 숫자로 표시되는 개수' }],
        ['size', 'HanaControlSize', '.sm', { en: 'Chip height (.xs 24pt, .sm 30pt, .md 36pt, .lg 42pt)', ko: '칩 높이(.xs 24pt, .sm 30pt, .md 36pt, .lg 42pt)' }],
        ['disabled', 'Bool', 'false', { en: 'Disables interaction and dims opacity to 0.45', ko: '상호작용 비활성화 및 불투명도 0.45 적용' }],
        ['onRemove', '(() -> Void)?', 'nil', { en: 'Adds a trailing remove button with light haptic and VoiceOver "Remove <label>"', ko: '오른쪽 삭제 버튼(iOS 가벼운 햅틱 및 VoiceOver 레이블 포함) 추가' }],
        ['action', '@escaping () -> Void', '{}', { en: 'Tap closure firing HanaHaptics.selection() on iOS', ko: 'iOS 선택 햅틱을 발생시키는 탭 클로저' }],
        ['HChipGroup.options', '[HChipOption<Value>]', '-', { en: 'Generic Hashable options with value, label, optional icon, count, and disabled', ko: 'value, label, 선택적 icon, count, disabled를 가진 제네릭 옵션 배열' }],
        ['HChipGroup.selection', 'Binding<Set<Value>> | Binding<Value?>', '-', { en: 'Set binding enables multi-select; optional Value? binding enables single-select', ko: 'Set 바인딩은 다중 선택, Optional Value? 바인딩은 단일 선택 모드' }],
      ],
      notes: [
        {
          en: 'HChip triggers HanaHaptics.selection() on tap and HanaHaptics.light() on remove on iOS, and exposes [.isButton, .isSelected] to VoiceOver when selected.',
          ko: 'iOS에서 탭 시 선택 햅틱, 삭제 시 가벼운 햅틱을 발생시키며 선택 상태에서 VoiceOver에 [.isButton, .isSelected] 특성을 알립니다.',
        },
        {
          en: 'On macOS, unselected chips highlight smoothly on pointer hover (.onHover) and default to compact .sm (30pt) height.',
          ko: 'macOS에서는 비선택 칩에 포인터 호버 하이라이트가 적용되며 컴팩트한 .sm(30pt) 높이가 기본입니다.',
        },
      ],
    },
  },
};
