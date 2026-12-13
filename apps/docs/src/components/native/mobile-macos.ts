import type { ComponentDoc, ComponentNativeEntry } from '../types';
import { tr } from '../l10n';

export const MOBILE_MACOS_NATIVE: Record<string, ComponentNativeEntry> = {
  'swipe-actions': {
    compose: {
      symbol: 'HSwipeActions, HSwipeAction',
      module: 'core',
      preview: tr(`HSwipeActions(
  leadingAction = HSwipeAction(
    label = "«Pin|고정»",
    icon = HIconName.Star,
    tone = HSwipeActionTone.Primary,
    onAction = { pinItem() },
  ),
  trailingAction = HSwipeAction(
    label = "«Delete|삭제»",
    icon = HIconName.Delete,
    tone = HSwipeActionTone.Destructive,
    dismissOnAction = true,
    onAction = { deleteItem() },
  ),
) {
  HListRow(title = "«Design review|디자인 리뷰»")
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HSwipeAction
import com.dokdo2013.hana.ui.core.HSwipeActionTone
import com.dokdo2013.hana.ui.core.HSwipeActions
import com.dokdo2013.hana.ui.icons.HIconName

HSwipeActions(
  leadingAction = HSwipeAction(
    label = "«Archive|보관»",
    icon = HIconName.Folder,
    tone = HSwipeActionTone.Neutral,
    onAction = { archive() },
  ),
  trailingAction = HSwipeAction(
    label = "«Delete|삭제»",
    icon = HIconName.Delete,
    tone = HSwipeActionTone.Destructive,
    dismissOnAction = true,
    onAction = { remove() },
  ),
) {
  HListRow(title = "«Weekly sync|주간 미팅»")
}`),
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the SwipeToDismissBox container', ko: 'SwipeToDismissBox 컨테이너에 적용되는 Modifier' }],
        ['leadingAction', 'HSwipeAction?', 'null', { en: 'Action revealed when swiping start-to-end', ko: '시작에서 끝 방향으로 밀 때 나타나는 동작' }],
        ['trailingAction', 'HSwipeAction?', 'null', { en: 'Action revealed when swiping end-to-start', ko: '끝에서 시작 방향으로 밀 때 나타나는 동작' }],
        ['gesturesEnabled', 'Boolean', 'true', { en: 'Whether horizontal swipe gestures are active', ko: '가로 스와이프 제스처 활성화 여부' }],
        ['content', '@Composable RowScope.() -> Unit', '-', { en: 'Foreground row content inside SwipeToDismissBox', ko: 'SwipeToDismissBox 내부의 전경 행 콘텐츠' }],
      ],
      notes: [
        { en: 'Wraps Material3 SwipeToDismissBox with Hana colors, haptic LongPress feedback, and TalkBack customActions.', ko: 'Material3 SwipeToDismissBox를 Hana 색상, LongPress 햅틱 피드백, TalkBack customActions와 함께 감쌉니다.' },
        { en: 'When dismissOnAction is false, the row automatically resets back to Settled after invoking onAction.', ko: 'dismissOnAction이 false이면 onAction 호출 후 행이 자동으로 Settled 상태로 복귀합니다.' },
      ],
    },
    swiftui: {
      symbol: 'HSwipeActionItem, View.hanaSwipeActions',
      module: 'core',
      preview: tr(`List {
  Text("«Design review|디자인 리뷰»")
    .hanaSwipeActions(edge: .trailing, allowsFullSwipe: true, actions: [
      HSwipeActionItem(title: "«Delete|삭제»", icon: .delete, tone: .danger, destructive: true) {
        deleteItem()
      },
      HSwipeActionItem(title: "«Pin|고정»", icon: .star, tone: .accent) {
        pinItem()
      },
    ])
}`),
      usage: tr(`import HanaUICore

List(items) { item in
  HListRow(item.title)
    .hanaSwipeActions(edge: .trailing, allowsFullSwipe: false, actions: [
      HSwipeActionItem(title: "«Archive|보관»", icon: .folder, tone: .neutral) {
        archive(item)
      },
      HSwipeActionItem(title: "«Delete|삭제»", icon: .delete, destructive: true) {
        delete(item)
      },
    ])
}`),
      props: [
        ['edge', 'HorizontalEdge', '.trailing', { en: 'Edge from which swipe actions are revealed (.leading or .trailing)', ko: '스와이프 동작이 나타나는 가장자리 (.leading 또는 .trailing)' }],
        ['allowsFullSwipe', 'Bool', 'true', { en: 'Allows a full swipe to trigger the first action automatically', ko: '끝까지 밀어 첫 번째 동작을 자동 실행할지 여부' }],
        ['actions', '[HSwipeActionItem]', '-', { en: 'List of HSwipeActionItem descriptors with title, icon, tone, and destructive flag', ko: 'title, icon, tone, destructive 플래그를 가진 HSwipeActionItem 목록' }],
      ],
      notes: [
        { en: 'Uses native SwiftUI .swipeActions(edge:allowsFullSwipe:) inside List with HanaHaptics.medium() feedback.', ko: 'List 내부에서 네이티브 SwiftUI .swipeActions(edge:allowsFullSwipe:)와 HanaHaptics.medium() 피드백을 사용합니다.' },
        { en: 'On macOS, swipe actions work with trackpad two-finger horizontal swipe gestures inside List.', ko: 'macOS에서는 List 내부에서 트랙패드 두 손가락 가로 스와이프 제스처로 동작합니다.' },
      ],
    },
  },

  'bottom-action-bar': {
    compose: {
      symbol: 'HBottomActionBar',
      module: 'core',
      preview: tr(`HBottomActionBar(
  primaryLabel = "«Continue|계속하기»",
  onPrimaryClick = { submit() },
  secondaryLabel = "«Back|이전»",
  onSecondaryClick = { back() },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HBottomActionBar

Scaffold(
  bottomBar = {
    HBottomActionBar(
      primaryLabel = "«Pay 24,000 KRW|24,000원 결제»",
      onPrimaryClick = { pay() },
      secondaryLabel = "«Cancel|취소»",
      onSecondaryClick = { cancel() },
    )
  },
) { padding ->
  // Scrollable screen content
}`),
      props: [
        ['primaryLabel', 'String', '-', { en: 'Label for the primary CTA button', ko: '기본 CTA 버튼 레이블' }],
        ['onPrimaryClick', '() -> Unit', '-', { en: 'Callback invoked when the primary button is tapped', ko: '기본 버튼을 탭했을 때 호출되는 콜백' }],
        ['primaryEnabled', 'Boolean', 'true', { en: 'Enables or disables the primary button', ko: '기본 버튼 활성화 여부' }],
        ['primaryLoading', 'Boolean', 'false', { en: 'Shows a loading spinner inside the primary button', ko: '기본 버튼 내 로딩 스피너 표시 여부' }],
        ['primaryTone', 'HButtonTone', 'HButtonTone.Neutral', { en: 'Semantic tone for the primary button', ko: '기본 버튼의 시맨틱 톤' }],
        ['primaryIcon', 'HIconName?', 'null', { en: 'Optional leading icon on the primary button', ko: '기본 버튼의 선택적 앞쪽 아이콘' }],
        ['secondaryLabel', 'String?', 'null', { en: 'Optional secondary outline button label', ko: '선택적 보조 아웃라인 버튼 레이블' }],
        ['onSecondaryClick', '(() -> Unit)?', 'null', { en: 'Callback for the secondary button', ko: '보조 버튼 콜백' }],
        ['secondaryEnabled', 'Boolean', 'true', { en: 'Enables or disables the secondary button', ko: '보조 버튼 활성화 여부' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Optional leading summary slot (e.g. price total)', ko: '선택적 앞쪽 요약 슬롯(예: 총 결제 금액)' }],
        ['windowInsets', 'WindowInsets', 'WindowInsets.navigationBars.union(WindowInsets.ime)', { en: 'Insets applied so the bar clears both navigation bar and IME', ko: '내비게이션 바와 IME 키보드를 모두 피하는 인셋' }],
      ],
      notes: [
        { en: 'Applies WindowInsets.navigationBars.union(WindowInsets.ime) by default so the bar stays above both system gestures and the software keyboard.', ko: '기본으로 WindowInsets.navigationBars.union(WindowInsets.ime)를 적용해 시스템 제스처 바와 소프트웨어 키보드 위에 항상 표시됩니다.' },
      ],
    },
    swiftui: {
      symbol: 'HBottomActionBar, View.hanaBottomActionBar',
      module: 'core',
      preview: tr(`ScrollView {
  // Content
}
.hanaBottomActionBar {
  HBottomActionBar(
    primaryTitle: "«Continue|계속하기»",
    primaryAction: { submit() },
    secondaryTitle: "«Back|이전»",
    secondaryAction: { back() }
  )
}`),
      usage: tr(`import HanaUICore

ScrollView {
  FormContent()
}
.hanaBottomActionBar {
  HBottomActionBar(
    primaryTitle: "«Confirm Order|주문 확정»",
    primaryIcon: .check,
    primaryAction: { confirmOrder() },
    secondaryTitle: "«Cancel|취소»",
    secondaryAction: { cancel() }
  ) {
    Text("«Total 24,000 KRW|총 24,000원»")
      .hanaText(theme.typography.callout)
  }
}`),
      props: [
        ['primaryTitle', 'String', '-', { en: 'Primary CTA button title', ko: '기본 CTA 버튼 제목' }],
        ['primaryVariant', 'HButtonVariant', '.primary', { en: 'Button variant for the primary CTA', ko: '기본 CTA 버튼 스타일 변형' }],
        ['primaryLoading', 'Bool', 'false', { en: 'Shows loading indicator on the primary button', ko: '기본 버튼 로딩 인디케이터 표시' }],
        ['primaryDisabled', 'Bool', 'false', { en: 'Disables the primary button', ko: '기본 버튼 비활성화' }],
        ['primaryIcon', 'HIconName?', 'nil', { en: 'Optional icon for the primary button', ko: '기본 버튼 선택 아이콘' }],
        ['primaryAction', '() -> Void', '-', { en: 'Closure invoked when primary button is tapped', ko: '기본 버튼 탭 시 실행되는 클로저' }],
        ['secondaryTitle', 'String?', 'nil', { en: 'Optional secondary button title', ko: '선택적 보조 버튼 제목' }],
        ['secondaryVariant', 'HButtonVariant', '.secondary', { en: 'Variant for the secondary button', ko: '보조 버튼 스타일 변형' }],
        ['secondaryDisabled', 'Bool', 'false', { en: 'Disables the secondary button', ko: '보조 버튼 비활성화' }],
        ['secondaryAction', '(() -> Void)?', 'nil', { en: 'Closure invoked when secondary button is tapped', ko: '보조 버튼 탭 시 실행되는 클로저' }],
        ['accessory', '@ViewBuilder () -> Accessory', 'EmptyView', { en: 'Optional accessory view rendered above the button row', ko: '버튼 행 위에 렌더링되는 선택적 액세서리 뷰' }],
      ],
      notes: [
        { en: 'Uses .hanaChromeSurface(in: RoundedRectangle(cornerRadius: theme.radius.xl), role: .bar): Liquid Glass on iOS 26+, .ultraThinMaterial on iOS 17 to 25, and solid surface when Reduce Transparency is enabled.', ko: '.hanaChromeSurface(..., role: .bar)를 사용해 iOS 26+에서는 Liquid Glass, iOS 17~25에서는 .ultraThinMaterial, 투명도 줄이기 설정 시 솔리드 서피스로 렌더링됩니다.' },
        { en: 'Attach via .hanaBottomActionBar { ... } which uses .safeAreaInset(edge: .bottom, spacing: 0) so scrollable content is never obscured.', ko: '.hanaBottomActionBar { ... }는 .safeAreaInset(edge: .bottom, spacing: 0)을 사용해 스크롤 콘텐츠가 가려지지 않도록 합니다.' },
      ],
    },
  },

  'large-header': {
    compose: {
      symbol: 'HLargeHeader, rememberHLargeHeaderScrollBehavior',
      module: 'core',
      preview: tr(`val scrollBehavior = rememberHLargeHeaderScrollBehavior()
Scaffold(
  modifier = Modifier.nestedScroll(scrollBehavior.nestedScrollConnection),
  topBar = {
    HLargeHeader(
      title = "«Settings|설정»",
      scrollBehavior = scrollBehavior,
      onBack = { navController.popBackStack() },
    )
  },
) { padding ->
  // Scrollable list
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HLargeHeader
import com.dokdo2013.hana.ui.core.rememberHLargeHeaderScrollBehavior

val scrollBehavior = rememberHLargeHeaderScrollBehavior()

Scaffold(
  modifier = Modifier.nestedScroll(scrollBehavior.nestedScrollConnection),
  topBar = {
    HLargeHeader(
      title = "«Inbox|받은 편지함»",
      scrollBehavior = scrollBehavior,
      onBack = { finish() },
      trailing = {
        HIconButton(icon = HIconName.Search, contentDescription = "Search", onClick = { openSearch() })
      },
    )
  },
) { innerPadding ->
  LazyColumn(contentPadding = innerPadding) { /* ... */ }
}`),
      props: [
        ['title', 'String', '-', { en: 'Header title text (switches from Title1 to Title3 when collapsed >= 50%)', ko: '헤더 제목 텍스트(50% 이상 접히면 Title1에서 Title3로 전환)' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to LargeTopAppBar', ko: 'LargeTopAppBar에 적용되는 Modifier' }],
        ['scrollBehavior', 'TopAppBarScrollBehavior?', 'null', { en: 'Scroll behavior from rememberHLargeHeaderScrollBehavior()', ko: 'rememberHLargeHeaderScrollBehavior()에서 생성한 스크롤 동작' }],
        ['onBack', '(() -> Unit)?', 'null', { en: 'Optional back button handler rendered in navigationIcon', ko: 'navigationIcon에 렌더링되는 선택적 뒤로 가기 핸들러' }],
        ['trailing', '(@Composable RowScope.() -> Unit)?', 'null', { en: 'Trailing action icons in the top bar', ko: '상단 바 오른쪽 액션 아이콘 슬롯' }],
        ['windowInsets', 'WindowInsets', 'TopAppBarDefaults.windowInsets', { en: 'Status bar and cutout insets', ko: '상태 표시줄 및 컷아웃 인셋' }],
      ],
      notes: [
        { en: 'Wraps Material3 LargeTopAppBar and connects to Scaffold via Modifier.nestedScroll(scrollBehavior.nestedScrollConnection).', ko: 'Material3 LargeTopAppBar를 감싸며 Modifier.nestedScroll(scrollBehavior.nestedScrollConnection)로 Scaffold와 연결합니다.' },
      ],
    },
    swiftui: {
      symbol: 'HLargeHeader, View.hanaLargeHeader',
      module: 'core',
      preview: tr(`NavigationStack {
  List {
    Text("«Account|계정»")
    Text("«Notifications|알림»")
  }
  .hanaLargeHeader("«Settings|설정»", subtitle: "«Preferences|환경설정»") {
    HIconButton(icon: .search, label: "Search") { openSearch() }
  }
}`),
      usage: tr(`import HanaUICore

// Inside NavigationStack (native collapsing large title)
List(items) { item in
  Text(item.name)
}
.hanaLargeHeader("«Projects|프로젝트»") {
  HButton("«New|새로 만들기»", size: .sm) { create() }
}

// Standalone header view outside NavigationStack
HLargeHeader("«Overview|개요»", subtitle: "«Updated today|오늘 업데이트됨»")`),
      props: [
        ['title', 'String', '-', { en: 'Large navigation title string', ko: '큰 내비게이션 제목 문자열' }],
        ['subtitle', 'String?', 'nil', { en: 'Optional subtitle (shown in HLargeHeader and macOS navigationSubtitle)', ko: '선택적 부제목(HLargeHeader 및 macOS navigationSubtitle에 표시)' }],
        ['trailing', '@ViewBuilder () -> Trailing', 'EmptyView', { en: 'Optional trailing toolbar actions', ko: '선택적 오른쪽 툴바 액션' }],
      ],
      notes: [
        { en: 'View.hanaLargeHeader applies .navigationTitle and .navigationBarTitleDisplayMode(.large) on iOS, adopting Liquid Glass navigation bar chrome on iOS 26+.', ko: 'View.hanaLargeHeader는 iOS에서 .navigationTitle과 .navigationBarTitleDisplayMode(.large)를 적용해 iOS 26+에서 Liquid Glass 내비게이션 바 크롬을 따릅니다.' },
      ],
    },
  },

  'date-picker': {
    compose: {
      symbol: 'HDatePicker, HDatePickerDialog',
      module: 'core',
      preview: tr(`val state = rememberDatePickerState()
HDatePicker(state = state, showModeToggle = true)`),
      usage: tr(`import androidx.compose.material3.rememberDatePickerState
import com.dokdo2013.hana.ui.core.HDatePicker
import com.dokdo2013.hana.ui.core.HDatePickerDialog

var open by remember { mutableStateOf(false) }
val pickerState = rememberDatePickerState()

HButton(text = "«Choose date|날짜 선택»", onClick = { open = true })
HDatePickerDialog(
  open = open,
  onOpenChange = { open = it },
  state = pickerState,
  onConfirm = { millis -> saveDate(millis) },
)`),
      props: [
        ['state', 'DatePickerState', 'rememberDatePickerState()', { en: 'Material3 DatePickerState holding selectedDateMillis', ko: 'selectedDateMillis를 보관하는 Material3 DatePickerState' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to DatePicker', ko: 'DatePicker에 적용되는 Modifier' }],
        ['showModeToggle', 'Boolean', 'true', { en: 'Shows toggle between calendar grid and text input mode', ko: '달력 그리드와 텍스트 입력 모드 전환 버튼 표시 여부' }],
        ['open', 'Boolean', '-', { en: '(HDatePickerDialog) Controls dialog visibility', ko: '(HDatePickerDialog) 다이얼로그 표시 여부' }],
        ['onOpenChange', '(Boolean) -> Unit', '-', { en: '(HDatePickerDialog) Callback when dialog opens or dismisses', ko: '(HDatePickerDialog) 다이얼로그 열림/닫힘 콜백' }],
        ['onConfirm', '(Long?) -> Unit', '-', { en: '(HDatePickerDialog) Invoked with selectedDateMillis on confirm', ko: '(HDatePickerDialog) 확인 시 selectedDateMillis와 함께 호출' }],
      ],
      notes: [
        { en: 'Styles Material3 DatePicker and DatePickerDialog exclusively with HanaTheme.color tokens.', ko: 'Material3 DatePicker와 DatePickerDialog를 HanaTheme.color 토큰만으로 스타일링합니다.' },
      ],
    },
    swiftui: {
      symbol: 'HDatePicker, HDatePickerStyleOption',
      module: 'core',
      preview: tr(`@State var date = Date()
HDatePicker(
  label: "«Due date|마감일»",
  selection: $date,
  displayedComponents: .date,
  style: .compact
)`),
      usage: tr(`import HanaUICore

@State private var birthDate = Date()

HDatePicker(
  label: "«Birth date|생년월일»",
  selection: $birthDate,
  in: ...Date(),
  displayedComponents: .date,
  style: .graphical,
  description: "«Must be in the past|과거 날짜여야 합니다»"
)`),
      props: [
        ['label', 'String?', 'nil', { en: 'Field label rendered by HField', ko: 'HField가 렌더링하는 필드 레이블' }],
        ['selection', 'Binding<Date>', '-', { en: 'Bound Date value', ko: '바인딩된 Date 값' }],
        ['in', 'ClosedRange<Date>?', 'nil', { en: 'Optional allowed date range', ko: '선택적 허용 날짜 범위' }],
        ['displayedComponents', 'DatePickerComponents', '.date', { en: 'Components to display (.date, .hourAndMinute, or both)', ko: '표시할 구성 요소 (.date, .hourAndMinute 등)' }],
        ['style', 'HDatePickerStyleOption', '.compact', { en: 'Presentation style: .automatic, .compact, .graphical, or .wheel (falls back to .compact on macOS)', ko: '표시 스타일: .automatic, .compact, .graphical, .wheel(macOS에서는 .compact로 폴백)' }],
        ['description', 'String?', 'nil', { en: 'Helper text below the picker', ko: '피커 아래 도움말 텍스트' }],
        ['error', 'String?', 'nil', { en: 'Validation error message', ko: '유효성 검사 오류 메시지' }],
        ['required', 'Bool', 'false', { en: 'Marks field label as required', ko: '필수 입력 표시 여부' }],
        ['disabled', 'Bool', 'false', { en: 'Disables date interaction', ko: '날짜 선택 비활성화 여부' }],
      ],
      notes: [
        { en: 'Wraps SwiftUI DatePicker inside HField; .wheel falls back to .compact on macOS where wheel pickers are unavailable.', ko: 'SwiftUI DatePicker를 HField로 감싸며, 휠 피커가 없는 macOS에서는 .wheel이 .compact로 폴백합니다.' },
      ],
    },
  },

  'time-picker': {
    compose: {
      symbol: 'HTimePicker',
      module: 'core',
      preview: tr(`val state = rememberTimePickerState(initialHour = 9, initialMinute = 30)
HTimePicker(state = state)`),
      usage: tr(`import androidx.compose.material3.rememberTimePickerState
import com.dokdo2013.hana.ui.core.HTimePicker

val timeState = rememberTimePickerState(
  initialHour = 14,
  initialMinute = 0,
  is24Hour = true,
)
HTimePicker(state = timeState)`),
      props: [
        ['state', 'TimePickerState', 'rememberTimePickerState()', { en: 'Material3 TimePickerState holding hour, minute, and is24Hour', ko: 'hour, minute, is24Hour를 보관하는 Material3 TimePickerState' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to TimePicker', ko: 'TimePicker에 적용되는 Modifier' }],
      ],
      notes: [
        { en: 'Styles Material3 TimePicker clock dial and AM/PM selectors with HanaTheme.color tokens.', ko: 'Material3 TimePicker 시계 다이얼과 오전/오후 선택기를 HanaTheme.color 토큰으로 스타일링합니다.' },
      ],
    },
    swiftui: {
      symbol: 'HTimePicker',
      module: 'core',
      preview: tr(`@State var time = Date()
HTimePicker(
  label: "«Reminder time|알림 시각»",
  selection: $time,
  style: .compact
)`),
      usage: tr(`import HanaUICore

@State private var alarm = Date()

HTimePicker(
  label: "«Alarm|알람»",
  selection: $alarm,
  style: .wheel,
  description: "«Local timezone|현재 시간대 기준»"
)`),
      props: [
        ['label', 'String?', 'nil', { en: 'Field label rendered by HField', ko: 'HField가 렌더링하는 필드 레이블' }],
        ['selection', 'Binding<Date>', '-', { en: 'Bound Date value for hour and minute', ko: '시·분이 바인딩된 Date 값' }],
        ['in', 'ClosedRange<Date>?', 'nil', { en: 'Optional allowed time range', ko: '선택적 허용 시간 범위' }],
        ['style', 'HDatePickerStyleOption', '.compact', { en: 'Presentation style: .automatic, .compact, .graphical, or .wheel', ko: '표시 스타일: .automatic, .compact, .graphical, .wheel' }],
        ['description', 'String?', 'nil', { en: 'Helper text below the picker', ko: '피커 아래 도움말 텍스트' }],
        ['error', 'String?', 'nil', { en: 'Validation error message', ko: '유효성 검사 오류 메시지' }],
        ['required', 'Bool', 'false', { en: 'Marks field label as required', ko: '필수 입력 표시 여부' }],
        ['disabled', 'Bool', 'false', { en: 'Disables time interaction', ko: '시간 선택 비활성화 여부' }],
      ],
      notes: [
        { en: 'Delegates to HDatePicker with displayedComponents: .hourAndMinute.', ko: 'displayedComponents: .hourAndMinute로 HDatePicker에 위임합니다.' },
      ],
    },
  },

  'otp-input': {
    compose: {
      symbol: 'HOTPInput',
      module: 'core',
      preview: tr(`var code by remember { mutableStateOf("") }
HOTPInput(
  value = code,
  onValueChange = { code = it },
  length = 6,
  onComplete = { verify(it) },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HOTPInput

var otp by remember { mutableStateOf("") }

HOTPInput(
  value = otp,
  onValueChange = { otp = it },
  length = 6,
  masked = false,
  error = if (invalid) "«Invalid verification code|인증 코드가 올바르지 않습니다»" else null,
  onComplete = { code -> verifyOtp(code) },
)`),
      props: [
        ['value', 'String', '-', { en: 'Current OTP digit string (non-digits stripped automatically)', ko: '현재 OTP 숫자 문자열(숫자 외 문자는 자동 제거)' }],
        ['onValueChange', '(String) -> Unit', '-', { en: 'Callback invoked with normalized digits', ko: '정규화된 숫자 문자열로 호출되는 콜백' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the root Column', ko: '루트 Column에 적용되는 Modifier' }],
        ['length', 'Int', '6', { en: 'Number of digit slots (minimum 1)', ko: '자리 수 슬롯 개수(최소 1)' }],
        ['enabled', 'Boolean', 'true', { en: 'Enables or disables digit input', ko: '입력 활성화 여부' }],
        ['masked', 'Boolean', 'false', { en: 'Masks entered digits with bullets', ko: '입력된 숫자를 마스킹 기호로 숨김 여부' }],
        ['error', 'String?', 'null', { en: 'Optional error message displayed below slots', ko: '슬롯 아래에 표시할 선택적 오류 메시지' }],
        ['onComplete', '((String) -> Unit)?', 'null', { en: 'Fires once when entered digits reach length', ko: '입력 자릿수가 length에 도달하면 한 번 호출' }],
      ],
      notes: [
        { en: 'Backed by a single real BasicTextField with ContentType.SmsOtpCode semantics so Android SMS autofill, full-code paste, and TalkBack work natively.', ko: '단일 BasicTextField와 ContentType.SmsOtpCode 시맨틱으로 구현되어 Android SMS 자동완성, 전체 코드 붙여넣기, TalkBack이 네이티브로 동작합니다.' },
      ],
    },
    swiftui: {
      symbol: 'HOTPInput',
      module: 'core',
      preview: tr(`@State var code = ""
HOTPInput(
  code: $code,
  length: 6,
  label: "«Verification code|인증 코드»",
  onComplete: { verify($0) }
)`),
      usage: tr(`import HanaUICore

@State private var code = ""

HOTPInput(
  code: $code,
  length: 6,
  label: "«One-time code|일회용 인증번호»",
  description: "«Enter the 6-digit SMS code|SMS로 받은 6자리 숫자를 입력하세요»",
  masked: false,
  onComplete: { submitCode($0) }
)`),
      props: [
        ['code', 'Binding<String>', '-', { en: 'Bound OTP string normalized to ASCII digits', ko: 'ASCII 숫자로 정규화되는 바인딩된 OTP 문자열' }],
        ['length', 'Int', '6', { en: 'Number of digit slots (minimum 1)', ko: '자리 수 슬롯 개수(최소 1)' }],
        ['label', 'String?', 'nil', { en: 'Field label rendered by HField', ko: 'HField가 렌더링하는 필드 레이블' }],
        ['description', 'String?', 'nil', { en: 'Helper text below the slots', ko: '슬롯 아래 도움말 텍스트' }],
        ['error', 'String?', 'nil', { en: 'Error message shown below the slots', ko: '슬롯 아래에 표시되는 오류 메시지' }],
        ['required', 'Bool', 'false', { en: 'Marks field label as required', ko: '필수 입력 표시 여부' }],
        ['masked', 'Bool', 'false', { en: 'Masks entered digits with bullet characters', ko: '입력된 숫자를 불릿으로 마스킹할지 여부' }],
        ['disabled', 'Bool', 'false', { en: 'Disables OTP entry', ko: 'OTP 입력 비활성화 여부' }],
        ['onComplete', '((String) -> Unit)?', 'nil', { en: 'Callback fired with HanaHaptics.success() when length digits are entered', ko: 'length 자리가 모두 입력되면 HanaHaptics.success()와 함께 호출되는 콜백' }],
      ],
      notes: [
        { en: 'Uses a single hidden TextField: iOS sets .keyboardType(.numberPad) and .textContentType(.oneTimeCode) for SMS AutoFill, while macOS provides clean single-field digit entry without iOS-only modifiers.', ko: '단일 숨김 TextField를 사용합니다. iOS에서는 .keyboardType(.numberPad)와 .textContentType(.oneTimeCode)로 SMS 자동완성을 지원하고, macOS에서는 iOS 전용 모디파이어 없이 깔끔한 단일 필드 숫자 입력을 제공합니다.' },
      ],
    },
  },

  'keyboard-accessory-bar': {
    compose: {
      symbol: 'HKeyboardAccessoryBar',
      module: 'core',
      preview: tr(`HKeyboardAccessoryBar(
  onPrevious = { focusPrev() },
  onNext = { focusNext() },
  onDone = { focusManager.clearFocus() },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HKeyboardAccessoryBar

Box(modifier = Modifier.fillMaxSize()) {
  FormContent(modifier = Modifier.fillMaxSize())
  HKeyboardAccessoryBar(
    modifier = Modifier.align(Alignment.BottomCenter),
    onPrevious = { moveFocus(-1) },
    onNext = { moveFocus(1) },
    previousEnabled = canGoPrevious,
    nextEnabled = canGoNext,
    onDone = { clearFocus() },
  )
}`),
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the bar Column (includes imePadding)', ko: '바 Column에 적용되는 Modifier(imePadding 포함)' }],
        ['onPrevious', '(() -> Unit)?', 'null', { en: 'Optional handler for the previous-field chevron button', ko: '이전 필드 이동 버튼 핸들러' }],
        ['onNext', '(() -> Unit)?', 'null', { en: 'Optional handler for the next-field chevron button', ko: '다음 필드 이동 버튼 핸들러' }],
        ['previousEnabled', 'Boolean', 'true', { en: 'Enables or disables the previous button', ko: '이전 버튼 활성화 여부' }],
        ['nextEnabled', 'Boolean', 'true', { en: 'Enables or disables the next button', ko: '다음 버튼 활성화 여부' }],
        ['doneLabel', 'String', 'LocalHanaStrings.current.done', { en: 'Label for the trailing done button', ko: '오른쪽 완료 버튼 레이블' }],
        ['onDone', '(() -> Unit)?', 'null', { en: 'Custom done callback (defaults to focusManager.clearFocus())', ko: '완료 버튼 콜백(기본값은 focusManager.clearFocus())' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Optional center/leading slot before the done button', ko: '완료 버튼 앞의 선택적 슬롯' }],
      ],
      notes: [
        { en: 'Applies Modifier.imePadding() automatically so the bar rides above the Android software keyboard.', ko: 'Modifier.imePadding()을 자동 적용해 Android 소프트웨어 키보드 바로 위에 붙어 동작합니다.' },
      ],
    },
    swiftui: {
      symbol: 'HKeyboardAccessoryBar, View.hanaKeyboardAccessory',
      module: 'core',
      preview: tr(`Form {
  TextField("«Email|이메일»", text: $email)
  TextField("«Name|이름»", text: $name)
}
.hanaKeyboardAccessory(
  onPrevious: { focusPrev() },
  onNext: { focusNext() },
  onDone: { focusedField = nil }
)`),
      usage: tr(`import HanaUICore

ScrollView {
  HTextField(label: "«Amount|금액»", value: $amount)
}
.hanaKeyboardAccessory(
  doneLabel: "«Done|완료»",
  onPrevious: { focusPreviousField() },
  onNext: { focusNextField() },
  onDone: { dismissKeyboard() }
)`),
      props: [
        ['doneLabel', 'String?', 'nil', { en: 'Custom title for the Done button (defaults to strings.confirm)', ko: '완료 버튼 사용자 지정 제목(기본값 strings.confirm)' }],
        ['onPrevious', '(() -> Void)?', 'nil', { en: 'Optional previous-field chevron action', ko: '선택적 이전 필드 이동 액션' }],
        ['onNext', '(() -> Void)?', 'nil', { en: 'Optional next-field chevron action', ko: '선택적 다음 필드 이동 액션' }],
        ['onDone', '@escaping () -> Void', '-', { en: 'Action invoked when Done is tapped', ko: '완료 버튼 탭 시 실행되는 액션' }],
      ],
      notes: [
        { en: 'Uses SwiftUI ToolbarItemGroup(placement: .keyboard) on iOS and is a safe no-op on macOS.', ko: 'iOS에서는 SwiftUI ToolbarItemGroup(placement: .keyboard)를 사용하며 macOS에서는 안전한 no-op으로 동작합니다.' },
      ],
    },
  },

  'floating-action-button': {
    compose: {
      symbol: 'HFloatingActionButton',
      module: 'core',
      preview: tr(`Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
  HFloatingActionButton(
    icon = HIconName.Add,
    contentDescription = "«Create item|항목 추가»",
    onClick = { create() },
  )
  HFloatingActionButton(
    icon = HIconName.Add,
    label = "«New task|새 작업»",
    contentDescription = "«New task|새 작업»",
    onClick = { create() },
  )
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HFloatingActionButton
import com.dokdo2013.hana.ui.icons.HIconName

Scaffold(
  floatingActionButton = {
    HFloatingActionButton(
      icon = HIconName.Add,
      label = "«Compose|새 글»",
      expanded = !listState.canScrollBackward,
      contentDescription = "«Compose message|새 글 작성»",
      onClick = { openComposer() },
    )
  },
) { padding ->
  // Screen body
}`),
      props: [
        ['icon', 'HIconName', '-', { en: 'Icon rendered inside the FAB', ko: 'FAB 내부에 표시할 아이콘' }],
        ['onClick', '() -> Unit', '-', { en: 'Tap callback with TextHandleMove haptic feedback', ko: 'TextHandleMove 햅틱 피드백과 함께 호출되는 탭 콜백' }],
        ['contentDescription', 'String', '-', { en: 'Required accessibility label for TalkBack', ko: 'TalkBack용 필수 접근성 레이블' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the FAB Row', ko: 'FAB Row에 적용되는 Modifier' }],
        ['label', 'String?', 'null', { en: 'Optional extended FAB label text', ko: '확장형 FAB에 표시할 선택적 레이블' }],
        ['expanded', 'Boolean', 'label != null', { en: 'Animates the extended label open or collapsed', ko: '확장형 레이블의 펼침/접힘 애니메이션 상태' }],
        ['tone', 'HTone', 'HTone.Neutral', { en: 'Semantic tone (Neutral/Accent uses accent color; other tones use toneColors)', ko: '시맨틱 톤(Neutral/Accent는 액센트 색상, 그 외는 toneColors 사용)' }],
        ['enabled', 'Boolean', 'true', { en: 'Enables or disables tap interaction', ko: '탭 상호작용 활성화 여부' }],
      ],
      notes: [
        { en: 'Android Compose only. Apple platforms prefer toolbar primary actions or HBottomActionBar.', ko: 'Android Compose 전용입니다. Apple 플랫폼에서는 툴바 기본 액션이나 HBottomActionBar를 사용합니다.' },
      ],
    },
  },

  carousel: {
    compose: {
      symbol: 'HCarousel',
      module: 'core',
      preview: tr(`HCarousel(itemCount = slides.size) { page ->
  HCard(modifier = Modifier.fillMaxWidth()) {
    HText(slides[page].title, variant = HTextVariant.Headline)
  }
}`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HCarousel

val pagerState = rememberPagerState { cards.size }

HCarousel(
  itemCount = cards.size,
  state = pagerState,
  pageSpacing = HanaTheme.space.s4,
  showIndicator = true,
) { page ->
  PromoCard(cards[page])
}`),
      props: [
        ['itemCount', 'Int', '-', { en: 'Total number of pages in the carousel', ko: '캐러셀의 전체 페이지 수' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer Column', ko: '바깥쪽 Column에 적용되는 Modifier' }],
        ['initialPage', 'Int', '0', { en: 'Initial page index when state is not provided', ko: 'state를 넘기지 않았을 때 초기 페이지 인덱스' }],
        ['state', 'PagerState?', 'null', { en: 'Optional external HorizontalPager PagerState', ko: '선택적 외부 HorizontalPager PagerState' }],
        ['contentPadding', 'PaddingValues', 'PaddingValues(horizontal = HanaTheme.space.s6)', { en: 'Horizontal peek padding around pages', ko: '페이지 좌우 미리보기 여백' }],
        ['pageSpacing', 'Dp', 'HanaTheme.space.s4', { en: 'Spacing between adjacent pages', ko: '인접 페이지 간 간격' }],
        ['showIndicator', 'Boolean', 'true', { en: 'Displays animated dot indicators when pageCount > 1', ko: '페이지가 2개 이상일 때 애니메이션 도트 인디케이터 표시 여부' }],
        ['itemContent', '@Composable (page: Int) -> Unit', '-', { en: 'Composable builder for each page index', ko: '각 페이지 인덱스를 그리는 컴포저블 빌더' }],
      ],
      notes: [
        { en: 'Backed by Foundation HorizontalPager with animated pill-to-dot page indicators.', ko: 'Foundation HorizontalPager와 애니메이션 알약-도트 페이지 인디케이터로 구현되었습니다.' },
      ],
    },
    swiftui: {
      symbol: 'HCarousel',
      module: 'core',
      preview: tr(`HCarousel(slides, spacing: 12) { slide in
  HCard {
    Text(slide.title)
  }
}`),
      usage: tr(`import HanaUICore

struct SlideItem: Identifiable {
  let id: String
  let title: String
}

HCarousel(slides, spacing: 16, showIndicators: true) { slide in
  FeatureCard(title: slide.title)
}`),
      props: [
        ['data', 'Data: RandomAccessCollection', '-', { en: 'Identifiable collection of items to render as pages', ko: '페이지로 렌더링할 Identifiable 컬렉션' }],
        ['spacing', 'CGFloat', '0', { en: 'Page spacing (0 uses .paging; > 0 uses .viewAligned)', ko: '페이지 간격(0이면 .paging, 0보다 크면 .viewAligned 사용)' }],
        ['showIndicators', 'Bool', 'true', { en: 'Shows interactive capsule page indicator dots', ko: '인터랙티브 캡슐 페이지 인디케이터 표시 여부' }],
        ['content', '@ViewBuilder (Data.Element) -> ItemContent', '-', { en: 'View builder for each carousel item', ko: '각 캐러셀 항목을 위한 뷰 빌더' }],
      ],
      notes: [
        { en: 'Uses iOS 17+ / macOS 14+ .scrollTargetBehavior(.paging / .viewAligned) and .containerRelativeFrame(.horizontal) with HanaHaptics.selection() on page change.', ko: 'iOS 17+ / macOS 14+의 .scrollTargetBehavior(.paging / .viewAligned)와 .containerRelativeFrame(.horizontal)을 사용하며 페이지 전환 시 HanaHaptics.selection()을 실행합니다.' },
      ],
    },
  },

  'permission-prompt': {
    compose: {
      symbol: 'HPermissionPrompt, HPermissionState',
      module: 'core',
      preview: tr(`HPermissionPrompt(
  state = HPermissionState.Rationale,
  title = "«Camera access|카메라 접근 권한»",
  description = "«Take photos to attach receipts to your expenses.|영수증 사진을 촬영해 지출 내역에 첨부합니다.»",
  onRequestPermission = { launcher.launch(Manifest.permission.CAMERA) },
  onDismiss = { close() },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HPermissionPrompt
import com.dokdo2013.hana.ui.core.HPermissionState

HPermissionPrompt(
  state = permissionState,
  title = "«Enable notifications|알림 허용»",
  description = "«Get notified when teammates mention you.|팀원이 나를 멘션할 때 알림을 받습니다.»",
  onRequestPermission = { requestPermission() },
  onOpenSettings = { openAppSettings() },
  onDismiss = { skipForNow() },
)`),
      props: [
        ['state', 'HPermissionState', '-', { en: 'Rationale, PermanentlyDenied, or Granted (renders nothing when Granted)', ko: 'Rationale, PermanentlyDenied, Granted 상태(Granted일 때는 아무것도 그리지 않음)' }],
        ['title', 'String', '-', { en: 'Card headline explaining the permission', ko: '권한 목적을 설명하는 카드 제목' }],
        ['description', 'String', '-', { en: 'Rationale copy explaining user benefit', ko: '사용자 이점을 설명하는 안내 문구' }],
        ['onRequestPermission', '() -> Unit', '-', { en: 'Invoked when state is Rationale and user taps primary CTA', ko: 'Rationale 상태에서 기본 CTA를 탭할 때 호출' }],
        ['icon', 'HIconName', 'ShieldCheck / ShieldWarning', { en: 'Badge icon (defaults based on state)', ko: '배지 아이콘(상태에 따라 기본값 결정)' }],
        ['requestLabel', 'String?', 'null', { en: 'Override label for Rationale primary button', ko: 'Rationale 기본 버튼 사용자 지정 레이블' }],
        ['settingsLabel', 'String?', 'null', { en: 'Override label for PermanentlyDenied settings button', ko: 'PermanentlyDenied 설정 버튼 사용자 지정 레이블' }],
        ['dismissLabel', 'String?', 'null', { en: 'Override label for secondary dismiss button', ko: '보조 닫기 버튼 사용자 지정 레이블' }],
        ['onOpenSettings', '(() -> Unit)?', 'null', { en: 'Custom settings handler (defaults to ACTION_APPLICATION_DETAILS_SETTINGS)', ko: '사용자 지정 설정 열기 핸들러(기본값은 앱 상세 설정 인텐트)' }],
        ['onDismiss', '(() -> Unit)?', 'null', { en: 'Optional secondary dismiss callback', ko: '선택적 나중에 하기 콜백' }],
      ],
      notes: [
        { en: 'Automatically opens Android ACTION_APPLICATION_DETAILS_SETTINGS when state is PermanentlyDenied and onOpenSettings is null.', ko: 'state가 PermanentlyDenied이고 onOpenSettings가 null이면 자동으로 Android ACTION_APPLICATION_DETAILS_SETTINGS를 엽니다.' },
      ],
    },
    swiftui: {
      symbol: 'HPermissionPrompt, HPermissionStatus',
      module: 'core',
      preview: tr(`HPermissionPrompt(
  icon: .camera,
  title: "«Camera access|카메라 접근 권한»",
  description: "«Scan documents and attach photos directly.|문서를 스캔하고 사진을 바로 첨부합니다.»",
  status: .notDetermined,
  onRequest: { requestCamera() },
  onDismiss: { dismiss() }
)`),
      usage: tr(`import HanaUICore

HPermissionPrompt(
  icon: .bell,
  title: "«Notifications|알림»",
  description: "«Receive real-time delivery updates.|실시간 배송 업데이트를 받아보세요.»",
  status: permissionStatus,
  requestLabel: "«Allow Access|접근 허용»",
  settingsLabel: "«Open Settings|설정 열기»",
  dismissLabel: "«Not now|나중에»",
  onRequest: { requestNotifications() },
  onDismiss: { dismissPrompt() }
)`),
      props: [
        ['icon', 'HIconName', '-', { en: 'Icon inside the circular header badge', ko: '상단 원형 배지 내부 아이콘' }],
        ['title', 'String', '-', { en: 'Headline text', ko: '제목 텍스트' }],
        ['description', 'String', '-', { en: 'Rationale description text', ko: '권한 안내 설명 텍스트' }],
        ['status', 'HPermissionStatus', '.notDetermined', { en: 'Authorization status: .notDetermined, .denied, or .granted', ko: '권한 상태: .notDetermined, .denied, .granted' }],
        ['requestLabel', 'String', '"Allow Access"', { en: 'Primary button label when .notDetermined', ko: '.notDetermined 상태의 기본 버튼 레이블' }],
        ['settingsLabel', 'String', '"Open Settings"', { en: 'Primary button label when .denied', ko: '.denied 상태의 기본 버튼 레이블' }],
        ['dismissLabel', 'String?', 'nil', { en: 'Optional ghost button label', ko: '선택적 고스트 버튼 레이블' }],
        ['onRequest', '@escaping () -> Void', '-', { en: 'Callback to trigger the OS permission prompt', ko: 'OS 권한 요청 프롬프트를 띄우는 콜백' }],
        ['onOpenSettings', '(() -> Void)?', 'nil', { en: 'Custom settings handler (defaults to UIApplication.openSettingsURLString on iOS)', ko: '사용자 지정 설정 열기 핸들러(iOS 기본값은 UIApplication.openSettingsURLString)' }],
        ['onDismiss', '(() -> Void)?', 'nil', { en: 'Optional dismiss callback', ko: '선택적 닫기 콜백' }],
      ],
      notes: [
        { en: 'On iOS, .denied automatically opens UIApplication.openSettingsURLString unless onOpenSettings is supplied.', ko: 'iOS에서 .denied 상태는 onOpenSettings가 없으면 자동으로 UIApplication.openSettingsURLString을 엽니다.' },
      ],
    },
  },

  'share-action': {
    compose: {
      symbol: 'HShareAction, createShareIntent',
      module: 'core',
      preview: tr(`HShareAction(
  text = "https://hana.dev/components/share-action",
  title = "«Share link|링크 공유»",
  onShared = { trackShare() },
)`),
      usage: tr(`import com.dokdo2013.hana.ui.core.HShareAction

// Button with label
HShareAction(
  text = shareUrl,
  subject = "«Hana UI|Hana UI»",
  label = "«Share|공유»",
  onShared = { logShareEvent() },
)

// Icon-only trigger (pass label = null)
HShareAction(
  text = shareUrl,
  label = null,
)`),
      props: [
        ['text', 'String', '-', { en: 'Plain text or URL payload passed to Intent.EXTRA_TEXT', ko: 'Intent.EXTRA_TEXT에 전달할 텍스트 또는 URL' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to HButton or HIconButton', ko: 'HButton 또는 HIconButton에 적용되는 Modifier' }],
        ['title', 'String?', 'null', { en: 'Optional chooser sheet title', ko: '선택적 공유 시트 제목' }],
        ['label', 'String?', 'LocalHanaStrings.current.share', { en: 'Button label (pass null or blank to render an HIconButton)', ko: '버튼 레이블(null 또는 빈 문자열이면 HIconButton 렌더링)' }],
        ['subject', 'String?', 'null', { en: 'Optional Intent.EXTRA_SUBJECT value', ko: '선택적 Intent.EXTRA_SUBJECT 값' }],
        ['icon', 'HIconName', 'HIconName.Share', { en: 'Icon displayed on the button', ko: '버튼에 표시할 아이콘' }],
        ['variant', 'HButtonVariant', 'HButtonVariant.Outline', { en: 'Visual button variant', ko: '버튼 스타일 변형' }],
        ['size', 'HanaControlSize', 'HanaTheme.defaultControlSize', { en: 'Control height scale', ko: '컨트롤 크기 스케일' }],
        ['enabled', 'Boolean', 'true', { en: 'Enables or disables the trigger', ko: '트리거 활성화 여부' }],
        ['onShared', '(() -> Unit)?', 'null', { en: 'Fires immediately when the Android system chooser launches', ko: 'Android 시스템 공유 시트가 실행될 때 즉시 호출' }],
      ],
      notes: [
        { en: 'Android onShared fires when the system Intent.createChooser launches, not when the user finishes picking a target app.', ko: 'Android의 onShared는 사용자가 대상 앱을 선택 완료했을 때가 아니라 시스템 Intent.createChooser가 실행될 때 호출됩니다.' },
      ],
    },
    swiftui: {
      symbol: 'HShareAction',
      module: 'core',
      preview: tr(`HShareAction(
  "«Share|공유»",
  item: URL(string: "https://hana.dev")!,
  subject: "«Hana UI|Hana UI»"
)`),
      usage: tr(`import HanaUICore

HShareAction(
  "«Share report|리포트 공유»",
  item: reportURL,
  subject: "«Monthly Report|월간 리포트»",
  message: "«Here is the latest summary.|최신 요약본입니다.»",
  variant: .outline
)`),
      props: [
        ['title', 'String', '"Share"', { en: 'Button label text', ko: '버튼 레이블 텍스트' }],
        ['item', 'URL | String', '-', { en: 'Shareable URL or String payload passed to SwiftUI ShareLink', ko: 'SwiftUI ShareLink에 전달할 URL 또는 String 페이로드' }],
        ['subject', 'String?', 'nil', { en: 'Optional share subject text', ko: '선택적 공유 제목 텍스트' }],
        ['message', 'String?', 'nil', { en: 'Optional share body message', ko: '선택적 공유 본문 메시지' }],
        ['variant', 'HButtonVariant', '.secondary', { en: 'Button style variant', ko: '버튼 스타일 변형' }],
        ['size', 'HanaControlSize?', 'nil', { en: 'Control size (defaults to theme.defaultControlSize)', ko: '컨트롤 크기(기본값 theme.defaultControlSize)' }],
        ['shape', 'HShape', '.default', { en: 'Corner geometry (.default or .pill)', ko: '모서리 모양 (.default 또는 .pill)' }],
        ['icon', 'HIconName?', '.share', { en: 'Optional leading icon', ko: '선택적 앞쪽 아이콘' }],
        ['block', 'Bool', 'false', { en: 'Expands button to full available width', ko: '버튼을 가용 너비 전체로 확장할지 여부' }],
      ],
      notes: [
        { en: 'Wraps native SwiftUI ShareLink directly so system share sheets, AirDrop, and macOS share extensions work without custom UIKit/AppKit bridges.', ko: '네이티브 SwiftUI ShareLink를 직접 감싸 시스템 공유 시트, AirDrop, macOS 공유 확장이 별도 브리지 없이 동작합니다.' },
      ],
    },
  },

  'window-toolbar': {
    swiftui: {
      symbol: 'HWindowToolbar, View.hanaWindowToolbar',
      module: 'core',
      preview: tr(`NavigationSplitView {
  SidebarView()
} detail: {
  DocumentEditor()
    .hanaWindowToolbar(title: "«Quarterly Plan|분기 계획»", subtitle: "«Edited 2m ago|2분 전 수정됨»") {
      HButton("«Share|공유»", size: .sm) { share() }
    }
}`),
      usage: tr(`import HanaUICore

DetailView()
  .hanaWindowToolbar(
    title: "«Workspace|워크스페이스»",
    subtitle: "«Synced|동기화됨»",
    leading: {
      HIconButton(icon: .menuOpen, label: "Toggle Sidebar") { toggleSidebar() }
    },
    principal: {
      HSegmentedControl(options: modes, selection: $mode)
    },
    trailing: {
      HButton("«Export|내보내기»", size: .sm) { export() }
    }
  )`),
      props: [
        ['title', 'String?', 'nil', { en: 'Window navigationTitle string', ko: '창 navigationTitle 문자열' }],
        ['subtitle', 'String?', 'nil', { en: 'Window navigationSubtitle string (rendered on macOS)', ko: '창 navigationSubtitle 문자열(macOS에서 렌더링)' }],
        ['leading', '@ViewBuilder () -> Leading', 'EmptyView', { en: 'Optional ToolbarItem(placement: .navigation) slot', ko: '선택적 ToolbarItem(placement: .navigation) 슬롯' }],
        ['principal', '@ViewBuilder () -> Principal', 'EmptyView', { en: 'Optional centered ToolbarItem(placement: .principal) slot', ko: '선택적 중앙 ToolbarItem(placement: .principal) 슬롯' }],
        ['trailing', '@ViewBuilder () -> Trailing', 'EmptyView', { en: 'Optional ToolbarItem(placement: .primaryAction) slot', ko: '선택적 ToolbarItem(placement: .primaryAction) 슬롯' }],
      ],
      notes: [
        { en: 'On macOS, attaches both .navigationTitle and .navigationSubtitle with native unified titlebar and Liquid Glass toolbar chrome.', ko: 'macOS에서는 .navigationTitle과 .navigationSubtitle을 함께 적용해 네이티브 통합 타이틀바와 Liquid Glass 툴바 크롬을 사용합니다.' },
        { en: 'On iOS/iPadOS, omits .navigationSubtitle and renders leading/principal/trailing items in the navigation bar.', ko: 'iOS/iPadOS에서는 .navigationSubtitle을 생략하고 내비게이션 바에 슬롯을 배치합니다.' },
      ],
    },
  },

  inspector: {
    swiftui: {
      symbol: 'HInspector, View.hanaInspector',
      module: 'core',
      preview: tr(`@State var showInspector = true

EditorCanvas()
  .hanaInspector(isPresented: $showInspector, title: "«Properties|속성»") {
    InspectorForm()
  }`),
      usage: tr(`import HanaUICore

@State private var inspectorOpen = true

DocumentView()
  .hanaInspector(
    isPresented: $inspectorOpen,
    title: "«Inspector|인스펙터»",
    minWidth: 240,
    idealWidth: 300,
    maxWidth: 420
  ) {
    VStack(alignment: .leading, spacing: 12) {
      Text("«Layer settings|레이어 설정»")
    }
    .padding()
  }`),
      props: [
        ['isPresented', 'Binding<Bool>', '-', { en: 'Controls whether the trailing inspector column is shown', ko: '오른쪽 인스펙터 열 표시 여부 바인딩' }],
        ['title', 'String?', 'nil', { en: 'Optional header title with built-in close HIconButton and HDivider', ko: '닫기 HIconButton과 HDivider가 포함된 선택적 헤더 제목' }],
        ['minWidth', 'CGFloat', '240', { en: 'Minimum inspector column width', ko: '인스펙터 열 최소 너비' }],
        ['idealWidth', 'CGFloat', '300', { en: 'Ideal inspector column width', ko: '인스펙터 열 기본 너비' }],
        ['maxWidth', 'CGFloat', '420', { en: 'Maximum inspector column width', ko: '인스펙터 열 최대 너비' }],
        ['content', '@ViewBuilder () -> InspectorContent', '-', { en: 'Inspector body content', ko: '인스펙터 본문 콘텐츠' }],
      ],
      notes: [
        { en: 'Wraps native SwiftUI .inspector(isPresented:) and .inspectorColumnWidth(min:ideal:max:) with theme.color.surfaceSecondary.', ko: '네이티브 SwiftUI .inspector(isPresented:)와 .inspectorColumnWidth(min:ideal:max:)를 theme.color.surfaceSecondary 배경으로 감쌉니다.' },
      ],
    },
  },

  'menu-commands': {
    swiftui: {
      symbol: 'HanaMenuCommands, HCommandRegistry, HMenuCommand, HMenuShortcut',
      module: 'core',
      preview: tr(`let registry = HCommandRegistry(commands: [
  HMenuCommand(
    title: "«New Note|새 메모»",
    group: "«File|파일»",
    icon: .add,
    shortcut: HMenuShortcut("n", modifiers: .command)
  ) { createNote() },
])

ContentView()
  .hanaCommandRegistry(registry)`),
      usage: tr(`import HanaUICore

// 1. Register commands in your App scene
@main
struct MyApp: App {
  var body: some Scene {
    WindowGroup {
      RootView()
    }
    .commands {
      HanaMenuCommands(title: "«Actions|동작»")
    }
  }
}

// 2. Publish scene-specific commands from any focused view
RootView()
  .hanaCommandRegistry(registry)

// 3. Reuse the exact same registry in HCommandPalette
HCommandPalette(isOpen: $paletteOpen, items: registry.toCommandItems())`),
      props: [
        ['HMenuCommand.title', 'String', '-', { en: 'Command label shown in macOS Menu Bar and HCommandPalette', ko: 'macOS 메뉴 막대와 HCommandPalette에 표시되는 명령 이름' }],
        ['HMenuCommand.group', 'String', '"Actions"', { en: 'Section group name preserving first-seen order', ko: '처음 등장한 순서를 유지하는 섹션 그룹 이름' }],
        ['HMenuCommand.shortcut', 'HMenuShortcut?', 'nil', { en: 'Keyboard shortcut shared between Menu Bar and palette display', ko: '메뉴 막대와 팔레트 배지가 공유하는 단축키' }],
        ['HMenuCommand.disabled', 'Bool', 'false', { en: 'Disables the menu item and palette entry', ko: '메뉴 항목 및 팔레트 항목 비활성화' }],
        ['HCommandRegistry.commands', '[HMenuCommand]', '[]', { en: 'Array of commands published via .hanaCommandRegistry(_:)', ko: '.hanaCommandRegistry(_:)로 게시하는 명령 배열' }],
        ['HanaMenuCommands.title', 'String', '"Commands"', { en: 'Top-level CommandMenu title in the macOS Menu Bar', ko: 'macOS 메뉴 막대 최상위 CommandMenu 제목' }],
      ],
      notes: [
        { en: 'Single source of truth: call registry.toCommandItems() to feed HCommandPalette from the exact same HMenuCommand definitions.', ko: '단일 정본 구조로, registry.toCommandItems()를 호출하면 동일한 HMenuCommand 정의를 HCommandPalette에 그대로 공급할 수 있습니다.' },
      ],
    },
  },

  'native-table': {
    swiftui: {
      symbol: 'HNativeTable',
      module: 'core',
      preview: tr(`HNativeTable(sortedRows, selection: $selection, sortOrder: $sortOrder) {
  TableColumn("«Name|이름»", value: \\.name)
  TableColumn("«Role|역할»", value: \\.role)
}
.onChange(of: sortOrder) { _, order in
  rows.sort(using: order)
}`),
      usage: tr(`import HanaUICore

struct Member: Identifiable, Sendable {
  let id: String
  let name: String
  let role: String
}

@State private var rows: [Member] = initialMembers
@State private var selection: Set<Member.ID> = []
@State private var sortOrder: [KeyPathComparator<Member>] = [
  KeyPathComparator(\\.name)
]

HNativeTable(rows, selection: $selection, sortOrder: $sortOrder) {
  TableColumn("«Name|이름»", value: \\.name)
  TableColumn("«Role|역할»", value: \\.role)
}
.onChange(of: sortOrder) { _, newOrder in
  rows.sort(using: newOrder)
}`),
      props: [
        ['rows', '[Row]', '-', { en: 'Identifiable & Sendable data rows displayed by SwiftUI Table', ko: 'SwiftUI Table이 표시하는 Identifiable & Sendable 데이터 행' }],
        ['selection', 'Binding<Set<Row.ID>>', '.constant([])', { en: 'Multi-selection binding keyed by Row.ID', ko: 'Row.ID 기준 다중 선택 바인딩' }],
        ['sortOrder', 'Binding<[KeyPathComparator<Row>]>', '.constant([])', { en: 'Column sort comparator binding updated when column headers are clicked', ko: '열 헤더 클릭 시 갱신되는 정렬 비교자 바인딩' }],
        ['columns', '@TableColumnBuilder () -> Columns', '-', { en: 'SwiftUI TableColumn definitions', ko: 'SwiftUI TableColumn 정의 빌더' }],
      ],
      notes: [
        { en: 'The caller must sort the input rows array when sortOrder changes (e.g. .onChange(of: sortOrder) { rows.sort(using: sortOrder) }); HNativeTable does not mutate rows internally.', ko: 'sortOrder가 변경될 때 호출자가 입력 rows 배열을 직접 정렬해야 합니다(예: .onChange(of: sortOrder) { rows.sort(using: sortOrder) }). HNativeTable은 내부적으로 rows를 변경하지 않습니다.' },
        { en: 'Uses .tableStyle(.inset(alternatesRowBackgrounds: true)) on macOS and .tableStyle(.automatic) on iOS/iPadOS.', ko: 'macOS에서는 .tableStyle(.inset(alternatesRowBackgrounds: true)), iOS/iPadOS에서는 .tableStyle(.automatic)을 사용합니다.' },
      ],
    },
  },
};

export const NATIVE_ONLY_COMPONENTS: ComponentDoc[] = [
  {
    order: 1,
    slug: 'swipe-actions',
    name: 'Swipe Actions',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Touch swipe-to-reveal row actions mapped to native Compose SwipeToDismissBox and SwiftUI swipeActions.',
      ko: '네이티브 Compose SwipeToDismissBox와 SwiftUI swipeActions에 매핑된 터치 스와이프 행 액션입니다.',
    },
    examples: [],
    tokens: ['--color-danger', '--color-accent', '--color-surface-secondary', '--space-2'],
  },
  {
    order: 2,
    slug: 'bottom-action-bar',
    name: 'Bottom Action Bar',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Safe-area-pinned primary action bar for mobile checkout, onboarding, and form flows.',
      ko: '모바일 결제, 온보딩, 폼 흐름을 위한 안전 영역 고정 하단 액션 바입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--radius-xl', '--space-4', '--space-5'],
  },
  {
    order: 3,
    slug: 'large-header',
    name: 'Large Header',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Collapsing large navigation title header following Android LargeTopAppBar and iOS large title conventions.',
      ko: 'Android LargeTopAppBar와 iOS 큰 제목 스크롤 축소 규약을 따르는 대형 내비게이션 헤더입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--color-text-primary', '--text-title-1-size'],
  },
  {
    order: 4,
    slug: 'date-picker',
    name: 'Date Picker',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Native platform calendar, compact, and wheel date selection wrapper styled with Hana semantic tokens.',
      ko: 'Hana 시맨틱 토큰으로 스타일링된 네이티브 플랫폼 캘린더·컴팩트·휠 날짜 선택기입니다.',
    },
    examples: [],
    tokens: ['--color-surface-overlay', '--color-accent', '--radius-xl'],
  },
  {
    order: 5,
    slug: 'time-picker',
    name: 'Time Picker',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Native platform clock dial and compact time selection wrapper styled with Hana semantic tokens.',
      ko: 'Hana 시맨틱 토큰으로 스타일링된 네이티브 플랫폼 시계 다이얼·컴팩트 시간 선택기입니다.',
    },
    examples: [],
    tokens: ['--color-surface-overlay', '--color-accent', '--color-accent-subtle'],
  },
  {
    order: 6,
    slug: 'otp-input',
    name: 'OTP Input',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Segmented one-time verification code input with paste handling and OS SMS autofill support.',
      ko: '붙여넣기와 OS SMS 자동완성을 지원하는 분할형 일회용 인증 코드 입력기입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--color-focus-ring', '--color-danger', '--radius-md'],
  },
  {
    order: 7,
    slug: 'keyboard-accessory-bar',
    name: 'Keyboard Accessory Bar',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Software keyboard input accessory toolbar with previous/next field navigation and dismissal.',
      ko: '이전/다음 필드 이동과 키보드 닫기 버튼을 제공하는 소프트웨어 키보드 상단 보조 툴바입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--color-accent-text', '--space-2'],
  },
  {
    order: 8,
    slug: 'floating-action-button',
    name: 'Floating Action Button',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Android Compose floating primary action button supporting standard and animated extended states.',
      ko: '표준 상태와 애니메이션 확장 상태를 지원하는 Android Compose 전용 플로팅 액션 버튼입니다.',
    },
    examples: [],
    tokens: ['--color-accent', '--color-text-on-accent', '--shadow-lg', '--radius-lg'],
  },
  {
    order: 9,
    slug: 'carousel',
    name: 'Carousel',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Paged horizontal snap carousel backed by Compose HorizontalPager and SwiftUI scrollTargetBehavior.',
      ko: 'Compose HorizontalPager와 SwiftUI scrollTargetBehavior 기반의 페이지 단위 가로 스냅 캐러셀입니다.',
    },
    examples: [],
    tokens: ['--color-accent', '--color-border-strong', '--space-4'],
  },
  {
    order: 10,
    slug: 'permission-prompt',
    name: 'Permission Prompt',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Pre-system rationale card explaining OS runtime permissions and routing denied users to Settings.',
      ko: 'OS 런타임 권한 사유를 안내하고 거부 상태 사용자를 시스템 설정으로 연결하는 가이드 카드입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--color-accent-subtle', '--color-warning-subtle', '--radius-xl'],
  },
  {
    order: 11,
    slug: 'share-action',
    name: 'Share Action',
    category: 'Mobile Native',
    nativeOnly: true,
    description: {
      en: 'Native OS share sheet trigger wrapping SwiftUI ShareLink on Apple platforms and Intent.ACTION_SEND on Android.',
      ko: 'Apple 플랫폼의 SwiftUI ShareLink와 Android Intent.ACTION_SEND를 감싼 네이티브 공유 시트 트리거입니다.',
    },
    examples: [],
    tokens: ['--color-surface-secondary', '--color-border-strong'],
  },
  {
    order: 1,
    slug: 'window-toolbar',
    name: 'Window Toolbar',
    category: 'macOS Native',
    nativeOnly: true,
    description: {
      en: 'Unified macOS window titlebar, subtitle, and toolbar chrome modifier built on native SwiftUI toolbar.',
      ko: '네이티브 SwiftUI toolbar 기반의 통합 macOS 창 타이틀바, 부제목, 툴바 크롬 모디파이어입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--color-text-primary'],
  },
  {
    order: 2,
    slug: 'inspector',
    name: 'Inspector',
    category: 'macOS Native',
    nativeOnly: true,
    description: {
      en: 'Native trailing inspector column powered by SwiftUI inspector(isPresented:) with configurable column widths.',
      ko: '너비 제약과 헤더를 갖춘 SwiftUI inspector(isPresented:) 기반의 네이티브 오른쪽 인스펙터 열입니다.',
    },
    examples: [],
    tokens: ['--color-surface-secondary', '--color-border', '--space-4'],
  },
  {
    order: 3,
    slug: 'menu-commands',
    name: 'Menu Commands',
    category: 'macOS Native',
    nativeOnly: true,
    description: {
      en: 'Focused scene command registry driving both macOS Menu Bar Commands and HCommandPalette.',
      ko: 'macOS 메뉴 막대 명령과 HCommandPalette를 동시에 구동하는 포커스 씬 명령 레지스트리입니다.',
    },
    examples: [],
    tokens: ['--color-text-primary', '--color-border'],
  },
  {
    order: 4,
    slug: 'native-table',
    name: 'Native Table',
    category: 'macOS Native',
    nativeOnly: true,
    description: {
      en: 'Native SwiftUI multi-column sortable and selectable Table wrapper for macOS and iPadOS.',
      ko: 'macOS와 iPadOS를 위한 네이티브 SwiftUI 다중 열 정렬·선택 테이블 래퍼입니다.',
    },
    examples: [],
    tokens: ['--color-surface', '--color-border', '--radius-md'],
  },
];
