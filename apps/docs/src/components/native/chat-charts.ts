import type { ComponentNativeEntry } from '../types';

export const CHAT_CHARTS_NATIVE: Record<string, ComponentNativeEntry> = {
  attachment: {
    compose: {
      symbol: 'HAttachment',
      module: 'chat',
      preview: `Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HAttachment(
        name = "Quarterly Report.pdf",
        meta = "26 KB",
        onRemove = { /* remove attachment */ },
    )
    HAttachment(
        name = "photo.png",
        meta = "1.2 MB",
        preview = {
            Image(
                painter = painterResource(R.drawable.sample_photo),
                contentDescription = null,
                contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize(),
            )
        },
        onRemove = { /* remove attachment */ },
    )
}`,
      usage: `import com.dokdo2013.hana.ui.chat.HAttachment
import com.dokdo2013.hana.ui.chat.HAttachmentStatus

HAttachment(
    name = file.name,
    meta = file.formattedSize,
    status = file.status,
    progress = file.uploadProgress,
    onRetry = { retryUpload(file.id) },
    onRemove = { removeAttachment(file.id) },
    onClick = { openPreview(file) },
)`,
      examples: {
        '파일과 이미지': `Row(
    modifier = Modifier.horizontalScroll(rememberScrollState()),
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3),
) {
    HAttachment(name = "Quarterly Report.pdf", meta = "26 KB")
    HAttachment(name = "server.log", meta = "1.8 KB")
    HAttachment(name = "archive.zip", meta = "48.2 MB")
    HAttachment(
        name = "brand-mark.png",
        meta = "140 KB",
        preview = {
            Image(
                painter = painterResource(R.drawable.brand_mark),
                contentDescription = null,
                contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize(),
            )
        },
    )
}`,
        '올리는 중과 실패': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HAttachment(
        name = "notes.pdf",
        meta = "480 KB",
        status = HAttachmentStatus.Uploading,
        progress = 0.42f,
        onRemove = { cancelUpload("notes") },
    )
    HAttachment(
        name = "photo.png",
        meta = "Uploading",
        status = HAttachmentStatus.Uploading,
        progress = null,
        onRemove = { cancelUpload("photo") },
    )
    HAttachment(
        name = "clip.mov",
        meta = "Exceeds 30 MB limit",
        status = HAttachmentStatus.Failed,
        onRetry = { retryUpload("clip") },
        onRemove = { removeAttachment("clip") },
    )
}`,
        '링크로 열기': `val uriHandler = LocalUriHandler.current

HAttachment(
    name = "design-spec.pdf",
    meta = "1.4 MB",
    onClick = { uriHandler.openUri("https://example.com/design-spec.pdf") },
)`,
      },
      props: [
        ['name', 'String', 'required', { en: 'File or media name shown on a single truncated line.', ko: '한 줄 말줄임으로 표시되는 파일 또는 미디어 이름.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the attachment card container.', ko: '첨부 카드 컨테이너에 적용할 Modifier.' }],
        ['meta', 'String?', 'null', { en: 'Secondary metadata such as formatted file size or failure reason.', ko: '파일 크기나 실패 사유 같은 보조 메타 텍스트.' }],
        ['status', 'HAttachmentStatus', 'HAttachmentStatus.Ready', { en: 'Upload lifecycle state: Ready, Uploading, or Failed.', ko: '업로드 상태: Ready, Uploading, Failed.' }],
        ['progress', 'Float?', 'null', { en: 'Determinate upload progress (0f..1f) rendered with HProgress when Uploading; null shows indeterminate.', ko: 'Uploading일 때 HProgress로 표시하는 진행률(0f..1f). null이면 불확정 상태.' }],
        ['preview', '(@Composable () -> Unit)?', 'null', { en: 'Optional thumbnail slot rendered in the leading 36dp rounded frame; defaults to FileText icon.', ko: '앞쪽 정사각 썸네일 슬롯. 생략하면 FileText 아이콘을 표시.' }],
        ['onRemove', '(() -> Unit)?', 'null', { en: 'Callback that reveals the trailing close HIconButton.', ko: '전달하면 오른쪽 제거 HIconButton을 표시하는 콜백.' }],
        ['onRetry', '(() -> Unit)?', 'null', { en: 'Callback that reveals the retry HIconButton when status is Failed.', ko: 'status가 Failed일 때 다시 시도 버튼을 표시하는 콜백.' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Tap handler for opening a file preview or external URI.', ko: '파일 미리보기나 외부 URI를 열기 위한 탭 핸들러.' }],
      ],
      notes: [
        {
          en: 'When status is HAttachmentStatus.Uploading, HAttachment embeds HProgress along the bottom edge, switching automatically between determinate (progress != null) and indeterminate bars.',
          ko: 'status가 HAttachmentStatus.Uploading이면 카드 하단에 HProgress를 표시하며, progress 값 유무에 따라 확정형과 불확정형 진행 막대를 자동 전환합니다.',
        },
        {
          en: 'Failed attachments switch the border stroke to HanaTheme.color.danger and meta text to HTextTone.Danger, pairing onRetry and onRemove icon buttons at the trailing edge.',
          ko: '실패 상태에서는 테두리를 HanaTheme.color.danger로, 메타 텍스트를 HTextTone.Danger로 바꾸고 오른쪽 끝에 재시도·제거 아이콘 버튼을 배치합니다.',
        },
        {
          en: 'Provide an image loader composable (such as Coil AsyncImage) inside the preview slot; the container clips it to HanaTheme.radius.sm automatically.',
          ko: 'preview 슬롯에 Coil AsyncImage 같은 이미지 로더를 넣으면 컨테이너가 자동으로 HanaTheme.radius.sm 모서리로 클리핑합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HAttachment, HAttachmentItem',
      module: 'chat',
      preview: `HStack(spacing: 8) {
    HAttachment(
        item: HAttachmentItem(name: "Quarterly Report.pdf", sizeText: "26 KB", kind: .file),
        onRemove: { /* remove */ }
    )
    HAttachment(
        item: HAttachmentItem(
            name: "photo.png",
            sizeText: "1.2 MB",
            kind: .image,
            thumbnailURL: URL(string: "https://example.com/photo.png")
        ),
        onRemove: { /* remove */ }
    )
}`,
      usage: `import HanaUIChat

HAttachment(
    item: HAttachmentItem(
        name: file.name,
        sizeText: file.formattedSize,
        kind: file.kind,
        thumbnailURL: file.thumbnailURL,
        status: file.status,
        progress: file.progress
    ),
    onRemove: { removeAttachment(file.id) },
    onRetry: { retryUpload(file.id) },
    onTap: { openPreview(file) }
)`,
      examples: {
        '파일과 이미지': `HFlowLayout(spacing: 8, lineSpacing: 8) {
    HAttachment(item: HAttachmentItem(name: "Quarterly Report.pdf", sizeText: "26 KB", kind: .file))
    HAttachment(item: HAttachmentItem(name: "server.log", sizeText: "1.8 KB", kind: .code))
    HAttachment(item: HAttachmentItem(name: "voice-note.m4a", sizeText: "2.4 MB", kind: .audio))
    HAttachment(
        item: HAttachmentItem(
            name: "preview.png",
            sizeText: "140 KB",
            kind: .image,
            thumbnailURL: URL(string: "https://example.com/preview.png")
        )
    )
}`,
        '올리는 중과 실패': `VStack(alignment: .leading, spacing: 8) {
    HAttachment(
        item: HAttachmentItem(
            name: "notes.pdf",
            sizeText: "480 KB",
            kind: .file,
            status: .uploading,
            progress: 0.42
        ),
        onRemove: { cancelUpload("notes") }
    )
    HAttachment(
        item: HAttachmentItem(
            name: "photo.png",
            kind: .image,
            status: .uploading
        ),
        onRemove: { cancelUpload("photo") }
    )
    HAttachment(
        item: HAttachmentItem(
            name: "clip.mov",
            kind: .video,
            status: .failed
        ),
        onRemove: { removeAttachment("clip") },
        onRetry: { retryUpload("clip") }
    )
}`,
        '링크로 열기': `@Environment(\\.openURL) private var openURL

HAttachment(
    item: HAttachmentItem(name: "design-spec.pdf", sizeText: "1.4 MB", kind: .file),
    onTap: {
        if let url = URL(string: "https://example.com/design-spec.pdf") {
            openURL(url)
        }
    }
)`,
      },
      props: [
        ['item', 'HAttachmentItem', 'required', { en: 'Immutable model describing id, name, sizeText, kind (.file/.image/.audio/.video/.code), thumbnailURL, status, and progress.', ko: 'id, name, sizeText, kind(.file/.image/.audio/.video/.code), thumbnailURL, status, progress를 담는 모델.' }],
        ['onRemove', '(() -> Void)?', 'nil', { en: 'Optional handler displaying the trailing remove HIconButton.', ko: '전달 시 오른쪽 제거 HIconButton을 표시하는 핸들러.' }],
        ['onRetry', '(() -> Void)?', 'nil', { en: 'Optional handler displaying the retry HIconButton when item.status == .failed.', ko: 'item.status == .failed일 때 재시도 버튼을 표시하는 핸들러.' }],
        ['onTap', '(() -> Void)?', 'nil', { en: 'Tap handler invoked on the attachment surface (e.g., QuickLook or openURL).', ko: '첨부 카드 탭 시 호출되는 핸들러(QuickLook이나 openURL 연동).' }],
        ['item.kind', 'HAttachmentKind', '.file', { en: 'Selects leading icon (.fileText, .image, .waveform, .video, .code) or AsyncImage thumbnail when .image with thumbnailURL.', ko: '앞쪽 아이콘을 결정하며 .image와 thumbnailURL이 함께 있으면 AsyncImage 썸네일을 렌더링.' }],
        ['item.status', 'HAttachmentStatus', '.ready', { en: 'Attachment upload state: .ready, .uploading, or .failed.', ko: '첨부 업로드 상태: .ready, .uploading, .failed.' }],
        ['item.progress', 'Double?', 'nil', { en: 'Fraction 0.0...1.0 rendered via compact HProgress when .uploading; nil displays "Uploading…".', ko: '.uploading 상태에서 소형 HProgress로 표시할 0.0...1.0 진행률. nil이면 "Uploading…" 표시.' }],
      ],
      notes: [
        {
          en: 'Image attachments with thumbnailURL load asynchronously via SwiftUI AsyncImage inside a 32x32pt rounded container and fall back to HIcon(.image) while loading or on failure.',
          ko: 'thumbnailURL이 있는 이미지 첨부는 32x32pt 둥근 프레임 안에서 SwiftUI AsyncImage로 비동기 로드되며, 로딩 중이나 실패 시 HIcon(.image)로 폴백합니다.',
        },
        {
          en: 'Size metadata uses tabular numerals (.hanaText(theme.typography.caption2, tabular: true)) so horizontally aligned chips in HPromptInput or HMessage keep stable widths.',
          ko: '크기 메타 텍스트는 고정폭 숫자(tabular: true)를 사용해 HPromptInput이나 HMessage 안에서 여러 칩이 나란히 놓여도 너비가 흔들리지 않습니다.',
        },
        {
          en: 'Pair onTap with QuickLook previewSheet on iOS/iPadOS or NSWorkspace.shared.open on macOS for native file inspection.',
          ko: 'iOS/iPadOS에서는 QuickLook previewSheet, macOS에서는 NSWorkspace.shared.open을 onTap에 연결해 네이티브 파일 미리보기를 제공할 수 있습니다.',
        },
      ],
    },
  },

  chart: {
    compose: {
      symbol: 'HChart, HBarChart, HLineChart',
      module: 'charts',
      preview: `HCard {
    HLineChart(
        labels = listOf("Jan", "Feb", "Mar", "Apr", "May", "Jun"),
        series = listOf(
            HChartSeries(name = "This year", values = listOf(14f, 18f, 17f, 22f, 21f, 26f)),
            HChartSeries(
                name = "Last year",
                values = listOf(10f, 12f, 15f, 14f, 16f, 15f),
                color = HanaTheme.color.textTertiary,
            ),
        ),
    )
}`,
      usage: `import com.dokdo2013.hana.ui.charts.HBarChart
import com.dokdo2013.hana.ui.charts.HChart
import com.dokdo2013.hana.ui.charts.HChartKind
import com.dokdo2013.hana.ui.charts.HChartReferenceLine
import com.dokdo2013.hana.ui.charts.HChartSeries
import com.dokdo2013.hana.ui.charts.HLineChart

HLineChart(
    labels = weeks,
    series = listOf(
        HChartSeries(name = "Actual", values = weights),
    ),
    referenceLine = HChartReferenceLine(value = 70f, label = "Goal 70kg"),
)`,
      examples: {
        'Band, Points and Reference': `HCard {
    HLineChart(
        labels = listOf("W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"),
        series = listOf(
            HChartSeries(
                name = "Actual",
                values = listOf(74.2f, 73.8f, 73.1f, 72.9f, 72.2f, 71.7f, 71.4f, 70.8f),
            ),
            HChartSeries(
                name = "Forecast",
                values = listOf(74.0f, 73.6f, 73.2f, 72.8f, 72.3f, 71.9f, 71.5f, 71.0f),
                color = HanaTheme.color.data2,
            ),
        ),
        showPoints = true,
        referenceLine = HChartReferenceLine(value = 70f, label = "Goal 70kg"),
        chartHeight = 220.dp,
    )
}`,
        'Two Axes and Format': `HCard {
    HLineChart(
        labels = listOf("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"),
        series = listOf(
            HChartSeries(name = "Calories (kcal)", values = listOf(1850f, 2100f, 1920f, 1780f, 2240f, 2050f, 1890f)),
            HChartSeries(name = "Target (kcal)", values = listOf(2000f, 2000f, 2000f, 2000f, 2000f, 2000f, 2000f), color = HanaTheme.color.data3),
        ),
        showGrid = true,
        showLegend = true,
    )
}`,
        'Bar Chart': `HCard {
    HBarChart(
        labels = listOf("Mon", "Tue", "Wed", "Thu", "Fri"),
        series = listOf(
            HChartSeries(name = "Completed", values = listOf(12f, 19f, 15f, 24f, 18f)),
            HChartSeries(name = "Pending", values = listOf(4f, 6f, 3f, 5f, 2f)),
        ),
        referenceLine = HChartReferenceLine(value = 20f, label = "Daily goal"),
    )
}`,
        'Selectable Stacked Bars': `// Note: Android Compose HChart/HBarChart renders multi-series as grouped bars
// (stacked = true is currently Apple SwiftUI only).
var selectedIndex by remember { mutableStateOf<Int?>(null) }

HCard {
    HChart(
        kind = HChartKind.Bar,
        labels = listOf("Mon", "Tue", "Wed", "Thu", "Fri"),
        series = listOf(
            HChartSeries(name = "Claude", values = listOf(42f, 56f, 38f, 61f, 49f)),
            HChartSeries(name = "Gemini", values = listOf(28f, 31f, 44f, 35f, 40f)),
            HChartSeries(name = "Codex", values = listOf(15f, 18f, 22f, 19f, 25f)),
        ),
        selectedIndex = selectedIndex,
        onSelectIndex = { selectedIndex = it },
    )
}`,
      },
      props: [
        ['labels', 'List<String>', 'required', { en: 'Category labels rendered along the X-axis.', ko: 'X축에 표시되는 카테고리 레이블 목록.' }],
        ['series', 'List<HChartSeries>', 'required', { en: 'Data series list; each HChartSeries holds name, values: List<Float>, and optional color.', ko: '데이터 시리즈 목록. 각 HChartSeries는 name, values: List<Float>, 선택 color를 가짐.' }],
        ['kind', 'HChartKind', 'HChartKind.Bar', { en: 'Chart type for unified HChart entry point: HChartKind.Bar or HChartKind.Line.', ko: '통합 HChart 진입점의 차트 종류: HChartKind.Bar 또는 HChartKind.Line.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer chart column.', ko: '바깥 차트 Column에 적용할 Modifier.' }],
        ['chartHeight', 'Dp?', 'null', { en: 'Optional plot canvas height; defaults to HanaTheme.space.s12 * 3.', ko: '플롯 캔버스 높이. 생략 시 HanaTheme.space.s12 * 3.' }],
        ['showGrid', 'Boolean', 'true', { en: 'Draws horizontal gridlines aligned with computed Y-axis ticks.', ko: '계산된 Y축 눈금에 맞춰 가로 격자선을 표시.' }],
        ['showPoints', 'Boolean', 'true', { en: 'HLineChart only: draws circular data markers at each vertex.', ko: 'HLineChart 전용: 각 데이터 지점에 원형 점을 표시.' }],
        ['showLegend', 'Boolean', 'series.size > 1', { en: 'Shows a wrapping FlowRow legend above the plot area.', ko: '플롯 상단에 줄바꿈되는 FlowRow 범례를 표시.' }],
        ['referenceLine', 'HChartReferenceLine?', 'null', { en: 'Optional dashed horizontal threshold line with value, label, and color.', ko: 'value, label, color를 갖는 가로 점선 기준선.' }],
        ['selectedIndex', 'Int?', 'null', { en: 'Controlled active category index; non-selected bars dim to dataMuted and line charts show a crosshair.', ko: '제어형 선택 인덱스. 비선택 막대는 dataMuted로 흐려지고 선 차트에는 세로 기준선이 표시됨.' }],
        ['onSelectIndex', '((Int) -> Unit)?', 'null', { en: 'Callback invoked when the user taps a bar group or line column.', ko: '사용자가 막대 그룹이나 선 구간을 탭했을 때 호출되는 콜백.' }],
      ],
      notes: [
        {
          en: 'Series without an explicit color automatically cycle through HanaColorScheme.dataColorAt(index) using semantic data1..data8 tokens across Light and Dark themes.',
          ko: 'color를 지정하지 않은 시리즈는 라이트·다크 테마 모두에서 시맨틱 data1..data8 토큰을 순환하는 HanaColorScheme.dataColorAt(index)를 자동 적용합니다.',
        },
        {
          en: 'Canvas rendering uses computeChartBounds with 5% headroom and tabular numerals on Y-axis ticks, with zero external charting library dependencies.',
          ko: '외부 차트 라이브러리 없이 Canvas와 computeChartBounds(상단 5% 여유)로 직접 그리며, Y축 눈금에는 고정폭 숫자(tabularNums)를 사용합니다.',
        },
        {
          en: 'Uncontrolled selection works out of the box on tap via pointerInput(detectTapGestures), or pass selectedIndex and onSelectIndex to synchronize with a detail card.',
          ko: 'pointerInput(detectTapGestures)으로 탭 선택이 기본 동작하며, selectedIndex와 onSelectIndex를 넘기면 외부 상세 카드와 상태를 동기화할 수 있습니다.',
        },
        {
          en: 'Multi-series Compose HBarChart renders bars grouped side by side; stacked bars are currently available on Apple SwiftUI (stacked: true).',
          ko: 'Compose HBarChart는 다중 시리즈를 나란히 묶은 그룹 막대로 렌더링하며, 누적 막대(stacked: true)는 현재 Apple SwiftUI에서만 지원됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HChart, HBarChart, HLineChart, HChartLegend',
      module: 'charts',
      preview: `HCard {
    HLineChart(
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        series: [
            HChartSeries(name: "This year", values: [14, 18, 17, 22, 21, 26]),
            HChartSeries(name: "Last year", values: [10, 12, 15, 14, 16, 15], colorIndex: 1)
        ]
    )
}`,
      usage: `import HanaUICharts

HLineChart(
    labels: weeks,
    series: [
        HChartSeries(name: "Actual", values: weights)
    ],
    referenceLine: HChartReferenceLine(value: 70, label: "Goal 70kg", tone: .accent),
    showDots: true,
    showArea: true
)`,
      examples: {
        'Band, Points and Reference': `HCard {
    HLineChart(
        labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
        series: [
            HChartSeries(name: "Actual", values: [74.2, 73.8, 73.1, 72.9, 72.2, 71.7, 71.4, 70.8]),
            HChartSeries(name: "Forecast", values: [74.0, 73.6, 73.2, 72.8, 72.3, 71.9, 71.5, 71.0], colorIndex: 2)
        ],
        referenceLine: HChartReferenceLine(value: 70, label: "Goal 70kg", tone: .success),
        showDots: true,
        showArea: true,
        height: 220
    )
}`,
        'Two Axes and Format': `HCard {
    HLineChart(
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        series: [
            HChartSeries(name: "Calories", values: [1850, 2100, 1920, 1780, 2240, 2050, 1890]),
            HChartSeries(name: "Target", values: [2000, 2000, 2000, 2000, 2000, 2000, 2000], colorIndex: 3)
        ],
        showDots: false,
        showLegend: true,
        showGrid: true
    )
}`,
        'Bar Chart': `HCard {
    HBarChart(
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        values: [12, 19, 15, 24, 18],
        seriesName: "Completed",
        referenceLine: HChartReferenceLine(value: 20, label: "Goal", tone: .accent)
    )
}`,
        'Selectable Stacked Bars': `HCard {
    HChart(
        kind: .bar,
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        series: [
            HChartSeries(name: "Claude", values: [42, 56, 38, 61, 49]),
            HChartSeries(name: "Gemini", values: [28, 31, 44, 35, 40]),
            HChartSeries(name: "Codex", values: [15, 18, 22, 19, 25])
        ],
        stacked: true,
        showLegend: true,
        height: 220
    )
}`,
      },
      props: [
        ['kind', 'HChartKind', '.bar', { en: 'Chart mode for unified HChart: .bar or .line.', ko: '통합 HChart의 표시 방식: .bar 또는 .line.' }],
        ['labels', '[String]', 'required', { en: 'Category labels along the X-axis.', ko: 'X축 카테고리 레이블 배열.' }],
        ['series', '[HChartSeries]', 'required', { en: 'Series array; each item accepts id, name, values: [Double], colorIndex, and custom color.', ko: '시리즈 배열. 각 항목은 id, name, values: [Double], colorIndex, 커스텀 color를 지원.' }],
        ['stacked', 'Bool', 'false', { en: 'HChart / HBarChart: stacks series vertically per category instead of clustering side by side.', ko: 'HChart / HBarChart 전용: 막대를 나란히 배치하는 대신 세로로 누적.' }],
        ['referenceLine', 'HChartReferenceLine?', 'nil', { en: 'Dashed horizontal reference threshold with value, optional pill label, and HTone.', ko: '값, 선택 캡슐 레이블, HTone을 갖는 점선 기준선.' }],
        ['showDots', 'Bool', 'true', { en: 'HLineChart only: renders point markers along each line path.', ko: 'HLineChart 전용: 선 경로 위에 데이터 점 마커 표시.' }],
        ['showArea', 'Bool', 'false', { en: 'HLineChart only: fills a translucent 14% area gradient beneath each line.', ko: 'HLineChart 전용: 각 선 아래에 반투명 영역 채우기 표시.' }],
        ['showLegend', 'Bool', 'true', { en: 'Shows HChartLegend below the chart when more than one series is present.', ko: '시리즈가 2개 이상일 때 차트 아래에 HChartLegend를 표시.' }],
        ['showGrid', 'Bool', 'true', { en: 'Draws 4 horizontal guide lines behind the plot.', ko: '플롯 뒤에 4개의 가로 안내선을 표시.' }],
        ['height', 'CGFloat', '200', { en: 'Fixed frame height for the plot and X-axis label row.', ko: '플롯과 X축 레이블 행의 고정 높이.' }],
      ],
      notes: [
        {
          en: 'On macOS and iPadOS with a pointer, HBarChart highlights clusters via .onHover; on iOS touch screens, tapping a bar triggers HanaHaptics.selection() and opens an inline tooltip banner.',
          ko: 'macOS와 iPadOS 포인터 환경에서는 .onHover로 막대를 강조하며, iOS 터치에서는 탭 시 HanaHaptics.selection() 햅틱과 함께 상단 인라인 툴팁 배너를 엽니다.',
        },
        {
          en: 'HLineChart supports continuous DragGesture(minimumDistance: 0) scrubbing across both iOS and macOS, updating the vertical guide line and tabular readout banner in real time.',
          ko: 'HLineChart는 iOS와 macOS 모두에서 DragGesture(minimumDistance: 0) 드래그 스크러빙을 지원해 세로 가이드선과 고정폭 수치 배너를 실시간 갱신합니다.',
        },
        {
          en: 'Colors resolve via HanaColorScheme.dataColor(at:) across data1..data8 semantic tokens, or override per series with colorIndex or custom color.',
          ko: '색상은 data1..data8 시맨틱 토큰을 순환하는 HanaColorScheme.dataColor(at:)으로 자동 배정되며, colorIndex나 커스텀 color로 재정의할 수 있습니다.',
        },
      ],
    },
  },

  'code-block': {
    compose: {
      symbol: 'HCodeBlock',
      module: 'chat',
      preview: `HCodeBlock(
    language = "kotlin",
    code = """
        import com.dokdo2013.hana.ui.core.HButton

        @Composable
        fun SaveAction(onSave: () -> Unit) {
            HButton(text = "Save", onClick = onSave)
        }
    """.trimIndent(),
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HCodeBlock

HCodeBlock(
    code = source,
    language = "kotlin",
    title = "SaveAction.kt",
    showLineNumbers = true,
    highlightLines = setOf(4, 5),
    maxCollapsedLines = 16,
)`,
      examples: {
        Languages: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HCodeBlock(
        language = "bash",
        code = "curl -s https://api.example.com/v1/health | jq .status",
    )
    HCodeBlock(
        language = "json",
        code = "{\\n  \\"status\\": \\"ok\\",\\n  \\"latencyMs\\": 18\\n}",
    )
}`,
        Diff: `HCodeBlock(
    language = "diff",
    title = "Theme.kt",
    showLineNumbers = true,
    highlightLines = setOf(3, 4),
    code = """
          val radius = HanaTheme.radius.md
        - val border = HanaTheme.color.border
        + val border = HanaTheme.color.borderStrong
          val surface = HanaTheme.color.surface
    """.trimIndent(),
)`,
        'Highlighted Lines': `HCodeBlock(
    language = "kotlin",
    showLineNumbers = true,
    highlightLines = setOf(2, 3),
    code = """
        fun computeTotal(items: List<Int>): Int {
            require(items.isNotEmpty())
            return items.sum()
        }
    """.trimIndent(),
)`,
        'Line Numbers and Folding': `HCodeBlock(
    language = "kotlin",
    title = "LongOutput.kt",
    showLineNumbers = true,
    maxCollapsedLines = 8,
    code = (1..24).joinToString("\\n") { "println(\\"line $it\\")" },
)`,
        Bare: `HCodeBlock(
    code = "pnpm typecheck && pnpm test",
    showCopy = false,
)`,
        'Title and Actions': `HCodeBlock(
    title = "build.gradle.kts",
    language = "kotlin",
    showLineNumbers = true,
    wrap = true,
    showCopy = true,
    code = """
        dependencies {
            implementation("com.dokdo2013.hana:hana-ui-chat:0.4.0")
        }
    """.trimIndent(),
)`,
        InlineCode: `HText(
    text = buildAnnotatedString {
        append("Run ")
        withStyle(SpanStyle(fontFamily = HanaTheme.typography.code.fontFamily, background = HanaTheme.color.surfaceSecondary)) {
            append(" ./gradlew test ")
        }
        append(" before pushing.")
    },
)`,
      },
      props: [
        ['code', 'String', 'required', { en: 'Raw code string rendered line by line in Geist Mono (HTextVariant.Code).', ko: 'Geist Mono(HTextVariant.Code)로 줄 단위 렌더링되는 원본 코드 문자열.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the code block surface.', ko: '코드 블록 카드에 적용할 Modifier.' }],
        ['language', 'String?', 'null', { en: 'Optional language label rendered as an HTag in the header bar.', ko: '헤더 바에 HTag로 표시되는 선택 언어 레이블.' }],
        ['title', 'String?', 'null', { en: 'Optional filename or caption displayed at the leading edge of the header.', ko: '헤더 왼쪽에 표시되는 파일명 또는 제목.' }],
        ['showLineNumbers', 'Boolean', 'false', { en: 'Displays tabular-numeral 1-based line numbers in a fixed-width gutter.', ko: '고정폭 숫자 1-based 줄번호 거터를 표시.' }],
        ['highlightLines', 'Set<Int>', 'emptySet()', { en: '1-based line numbers tinted with translucent accentSubtle background.', ko: '반투명 accentSubtle 배경으로 강조할 1-based 줄번호 집합.' }],
        ['wrap', 'Boolean', 'false', { en: 'Initial soft-wrap state; users can toggle wrap vs horizontal scroll from the header.', ko: '초기 줄바꿈 여부. 헤더의 버튼으로 줄바꿈과 가로 스크롤을 전환 가능.' }],
        ['maxCollapsedLines', 'Int?', 'null', { en: 'When set and line count exceeds this limit, folds excess lines with a "Show all N lines" toggle button.', ko: '지정한 줄 수를 넘으면 나머지 줄을 접고 전체 보기 토글 버튼을 표시.' }],
        ['showCopy', 'Boolean', 'true', { en: 'Shows the clipboard copy HIconButton in the header.', ko: '헤더에 클립보드 복사 HIconButton 표시 여부.' }],
      ],
      notes: [
        {
          en: 'All code lines and gutter numbers use HTextVariant.Code mapped to bundled Geist Mono typography with tabularNums = true so columns align cleanly.',
          ko: '모든 코드 줄과 줄번호는 번들된 Geist Mono 서체의 HTextVariant.Code와 tabularNums = true를 사용해 열 정렬이 흐트러지지 않습니다.',
        },
        {
          en: 'Copy writes directly to Android clipboard via LocalClipboardManager.current.setText(AnnotatedString(code)) and swaps the icon from Copy to ClipboardCheck.',
          ko: '복사 버튼은 LocalClipboardManager.current.setText(AnnotatedString(code))로 안드로이드 클립보드에 즉시 복사하고 아이콘을 ClipboardCheck로 전환합니다.',
        },
        {
          en: 'When title, language, and showCopy are all absent/false, the header bar is omitted completely for bare command blocks.',
          ko: 'title과 language가 없고 showCopy가 false이면 헤더 바를 완전히 생략해 간결한 명령어 박스로 렌더링합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HCodeBlock',
      module: 'chat',
      preview: `HCodeBlock(
    code: """
    import HanaUICore

    struct SaveAction: View {
        let onSave: () -> Void
        var body: some View {
            HButton("Save", action: onSave)
        }
    }
    """,
    language: "swift"
)`,
      usage: `import HanaUIChat

HCodeBlock(
    code: source,
    language: "swift",
    title: "SaveAction.swift",
    showLineNumbers: true,
    highlightLines: [4, 5],
    collapsible: true,
    wrapLines: false
)`,
      examples: {
        Languages: `VStack(spacing: 12) {
    HCodeBlock(
        code: "curl -s https://api.example.com/v1/health | jq .status",
        language: "bash"
    )
    HCodeBlock(
        code: "{\\n  \\"status\\": \\"ok\\",\\n  \\"latencyMs\\": 18\\n}",
        language: "json"
    )
}`,
        Diff: `HCodeBlock(
    code: """
      let radius = theme.radius.md
    - let border = theme.color.border
    + let border = theme.color.borderStrong
      let surface = theme.color.surface
    """,
    language: "diff",
    title: "Theme.swift",
    showLineNumbers: true,
    highlightLines: [2, 3]
)`,
        'Highlighted Lines': `HCodeBlock(
    code: """
    func computeTotal(_ items: [Int]) -> Int {
        precondition(!items.isEmpty)
        return items.reduce(0, +)
    }
    """,
    language: "swift",
    showLineNumbers: true,
    highlightLines: [2, 3]
)`,
        'Line Numbers and Folding': `HCodeBlock(
    code: (1...24).map { "print(\\"line \\($0)\\")" }.joined(separator: "\\n"),
    language: "swift",
    title: "LongOutput.swift",
    showLineNumbers: true,
    collapsible: true,
    defaultCollapsed: true
)`,
        Bare: `HCodeBlock(code: "swift test --parallel")`,
        'Title and Actions': `HCodeBlock(
    code: ".product(name: \\"HanaUIChat\\", package: \\"hana-ui\\")",
    language: "swift",
    title: "Package.swift",
    showLineNumbers: true,
    collapsible: true,
    wrapLines: true
)`,
        InlineCode: `HMarkdown("Run \`swift test\` before opening a pull request.")`,
      },
      props: [
        ['code', 'String', 'required', { en: 'Source code string split on newlines and rendered in Geist Mono (theme.typography.code).', ko: '줄바꿈 기준으로 나뉘어 Geist Mono(theme.typography.code)로 렌더링되는 소스 코드.' }],
        ['language', 'String?', 'nil', { en: 'Optional language pill shown in the header bar.', ko: '헤더 바에 표시되는 언어 배지.' }],
        ['title', 'String?', 'nil', { en: 'Optional filename or title displayed before the language badge.', ko: '언어 배지 앞에 표시되는 파일명 또는 제목.' }],
        ['showLineNumbers', 'Bool', 'false', { en: 'Shows right-aligned tabular line numbers (minWidth 28pt) beside each line.', ko: '각 줄 왼쪽에 오른쪽 정렬된 고정폭 줄번호(최소 너비 28pt)를 표시.' }],
        ['highlightLines', 'Set<Int>', '[]', { en: '1-based line numbers highlighted with translucent accentSubtle fill.', ko: '반투명 accentSubtle 배경으로 강조할 1-based 줄번호 집합.' }],
        ['collapsible', 'Bool', 'false', { en: 'Adds an expand/collapse icon button in the header.', ko: '헤더에 코드 접기/펼치기 아이콘 버튼을 추가.' }],
        ['defaultCollapsed', 'Bool', 'false', { en: 'Initial collapsed state when collapsible is enabled.', ko: 'collapsible이 true일 때 초기 접힘 상태.' }],
        ['wrapLines', 'Bool', 'false', { en: 'Initial soft-wrap mode; toggles between wrapped lines and horizontal ScrollView.', ko: '초기 줄바꿈 모드. 줄바꿈과 가로 ScrollView 사이를 전환 가능.' }],
      ],
      notes: [
        {
          en: 'Code lines enable .textSelection(.enabled) natively on both iOS and macOS so users can drag-select individual tokens in addition to using the one-tap copy button.',
          ko: 'iOS와 macOS 모두에서 .textSelection(.enabled)가 기본 활성화되어 전체 복사 버튼 외에도 원하는 부분만 직접 드래그 선택할 수 있습니다.',
        },
        {
          en: 'The copy action delegates to HanaPlatform.copyToClipboard(code) (UIPasteboard on iOS/iPadOS, NSPasteboard on macOS), fires HanaHaptics.success(), and resets the checkmark after 1.6 seconds.',
          ko: '복사 버튼은 HanaPlatform.copyToClipboard(code)(iOS는 UIPasteboard, macOS는 NSPasteboard)와 HanaHaptics.success()를 호출하며 1.6초 뒤 아이콘을 복원합니다.',
        },
        {
          en: 'Bundled Geist Mono fonts power theme.typography.code with tabular digits for line gutters, ensuring crisp alignment across Retina and macOS displays.',
          ko: '번들된 Geist Mono 서체가 theme.typography.code와 고정폭 줄번호 거터를 구동해 iOS Retina와 macOS 디스플레이 모두에서 선명하게 정렬됩니다.',
        },
      ],
    },
  },

  confirmation: {
    compose: {
      symbol: 'HConfirmation',
      module: 'chat',
      preview: `var state by remember { mutableStateOf(HConfirmationState.Pending) }

HConfirmation(
    title = "Run database migration?",
    description = "This will alter 3 tables on the staging cluster.",
    state = state,
    approveLabel = "Run migration",
    rejectLabel = "Cancel",
    onApprove = { state = HConfirmationState.Approved },
    onReject = { state = HConfirmationState.Rejected },
    detail = {
        HCodeBlock(code = "prisma migrate deploy --schema=./prisma/schema.prisma", language = "bash")
    },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HConfirmation
import com.dokdo2013.hana.ui.chat.HConfirmationState

HConfirmation(
    title = request.title,
    description = request.description,
    state = request.state,
    busy = request.isSubmitting,
    error = request.errorMessage,
    onApprove = { approve(request.id) },
    onReject = { reject(request.id) },
)`,
      examples: {
        '여러 선택지': `var state by remember { mutableStateOf(HConfirmationState.Pending) }

HConfirmation(
    title = "Deploy build #418 to production?",
    description = "Includes 4 verified commits and zero schema changes.",
    state = state,
    approveLabel = "Deploy now",
    rejectLabel = "Hold release",
    onApprove = { state = HConfirmationState.Approved },
    onReject = { state = HConfirmationState.Rejected },
    detail = {
        HDescriptionList(
            items = listOf(
                HDescriptionItem(term = "Branch", value = "main"),
                HDescriptionItem(term = "Target", value = "prod-ap-northeast-2"),
            ),
        )
    },
)`,
        '처리 중과 오류': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HConfirmation(
        title = "Restart gateway worker",
        description = "Draining active connections before restart.",
        state = HConfirmationState.Pending,
        busy = true,
        onApprove = {},
        onReject = {},
    )
    HConfirmation(
        title = "Delete expired bucket",
        description = "Target: s3://hana-temp-artifacts",
        state = HConfirmationState.Pending,
        error = "Permission denied: missing s3:DeleteBucket scope.",
        onApprove = { retryDelete() },
        onReject = { dismiss() },
    )
}`,
        '끝난 상태': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HConfirmation(
        title = "Send invoice #1042",
        state = HConfirmationState.Approved,
        onApprove = {},
        onReject = {},
    )
    HConfirmation(
        title = "Drop staging index",
        state = HConfirmationState.Rejected,
        onApprove = {},
        onReject = {},
    )
    HConfirmation(
        title = "Approve SSH tunnel",
        state = HConfirmationState.Expired,
        onApprove = {},
        onReject = {},
    )
}`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Primary confirmation heading displayed in the card header.', ko: '카드 상단에 표시되는 승인 요청 제목.' }],
        ['state', 'HConfirmationState', 'required', { en: 'Current decision state: Pending, Approved, Rejected, or Expired.', ko: '현재 결정 상태: Pending, Approved, Rejected, Expired.' }],
        ['onApprove', '() -> Unit', 'required', { en: 'Callback invoked when the primary approve HButton is tapped.', ko: '승인 HButton 탭 시 호출되는 콜백.' }],
        ['onReject', '() -> Unit', 'required', { en: 'Callback invoked when the outline reject HButton is tapped.', ko: '거절 HButton 탭 시 호출되는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the confirmation card container.', ko: '승인 카드 컨테이너에 적용할 Modifier.' }],
        ['description', 'String?', 'null', { en: 'Optional secondary explanation below the title.', ko: '제목 아래에 표시되는 부가 설명.' }],
        ['approveLabel', 'String', '"Approve"', { en: 'Text label for the primary approve button.', ko: '승인 버튼 텍스트.' }],
        ['rejectLabel', 'String', '"Reject"', { en: 'Text label for the secondary reject button.', ko: '거절 버튼 텍스트.' }],
        ['busy', 'Boolean', 'false', { en: 'Shows loading spinner on the approve button and disables reject while executing.', ko: '실행 중일 때 승인 버튼에 로딩 스피너를 띄우고 거절 버튼을 비활성화.' }],
        ['error', 'String?', 'null', { en: 'Inline danger message and danger border stroke when an attempt fails.', ko: '실패 시 카드 테두리를 danger로 강조하고 하단에 표시할 오류 메시지.' }],
        ['detail', '(@Composable () -> Unit)?', 'null', { en: 'Optional rich body slot for code blocks, diffs, or parameter summaries.', ko: '코드 블록, diff, 인자 요약 등을 담는 자유 상세 슬롯.' }],
      ],
      notes: [
        {
          en: 'Action buttons and divider are rendered only while state == HConfirmationState.Pending; once resolved (Approved, Rejected, Expired), the card compacts to a status-tagged audit summary.',
          ko: '액션 버튼과 구분선은 state가 Pending일 때만 렌더링되며, 승인·거절·만료가 끝나면 상태 태그가 붙은 간결한 기록 카드로 자동 축약됩니다.',
        },
        {
          en: 'Use the detail slot to embed HCodeBlock or HDescriptionList so users can inspect exact shell commands or API payloads inline inside HMessage.',
          ko: 'detail 슬롯에 HCodeBlock이나 HDescriptionList를 넣어 HMessage 안에서 실행할 명령어나 파라미터를 바로 확인할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HConfirmation',
      module: 'chat',
      preview: `@State private var state: HConfirmationState = .pending

HConfirmation(
    title: "Run database migration?",
    description: "This will alter 3 tables on the staging cluster.",
    details: "prisma migrate deploy --schema=./prisma/schema.prisma",
    state: state,
    approveLabel: "Run migration",
    rejectLabel: "Cancel",
    onApprove: { state = .approved },
    onReject: { state = .rejected }
)`,
      usage: `import HanaUIChat

HConfirmation(
    title: request.title,
    description: request.description,
    details: request.command,
    state: request.state,
    errorMessage: request.errorMessage,
    destructive: request.isDestructive,
    onApprove: { approve(request.id) },
    onReject: { reject(request.id) }
)`,
      examples: {
        '여러 선택지': `@State private var state: HConfirmationState = .pending

HConfirmation(
    title: "Delete staging database?",
    description: "All snapshots older than 7 days will be permanently removed.",
    details: "DROP DATABASE hana_staging;",
    state: state,
    approveLabel: "Delete",
    rejectLabel: "Keep",
    destructive: true,
    onApprove: { state = .approved },
    onReject: { state = .rejected }
)`,
        '처리 중과 오류': `VStack(spacing: 12) {
    HConfirmation(
        title: "Restart gateway worker",
        description: "Draining active connections before restart.",
        state: .busy
    )
    HConfirmation(
        title: "Delete expired bucket",
        description: "Target: s3://hana-temp-artifacts",
        state: .error,
        errorMessage: "Permission denied: missing s3:DeleteBucket scope.",
        destructive: true,
        onApprove: { retryDelete() },
        onReject: { dismiss() }
    )
}`,
        '끝난 상태': `VStack(spacing: 12) {
    HConfirmation(
        title: "Send invoice #1042",
        description: "Delivered to billing@example.com",
        state: .approved
    )
    HConfirmation(
        title: "Drop staging index",
        description: "Skipped by user",
        state: .rejected
    )
}`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Confirmation header title.', ko: '승인 카드 제목.' }],
        ['description', 'String?', 'nil', { en: 'Optional body explanation under the title.', ko: '제목 아래에 표시되는 부가 설명.' }],
        ['details', 'String?', 'nil', { en: 'Optional monospace command or payload preview box rendered in Geist Mono.', ko: 'Geist Mono로 렌더링되는 명령어 또는 페이로드 미리보기 박스.' }],
        ['state', 'HConfirmationState', '.pending', { en: 'Lifecycle state: .pending, .busy, .approved, .rejected, or .error.', ko: '승인 상태: .pending, .busy, .approved, .rejected, .error.' }],
        ['errorMessage', 'String?', 'nil', { en: 'Message shown inside a compact danger HBanner when state == .error.', ko: 'state == .error일 때 소형 danger HBanner로 표시되는 오류 문구.' }],
        ['approveLabel', 'String', '"Approve"', { en: 'Title of the approve HButton.', ko: '승인 HButton 텍스트.' }],
        ['rejectLabel', 'String', '"Reject"', { en: 'Title of the secondary reject HButton.', ko: '거절 HButton 텍스트.' }],
        ['destructive', 'Bool', 'false', { en: 'Switches the leading shield icon to warning tone and the approve button to .danger variant.', ko: 'true이면 앞쪽 방패 아이콘을 경고 톤으로, 승인 버튼을 .danger 변형으로 전환.' }],
        ['onApprove', '@escaping () -> Void', '{}', { en: 'Action invoked when the approve button is pressed.', ko: '승인 버튼을 눌렀을 때 실행되는 클로저.' }],
        ['onReject', '@escaping () -> Void', '{}', { en: 'Action invoked when the reject button is pressed.', ko: '거절 버튼을 눌렀을 때 실행되는 클로저.' }],
      ],
      notes: [
        {
          en: 'When state is .error, HConfirmation keeps both Approve (for retry) and Reject actions visible beneath an inline compact HBanner(tone: .danger).',
          ko: 'state가 .error이면 인라인 HBanner(tone: .danger) 아래에 승인(재시도)과 거절 버튼을 유지해 즉시 복구할 수 있게 합니다.',
        },
        {
          en: 'Setting destructive: true swaps the leading icon from .shieldCheck to .shieldWarning and promotes the approve action to HButton(variant: .danger).',
          ko: 'destructive: true를 설정하면 아이콘이 .shieldCheck에서 .shieldWarning으로 바뀌고 승인 버튼이 HButton(variant: .danger)으로 전환됩니다.',
        },
      ],
    },
  },

  conversation: {
    compose: {
      symbol: 'HConversation',
      module: 'chat',
      preview: `HConversation(
    itemCount = messages.size,
    stickToBottom = true,
) {
    items(messages, key = { it.id }) { msg ->
        HMessage(role = msg.role) {
            HMarkdown(markdown = msg.text)
        }
    }
}`,
      usage: `import com.dokdo2013.hana.ui.chat.HConversation
import com.dokdo2013.hana.ui.chat.HMessage

val listState = rememberLazyListState()

HConversation(
    itemCount = messages.size,
    listState = listState,
    stickToBottom = true,
    emptyState = {
        HEmptyState(
            title = "Ask Hana anything",
            description = "Summaries, code reviews, or daily check-ins.",
            icon = HIconName.Sparkle,
        )
    },
) {
    items(messages, key = { it.id }) { msg ->
        HMessage(role = msg.role) {
            HMarkdown(markdown = msg.body)
        }
    }
}`,
      examples: {
        '스트리밍 따라가기': `val listState = rememberLazyListState()

HConversation(
    itemCount = messages.size + if (streaming) 1 else 0,
    listState = listState,
    stickToBottom = true,
) {
    items(messages, key = { it.id }) { msg ->
        HMessage(role = msg.role) {
            HMarkdown(markdown = msg.body)
        }
    }
    if (streaming) {
        item(key = "streaming") {
            HMessage(role = HMessageRole.Assistant) {
                HMarkdown(markdown = partialResponse)
                HWorkingLine(label = "Generating response", elapsedLabel = "4s")
            }
        }
    }
}`,
        '빈 상태': `HConversation(
    itemCount = 0,
    emptyState = {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s5),
        ) {
            HEmptyState(
                title = "New conversation",
                description = "Pick a prompt below or type your own.",
                icon = HIconName.Chat,
            )
            HSuggestions(
                items = starterPrompts,
                onSelect = { sendPrompt(it.label) },
            )
        }
    },
) {}`,
        '메신저: 날짜 구분과 묶음': `HConversation(itemCount = 6) {
    item { HConversationDateDivider(date = yesterday) }
    item {
        HMessage(role = HMessageRole.Assistant, time = yesterday) {
            HText(text = "Build passed on main.")
        }
    }
    item { HConversationDateDivider(date = sentAt) }
    item { HConversationUnreadDivider() }
    item {
        HMessage(role = HMessageRole.User, group = HMessageGroup.First, time = sentAt) {
            HText(text = "Ship it?")
        }
    }
    item {
        HMessage(role = HMessageRole.User, group = HMessageGroup.Last, time = sentAt) {
            HText(text = "Release notes are ready.")
        }
    }
}`,
      },
      props: [
        ['itemCount', 'Int', 'required', { en: 'Total number of conversation items; triggers emptyState when 0 and drives auto-scroll when incremented.', ko: '대화 항목 수. 0이면 emptyState를 표시하고 값이 증가하면 자동 하단 스크롤을 트리거.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer Box container (fills available size by default).', ko: '바깥 Box 컨테이너에 적용할 Modifier.' }],
        ['listState', 'LazyListState', 'rememberLazyListState()', { en: 'Hoisted LazyListState for programmatic scrolling or scroll position observation.', ko: '프로그래밍 방식 스크롤과 위치 관측을 위한 LazyListState.' }],
        ['stickToBottom', 'Boolean', 'true', { en: 'Automatically animates to the newest item when the user is already near the bottom.', ko: '사용자가 하단 근처에 있을 때 새 메시지가 오면 자동으로 맨 아래로 스크롤.' }],
        ['emptyState', '(@Composable () -> Unit)?', 'null', { en: 'Custom composable shown when itemCount == 0; defaults to HEmptyState("Start a conversation").', ko: 'itemCount == 0일 때 보여 줄 커스텀 빈 화면 슬롯. 생략 시 기본 HEmptyState 표시.' }],
        ['contentPadding', 'PaddingValues?', 'null', { en: 'Inner LazyColumn padding; defaults to PaddingValues(HanaTheme.space.s6).', ko: '내부 LazyColumn 패딩. 기본값은 HanaTheme.space.s6.' }],
        ['content', 'LazyListScope.() -> Unit', 'required', { en: 'LazyColumn DSL block emitting HMessage items.', ko: 'HMessage 항목을 구성하는 LazyColumn DSL 블록.' }],
      ],
      notes: [
        {
          en: 'Scroll-to-bottom tracking uses derivedStateOf on listState.layoutInfo so recompositions happen only when crossing the bottom threshold, showing a floating pill ArrowDown button whenever the user scrolls up.',
          ko: 'listState.layoutInfo를 derivedStateOf로 관찰해 하단 이탈 시에만 리컴포지션되며, 위로 스크롤하면 하단 중앙에 떠 있는 ArrowDown 원형 버튼을 표시합니다.',
        },
        {
          en: 'Pass stable keys to items(messages, key = { it.id }) so streaming updates in the last message do not reset scroll anchor positions.',
          ko: '마지막 메시지가 스트리밍되는 동안 스크롤 앵커가 튀지 않도록 items(messages, key = { it.id })에 안정적인 키를 지정하세요.',
        },
      ],
    },
    swiftui: {
      symbol: 'HConversation',
      module: 'chat',
      preview: `HConversation(
    isEmpty: messages.isEmpty,
    scrollTrigger: messages.count,
    stickToBottom: true
) {
    ForEach(messages) { msg in
        HMessage(role: msg.role) {
            HMarkdown(msg.body)
        }
    }
}`,
      usage: `import HanaUIChat

HConversation(
    isEmpty: messages.isEmpty,
    scrollTrigger: scrollToken,
    stickToBottom: true,
    emptyTitle: "Ask Hana anything",
    emptyDescription: "Summaries, code reviews, or daily check-ins."
) {
    ForEach(messages) { msg in
        HMessage(role: msg.role) {
            HMarkdown(msg.body)
        }
    }
}`,
      examples: {
        '스트리밍 따라가기': `HConversation(
    isEmpty: false,
    scrollTrigger: messages.count + partialResponse.count,
    stickToBottom: true
) {
    ForEach(messages) { msg in
        HMessage(role: msg.role) {
            HMarkdown(msg.body)
        }
    }
    if isStreaming {
        HMessage(role: .assistant) {
            VStack(alignment: .leading, spacing: 8) {
                HMarkdown(partialResponse)
                HWorkingLine(label: "Generating response", elapsedText: "4s")
            }
        }
    }
}`,
        '빈 상태': `HConversation(
    isEmpty: true,
    empty: {
        VStack(spacing: 16) {
            HEmptyState(
                icon: .chat,
                title: "New conversation",
                description: "Pick a prompt below or start typing."
            )
            HSuggestions(items: starterPrompts) { item in
                sendPrompt(item.prompt)
            }
        }
    },
    content: { EmptyView() }
)`,
        '메신저: 날짜 구분과 묶음': `HConversation(scrollTrigger: messages.count) {
    HConversationDateDivider(date: yesterday)
    HMessage(role: .assistant, time: yesterday) {
        HText("Build passed on main.")
    }
    HConversationDateDivider(date: sentAt)
    HConversationUnreadDivider()
    HMessage(role: .user, group: .first, time: sentAt) {
        HText("Ship it?")
    }
    HMessage(role: .user, group: .last, time: sentAt) {
        HText("Release notes are ready.")
    }
}`,
      },
      props: [
        ['isEmpty', 'Bool', 'false', { en: 'Switches between the scrollable LazyVStack and the centered empty state view.', ko: 'true이면 스크롤 목록 대신 빈 상태 뷰를 표시.' }],
        ['scrollTrigger', 'Int', '0', { en: 'Increment or hash this counter whenever messages append or stream tokens grow to keep the viewport pinned to bottom.', ko: '메시지 추가나 스트리밍 토큰 증가 시 변경해 하단 고정을 트리거하는 정수 값.' }],
        ['stickToBottom', 'Bool', 'true', { en: 'When true, automatically scrolls to the bottom anchor on scrollTrigger changes unless the user scrolled up.', ko: 'true이면 사용자가 위로 스크롤하지 않은 한 scrollTrigger 변화에 맞춰 하단으로 자동 스크롤.' }],
        ['empty', '@ViewBuilder () -> EmptyContent', 'HEmptyState', { en: 'Custom empty state builder; convenience initializer provides emptyTitle and emptyDescription with HEmptyState.', ko: '커스텀 빈 상태 뷰 빌더. 편의 이니셜라이저에서는 emptyTitle/emptyDescription으로 기본 HEmptyState를 구성.' }],
        ['content', '@ViewBuilder () -> Content', 'required', { en: 'Message views rendered inside a padded LazyVStack.', ko: '여백이 적용된 LazyVStack 안에 렌더링되는 메시지 콘텐츠.' }],
      ],
      notes: [
        {
          en: 'HConversation tracks a bottom anchor view via ScrollViewReader; when the anchor leaves the viewport, a floating filled ArrowDown button fades in, and auto-scroll pauses until the user returns to the bottom.',
          ko: 'ScrollViewReader와 하단 앵커 뷰로 스크롤 위치를 감지해 사용자가 위로 올리면 자동 스크롤을 멈추고 하단 복귀 버튼을 표시합니다.',
        },
        {
          en: 'Respects @Environment(\\.accessibilityReduceMotion): scrolling jumps cleanly to the bottom anchor without animation when Reduce Motion is enabled on iOS or macOS.',
          ko: '@Environment(\\.accessibilityReduceMotion)을 존중해 동작 줄이기가 켜진 iOS·macOS에서는 애니메이션 없이 하단 앵커로 즉시 이동합니다.',
        },
      ],
    },
  },

  'conversation-header': {
    compose: {
      symbol: 'HConversationHeader',
      module: 'chat',
      preview: `HConversationHeader(
    title = "Hana",
    status = "Working on 2 tasks",
    onClick = { openRoomSettings() },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HConversationHeader

Box(
    modifier = Modifier
        .fillMaxWidth()
        .height(HanaTheme.layout.shellBarHeight),
    contentAlignment = Alignment.Center,
) {
    HConversationHeader(
        title = room.name,
        status = room.statusLine,
        onClick = { openRoomSettings(room.id) },
    )
}`,
      examples: {
        '상태 없음': `HConversationHeader(title = "Dot")`,
        '브랜드 아이콘': `HConversationHeader(
    title = "Claude",
    status = "Online",
    leading = { HBrandIcon(name = HBrandIconName.Claude, size = HIconSize.Lg) },
)`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Conversation or person name, one line.', ko: '대화방 또는 상대 이름. 한 줄.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the header row.', ko: '머리 행에 적용할 Modifier.' }],
        ['status', 'String?', 'null', { en: 'Optional one-line status under the name. Without it the name is vertically centered and the height stays the same.', ko: '이름 아래 한 줄 상태. 없으면 이름만 세로 가운데에 두고 높이는 그대로입니다.' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Tap handler, usually opening room settings.', ko: '누르면 부르는 콜백. 보통 방 설정을 엽니다.' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Leading slot; defaults to HAvatar(name = title, size = Xs) (24) with the initials tone.', ko: '앞쪽 슬롯. 기본은 이니셜 톤 HAvatar(name = title, size = Xs)(24).' }],
      ],
      notes: [
        {
          en: 'Made for the top bar center: fixed height (size.controlMd), width follows the text. The floating profile head of a messenger room is HPersonaHeader.',
          ko: '상단 바 가운데용입니다. 높이는 size.controlMd로 고정이고 폭만 글자에 따라 바뀝니다. 메신저 방의 떠 있는 프로필 머리는 HPersonaHeader입니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HConversationHeader',
      module: 'chat',
      preview: `HConversationHeader(
    title: "Hana",
    status: "Working on 2 tasks",
    onTap: { openRoomSettings() }
)`,
      usage: `import HanaUIChat

NavigationStack {
    RoomView()
        .toolbar {
            ToolbarItem(placement: .principal) {
                HConversationHeader(
                    title: room.name,
                    status: room.statusLine,
                    onTap: { showSettings = true }
                )
            }
        }
}`,
      examples: {
        '상태 없음': `HConversationHeader(title: "Dot")`,
        '브랜드 아이콘': `HConversationHeader(
    title: "Claude",
    status: "Online",
    leading: AnyView(HBrandIcon(.claude, size: .lg))
)`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Conversation or person name, one line.', ko: '대화방 또는 상대 이름. 한 줄.' }],
        ['status', 'String?', 'nil', { en: 'Optional one-line status under the name. Without it the name is vertically centered and the height stays the same.', ko: '이름 아래 한 줄 상태. 없으면 이름만 세로 가운데에 두고 높이는 그대로입니다.' }],
        ['leading', 'AnyView?', 'nil', { en: 'Leading view; defaults to HAvatar(name: title, size: .xs) (24pt) with the initials tone.', ko: '앞쪽 뷰. 기본은 이니셜 톤 HAvatar(name: title, size: .xs)(24pt).' }],
        ['onTap', '(() -> Void)?', 'nil', { en: 'Tap handler, usually opening room settings. Wraps the header in a plain Button.', ko: '누르면 부르는 콜백. 보통 방 설정을 엽니다. 머리를 plain Button으로 감쌉니다.' }],
      ],
      notes: [
        {
          en: 'Place it in ToolbarItem(placement: .principal) so it sits in the real center of the bar. Fixed height (size.controlMd), no pill background.',
          ko: 'ToolbarItem(placement: .principal)에 두면 바의 실제 가운데에 놓입니다. 높이는 size.controlMd로 고정이고 알약 배경이 없습니다.',
        },
      ],
    },
  },

  'persona-header': {
    compose: {
      symbol: 'HPersonaHeader',
      module: 'chat',
      preview: `HPersonaHeader(
    title = "Hana",
    status = "Replying",
    end = { HIconButton(icon = HIconName.MoreHorizontal, contentDescription = "More", onClick = {}) },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HPersonaHeader

Box(modifier = Modifier.fillMaxSize()) {
    HConversation(
        itemCount = lines.size,
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(top = HanaTheme.space.s12 + HanaTheme.space.s10 + HanaTheme.space.s5),
    ) { /* messages */ }
    HPersonaHeader(
        title = room.name,
        status = room.activity,
        start = { HIconButton(icon = HIconName.ArrowLeft, contentDescription = "Back", onClick = onBack) },
        end = { HIconButton(icon = HIconName.MoreHorizontal, contentDescription = "More", onClick = openMenu) },
        modifier = Modifier.align(Alignment.TopCenter),
    )
}`,
      examples: {
        '상태 없음': `HPersonaHeader(title = "Duet")`,
        '스크림': `HPersonaHeader(title = "Hana", status = "Replying", scrim = true)`,
        '브랜드 아바타': `HPersonaHeader(
    title = "Claude",
    status = "Thinking",
    avatar = { HBrandIcon(name = HBrandIconName.Claude, size = HIconSize.Lg) },
)`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Room or person name, one line, in the capsule.', ko: '방 또는 상대 이름. 캡슐 안 한 줄.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the full-width head row.', ko: '가로를 채우는 머리 행에 적용할 Modifier.' }],
        ['status', 'String?', 'null', { en: 'Optional status line under the name. With it the capsule radius is lg, without it md.', ko: '이름 아래 선택 상태 줄. 있으면 캡슐 radius lg, 없으면 md.' }],
        ['avatar', '(@Composable () -> Unit)?', 'null', { en: 'Content of the 56 circle; defaults to HAvatar(name = title, size = Lg) (48).', ko: '56 원 안 내용. 기본은 HAvatar(name = title, size = Lg)(48).' }],
        ['start', '(@Composable () -> Unit)?', 'null', { en: 'Left slot, e.g. back or sidebar button.', ko: '왼쪽 자리. 예: 뒤로, 사이드바 버튼.' }],
        ['end', '(@Composable () -> Unit)?', 'null', { en: 'Right slot, e.g. the room menu.', ko: '오른쪽 자리. 예: 방 메뉴.' }],
        ['scrim', 'Boolean', 'false', { en: 'Vertical band from surface to transparent behind the head.', ko: '머리 뒤 surface에서 투명으로 사라지는 세로 띠.' }],
      ],
      notes: [
        {
          en: 'Same geometry as the web PersonaHeader: inset space.s5 / space.s4, circle 56 with space.s1 padding, capsule overlapping it by space.s5, padding space.s2 / space.s5 (top space.s2 + space.s4), min width space.s12 + space.s8, surface at 72% with a thin border and shadow.sm.',
          ko: '웹 PersonaHeader와 같은 기하: inset space.s5 / space.s4, 원 56에 안쪽 space.s1, 캡슐이 원과 space.s5 겹침, 여백 space.s2 / space.s5(위 space.s2 + space.s4), 최소 폭 space.s12 + space.s8, surface 72%와 얇은 테두리, shadow.sm.',
        },
      ],
    },
    swiftui: {
      symbol: 'HPersonaHeader',
      module: 'chat',
      preview: `HPersonaHeader(
    title: "Hana",
    status: "Replying",
    end: AnyView(HIconButton(icon: .moreHorizontal, label: "More") {})
)`,
      usage: `import HanaUIChat

ZStack(alignment: .top) {
    HConversation(scrollTrigger: lines.count) {
        Color.clear.frame(height: theme.space.s12 + theme.space.s10 - theme.space.s5)
        // messages
    }
    HPersonaHeader(
        title: room.name,
        status: room.activity,
        start: AnyView(HIconButton(icon: .arrowLeft, label: "Back", action: onBack)),
        end: AnyView(HIconButton(icon: .moreHorizontal, label: "More", action: openMenu))
    )
}`,
      examples: {
        '상태 없음': `HPersonaHeader(title: "Duet")`,
        '스크림': `HPersonaHeader(title: "Hana", status: "Replying", scrim: true)`,
        '브랜드 아바타': `HPersonaHeader(
    title: "Claude",
    status: "Thinking",
    avatar: AnyView(HBrandIcon(.claude, size: .lg))
)`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Room or person name, one line, in the capsule.', ko: '방 또는 상대 이름. 캡슐 안 한 줄.' }],
        ['status', 'String?', 'nil', { en: 'Optional status line under the name. With it the capsule radius is lg, without it md.', ko: '이름 아래 선택 상태 줄. 있으면 캡슐 radius lg, 없으면 md.' }],
        ['avatar', 'AnyView?', 'nil', { en: 'Content of the 56pt circle; defaults to an initials HAvatar fitted to 48pt.', ko: '56pt 원 안 내용. 기본은 48pt에 맞춘 이니셜 HAvatar.' }],
        ['start', 'AnyView?', 'nil', { en: 'Leading slot, e.g. back or sidebar button.', ko: '앞쪽 자리. 예: 뒤로, 사이드바 버튼.' }],
        ['end', 'AnyView?', 'nil', { en: 'Trailing slot, e.g. the room menu.', ko: '뒤쪽 자리. 예: 방 메뉴.' }],
        ['scrim', 'Bool', 'false', { en: 'Vertical band from surface to transparent behind the head.', ko: '머리 뒤 surface에서 투명으로 사라지는 세로 띠.' }],
      ],
      notes: [
        {
          en: 'Same geometry as the web PersonaHeader. The capsule uses surface at 72% over ultraThinMaterial, so messages blur behind it as on the web.',
          ko: '웹 PersonaHeader와 같은 기하입니다. 캡슐은 ultraThinMaterial 위 surface 72%라 웹처럼 뒤 메시지가 흐려 보입니다.',
        },
      ],
    },
  },

  'conversation-list-item': {
    compose: {
      symbol: 'HConversationListItem',
      module: 'chat',
      preview: `Column {
    HConversationListItem(
        title = "Hana",
        preview = "Deploy finished on main.",
        time = lastMessageAt,
        unread = 3,
        onClick = { openRoom("hana") },
    )
    HConversationListItem(
        title = "Dot",
        time = lastMessageAt,
        running = true,
        onClick = { openRoom("dot") },
    )
}`,
      usage: `import com.dokdo2013.hana.ui.chat.HConversationListItem

LazyColumn {
    items(rooms, key = { it.id }) { room ->
        HConversationListItem(
            title = room.name,
            preview = room.lastMessage,
            time = room.lastMessageAt,
            unread = room.unreadCount,
            running = room.isRunning,
            active = room.id == selectedId,
            onClick = { selectedId = room.id },
            action = {
                HIconButton(
                    icon = HIconName.MoreHorizontal,
                    contentDescription = "More",
                    onClick = { openRoomMenu(room.id) },
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                )
            },
        )
    }
}`,
      examples: {
        '미리보기 없음': `HConversationListItem(
    title = "New room",
    onClick = { openRoom("new") },
)`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Room or person name, one line with ellipsis.', ko: '방 또는 상대 이름. 한 줄, 넘치면 말줄임.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the row.', ko: '행에 적용할 Modifier.' }],
        ['preview', 'String?', 'null', { en: 'Last message, one line. Without it the same line shows emptyPreview in textTertiary, so the row height never changes.', ko: '마지막 메시지 한 줄. 없으면 같은 줄에 textTertiary로 emptyPreview를 보여 행 높이가 바뀌지 않습니다.' }],
        ['time', 'Instant?', 'null', { en: 'Last activity time at the end of the title line: "오후 3:12" today, "12/15" this year, "2025. 11. 6." otherwise (English "3:12 PM", "Dec 15", "11/6/2025").', ko: '제목 줄 끝의 마지막 시각. 오늘 "오후 3:12", 올해 "12/15", 그 밖 "2025. 11. 6."(영어 "3:12 PM", "Dec 15", "11/6/2025").' }],
        ['unread', 'Int', '0', { en: 'Unread count shown as an HBadge at the end of the preview line.', ko: '미리보기 줄 끝 HBadge로 보이는 안 읽은 수.' }],
        ['running', 'Boolean', 'false', { en: 'Shows a pulsing HStatusDot(Running) when there is no unread badge.', ko: '안 읽음 배지가 없을 때 깜빡이는 HStatusDot(Running)을 보입니다.' }],
        ['active', 'Boolean', 'false', { en: 'Selected row background (surfaceSecondary).', ko: '선택된 행 배경(surfaceSecondary).' }],
        ['onClick', '(() -> Unit)?', 'null', { en: 'Row tap handler.', ko: '행을 누르면 부르는 콜백.' }],
        ['emptyPreview', 'String?', 'null', { en: 'Muted word when preview is missing; defaults to LocalHanaStrings.noMessages ("대화 없음" / "No messages").', ko: '미리보기가 없을 때의 흐린 한 단어. 기본은 LocalHanaStrings.noMessages("대화 없음" / "No messages").' }],
        ['now', 'Instant', 'Instant.now()', { en: 'Reference time for today / this year decisions (inject for tests and previews).', ko: '오늘·올해 판단 기준 시각(시험·미리보기에서 주입).' }],
        ['locale', 'Locale', 'current configuration locale', { en: 'Locale used for the time column.', ko: '시각 칸에 쓰는 로캘.' }],
        ['zone', 'ZoneId', 'ZoneId.systemDefault()', { en: 'Time zone for day boundaries.', ko: '날짜 경계를 가르는 시간대.' }],
        ['leading', '(@Composable () -> Unit)?', 'null', { en: 'Leading slot; defaults to HAvatar(name = title) (40) with the initials tone.', ko: '앞쪽 슬롯. 기본은 이니셜 톤 HAvatar(name = title)(40).' }],
        ['action', '(@Composable () -> Unit)?', 'null', { en: 'Trailing action slot such as a more button.', ko: '더보기 버튼 같은 끝쪽 동작 슬롯.' }],
      ],
      notes: [
        {
          en: 'Height is fixed at 64 (space.s12) and every row has the same slots, so a list never mixes row shapes. Fix missing data in the data, not by hiding slots.',
          ko: '높이는 64(space.s12)로 고정이고 모든 행이 같은 슬롯을 가져 한 목록에서 행 모양이 섞이지 않습니다. 빠진 데이터는 슬롯을 숨기지 말고 데이터에서 고칩니다.',
        },
        {
          en: 'Pure helper formatHanaConversationListTime(time, now, locale, zone) gives the same text outside the row.',
          ko: '순수 함수 formatHanaConversationListTime(time, now, locale, zone)로 행 밖에서도 같은 글자를 얻습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HConversationListItem',
      module: 'chat',
      preview: `VStack(spacing: 0) {
    HConversationListItem(
        title: "Hana",
        preview: "Deploy finished on main.",
        time: lastMessageAt,
        unread: 3,
        onTap: { openRoom("hana") }
    )
    HConversationListItem(
        title: "Dot",
        time: lastMessageAt,
        running: true,
        onTap: { openRoom("dot") }
    )
}`,
      usage: `import HanaUIChat

ScrollView {
    LazyVStack(spacing: 0) {
        ForEach(rooms) { room in
            HConversationListItem(
                title: room.name,
                preview: room.lastMessage,
                time: room.lastMessageAt,
                unread: room.unreadCount,
                running: room.isRunning,
                active: room.id == selectedId,
                action: AnyView(
                    HIconButton(icon: .moreHorizontal, label: "More", size: .sm) {
                        openRoomMenu(room.id)
                    }
                ),
                onTap: { selectedId = room.id }
            )
        }
    }
}`,
      examples: {
        '미리보기 없음': `HConversationListItem(title: "New room", onTap: { openRoom("new") })`,
      },
      props: [
        ['title', 'String', 'required', { en: 'Room or person name, one line.', ko: '방 또는 상대 이름. 한 줄.' }],
        ['preview', 'String?', 'nil', { en: 'Last message, one line. Without it the same line shows emptyPreview in textTertiary, so the row height never changes.', ko: '마지막 메시지 한 줄. 없으면 같은 줄에 textTertiary로 emptyPreview를 보여 행 높이가 바뀌지 않습니다.' }],
        ['time', 'Date?', 'nil', { en: 'Last activity time: "오후 3:12" today, "12/15" this year, "2025. 11. 6." otherwise (English "3:12 PM", "Dec 15", "11/6/2025"). Uses the environment locale and timeZone.', ko: '마지막 시각. 오늘 "오후 3:12", 올해 "12/15", 그 밖 "2025. 11. 6."(영어 "3:12 PM", "Dec 15", "11/6/2025"). 환경 locale·timeZone을 따릅니다.' }],
        ['unread', 'Int', '0', { en: 'Unread count shown as an HBadge at the end of the preview line.', ko: '미리보기 줄 끝 HBadge로 보이는 안 읽은 수.' }],
        ['running', 'Bool', 'false', { en: 'Shows a pulsing info HStatusDot when there is no unread badge.', ko: '안 읽음 배지가 없을 때 깜빡이는 info HStatusDot을 보입니다.' }],
        ['active', 'Bool', 'false', { en: 'Selected row background (surfaceSecondary).', ko: '선택된 행 배경(surfaceSecondary).' }],
        ['emptyPreview', 'String?', 'nil', { en: 'Muted word when preview is missing; defaults to hanaStrings.noMessages.', ko: '미리보기가 없을 때의 흐린 한 단어. 기본은 hanaStrings.noMessages.' }],
        ['now', 'Date?', 'nil', { en: 'Reference time for today / this year decisions; nil uses the current time.', ko: '오늘·올해 판단 기준 시각. nil이면 지금 시각.' }],
        ['leading', 'AnyView?', 'nil', { en: 'Leading view; defaults to HAvatar(name: title, size: .md) (40pt) with the initials tone.', ko: '앞쪽 뷰. 기본은 이니셜 톤 HAvatar(name: title, size: .md)(40pt).' }],
        ['action', 'AnyView?', 'nil', { en: 'Trailing action view such as a more button.', ko: '더보기 버튼 같은 끝쪽 동작 뷰.' }],
        ['onTap', '(() -> Void)?', 'nil', { en: 'Row tap handler; wraps the row in a plain Button with hover highlight on macOS and iPad pointer.', ko: '행을 누르면 부르는 콜백. plain Button으로 감싸고 macOS·iPad 포인터에서 hover 강조를 줍니다.' }],
      ],
      notes: [
        {
          en: 'Height is fixed at 64pt (space.s12) and every row has the same slots. formatHanaConversationListTime(_:now:locale:timeZone:) gives the same time text outside the row.',
          ko: '높이는 64pt(space.s12)로 고정이고 모든 행이 같은 슬롯을 가집니다. formatHanaConversationListTime(_:now:locale:timeZone:)로 행 밖에서도 같은 시각 글자를 얻습니다.',
        },
      ],
    },
  },

  markdown: {
    compose: {
      symbol: 'HMarkdown, HMarkdownParser',
      module: 'chat',
      preview: `HMarkdown(
    markdown = """
        ## Release Summary

        Includes **native Markdown**, \`HCodeBlock\`, and GFM tables.

        > [!TIP]
        > Zero third-party parser dependencies on Android.

        - [x] Headings & inline formatting
        - [x] Fenced code blocks
    """.trimIndent(),
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HMarkdown

HMarkdown(
    markdown = message.content,
    onLinkClick = { url -> openInCustomTab(url) },
)`,
      examples: {
        'GitHub Flavored Markdown': `HMarkdown(
    markdown = """
        ### Task Checklist

        - [x] Semantic color tokens
        - [x] ~~Legacy XML styles~~ Pure Compose
        - [ ] Offline sync

        | Platform | Package | Status |
        | --- | --- | --- |
        | Android | hana-ui-chat | Ready |
        | Apple | HanaUIChat | Ready |
    """.trimIndent(),
)`,
        Alerts: `HMarkdown(
    markdown = """
        > [!NOTE]
        > Useful background details for the reader.

        > [!TIP]
        > Pass onLinkClick to intercept in-app deep links.

        > [!IMPORTANT]
        > Key requirement before shipping to production.

        > [!WARNING]
        > Breaking token change in older themes.

        > [!CAUTION]
        > Destructive actions cannot be undone.
    """.trimIndent(),
)`,
        'Code Highlighting': `HMarkdown(
    markdown = """
        Use \`HMarkdown\` for rich assistant replies:

        \`\`\`kotlin
        @Composable
        fun Reply(text: String) {
            HMarkdown(markdown = text)
        }
        \`\`\`
    """.trimIndent(),
)`,
        'Custom Renderers': `val blocks = remember(markdown) { HMarkdownParser.parse(markdown) }

fun HMarkdownInline.plainText(): String = when (this) {
    is HMarkdownInline.Text -> text
    is HMarkdownInline.Code -> code
    is HMarkdownInline.Link -> label
    is HMarkdownInline.Bold -> children.joinToString("") { it.plainText() }
    is HMarkdownInline.Italic -> children.joinToString("") { it.plainText() }
    is HMarkdownInline.Strikethrough -> children.joinToString("") { it.plainText() }
}

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    blocks.forEach { block ->
        when (block) {
            is HMarkdownBlock.CodeBlock -> HCodeBlock(
                code = block.code,
                language = block.language,
                showLineNumbers = true,
            )
            is HMarkdownBlock.Heading -> HText(
                text = block.inlines.joinToString("") { it.plainText() },
                variant = if (block.level <= 2) HTextVariant.Title2 else HTextVariant.Headline,
            )
            is HMarkdownBlock.Paragraph -> HText(
                text = block.inlines.joinToString("") { it.plainText() },
            )
            is HMarkdownBlock.HorizontalRule -> HDivider()
            else -> Unit
        }
    }
}`,
        Streaming: `// Pass growing markdown directly; HMarkdown remembers parsed AST per string update
HMarkdown(
    markdown = streamedMarkdown,
    modifier = Modifier.fillMaxWidth(),
)`,
        Links: `val uriHandler = LocalUriHandler.current

HMarkdown(
    markdown = "Read the [Hana UI docs](https://hana.ui) or open [settings](app://settings).",
    onLinkClick = { url ->
        if (url.startsWith("app://")) navigateTo(url) else uriHandler.openUri(url)
    },
)`,
        'Small Text': `HMarkdown(
    markdown = "Footnotes, *inline emphasis*, and \`compact\` metadata inside cards.",
)`,
        'Kitchen Sink': `HMarkdown(
    markdown = """
        # Architecture Overview

        Hana UI renders **CommonMark** and *GFM* with native Compose nodes.

        > [!IMPORTANT]
        > Fenced blocks automatically delegate to \`HCodeBlock\`.

        1. Parse lines into \`HMarkdownBlock\` AST
        2. Build inline spans with \`AnnotatedString\`
        3. Render tables with horizontal scrolling

        | Component | Module |
        | --- | --- |
        | \`HMarkdown\` | \`hana-ui-chat\` |
        | \`HCodeBlock\` | \`hana-ui-chat\` |

        ---

        \`\`\`bash
        ./gradlew :chat:testDebugUnitTest
        \`\`\`
    """.trimIndent(),
)`,
      },
      props: [
        ['markdown', 'String', 'required', { en: 'CommonMark / GFM source string parsed by HMarkdownParser.', ko: 'HMarkdownParser가 파싱하는 CommonMark/GFM 원본 문자열.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the vertical block Column.', ko: '블록을 쌓는 Column에 적용할 Modifier.' }],
        ['onLinkClick', '((String) -> Unit)?', 'null', { en: 'Custom link tap handler using LinkAnnotation.Clickable; when null, uses default LinkAnnotation.Url.', ko: 'LinkAnnotation.Clickable로 링크 탭을 가로채는 콜백. null이면 기본 LinkAnnotation.Url 동작.' }],
      ],
      notes: [
        {
          en: 'Powered by pure-Kotlin HMarkdownParser with zero third-party dependencies, supporting headings (H1-H6), bold/italic/strikethrough/inline code, links, fenced code blocks (rendered via HCodeBlock), GFM tables, task lists, horizontal rules, and 5 GitHub callout kinds (NOTE, TIP, IMPORTANT, WARNING, CAUTION).',
          ko: '외부 의존성 없는 순수 Kotlin HMarkdownParser로 제목(H1-H6), 인라인 서식·코드·링크, HCodeBlock 기반 코드 펜스, GFM 표, 체크리스트, 구분선, GitHub 5종 콜아웃(NOTE, TIP, IMPORTANT, WARNING, CAUTION)을 네이티브 렌더링합니다.',
        },
        {
          en: 'Inline code spans adopt HanaTheme.typography.code.fontFamily (Geist Mono) on a surfaceSecondary pill, and wide GFM tables scroll horizontally without clipping parent layouts.',
          ko: '인라인 코드는 Geist Mono 서체(HanaTheme.typography.code.fontFamily)와 surfaceSecondary 배경으로 그려지며, 넓은 GFM 표는 부모 레이아웃을 깨지 않고 가로 스크롤됩니다.',
        },
        {
          en: 'When onLinkClick is omitted, links attach Compose LinkAnnotation.Url so Android LocalUriHandler opens external URLs automatically; provide onLinkClick to intercept custom deep-link schemes.',
          ko: 'onLinkClick을 생략하면 Compose LinkAnnotation.Url이 연결되어 시스템 브라우저로 열리며, 콜백을 전달하면 앱 내부 딥링크를 직접 처리할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMarkdown, HMarkdownParser',
      module: 'chat',
      preview: `HMarkdown("""
## Release Summary

Includes **native Markdown**, \`HCodeBlock\`, and GFM tables.

> [!TIP]
> Pure Swift block parser with Foundation AttributedString inlines.

- [x] Headings & inline formatting
- [x] Fenced code blocks
""")`,
      usage: `import HanaUIChat

HMarkdown(message.content)
    .environment(\\.openURL, OpenURLAction { url in
        handleLink(url)
        return .handled
    })`,
      examples: {
        'GitHub Flavored Markdown': `HMarkdown("""
### Task Checklist

- [x] Semantic color tokens
- [x] ~~WebView wrapper~~ Pure SwiftUI
- [ ] Offline sync

| Platform | Product | Status |
| --- | --- | --- |
| Apple | HanaUIChat | Ready |
| Android | hana-ui-chat | Ready |
""")`,
        Alerts: `HMarkdown("""
> [!NOTE]
> Useful background details for the reader.

> [!TIP]
> Use OpenURLAction in SwiftUI environment to intercept links.

> [!IMPORTANT]
> Key requirement before shipping to production.

> [!WARNING]
> Breaking token change in older themes.

> [!CAUTION]
> Destructive actions cannot be undone.
""")`,
        'Code Highlighting': `HMarkdown("""
Use \`HMarkdown\` for rich assistant replies:

\`\`\`swift
struct ReplyView: View {
    let text: String
    var body: some View {
        HMarkdown(text)
    }
}
\`\`\`
""")`,
        'Custom Renderers': `let blocks = HMarkdownParser.parse(source)

VStack(alignment: .leading, spacing: theme.space.s4) {
    ForEach(Array(blocks.enumerated()), id: \\.offset) { _, block in
        switch block {
        case .codeBlock(let lang, let code):
            HCodeBlock(code: code, language: lang, showLineNumbers: true)
        case .heading(let level, let text):
            HMarkdown("\\(String(repeating: "#", count: level)) \\(text)")
        case .paragraph(let text):
            HMarkdown(text)
        case .thematicBreak:
            HDivider()
        default:
            EmptyView()
        }
    }
}`,
        Streaming: `// HMarkdown re-parses cleanly as streaming chunks arrive
HMarkdown(streamedMarkdown)`,
        Links: `HMarkdown("Read the [Hana UI docs](https://hana.ui) or open [settings](hana://settings).")
    .environment(\\.openURL, OpenURLAction { url in
        if url.scheme == "hana" {
            routeTo(url)
            return .handled
        }
        return .systemAction
    })`,
        'Small Text': `HMarkdown("Footnotes, *inline emphasis*, and \`compact\` metadata inside cards.")`,
        'Kitchen Sink': `HMarkdown("""
# Architecture Overview

Hana UI renders **CommonMark** and *GFM* natively in SwiftUI.

> [!IMPORTANT]
> Fenced blocks automatically delegate to \`HCodeBlock\`.

1. Parse block structure with \`HMarkdownParser\`
2. Style inline runs via \`AttributedString\`
3. Render scrollable GFM tables and task lists

| Component | Product |
| --- | --- |
| \`HMarkdown\` | \`HanaUIChat\` |
| \`HCodeBlock\` | \`HanaUIChat\` |

---

\`\`\`bash
swift test --package-path packages/ui-apple
\`\`\`
""")`,
      },
      props: [
        ['_ source', 'String', 'required', { en: 'Unlabeled Markdown string parsed into HMarkdownBlock nodes via HMarkdownParser.parse(_:).', ko: 'HMarkdownParser.parse(_:)로 블록 AST로 파싱되는 마크다운 원문 문자열.' }],
      ],
      notes: [
        {
          en: 'Combines pure-Swift block parsing (headings, GFM tables, task lists, blockquotes, 5 GitHub callout kinds, thematic breaks, and HCodeBlock fences) with Foundation AttributedString inline parsing, avoiding WKWebView overhead.',
          ko: 'WKWebView 없이 순수 Swift 블록 파서(제목, GFM 표, 체크리스트, 인용·5종 GitHub 콜아웃, 구분선, HCodeBlock)와 Foundation AttributedString 인라인 파싱을 결합해 네이티브로 렌더링합니다.',
        },
        {
          en: 'Inline code runs apply Geist Mono via HanaFonts.font(for: theme.typography.code) on theme.color.surfaceSecondary, while headings, paragraphs, and list items enable .textSelection(.enabled) across iOS and macOS.',
          ko: '인라인 코드는 HanaFonts.font(for: theme.typography.code)로 Geist Mono와 surfaceSecondary 배경을 입히며, 제목·문단·목록은 iOS와 macOS 모두에서 .textSelection(.enabled) 텍스트 선택을 지원합니다.',
        },
        {
          en: 'Links inherit SwiftUI OpenURLAction so you can customize in-app routing with .environment(\\.openURL, OpenURLAction { ... }) without extra callbacks.',
          ko: '링크는 SwiftUI OpenURLAction을 따르므로 별도 콜백 없이 .environment(\\.openURL, ...)로 앱 내 라우팅을 가로챌 수 있습니다.',
        },
      ],
    },
  },

  'message-actions': {
    compose: {
      symbol: 'HMessageActions, HMessageActionItem',
      module: 'chat',
      preview: `HMessageActions(
    copyText = "Here is the deployment summary.",
    actions = listOf(
        HMessageActionItem(id = "regen", label = "Regenerate", icon = HIconName.Refresh) { regenerate() },
        HMessageActionItem(id = "share", label = "Share", icon = HIconName.Share) { share() },
    ),
    meta = "1.4s · 320 tok",
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HMessageActionItem
import com.dokdo2013.hana.ui.chat.HMessageActions
import com.dokdo2013.hana.ui.icons.HIconName

HMessageActions(
    copyText = message.text,
    actions = listOf(
        HMessageActionItem("retry", "Regenerate", HIconName.Refresh) { onRegenerate(message.id) },
        HMessageActionItem("edit", "Edit", HIconName.Edit) { onEdit(message.id) },
    ),
    meta = message.usageSummary,
)`,
      examples: {
        '메시지에 호버했을 때': `HMessage(
    role = HMessageRole.Assistant,
    footer = {
        HMessageActions(
            copyText = "All 42 unit tests passed.",
            actions = listOf(
                HMessageActionItem("regen", "Regenerate", HIconName.Refresh) { regenerate() },
                HMessageActionItem("star", "Bookmark", HIconName.Star) { bookmark() },
            ),
            meta = "Claude · 1.2s",
        )
    },
) {
    HText(text = "All 42 unit tests passed.")
}`,
        '사용자 메시지': `HMessage(
    role = HMessageRole.User,
    footer = {
        HMessageActions(
            copyText = "Summarize yesterday's call notes.",
            actions = listOf(
                HMessageActionItem("edit", "Edit prompt", HIconName.Edit) { editPrompt() },
            ),
        )
    },
) {
    HText(text = "Summarize yesterday's call notes.")
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the action row.', ko: '액션 행에 적용할 Modifier.' }],
        ['copyText', 'String?', 'null', { en: 'When non-null, renders a built-in copy HIconButton that writes to LocalClipboardManager and flips to ClipboardCheck.', ko: '값이 있으면 LocalClipboardManager로 복사하고 ClipboardCheck 아이콘으로 전환하는 내장 복사 버튼을 표시.' }],
        ['actions', 'List<HMessageActionItem>', 'emptyList()', { en: 'Extra ghost Xs icon actions (id, label, icon, onClick).', ko: '추가 아이콘 액션 목록(id, label, icon, onClick).' }],
        ['meta', 'String?', 'null', { en: 'Optional trailing caption metadata such as model name, latency, or token count.', ko: '모델명, 응답 시간, 토큰 수 등을 표시하는 우측 보조 캡션.' }],
      ],
      notes: [
        {
          en: 'Built-in copy writes directly through Compose LocalClipboardManager.current.setText(AnnotatedString(copyText)) and updates contentDescription from "Copy message" to "Copied" for TalkBack.',
          ko: '내장 복사 버튼은 Compose LocalClipboardManager로 즉시 복사하고, TalkBack을 위해 contentDescription을 "Copy message"에서 "Copied"로 갱신합니다.',
        },
        {
          en: 'Designed to sit inside HMessage(footer = { ... }); on touch devices actions remain persistently reachable rather than hover-only.',
          ko: 'HMessage의 footer 슬롯에 바로 넣도록 설계되었으며, 터치 기기에서는 호버 없이도 항상 누를 수 있게 유지됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMessageActions, HMessageActionItem',
      module: 'chat',
      preview: `HMessageActions(
    copyText: "Here is the deployment summary.",
    actions: [
        HMessageActionItem(icon: .refresh, label: "Regenerate") { regenerate() },
        HMessageActionItem(icon: .share, label: "Share") { share() }
    ],
    meta: "1.4s · 320 tok"
)`,
      usage: `import HanaUIChat

HMessageActions(
    copyText: message.text,
    actions: [
        HMessageActionItem(icon: .refresh, label: "Regenerate") { regenerate(message.id) },
        HMessageActionItem(icon: .star, label: "Save", pressed: message.isSaved) { toggleSave(message.id) }
    ],
    meta: message.usageSummary
)`,
      examples: {
        '메시지에 호버했을 때': `HMessage(
    role: .assistant,
    footer: AnyView(
        HMessageActions(
            copyText: "All 42 unit tests passed.",
            actions: [
                HMessageActionItem(icon: .refresh, label: "Regenerate") { regenerate() },
                HMessageActionItem(icon: .star, label: "Bookmark", pressed: isBookmarked) { isBookmarked.toggle() }
            ],
            meta: "Claude · 1.2s"
        )
    )
) {
    HText("All 42 unit tests passed.")
}`,
        '사용자 메시지': `HMessage(
    role: .user,
    footer: AnyView(
        HMessageActions(
            copyText: "Summarize yesterday's call notes.",
            actions: [
                HMessageActionItem(icon: .edit, label: "Edit prompt") { editPrompt() }
            ]
        )
    )
) {
    HText("Summarize yesterday's call notes.")
}`,
      },
      props: [
        ['copyText', 'String?', 'nil', { en: 'When provided, renders a built-in copy button using HanaPlatform.copyToClipboard with 1.6s check feedback.', ko: '전달 시 HanaPlatform.copyToClipboard와 1.6초 체크 피드백을 갖춘 복사 버튼을 표시.' }],
        ['actions', '[HMessageActionItem]', '[]', { en: 'Additional action items with icon, label, optional pressed state, and @MainActor @Sendable closure.', ko: 'icon, label, 선택 pressed 상태, @MainActor @Sendable 클로저를 갖는 추가 액션 목록.' }],
        ['meta', 'String?', 'nil', { en: 'Trailing caption2 metadata string (latency, model, or token usage).', ko: '지연 시간·모델·토큰 사용량 등을 표시하는 우측 caption2 메타 텍스트.' }],
        ['HMessageActionItem.pressed', 'Bool', 'false', { en: 'Switches the icon button from .plain/.regular to .soft/.fill for stateful actions like bookmark or feedback.', ko: 'true이면 북마크·피드백 같은 토글 액션을 위해 .soft 배경과 .fill 아이콘 웨이트로 전환.' }],
      ],
      notes: [
        {
          en: 'Copy uses HanaPlatform.copyToClipboard (UIPasteboard on iOS/iPadOS, NSPasteboard on macOS) and triggers HanaHaptics.success() before resetting the check icon after 1.6s.',
          ko: '복사 기능은 HanaPlatform.copyToClipboard(iOS UIPasteboard / macOS NSPasteboard)와 HanaHaptics.success()를 실행하고 1.6초 후 아이콘을 되돌립니다.',
        },
        {
          en: 'On macOS you can optionally gate visibility of HMessageActions inside HMessage footer with .onHover while keeping it always visible on touch iOS screens.',
          ko: 'macOS에서는 필요 시 .onHover로 호버 노출을 제어할 수 있고, iOS 터치 환경에서는 항상 노출해 접근성을 유지하는 것이 권장됩니다.',
        },
      ],
    },
  },

  message: {
    compose: {
      symbol: 'HMessage',
      module: 'chat',
      preview: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HMessage(role = HMessageRole.User) {
        HText(text = "Can you summarize today's CI status?")
    }
    HMessage(
        role = HMessageRole.Assistant,
        avatar = { HAvatar(name = "Hana", size = HAvatarSize.Sm) },
        footer = { HMessageActions(copyText = "All 3 workflows are green.") },
    ) {
        HMarkdown(markdown = "All **3 workflows** are green on \`main\`.")
    }
}`,
      usage: `import com.dokdo2013.hana.ui.chat.HMessage
import com.dokdo2013.hana.ui.chat.HMessageRole

HMessage(
    role = HMessageRole.Assistant,
    avatar = { HAvatar(name = "Hana", size = HAvatarSize.Sm) },
    header = {
        HText(text = "Hana · 09:42", variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
    },
    footer = { HMessageActions(copyText = body) },
    onLongPress = { openContextSheet() },
) {
    HMarkdown(markdown = body)
}`,
      examples: {
        Roles: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s4)) {
    HMessage(role = HMessageRole.System) {
        HText(text = "Session started with Claude Sonnet", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
    }
    HMessage(role = HMessageRole.User) {
        HText(text = "Check open pull requests.")
    }
    HMessage(role = HMessageRole.Assistant) {
        HText(text = "There are 2 open PRs ready for review.")
    }
}`,
        '아바타와 헤더': `HMessage(
    role = HMessageRole.Assistant,
    avatar = { HAvatar(name = "Hana", size = HAvatarSize.Sm) },
    header = {
        Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
            HText(text = "Hana", variant = HTextVariant.Label)
            HText(text = "14:20", variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
        }
    },
) {
    HText(text = "Deployment to staging finished with zero warnings.")
}`,
        첨부: `HMessage(
    role = HMessageRole.User,
    attachments = {
        HAttachment(name = "crash-report.log", meta = "18 KB")
    },
) {
    HText(text = "Please find the root cause from this log.")
}`,
        '보내는 중과 실패': `HMessage(
    role = HMessageRole.User,
    error = "Network timeout. Tap retry to resend.",
    footer = {
        HButton(text = "Retry", variant = HButtonVariant.Ghost, size = HanaControlSize.Xs, onClick = { resend() })
    },
) {
    HText(text = "Upload the quarterly metrics sheet.")
}`,
        '답이 오는 중': `HMessage(
    role = HMessageRole.Assistant,
    avatar = { HAvatar(name = "Hana", size = HAvatarSize.Sm) },
) {
    HReasoning(text = "Checking repository status and recent workflow runs...", streaming = true)
    HWorkingLine(label = "Inspecting build logs", elapsedLabel = "6s")
}`,
        '길게 누르기와 표시': `HMessage(
    role = HMessageRole.Assistant,
    highlighted = true,
    onLongPress = { openMessageMenu() },
) {
    HText(text = "Pinned response highlighted for quick reference.")
}`,
      },
      props: [
        ['role', 'HMessageRole', 'required', { en: 'Message alignment and chrome: User (end bubble), Assistant (full-width start), or System (muted banner).', ko: '메시지 역할: User(오른쪽 말풍선), Assistant(왼쪽 전체 너비), System(보조 배경).' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the outer message Row.', ko: '바깥 메시지 Row에 적용할 Modifier.' }],
        ['avatar', '(@Composable () -> Unit)?', 'null', { en: 'Optional avatar slot placed at the start for Assistant/System or end for User.', ko: 'Assistant/System 왼쪽 또는 User 오른쪽에 배치되는 아바타 슬롯.' }],
        ['header', '(@Composable () -> Unit)?', 'null', { en: 'Optional metadata row above the message body (sender name, timestamp, model badge).', ko: '본문 위에 표시되는 보낸이·시각·배지 헤더 슬롯.' }],
        ['attachments', '(@Composable () -> Unit)?', 'null', { en: 'Optional attachment strip rendered above the bubble.', ko: '말풍선 위에 표시되는 첨부 파일 슬롯.' }],
        ['footer', '(@Composable () -> Unit)?', 'null', { en: 'Optional trailing slot below the bubble, typically HMessageActions.', ko: '말풍선 아래 슬롯. 보통 HMessageActions를 배치.' }],
        ['error', 'String?', 'null', { en: 'Error message rendered with a danger warning icon and red bubble border.', ko: '실패 시 빨간 테두리와 경고 아이콘 옆에 표시할 오류 문구.' }],
        ['highlighted', 'Boolean', 'false', { en: 'Highlights the message bubble with accentSubtle fill and accent border.', ko: 'accentSubtle 배경과 accent 테두리로 메시지를 강조 표시.' }],
        ['onLongPress', '(() -> Unit)?', 'null', { en: 'Long-press handler for opening a message action sheet or selection mode.', ko: '메시지 액션 시트나 선택 모드를 여는 길게 누르기 콜백.' }],
        ['group', 'HMessageGroup', 'HMessageGroup.Single', { en: 'Position in a run of messages from the same sender: Single, First, Middle, Last. First/Middle tighten the gap below to space.s3 and the touching trailing corners of a user bubble to radius.xs.', ko: '같은 보낸이 연속 메시지에서의 위치: Single, First, Middle, Last. First·Middle은 아래 간격을 space.s3로 줄이고 user 말풍선의 맞닿는 끝쪽 모서리를 radius.xs로 줄입니다.' }],
        ['time', 'Instant?', 'null', { en: 'Message time shown as a small caption under the bubble ("오후 3:12" / "3:12 PM").', ko: '말풍선 아래 작은 캡션으로 보이는 메시지 시각("오후 3:12" / "3:12 PM").' }],
        ['timeDisplay', 'HMessageTimeDisplay', 'HMessageTimeDisplay.Last', { en: 'Last shows the time only on Single/Last, Always on every message, Hover hides it on touch screens.', ko: 'Last는 Single·Last에서만, Always는 모든 메시지에 시각을 보이고, Hover는 터치 화면에서 숨깁니다.' }],
        ['content', '@Composable ColumnScope.() -> Unit', 'required', { en: 'Message body content (HText, HMarkdown, HToolSteps, HReasoning, HConfirmation).', ko: '메시지 본문 슬롯(HText, HMarkdown, HToolSteps, HReasoning, HConfirmation 등).' }],
      ],
      notes: [
        {
          en: 'User messages constrain bubble width to HanaTheme.layout.compact on surfaceSecondary, while Assistant messages span the remaining column width transparently for readable Markdown and code blocks.',
          ko: 'User 메시지는 surfaceSecondary 말풍선으로 HanaTheme.layout.compact 최대 너비를 유지하고, Assistant 메시지는 투명 배경 전체 너비로 마크다운과 코드 블록의 가독성을 확보합니다.',
        },
        {
          en: 'Pair onLongPress with HActionSheet or HContextMenu on Android for native copy, quote, and regenerate menus.',
          ko: '안드로이드에서는 onLongPress에 HActionSheet나 HContextMenu를 연결해 복사·인용·재생성 메뉴를 자연스럽게 구성할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HMessage',
      module: 'chat',
      preview: `VStack(spacing: 12) {
    HMessage(role: .user) {
        HText("Can you summarize today's CI status?")
    }
    HMessage(
        role: .assistant,
        senderName: "Hana",
        timestamp: "09:42",
        avatar: AnyView(HAvatar(name: "Hana", size: .sm)),
        footer: AnyView(HMessageActions(copyText: "All 3 workflows are green."))
    ) {
        HMarkdown("All **3 workflows** are green on \`main\`.")
    }
}`,
      usage: `import HanaUIChat

HMessage(
    role: .assistant,
    status: message.status,
    senderName: "Hana",
    timestamp: message.timeLabel,
    avatar: AnyView(HAvatar(name: "Hana", size: .sm)),
    attachments: message.attachments,
    errorMessage: message.error,
    highlighted: message.id == highlightedId,
    footer: AnyView(HMessageActions(copyText: message.body)),
    onRetry: { retry(message.id) },
    onLongPress: { openMenu(message.id) }
) {
    HMarkdown(message.body)
}`,
      examples: {
        Roles: `VStack(spacing: 12) {
    HMessage(role: .system) {
        Text("Session started with Claude Sonnet")
    }
    HMessage(role: .user) {
        HText("Check open pull requests.")
    }
    HMessage(role: .assistant) {
        HText("There are 2 open PRs ready for review.")
    }
}`,
        '아바타와 헤더': `HMessage(
    role: .assistant,
    senderName: "Hana",
    timestamp: "14:20",
    avatar: AnyView(HAvatar(name: "Hana", size: .sm))
) {
    HText("Deployment to staging finished with zero warnings.")
}`,
        첨부: `HMessage(
    role: .user,
    attachments: [
        HAttachmentItem(name: "crash-report.log", sizeText: "18 KB", kind: .file)
    ]
) {
    HText("Please find the root cause from this log.")
}`,
        '보내는 중과 실패': `VStack(spacing: 12) {
    HMessage(role: .user, status: .pending) {
        HText("Sending draft report...")
    }
    HMessage(
        role: .user,
        status: .failed,
        errorMessage: "Network timeout.",
        onRetry: { resend() }
    ) {
        HText("Upload the quarterly metrics sheet.")
    }
}`,
        '답이 오는 중': `HMessage(
    role: .assistant,
    avatar: AnyView(HAvatar(name: "Hana", size: .sm))
) {
    VStack(alignment: .leading, spacing: 8) {
        HReasoning(content: "Checking repository status and workflow runs...", isStreaming: true)
        HWorkingLine(label: "Inspecting build logs", elapsedText: "6s")
    }
}`,
        '길게 누르기와 표시': `HMessage(
    role: .assistant,
    highlighted: true,
    onLongPress: { showActionSheet = true }
) {
    HText("Pinned response highlighted for quick reference.")
}`,
      },
      props: [
        ['role', 'HMessageRole', 'required', { en: 'Layout role: .user (trailing bubble), .assistant (full-width leading), or .system (centered capsule).', ko: '메시지 역할: .user(우측 말풍선), .assistant(좌측 전체 너비), .system(가운데 캡슐).' }],
        ['status', 'HMessageStatus', '.sent', { en: 'Delivery state: .sent, .pending (65% opacity), or .failed (renders errorRow).', ko: '전송 상태: .sent, .pending(투명도 65%), .failed(오류 행 표시).' }],
        ['senderName', 'String?', 'nil', { en: 'Optional sender label displayed above assistant messages.', ko: '어시스턴트 메시지 상단에 표시되는 발신자 이름.' }],
        ['timestamp', 'String?', 'nil', { en: 'Optional time caption paired beside senderName.', ko: 'senderName 옆에 표시되는 시각 텍스트.' }],
        ['avatar', 'AnyView?', 'nil', { en: 'Optional avatar view placed beside user or assistant content.', ko: '사용자 또는 어시스턴트 옆에 표시되는 아바타 뷰.' }],
        ['attachments', '[HAttachmentItem]', '[]', { en: 'Attachment items rendered automatically in an HFlowLayout strip above the body.', ko: '본문 위 HFlowLayout에 자동 렌더링되는 첨부 파일 목록.' }],
        ['errorMessage', 'String?', 'nil', { en: 'Failure text shown when status == .failed.', ko: 'status == .failed일 때 표시되는 오류 문구.' }],
        ['highlighted', 'Bool', 'false', { en: 'Applies accent stroke (user) or accentSubtle background (assistant).', ko: '강조 상태. 사용자는 accent 테두리, 어시스턴트는 accentSubtle 배경을 적용.' }],
        ['footer', 'AnyView?', 'nil', { en: 'Optional footer view below the message, such as HMessageActions.', ko: '메시지 하단 슬롯(예: HMessageActions).' }],
        ['onRetry', '(() -> Void)?', 'nil', { en: 'Adds a ghost danger "Retry" button inside the error row when status == .failed.', ko: 'status == .failed일 때 오류 행에 "Retry" 버튼을 표시하는 콜백.' }],
        ['onLongPress', '(() -> Void)?', 'nil', { en: 'Long-press gesture callback attached via .hanaLongPress.', ko: '.hanaLongPress로 연결되는 길게 누르기 콜백.' }],
        ['group', 'HMessageGroup', '.single', { en: 'Position in a run of messages from the same sender: .single, .first, .middle, .last. .first/.middle tighten the gap below to space.s3 and the touching trailing corners of a user bubble to radius.xs.', ko: '같은 보낸이 연속 메시지에서의 위치: .single, .first, .middle, .last. .first·.middle은 아래 간격을 space.s3로 줄이고 user 말풍선의 맞닿는 끝쪽 모서리를 radius.xs로 줄입니다.' }],
        ['time', 'Date?', 'nil', { en: 'Message time shown as a small caption under the message ("오후 3:12" / "3:12 PM"), following the environment locale and timeZone.', ko: '메시지 아래 작은 캡션으로 보이는 시각("오후 3:12" / "3:12 PM"). 환경 locale·timeZone을 따릅니다.' }],
        ['timeDisplay', 'HMessageTimeDisplay', '.last', { en: '.last shows the time only on .single/.last, .always on every message, .hover hides it on touch screens.', ko: '.last는 .single·.last에서만, .always는 모든 메시지에 시각을 보이고, .hover는 터치 화면에서 숨깁니다.' }],
        ['content', '@ViewBuilder () -> Content', 'required', { en: 'Primary message body view.', ko: '메시지 본문 뷰 빌더.' }],
      ],
      notes: [
        {
          en: 'Passing attachments directly to HMessage lays them out with HFlowLayout using HAttachment, matching alignment (trailing for .user, leading for .assistant).',
          ko: 'HMessage에 attachments 배열을 넘기면 HFlowLayout과 HAttachment로 자동 배치되며, .user는 오른쪽·.assistant는 왼쪽 정렬을 맞춥니다.',
        },
        {
          en: 'Pending messages automatically reduce opacity to 0.65, and failed messages surface an inline warningCircle row with an optional one-tap Retry HButton.',
          ko: '전송 중(.pending) 메시지는 투명도를 0.65로 낮추고, 실패(.failed) 메시지는 경고 아이콘 행과 원탭 Retry HButton을 인라인으로 노출합니다.',
        },
      ],
    },
  },

  'model-selector': {
    compose: {
      symbol: 'HModelSelector, HModelOption',
      module: 'chat',
      preview: `var modelId by remember { mutableStateOf("claude-sonnet") }

HModelSelector(
    models = listOf(
        HModelOption(id = "claude-sonnet", label = "Claude Sonnet", provider = "Anthropic", badge = "Default"),
        HModelOption(id = "gemini-pro", label = "Gemini Pro", provider = "Google"),
        HModelOption(id = "gpt-5", label = "GPT-5", provider = "OpenAI"),
    ),
    value = modelId,
    onValueChange = { modelId = it },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HModelOption
import com.dokdo2013.hana.ui.chat.HModelSelector
import com.dokdo2013.hana.ui.icons.HIconSize
import com.dokdo2013.hana.ui.icons.brand.HBrandIcon
import com.dokdo2013.hana.ui.icons.brand.resolveBrandIcon

var selectedModel by remember { mutableStateOf("claude-opus") }

HModelSelector(
    models = listOf(
        HModelOption(
            id = "claude-opus",
            label = "Claude Opus",
            provider = "Anthropic",
            brandSlug = "claude",
            badge = "Pro",
            description = "Deep reasoning and long-context architecture",
        ),
        HModelOption(
            id = "gemini-flash",
            label = "Gemini Flash",
            provider = "Google",
            brandSlug = "gemini",
            description = "Fast low-latency responses",
        ),
    ),
    value = selectedModel,
    onValueChange = { selectedModel = it },
    providerIcon = { option ->
        val brand = resolveBrandIcon(option.brandSlug ?: option.provider)
        if (brand != null) {
            HBrandIcon(name = brand, size = HIconSize.Sm)
        }
    },
)`,
      examples: {
        제어형: `var modelId by remember { mutableStateOf("claude-sonnet") }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HModelSelector(
        models = availableModels,
        value = modelId,
        onValueChange = { modelId = it },
    )
    HText(
        text = "Selected: $modelId",
        variant = HTextVariant.Caption,
        tone = HTextTone.Secondary,
    )
}`,
        '그룹 없이, 검색 없이': `var modelId by remember { mutableStateOf("fast") }

HModelSelector(
    models = listOf(
        HModelOption(id = "fast", label = "Fast", provider = "Hana", brandSlug = "hana"),
        HModelOption(id = "balanced", label = "Balanced", provider = "Hana", brandSlug = "hana"),
        HModelOption(id = "deep", label = "Deep", provider = "Hana", brandSlug = "hana", enabled = false),
    ),
    value = modelId,
    onValueChange = { modelId = it },
)`,
        '푸터와 바꾼 버튼': `HPromptInput(
    value = draft,
    onValueChange = { draft = it },
    onSubmit = { send() },
    toolbar = {
        HModelSelector(
            models = availableModels,
            value = modelId,
            onValueChange = { modelId = it },
            placeholder = "Choose model",
            searchPlaceholder = "Filter by name or provider",
        )
    },
)`,
      },
      props: [
        ['models', 'List<HModelOption>', 'required', { en: 'Available models grouped automatically by HModelOption.provider.', ko: 'HModelOption.provider 기준으로 자동 그룹화되는 모델 목록.' }],
        ['value', 'String?', 'required', { en: 'Currently selected HModelOption.id, or null to show placeholder.', ko: '현재 선택된 HModelOption.id. null이면 placeholder를 표시.' }],
        ['onValueChange', '(String) -> Unit', 'required', { en: 'Callback invoked with the chosen model id; closes the popover automatically.', ko: '선택한 모델 id를 전달하고 팝오버를 닫는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the HPopover host.', ko: 'HPopover 호스트에 적용할 Modifier.' }],
        ['placeholder', 'String', '"Select model"', { en: 'Trigger label displayed when value is null or unmatched.', ko: '선택된 모델이 없을 때 트리거에 표시할 문구.' }],
        ['searchPlaceholder', 'String', '"Search models"', { en: 'Placeholder text for the embedded HSearchField inside the popover.', ko: '팝오버 내부 HSearchField의 플레이스홀더.' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables trigger interaction and lowers alpha to 0.45 when false.', ko: 'false이면 트리거 상호작용을 비활성화하고 투명도를 0.45로 낮춤.' }],
        ['providerIcon', '(@Composable (HModelOption) -> Unit)?', 'null', { en: 'Optional slot rendering the provider or model icon; defaults to a tinted initials badge.', ko: '제공사·모델 아이콘을 그리는 선택 슬롯. null이면 이니셜 배지를 기본 표시.' }],
        ['HModelOption.brandSlug', 'String?', 'null', { en: 'Plain brand slug (such as "claude" or "gemini") forwarded to providerIcon without coupling :chat to :brand-icons.', ko: ':chat을 :brand-icons에 결합하지 않고 providerIcon에 전달할 브랜드 슬러그(예: "claude", "gemini").' }],
      ],
      notes: [
        {
          en: 'Decoupled from :brand-icons: HModelOption carries an optional plain brandSlug and HModelSelector falls back to provider initials unless the host passes providerIcon (for example using resolveBrandIcon and HBrandIcon).',
          ko: ':brand-icons와 분리되어 있어 HModelOption은 문자열 brandSlug만 갖고, 호스트가 providerIcon 슬롯(예: resolveBrandIcon + HBrandIcon)을 넘기지 않으면 제공사 이니셜 배지를 기본 표시합니다.',
        },
        {
          en: 'Search filtering uses pure function filterModelOptions(models, query) across label, provider, id, and description so results update instantaneously inside the HPopover.',
          ko: '검색 필터링은 label, provider, id, description을 모두 대상으로 하는 순수 함수 filterModelOptions(models, query)를 사용해 HPopover 안에서 즉시 반영됩니다.',
        },
        {
          en: 'Per-option enabled = false dims unavailable or rate-limited models to 45% opacity and blocks selection without hiding them from the catalog.',
          ko: '옵션별 enabled = false를 주면 목록에서 숨기지 않고 45% 투명도로 비활성화해 사용 불가·한도 초과 모델을 명확히 보여 줍니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HModelSelector, HModelOption',
      module: 'chat',
      preview: `@State private var selectedModelId = "claude-sonnet"

HModelSelector(
    models: [
        HModelOption(id: "claude-sonnet", name: "Claude Sonnet", provider: "Anthropic", badge: "Default"),
        HModelOption(id: "gemini-pro", name: "Gemini Pro", provider: "Google"),
        HModelOption(id: "gpt-5", name: "GPT-5", provider: "OpenAI")
    ],
    selectedModelId: $selectedModelId
)`,
      usage: `import HanaUI

@State private var selectedModelId = "claude-opus"

HModelSelector.withBrandIcons(
    models: [
        HModelOption(
            id: "claude-opus",
            name: "Claude Opus",
            provider: "Anthropic",
            brandSlug: "claude",
            description: "Deep reasoning and architecture",
            badge: "Pro"
        ),
        HModelOption(
            id: "gemini-flash",
            name: "Gemini Flash",
            provider: "Google",
            brandSlug: "gemini",
            description: "Fast low-latency responses"
        )
    ],
    selectedModelId: $selectedModelId
)`,
      examples: {
        제어형: `@State private var modelId = "claude-sonnet"

VStack(alignment: .leading, spacing: 8) {
    HModelSelector(models: availableModels, selectedModelId: $modelId)
    HText("Selected: \\(modelId)", style: .caption, tone: .secondary)
}`,
        '그룹 없이, 검색 없이': `@State private var modelId = "fast"

HModelSelector.withBrandIcons(
    models: [
        HModelOption(id: "fast", name: "Fast", provider: "Hana", brandSlug: "hana"),
        HModelOption(id: "balanced", name: "Balanced", provider: "Hana", brandSlug: "hana"),
        HModelOption(id: "deep", name: "Deep", provider: "Hana", brandSlug: "hana", disabled: true)
    ],
    selectedModelId: $modelId
)`,
        '푸터와 바꾼 버튼': `HPromptInput(
    text: $draft,
    onSubmit: send,
    header: { EmptyView() },
    toolbar: {
        HModelSelector(
            models: availableModels,
            selectedModelId: $modelId,
            placeholder: "Choose model"
        )
    }
)`,
      },
      props: [
        ['models', '[HModelOption]', 'required', { en: 'Model list grouped in insertion order by HModelOption.provider.', ko: 'HModelOption.provider 입력 순서를 유지하며 그룹화되는 모델 배열.' }],
        ['selectedModelId', 'Binding<String>', 'required', { en: 'Two-way binding to the active HModelOption.id.', ko: '선택된 HModelOption.id와 양방향 바인딩.' }],
        ['placeholder', 'String', '"Select model"', { en: 'Capsule button label shown when selectedModelId matches no model.', ko: '일치하는 모델이 없을 때 캡슐 트리거에 표시할 텍스트.' }],
        ['disabled', 'Bool', 'false', { en: 'Disables popover presentation and dims the trigger to 50% opacity.', ko: 'true이면 팝오버 열기를 막고 트리거 투명도를 50%로 낮춤.' }],
        ['providerIcon', '(@MainActor (HModelOption) -> AnyView)?', 'nil', { en: 'Optional icon builder for each option; defaults to HIcon(.sparkle). Use HModelSelector.withBrandIcons(...) from HanaUI for automatic HBrandIcon resolution.', ko: '옵션별 아이콘 빌더. nil이면 HIcon(.sparkle)을 표시하며, HanaUI의 HModelSelector.withBrandIcons(...)로 HBrandIcon 자동 해석을 연결할 수 있습니다.' }],
        ['HModelOption.brandSlug', 'String?', 'nil', { en: 'Optional brand slug (e.g. "claude", "gemini") resolved by HModelSelector.withBrandIcons(...) before falling back to provider.', ko: '선택 브랜드 슬러그(예: "claude", "gemini"). HModelSelector.withBrandIcons(...)가 provider보다 우선해 해석합니다.' }],
        ['HModelOption.badge', 'String?', 'nil', { en: 'Optional accent HTag rendered next to the model name.', ko: '모델 이름 옆에 표시할 accent HTag 배지.' }],
        ['HModelOption.disabled', 'Bool', 'false', { en: 'Prevents selecting an unavailable model and lowers row opacity to 0.45.', ko: '선택할 수 없는 모델 행을 비활성화하고 투명도를 0.45로 표시.' }],
      ],
      notes: [
        {
          en: 'HanaUIChat stays decoupled from HanaUIBrandIcons: HModelOption carries a plain brandSlug and HModelSelector defaults to HIcon(.sparkle) unless you pass providerIcon or use HModelSelector.withBrandIcons(...) from the HanaUI umbrella.',
          ko: 'HanaUIChat은 HanaUIBrandIcons와 분리되어 있어 HModelOption은 문자열 brandSlug만 가지며, providerIcon을 넘기거나 HanaUI의 HModelSelector.withBrandIcons(...)를 쓰지 않으면 HIcon(.sparkle)을 기본 표시합니다.',
        },
        {
          en: 'Uses native SwiftUI .popover presentation (anchored popover on macOS and iPadOS, adaptive sheet on compact iPhone width) with an embedded HSearchField and HanaHaptics.selection() feedback.',
          ko: '네이티브 SwiftUI .popover를 사용해 macOS·iPadOS에서는 앵커 팝오버로, 좁은 iPhone에서는 적응형 시트로 열리며 내부 HSearchField와 HanaHaptics.selection() 햅틱을 제공합니다.',
        },
      ],
    },
  },

  'prompt-input': {
    compose: {
      symbol: 'HPromptInput',
      module: 'chat',
      preview: `var text by remember { mutableStateOf("") }
var model by remember { mutableStateOf("claude-sonnet") }

HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = { send(text); text = "" },
    onAttach = { openFilePicker() },
    toolbar = {
        HModelSelector(
            models = models,
            value = model,
            onValueChange = { model = it },
        )
    },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HPromptInput

HPromptInput(
    value = draft,
    onValueChange = { draft = it },
    onSubmit = { submitMessage() },
    placeholder = "Ask anything...",
    streaming = isStreaming,
    onStop = { stopGeneration() },
    onAttach = { pickAttachment() },
    canSubmit = draft.isNotBlank() || attachments.isNotEmpty(),
    attachments = {
        if (attachments.isNotEmpty()) {
            Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
                attachments.forEach { file ->
                    HAttachment(name = file.name, meta = file.meta, onRemove = { remove(file.id) })
                }
            }
        }
    },
    toolbar = {
        HModelSelector(models = models, value = modelId, onValueChange = { modelId = it })
    },
)`,
      examples: {
        '입력과 보내기만': `var text by remember { mutableStateOf("") }

HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = { send(text); text = "" },
    placeholder = "Type a message",
)`,
        '도구줄: 왼쪽 모델 선택기, 오른쪽 보내기': `var text by remember { mutableStateOf("") }
var model by remember { mutableStateOf("claude-sonnet") }

HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = { send(text); text = "" },
    onAttach = { pickFile() },
    toolbar = {
        HModelSelector(models = models, value = model, onValueChange = { model = it })
    },
)`,
        '헤더에 첨부 미리보기': `HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = { send() },
    header = {
        HText(text = "Replying to thread #42", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
    },
    attachments = {
        Row(horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s2)) {
            HAttachment(name = "spec.pdf", meta = "120 KB", onRemove = { removeSpec() })
            HAttachment(name = "screen.png", meta = "640 KB", onRemove = { removeScreen() })
        }
    },
)`,
        '한 줄: 왼쪽 버튼, 입력 필드, 보내기': `HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = { send() },
    onAttach = { openGallery() },
    placeholder = "Quick reply",
)`,
        '보내는 중과 답이 오는 중': `HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = {},
    streaming = true,
    onStop = { cancelStream() },
)`,
        '⌘ Enter로 보내기': `HPromptInput(
    value = text,
    onValueChange = { text = it },
    onSubmit = { send(text); text = "" },
    modifier = Modifier.onPreviewKeyEvent { event ->
        if (event.type == KeyEventType.KeyDown && event.key == Key.Enter && (event.isCtrlPressed || event.isMetaPressed)) {
            if (text.isNotBlank()) send(text)
            true
        } else {
            false
        }
    },
)`,
        Disabled: `HPromptInput(
    value = "",
    onValueChange = {},
    onSubmit = {},
    enabled = false,
    placeholder = "Conversation is read-only",
)`,
      },
      props: [
        ['value', 'String', 'required', { en: 'Controlled text value of the multiline composer.', ko: '여러 줄 입력기의 제어형 텍스트 값.' }],
        ['onValueChange', '(String) -> Unit', 'required', { en: 'Called whenever the input text changes.', ko: '입력 텍스트가 바뀔 때 호출되는 콜백.' }],
        ['onSubmit', '() -> Unit', 'required', { en: 'Called when the pill ArrowUp send button is tapped.', ko: '원형 ArrowUp 보내기 버튼을 눌렀을 때 호출되는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the rounded composer container.', ko: '둥근 입력 컨테이너에 적용할 Modifier.' }],
        ['placeholder', 'String', '"Message"', { en: 'Placeholder shown when value is empty.', ko: 'value가 비어 있을 때 표시되는 플레이스홀더.' }],
        ['streaming', 'Boolean', 'false', { en: 'When true and onStop is provided, replaces the Send button with an inverse pill Stop button.', ko: 'true이고 onStop이 있으면 보내기 버튼을 반전 Stop 버튼으로 전환.' }],
        ['onStop', '(() -> Unit)?', 'null', { en: 'Callback to abort an active streaming response.', ko: '진행 중인 스트리밍 응답을 중단하는 콜백.' }],
        ['onAttach', '(() -> Unit)?', 'null', { en: 'When non-null, renders the leading paperclip attach HIconButton.', ko: '전달 시 도구줄 왼쪽에 파일 첨부 HIconButton을 표시.' }],
        ['enabled', 'Boolean', 'true', { en: 'Disables text editing, attachment trigger, and submit action.', ko: '텍스트 편집, 첨부 버튼, 전송 버튼을 함께 비활성화.' }],
        ['canSubmit', 'Boolean', 'value.isNotBlank()', { en: 'Enables the Send button; override when sending attachment-only prompts.', ko: '보내기 버튼 활성화 여부. 첨부만 보낼 수 있다면 별도로 지정.' }],
        ['header', '(@Composable () -> Unit)?', 'null', { en: 'Optional slot above attachments and editor (e.g., reply banner or HSlashMenu).', ko: '첨부 및 입력창 위 슬롯(답장 배너, HSlashMenu 등).' }],
        ['attachments', '(@Composable () -> Unit)?', 'null', { en: 'Optional slot for HAttachment chips above the text field.', ko: '입력창 위에 HAttachment 칩을 배치하는 슬롯.' }],
        ['toolbar', '(@Composable () -> Unit)?', 'null', { en: 'Optional trailing controls beside the attach button, such as HModelSelector.', ko: '첨부 버튼 옆에 HModelSelector 등을 넣는 도구줄 슬롯.' }],
      ],
      notes: [
        {
          en: 'The embedded BasicTextField auto-expands from 1 up to 6 lines (capped by heightIn) with BodyLg typography and accent cursorBrush, leaving Return free for newlines on Android virtual keyboards.',
          ko: '내부 BasicTextField는 BodyLg 서체와 accent 커서로 1~6줄까지 자동 확장되며, 안드로이드 가상 키보드에서는 Enter가 줄바꿈으로 동작하고 전송 버튼으로 제출합니다.',
        },
        {
          en: 'On Chromebooks or tablets with hardware keyboards, attach Modifier.onPreviewKeyEvent to trigger onSubmit on Ctrl+Enter or Meta+Enter while preserving Shift+Enter / Enter newlines.',
          ko: '크롬북·태블릿 하드웨어 키보드 환경에서는 Modifier.onPreviewKeyEvent를 붙여 Ctrl+Enter 또는 Meta+Enter로 전송을 바인딩할 수 있습니다.',
        },
        {
          en: 'Place HPromptInput inside imePadding() and navigationBarsPadding() so the composer rides smoothly above the Android software keyboard.',
          ko: 'HPromptInput에 imePadding()과 navigationBarsPadding()을 함께 적용하면 안드로이드 소프트 키보드 위로 자연스럽게 올라옵니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HPromptInput',
      module: 'chat',
      preview: `@State private var text = ""
@State private var modelId = "claude-sonnet"

HPromptInput(
    text: $text,
    onAttach: { openFilePicker() },
    onSubmit: { send() },
    header: { EmptyView() },
    toolbar: {
        HModelSelector(models: models, selectedModelId: $modelId)
    }
)`,
      usage: `import HanaUIChat

HPromptInput(
    text: $draft,
    placeholder: "Ask anything…",
    status: isStreaming ? .streaming : .idle,
    attachments: attachments,
    onRemoveAttachment: { item in attachments.removeAll { $0.id == item.id } },
    onAttach: { showFileImporter = true },
    onSubmit: { submitMessage() },
    onStop: { stopGeneration() },
    header: { EmptyView() },
    toolbar: {
        HModelSelector(models: models, selectedModelId: $modelId)
    }
)`,
      examples: {
        '입력과 보내기만': `@State private var text = ""

HPromptInput(
    text: $text,
    placeholder: "Type a message…",
    onSubmit: { send() }
)`,
        '도구줄: 왼쪽 모델 선택기, 오른쪽 보내기': `HPromptInput(
    text: $text,
    onAttach: { showFileImporter = true },
    onSubmit: { send() },
    header: { EmptyView() },
    toolbar: {
        HModelSelector(models: models, selectedModelId: $modelId)
    }
)`,
        '헤더에 첨부 미리보기': `HPromptInput(
    text: $text,
    attachments: [
        HAttachmentItem(name: "spec.pdf", sizeText: "120 KB", kind: .file),
        HAttachmentItem(name: "screen.png", sizeText: "640 KB", kind: .image)
    ],
    onRemoveAttachment: { item in remove(item.id) },
    onSubmit: { send() },
    header: {
        HText("Replying to thread #42", style: .caption, tone: .secondary)
    },
    toolbar: { EmptyView() }
)`,
        '한 줄: 왼쪽 버튼, 입력 필드, 보내기': `HPromptInput(
    text: $text,
    placeholder: "Quick reply…",
    onAttach: { openPhotoPicker() },
    onSubmit: { send() }
)`,
        '보내는 중과 답이 오는 중': `HPromptInput(
    text: $text,
    status: .streaming,
    onSubmit: {},
    onStop: { cancelStream() }
)`,
        '⌘ Enter로 보내기': `// Built in: the Send HIconButton binds .keyboardShortcut(.return, modifiers: .command) on macOS & iPadOS
HPromptInput(
    text: $text,
    placeholder: "Press ⌘Return on macOS or tap Send on iOS",
    onSubmit: { send() }
)`,
        Disabled: `HPromptInput(
    text: .constant(""),
    placeholder: "Conversation is read-only",
    disabled: true,
    onSubmit: {}
)`,
      },
      props: [
        ['text', 'Binding<String>', 'required', { en: 'Two-way binding to the vertical multiline TextField (1...8 lines).', ko: '1~8줄까지 늘어나는 수직 TextField와 양방향 바인딩.' }],
        ['placeholder', 'String', '"Message…"', { en: 'Placeholder text when empty.', ko: '비어 있을 때 표시되는 플레이스홀더.' }],
        ['status', 'HPromptInputStatus', '.idle', { en: 'Composer state: .idle, .submitting, or .streaming (swaps Send to Stop when onStop is set).', ko: '입력기 상태: .idle, .submitting, .streaming(onStop 전달 시 Stop 버튼 표시).' }],
        ['disabled', 'Bool', 'false', { en: 'Disables TextField, attach button, and submit action.', ko: '입력창, 첨부 버튼, 전송 버튼을 모두 비활성화.' }],
        ['attachments', '[HAttachmentItem]', '[]', { en: 'Horizontally scrolling strip of HAttachment cards rendered above the editor.', ko: '입력창 위에 가로 스크롤로 표시되는 HAttachment 목록.' }],
        ['onRemoveAttachment', '((HAttachmentItem) -> Void)?', 'nil', { en: 'Handler wired to each attachment chip remove button.', ko: '각 첨부 칩의 제거 버튼에 연결되는 핸들러.' }],
        ['onAttach', '(() -> Void)?', 'nil', { en: 'When set, displays the leading attach HIconButton.', ko: '설정 시 왼쪽에 파일 첨부 HIconButton 표시.' }],
        ['onSubmit', '@escaping () -> Void', 'required', { en: 'Invoked on Send button tap, .onSubmit, or Cmd+Return shortcut when canSubmit is true.', ko: 'canSubmit이 true일 때 보내기 버튼, .onSubmit, Cmd+Return으로 호출되는 콜백.' }],
        ['onStop', '(() -> Void)?', 'nil', { en: 'Invoked when the inverse Stop button is tapped during .streaming or .submitting.', ko: '.streaming 또는 .submitting 상태에서 Stop 버튼을 눌렀을 때 호출되는 콜백.' }],
        ['header', '@ViewBuilder () -> Header', 'EmptyView', { en: 'Optional slot above attachments (omitted in the convenience initializer).', ko: '첨부 목록 위 슬롯(편의 이니셜라이저에서는 EmptyView 생략 가능).' }],
        ['toolbar', '@ViewBuilder () -> Toolbar', 'EmptyView', { en: 'Optional slot beside the attach button for HModelSelector or mode toggles.', ko: '첨부 버튼 옆에 HModelSelector 등을 넣는 도구줄 슬롯.' }],
      ],
      notes: [
        {
          en: 'macOS vs iOS submit ergonomics: the Send button binds .keyboardShortcut(.return, modifiers: .command) for Cmd+Enter submission on macOS and iPadOS hardware keyboards, while TextField(..., axis: .vertical) expands 1...8 lines and supports iOS Return / Submit behavior via .onSubmit.',
          ko: 'macOS·iPadOS 하드웨어 키보드에서는 보내기 버튼에 .keyboardShortcut(.return, modifiers: .command)가 기본 바인딩되어 Cmd+Enter로 전송하며, iOS에서는 수직 확장 TextField(1...8줄)와 .onSubmit으로 자연스럽게 동작합니다.',
        },
        {
          en: 'Submit eligibility (canSubmit) automatically enables when either trimmed text is non-empty or at least one attachment is queued, and switches the border to theme.color.focusRing while focused.',
          ko: '공백 제외 텍스트가 있거나 첨부 파일이 하나 이상 있으면 canSubmit이 자동 활성화되며, 포커스 중에는 테두리가 theme.color.focusRing으로 강조됩니다.',
        },
      ],
    },
  },

  reasoning: {
    compose: {
      symbol: 'HReasoning',
      module: 'chat',
      preview: `HReasoning(
    text = "1. Inspecting Compose tokens\\n2. Verifying dark mode contrast\\n3. Drafting summary",
    durationLabel = "4s",
    defaultOpen = true,
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HReasoning

HReasoning(
    text = reasoningText,
    streaming = isThinking,
    durationLabel = elapsedLabel,
)`,
      examples: {
        '시간 재기': `HReasoning(
    text = "Comparing token diffs across ui-compose and ui-apple packages...",
    streaming = isThinking,
    durationLabel = if (isThinking) "8s" else "12s",
)`,
        '제목 바꾸기와 제어형': `var open by remember { mutableStateOf(true) }

HReasoning(
    title = "Analysis steps",
    text = "Checked 3 candidate queries and picked the indexed path.",
    durationLabel = "3s",
    open = open,
    onOpenChange = { open = it },
)`,
      },
      props: [
        ['text', 'String', 'required', { en: 'Reasoning trace displayed inside the collapsible body.', ko: '접힘 패널 안에 표시되는 추론 텍스트.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the disclosure card.', ko: '접힘 카드에 적용할 Modifier.' }],
        ['streaming', 'Boolean', 'false', { en: 'When true, swaps the Sparkle icon for HSpinner and animates the header title with HShimmer.', ko: 'true이면 Sparkle 아이콘 대신 HSpinner를, 제목에는 HShimmer를 적용.' }],
        ['durationLabel', 'String?', 'null', { en: 'Optional tabular-numeral duration string (e.g., "4s") aligned before the chevron.', ko: '화살표 앞에 고정폭 숫자로 표시되는 소요 시간(예: "4s").' }],
        ['title', 'String', 'if (streaming) "Thinking" else "Thought"', { en: 'Header title; defaults automatically based on streaming state.', ko: '헤더 제목. streaming 상태에 따라 기본값이 자동 변경됨.' }],
        ['open', 'Boolean?', 'null', { en: 'Controlled expansion state; leave null for internal state.', ko: '제어형 펼침 상태. null이면 내부 상태를 사용.' }],
        ['defaultOpen', 'Boolean', 'false', { en: 'Initial expansion state when uncontrolled.', ko: '비제어 모드에서의 초기 펼침 여부.' }],
        ['onOpenChange', '((Boolean) -> Unit)?', 'null', { en: 'Callback invoked when the header row is toggled.', ko: '헤더 행을 탭해 펼침 상태가 바뀔 때 호출되는 콜백.' }],
      ],
      notes: [
        {
          en: 'While streaming is true, HReasoning delegates its header label to HShimmer and shows an HSpinner(HSpinnerSize.Xs), inheriting reduced-motion behavior automatically.',
          ko: 'streaming이 true이면 헤더 제목에 HShimmer와 HSpinner(HSpinnerSize.Xs)를 사용해 동작 줄이기 설정을 자동으로 따릅니다.',
        },
        {
          en: 'Supports both uncontrolled (defaultOpen) and controlled (open + onOpenChange) patterns so chat screens can auto-collapse thinking once the final answer starts streaming.',
          ko: '비제어(defaultOpen)와 제어형(open + onOpenChange)을 모두 지원해 본문 스트리밍이 시작되면 추론 블록을 자동으로 접을 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HReasoning',
      module: 'chat',
      preview: `HReasoning(
    content: "1. Inspecting SwiftUI tokens\\n2. Verifying dark mode contrast\\n3. Drafting summary",
    durationSeconds: 4,
    defaultOpen: true
)`,
      usage: `import HanaUIChat

HReasoning(
    content: reasoningText,
    isStreaming: isThinking,
    durationSeconds: elapsedSeconds
)`,
      examples: {
        '시간 재기': `HReasoning(
    content: "Comparing token diffs across ui-apple and ui-compose packages...",
    isStreaming: isThinking,
    durationSeconds: isThinking ? nil : 12
)`,
        '제목 바꾸기와 제어형': `HReasoning(
    content: "Checked 3 candidate queries and picked the indexed path.",
    isStreaming: false,
    durationSeconds: 3,
    defaultOpen: true
)`,
      },
      props: [
        ['content', 'String', 'required', { en: 'Reasoning body text rendered with a leading accent border and .textSelection(.enabled).', ko: '왼쪽 인용 막대와 텍스트 선택이 적용된 추론 본문 문자열.' }],
        ['isStreaming', 'Bool', 'false', { en: 'Shows HSpinner + HShimmer("Thinking…") and defaults the disclosure open while active.', ko: 'true이면 HSpinner와 HShimmer("Thinking…")를 표시하고 기본으로 펼쳐 둠.' }],
        ['durationSeconds', 'Int?', 'nil', { en: 'When finished and non-nil, formats the header as "Thought for Ns"; otherwise "Reasoning".', ko: '완료 상태에서 값이 있으면 "Thought for N초" 형식("Thought for Ns") 헤더를 표시.' }],
        ['defaultOpen', 'Bool', 'false', { en: 'Initial expanded state passed to the internal HCollapsible.', ko: '내부 HCollapsible에 전달되는 초기 펼침 상태.' }],
      ],
      notes: [
        {
          en: 'Built on HCollapsible with a 2pt vertical borderStrong rail beside selectable reasoning text so long chains of thought stay visually distinct from the final assistant answer.',
          ko: 'HCollapsible 위에 2pt borderStrong 세로선과 .textSelection(.enabled)를 조합해 최종 답변과 시각적으로 구분합니다.',
        },
        {
          en: 'While isStreaming is true, HReasoning renders HShimmer("Thinking…", active: true) which automatically switches to static text when Accessibility Reduce Motion is enabled.',
          ko: 'isStreaming이 true일 때 사용하는 HShimmer는 손쉬운 사용 동작 줄이기가 켜져 있으면 자동으로 정적 텍스트로 전환됩니다.',
        },
      ],
    },
  },

  shimmer: {
    compose: {
      symbol: 'HShimmer',
      module: 'chat',
      preview: `HShimmer(text = "Searching knowledge base...")`,
      usage: `import com.dokdo2013.hana.ui.chat.HShimmer
import com.dokdo2013.hana.ui.core.HTextVariant

HShimmer(
    text = "Analyzing attached files...",
    variant = HTextVariant.Callout,
)`,
      examples: {
        '빠르기와 끄기': `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HShimmer(text = "Thinking through options...", variant = HTextVariant.Body)
    HShimmer(text = "Fetching tool output...", variant = HTextVariant.Callout)
    HText(text = "Completed", variant = HTextVariant.Callout, tone = HTextTone.Secondary)
}`,
      },
      props: [
        ['text', 'String', 'required', { en: 'Text label rendered with a subtle pulsing opacity wave.', ko: '부드러운 투명도 맥동 효과가 적용되는 텍스트.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the underlying HText.', ko: '내부 HText에 적용할 Modifier.' }],
        ['variant', 'HTextVariant', 'HTextVariant.Callout', { en: 'Hana typography scale token used for the shimmering label.', ko: '텍스트에 적용할 Hana 타이포그래피 변형 토큰.' }],
      ],
      notes: [
        {
          en: 'Checks rememberReducedMotion() before starting rememberInfiniteTransition; when Android animator duration scale is 0 (Remove Animations), HShimmer renders at a steady 0.7f alpha with zero animation frames.',
          ko: 'rememberInfiniteTransition 시작 전에 rememberReducedMotion()을 확인해 안드로이드 애니메이션 제거 설정 시 프레임 연산 없이 고정 0.7f 투명도로 렌더링합니다.',
        },
        {
          en: 'Used internally by HWorkingLine and HReasoning so all active agent status text shares the same 900ms reverse-pulse cadence.',
          ko: 'HWorkingLine과 HReasoning 내부에서도 동일하게 사용되어 모든 에이전트 작업 텍스트가 900ms 왕복 리듬을 공유합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HShimmer',
      module: 'chat',
      preview: `HShimmer("Searching knowledge base…")`,
      usage: `import HanaUIChat
import HanaUICore

HShimmer("Analyzing attached files…", active: isLoading, style: .callout)`,
      examples: {
        '빠르기와 끄기': `VStack(alignment: .leading, spacing: 8) {
    HShimmer("Thinking through options…", active: true, style: .body)
    HShimmer("Fetching tool output…", active: true, style: .callout)
    HShimmer("Completed", active: false, style: .callout)
}`,
      },
      props: [
        ['_ text', 'String', 'required', { en: 'Unlabeled string displayed with an animated light sweep mask.', ko: '빛이 흐르는 마스크 애니메이션을 적용할 문자열.' }],
        ['active', 'Bool', 'true', { en: 'Turns the LinearGradient sweep animation on or off.', ko: 'LinearGradient 빛 흐름 애니메이션 활성화 여부.' }],
        ['style', 'HTextStyle', '.callout', { en: 'Hana text style resolved from theme.typography.', ko: 'theme.typography에서 해석할 텍스트 스타일.' }],
      ],
      notes: [
        {
          en: 'Reads @Environment(\\.accessibilityReduceMotion): when Reduce Motion is enabled on iOS, iPadOS, or macOS (or active == false), HShimmer bypasses the GeometryReader gradient mask and renders static secondary text.',
          ko: '@Environment(\\.accessibilityReduceMotion)을 읽어 iOS·iPadOS·macOS에서 동작 줄이기가 켜져 있거나 active == false이면 그라데이션 마스크를 생략하고 정적 보조 텍스트로 렌더링합니다.',
        },
        {
          en: 'The shimmer band uses theme.color.textPrimary over theme.color.textSecondary masked to the text glyphs, ensuring automatic contrast in both Light and Dark appearances.',
          ko: '빛 띠는 textSecondary 위에 textPrimary 그라데이션을 글자 모양으로 마스킹해 라이트·다크 모드 모두에서 자연스러운 대비를 유지합니다.',
        },
      ],
    },
  },

  'slash-menu': {
    compose: {
      symbol: 'HSlashMenu, HSlashCommand',
      module: 'chat',
      preview: `HSlashMenu(
    commands = listOf(
        HSlashCommand(name = "plan", description = "Outline steps before editing", icon = HIconName.ListChecks),
        HSlashCommand(name = "review", description = "Inspect diff and run checks", icon = HIconName.Code),
        HSlashCommand(name = "clear", description = "Reset conversation context", icon = HIconName.DeleteSweep),
    ),
    query = "",
    onSelect = { cmd -> runCommand(cmd) },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HSlashCommand
import com.dokdo2013.hana.ui.chat.HSlashMenu
import com.dokdo2013.hana.ui.icons.HIconName

val commands = remember {
    listOf(
        HSlashCommand("plan", "Draft implementation plan", HIconName.ListChecks, aliases = listOf("spec")),
        HSlashCommand("translate", "Translate selected text", HIconName.Translate),
    )
}

if (input.startsWith("/")) {
    HSlashMenu(
        commands = commands,
        query = input,
        onSelect = { cmd ->
            input = "/\${cmd.name} "
        },
    )
}`,
      examples: {
        'PromptInput과 붙이기': `var input by remember { mutableStateOf("/") }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    if (input.startsWith("/")) {
        HSlashMenu(
            commands = slashCommands,
            query = input,
            onSelect = { cmd -> input = "/\${cmd.name} " },
        )
    }
    HPromptInput(
        value = input,
        onValueChange = { input = it },
        onSubmit = { submit(input); input = "" },
    )
}`,
        '흐름 안에 두기': `HSlashMenu(
    commands = slashCommands,
    query = searchText,
    onSelect = { cmd -> execute(cmd.name) },
    emptyText = "No commands match that filter",
)`,
      },
      props: [
        ['commands', 'List<HSlashCommand>', 'required', { en: 'Command catalog (name, description, icon, aliases).', ko: '명령어 목록(name, description, icon, aliases).' }],
        ['query', 'String', 'required', { en: 'Filter string; leading "/" is stripped automatically by filterSlashCommands.', ko: '검색 쿼리. 앞의 "/"는 filterSlashCommands가 자동으로 제거.' }],
        ['onSelect', '(HSlashCommand) -> Unit', 'required', { en: 'Called when a command row is tapped.', ko: '명령어 행을 선택했을 때 호출되는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the surfaceOverlay menu card.', ko: 'surfaceOverlay 메뉴 카드에 적용할 Modifier.' }],
        ['emptyText', 'String', '"No matching commands"', { en: 'Centered caption displayed when no command matches query.', ko: '일치하는 명령어가 없을 때 가운데 표시할 안내 문구.' }],
      ],
      notes: [
        {
          en: 'Uses pure helper filterSlashCommands(commands, query) which matches case-insensitively across name, description, and aliases after trimming leading "/".',
          ko: '순수 함수 filterSlashCommands(commands, query)가 앞쪽 "/"를 제거한 뒤 name, description, aliases를 대소문자 구분 없이 필터링합니다.',
        },
        {
          en: 'Command names render in Geist Mono (HTextVariant.Code) prefixed with "/", sitting inside surfaceOverlay so it visually floats cleanly above HPromptInput.',
          ko: '명령어 이름은 "/" 접두사와 함께 Geist Mono(HTextVariant.Code)로 표시되며 surfaceOverlay 배경으로 HPromptInput 위에 깔끔하게 구분됩니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSlashMenu, HSlashCommand',
      module: 'chat',
      preview: `HSlashMenu(
    commands: [
        HSlashCommand(name: "plan", description: "Outline steps before editing", icon: .listChecks, shortcut: "⌘P"),
        HSlashCommand(name: "review", description: "Inspect diff and run checks", icon: .code),
        HSlashCommand(name: "clear", description: "Reset conversation context", icon: .deleteSweep)
    ],
    query: ""
) { cmd in
    runCommand(cmd)
}`,
      usage: `import HanaUIChat

if draft.hasPrefix("/") {
    HSlashMenu(
        commands: commands,
        query: draft
    ) { command in
        draft = "/\\(command.name) "
    }
}`,
      examples: {
        'PromptInput과 붙이기': `@State private var draft = "/"

VStack(spacing: 8) {
    if draft.hasPrefix("/") {
        HSlashMenu(commands: slashCommands, query: draft) { cmd in
            draft = "/\\(cmd.name) "
        }
    }
    HPromptInput(
        text: $draft,
        onSubmit: { submit(draft); draft = "" }
    )
}`,
        '흐름 안에 두기': `HSlashMenu(
    commands: slashCommands,
    query: filterText
) { cmd in
    execute(cmd.name)
}`,
      },
      props: [
        ['commands', '[HSlashCommand]', 'required', { en: 'Command items with id, name, description, icon, shortcut, and optional group.', ko: 'id, name, description, icon, shortcut, 선택 group을 갖는 명령어 배열.' }],
        ['query', 'String', '""', { en: 'Filter string; leading "/" characters are stripped by HSlashMenu.filter(commands:query:).', ko: '필터 문자열. 앞쪽 "/"는 HSlashMenu.filter(commands:query:)가 자동 제거.' }],
        ['onSelect', '@escaping (HSlashCommand) -> Void', 'required', { en: 'Callback invoked with haptic selection feedback when a row is chosen.', ko: '항목 선택 시 햅틱 피드백과 함께 호출되는 콜백.' }],
        ['HSlashCommand.shortcut', 'String?', 'nil', { en: 'Optional keyboard shortcut badge rendered via HKbd at the trailing edge.', ko: '행 오른쪽 끝에 HKbd로 표시할 선택 키보드 단축키.' }],
      ],
      notes: [
        {
          en: 'When no commands match query, HSlashMenu collapses cleanly to EmptyView so an inline overlay above HPromptInput disappears without leaving an empty frame.',
          ko: 'query와 일치하는 명령어가 없으면 빈 프레임을 남기지 않고 자동으로 숨겨져 HPromptInput 위 오버레이가 깔끔하게 사라집니다.',
        },
        {
          en: 'Supports macOS pointer .onHover highlight (theme.color.stateHover), trailing HKbd shortcut hints, and HanaHaptics.selection() on iOS tap.',
          ko: 'macOS 포인터 .onHover 하이라이트(theme.color.stateHover), 우측 HKbd 단축키 배지, iOS 탭 시 HanaHaptics.selection()을 모두 지원합니다.',
        },
      ],
    },
  },

  suggestions: {
    compose: {
      symbol: 'HSuggestions, HSuggestionItem',
      module: 'chat',
      preview: `HSuggestions(
    items = listOf(
        HSuggestionItem(id = "schedule", label = "Today's schedule", icon = HIconName.Calendar),
        HSuggestionItem(id = "boiler", label = "Turn on heating", icon = HIconName.Thermometer),
        HSuggestionItem(id = "calls", label = "Summarize calls", icon = HIconName.Phone),
    ),
    onSelect = { item -> sendPrompt(item.label) },
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HSuggestionItem
import com.dokdo2013.hana.ui.chat.HSuggestions
import com.dokdo2013.hana.ui.icons.HIconName

HSuggestions(
    items = listOf(
        HSuggestionItem("plan", "Plan my week", "Review open tasks", HIconName.Calendar),
        HSuggestionItem("review", "Review PR #128", "Check Compose tokens", HIconName.Code),
    ),
    onSelect = { item -> sendPrompt(item.label) },
)`,
      examples: {
        '누르면 보내기': `var lastSent by remember { mutableStateOf("") }

Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HSuggestions(
        items = listOf(
            HSuggestionItem("cal", "Today's schedule", "3 upcoming events", HIconName.Calendar),
            HSuggestionItem("heat", "Heating", "Turn on living room boiler", HIconName.Thermometer),
        ),
        onSelect = { item -> lastSent = item.label },
    )
    if (lastSent.isNotEmpty()) {
        HText(text = "Sent: $lastSent", variant = HTextVariant.Caption, tone = HTextTone.Secondary)
    }
}`,
        '줄바꿈과 꺼짐': `HSuggestions(
    items = listOf(
        HSuggestionItem("diet", "Weekly diet log", "Calories & macros"),
        HSuggestionItem("deploy", "Check staging deploy", "Latest CI workflow"),
        HSuggestionItem("notes", "Draft release notes", "From recent commits"),
    ),
    onSelect = { item -> draft = item.label },
)`,
      },
      props: [
        ['items', 'List<HSuggestionItem>', 'required', { en: 'Prompt cards containing id, label, optional description, and optional icon.', ko: 'id, label, 선택 description, 선택 icon을 담는 추천 프롬프트 목록.' }],
        ['onSelect', '(HSuggestionItem) -> Unit', 'required', { en: 'Callback invoked when the user taps a suggestion card.', ko: '추천 카드를 탭했을 때 호출되는 콜백.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the horizontally scrolling Row.', ko: '가로 스크롤 Row에 적용할 Modifier.' }],
      ],
      notes: [
        {
          en: 'Renders as a horizontally scrolling rail of bordered suggestion cards so long prompt sets never push HPromptInput off-screen on compact Android phones.',
          ko: '좁은 안드로이드 화면에서 HPromptInput이 밀려나지 않도록 테두리 있는 추천 카드를 가로 스크롤 레일로 배치합니다.',
        },
        {
          en: 'Each card supports an optional two-line layout (label + description) and leading HIcon with Role.Button semantics for TalkBack.',
          ko: '각 카드는 label과 description 2줄 구성과 앞쪽 HIcon을 지원하며 TalkBack을 위해 Role.Button 시맨틱을 제공합니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HSuggestions, HSuggestionItem',
      module: 'chat',
      preview: `HSuggestions(
    items: [
        HSuggestionItem(label: "Today's schedule", icon: .calendar),
        HSuggestionItem(label: "Heating", prompt: "Turn on the boiler", icon: .thermometer),
        HSuggestionItem(label: "Summarize calls", icon: .phone)
    ]
) { item in
    sendPrompt(item.prompt)
}`,
      usage: `import HanaUIChat

HSuggestions(
    items: [
        HSuggestionItem(label: "Plan my week", prompt: "Review open tasks and plan this week", icon: .calendar),
        HSuggestionItem(label: "Review PR #128", icon: .code)
    ],
    wrap: true
) { item in
    sendPrompt(item.prompt)
}`,
      examples: {
        '누르면 보내기': `@State private var lastSent = ""

VStack(alignment: .leading, spacing: 12) {
    HSuggestions(
        items: [
            HSuggestionItem(label: "Today's schedule", icon: .calendar),
            HSuggestionItem(label: "Heating", prompt: "Turn on the living room boiler", icon: .thermometer)
        ]
    ) { item in
        lastSent = item.prompt
    }
    if !lastSent.isEmpty {
        HText("Sent: \\(lastSent)", style: .caption, tone: .secondary)
    }
}`,
        '줄바꿈과 꺼짐': `HSuggestions(
    items: [
        HSuggestionItem(label: "Weekly diet log"),
        HSuggestionItem(label: "Check staging deploy"),
        HSuggestionItem(label: "Draft release notes")
    ],
    wrap: false
) { item in
    draft = item.prompt
}`,
      },
      props: [
        ['items', '[HSuggestionItem]', 'required', { en: 'Suggestion items with id, display label, optional distinct prompt text, and optional icon.', ko: 'id, 표시 label, 별도 전송용 prompt 텍스트, 선택 icon을 갖는 항목 배열.' }],
        ['wrap', 'Bool', 'true', { en: 'Uses HFlowLayout wrapping rows when true, or a single horizontal ScrollView when false.', ko: 'true이면 HFlowLayout으로 줄바꿈하고, false이면 한 줄 가로 ScrollView로 배치.' }],
        ['onSelect', '@escaping (HSuggestionItem) -> Void', 'required', { en: 'Called with the tapped HSuggestionItem; read item.prompt for the full text to send.', ko: '탭한 HSuggestionItem을 전달하는 콜백. 전송 문구는 item.prompt에서 읽음.' }],
      ],
      notes: [
        {
          en: 'HSuggestionItem separates short chip label from full item.prompt (which defaults to label when omitted), letting compact chips trigger rich multi-sentence prompts.',
          ko: 'HSuggestionItem은 짧은 표시용 label과 실제 전송용 item.prompt(생략 시 label과 동일)를 분리해 작은 칩으로 긴 프롬프트를 보낼 수 있습니다.',
        },
        {
          en: 'Set wrap: true inside centered empty states and wrap: false directly above HPromptInput for a single-row scrollable suggestion strip.',
          ko: '빈 대화 화면에서는 wrap: true로 여러 줄 흐름 배치를, HPromptInput 바로 위에서는 wrap: false로 한 줄 가로 스크롤 레일을 구성할 수 있습니다.',
        },
      ],
    },
  },

  'tool-steps': {
    compose: {
      symbol: 'HToolSteps, HToolCall',
      module: 'chat',
      preview: `HToolSteps(
    title = "Used 3 tools",
    count = 3,
    defaultOpen = true,
) {
    HToolCall(name = "read_file", status = HToolStatus.Done, durationLabel = "0.2s")
    HToolCall(
        name = "shell",
        status = HToolStatus.Done,
        durationLabel = "4.0s",
        input = "pnpm typecheck",
        output = "barrels: 60 components",
    )
    HToolCall(name = "search_web", status = HToolStatus.Failed, error = "Request timed out")
}`,
      usage: `import com.dokdo2013.hana.ui.chat.HToolCall
import com.dokdo2013.hana.ui.chat.HToolStatus
import com.dokdo2013.hana.ui.chat.HToolSteps

HToolSteps(
    title = if (isRunning) "Running tools" else "Completed tools",
    count = steps.size,
    running = isRunning,
    defaultOpen = isRunning,
) {
    steps.forEach { step ->
        HToolCall(
            name = step.name,
            status = step.status,
            durationLabel = step.durationLabel,
            input = step.input,
            output = step.output,
            error = step.error,
        )
    }
}`,
      examples: {
        '실행 중': `HToolSteps(
    title = "Running build pipeline",
    count = 3,
    running = true,
    defaultOpen = true,
) {
    HToolCall(name = "read_file", status = HToolStatus.Done, durationLabel = "0.3s")
    HToolCall(name = "shell", status = HToolStatus.Running, durationLabel = "12s", input = "./gradlew test")
    HToolCall(name = "create_pr", status = HToolStatus.Pending)
}`,
        상태: `HToolSteps(title = "All tool statuses", count = 5, defaultOpen = true) {
    HToolCall(name = "queue_job", status = HToolStatus.Pending)
    HToolCall(name = "compile_compose", status = HToolStatus.Running, durationLabel = "6s")
    HToolCall(name = "lint_tokens", status = HToolStatus.Done, durationLabel = "1.1s")
    HToolCall(name = "upload_artifact", status = HToolStatus.Failed, error = "HTTP 503 Service Unavailable")
    HToolCall(name = "deploy_canary", status = HToolStatus.Stopped)
}`,
        '입력과 출력 펼치기': `HToolCall(
    name = "shell",
    status = HToolStatus.Done,
    durationLabel = "2.4s",
    input = "./gradlew :chat:testDebugUnitTest",
    output = "BUILD SUCCESSFUL in 2s (18 tests passed)",
    defaultOpen = true,
)`,
      },
      props: [
        ['title', 'String', 'required', { en: 'HToolSteps header label.', ko: 'HToolSteps 헤더 제목.' }],
        ['count', 'Int?', 'null', { en: 'Optional tabular-numeral step count badge shown before the chevron.', ko: '화살표 앞에 고정폭 숫자로 표시되는 단계 개수.' }],
        ['running', 'Boolean', 'false', { en: 'Swaps the leading Wrench icon to an HSpinner(HSpinnerSize.Xs).', ko: 'true이면 앞쪽 Wrench 아이콘을 HSpinner(HSpinnerSize.Xs)로 전환.' }],
        ['open / defaultOpen / onOpenChange', 'Boolean? / Boolean / ((Boolean) -> Unit)?', 'null / false / null', { en: 'Controlled or uncontrolled collapsible state for HToolSteps.', ko: 'HToolSteps의 제어형 또는 비제어형 펼침 상태.' }],
        ['HToolCall.name', 'String', 'required', { en: 'Monospace tool identifier rendered with HTextVariant.Code.', ko: 'HTextVariant.Code로 표시되는 도구 이름.' }],
        ['HToolCall.status', 'HToolStatus', 'required', { en: 'Execution status mapped to HStatusDot: Pending, Running, Done, Failed, or Stopped.', ko: 'HStatusDot에 매핑되는 실행 상태: Pending, Running, Done, Failed, Stopped.' }],
        ['HToolCall.durationLabel', 'String?', 'null', { en: 'Optional elapsed duration string in tabular numerals.', ko: '고정폭 숫자로 표시되는 소요 시간 문자열.' }],
        ['HToolCall.input / output / error', 'String?', 'null', { en: 'Expandable Geist Mono detail sections; Failed calls outline in HanaTheme.color.danger.', ko: '펼쳐 볼 수 있는 Geist Mono 입력·출력·오류 섹션. Failed 시 danger 테두리 적용.' }],
        ['HToolCall.defaultOpen', 'Boolean', 'false', { en: 'Initial expanded state for the individual tool call payload.', ko: '개별 도구 호출 상세 영역의 초기 펼침 여부.' }],
      ],
      notes: [
        {
          en: 'HToolSteps animates expand/collapse smoothly with AnimatedVisibility(expandVertically/shrinkVertically), and each HToolCall maps HToolStatus directly to semantic HStatusDot states.',
          ko: 'HToolSteps는 AnimatedVisibility로 부드럽게 접히고 펼쳐지며, 각 HToolCall은 HToolStatus를 시맨틱 HStatusDot 상태로 자동 매핑합니다.',
        },
        {
          en: 'Tool names, inputs, outputs, and errors all render in Geist Mono (HTextVariant.Code) with danger tinting on error blocks for quick failure scanning.',
          ko: '도구 이름, 입력, 출력, 오류는 모두 Geist Mono(HTextVariant.Code)로 표시되며 오류 블록은 danger 톤으로 강조되어 장애 지점을 즉시 파악할 수 있습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HToolSteps, HToolCall, HToolCallItem',
      module: 'chat',
      preview: `HToolSteps(
    steps: [
        HToolCallItem(name: "read_file", summary: "CONVENTIONS.md", status: .completed, durationText: "0.2s"),
        HToolCallItem(
            name: "shell",
            summary: "swift test",
            status: .completed,
            durationText: "4.0s",
            input: "swift test --package-path packages/ui-apple",
            output: "Executed 48 tests, with 0 failures"
        ),
        HToolCallItem(name: "search_web", summary: "SwiftUI popover", status: .failed, error: "Request timed out")
    ],
    defaultOpen: true
)`,
      usage: `import HanaUIChat

HToolSteps(
    steps: toolCalls,
    title: nil,
    defaultOpen: toolCalls.contains { $0.status == .running }
)`,
      examples: {
        '실행 중': `HToolSteps(
    steps: [
        HToolCallItem(name: "read_file", summary: "BUILD-BRIEF.md", status: .completed, durationText: "0.3s"),
        HToolCallItem(name: "shell", summary: "swift build", status: .running, durationText: "12s", input: "swift build"),
        HToolCallItem(name: "create_pr", status: .pending)
    ],
    defaultOpen: true
)`,
        상태: `HToolSteps(
    steps: [
        HToolCallItem(name: "queue_job", status: .pending),
        HToolCallItem(name: "compile_apple", status: .running, durationText: "6s"),
        HToolCallItem(name: "lint_tokens", status: .completed, durationText: "1.1s"),
        HToolCallItem(name: "upload_artifact", status: .failed, error: "HTTP 503 Service Unavailable")
    ],
    title: "All tool statuses",
    defaultOpen: true
)`,
        '입력과 출력 펼치기': `HToolCall(
    item: HToolCallItem(
        name: "shell",
        summary: "Unit tests",
        status: .completed,
        durationText: "2.4s",
        input: "swift test --parallel",
        output: "Executed 48 tests, with 0 failures in 2.4s"
    ),
    defaultOpen: true
)`,
      },
      props: [
        ['steps', '[HToolCallItem]', 'required', { en: 'Array of tool execution records rendered as HToolCall items inside HToolSteps.', ko: 'HToolSteps 안에서 HToolCall로 렌더링되는 도구 실행 목록.' }],
        ['title', 'String?', 'nil', { en: 'Optional custom header; when nil, derives "Running tools (N)" or "Used N tools" from step statuses.', ko: '선택 헤더 제목. nil이면 실행 중 여부에 따라 "Running tools (N)" 또는 "Used N tools"를 자동 생성.' }],
        ['defaultOpen', 'Bool', 'false', { en: 'Initial expanded state for HToolSteps or standalone HToolCall.', ko: 'HToolSteps 또는 단독 HToolCall의 초기 펼침 여부.' }],
        ['HToolCallItem.status', 'HToolCallStatus', '.completed', { en: 'Status indicator: .pending (circle), .running (HSpinner), .completed (checkCircle), or .failed (warningCircle).', ko: '상태 표시: .pending, .running(HSpinner), .completed, .failed.' }],
        ['HToolCallItem.summary / durationText', 'String?', 'nil', { en: 'Optional single-line summary subtitle and tabular elapsed duration text.', ko: '한 줄 요약 부제와 고정폭 숫자 소요 시간 텍스트.' }],
        ['HToolCallItem.input / output / error', 'String?', 'nil', { en: 'Selectable Geist Mono detail blocks revealed when expanding the HToolCall row.', ko: 'HToolCall 행을 펼치면 표시되는 텍스트 선택 가능 Geist Mono 상세 블록.' }],
      ],
      notes: [
        {
          en: 'HToolSteps automatically aggregates step states: if any step is .running it shows an accent HSpinner; if any failed it shows a filled danger warningCircle; otherwise a neutral wrench icon.',
          ko: 'HToolSteps는 단계 상태를 자동 집계해 실행 중이면 HSpinner, 실패가 있으면 danger warningCircle, 모두 정상이면 wrench 아이콘을 헤더에 표시합니다.',
        },
        {
          en: 'Every input, output, and error payload block enables .textSelection(.enabled) with Geist Mono typography so developers can copy stack traces directly on iOS and macOS.',
          ko: '입력·출력·오류 블록 모두 Geist Mono 서체와 .textSelection(.enabled)가 활성화되어 iOS와 macOS에서 로그나 스택 트레이스를 바로 선택·복사할 수 있습니다.',
        },
      ],
    },
  },

  'typing-indicator': {
    compose: {
      symbol: 'HTypingIndicator',
      module: 'chat',
      preview: `Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s5),
    verticalAlignment = Alignment.CenterVertically,
) {
    HTypingIndicator()
    HTypingIndicator(label = "Hana is typing")
}`,
      usage: `import com.dokdo2013.hana.ui.chat.HTypingIndicator

HTypingIndicator(label = "Hana is typing")`,
      examples: {
        크기: `Column(verticalArrangement = Arrangement.spacedBy(HanaTheme.space.s3)) {
    HTypingIndicator()
    HTypingIndicator(label = "Drafting reply")
}`,
        '메신저형 말풍선': `HMessage(
    role = HMessageRole.Assistant,
    avatar = { HAvatar(name = "Hana", size = HAvatarSize.Sm) },
) {
    Box(
        modifier = Modifier
            .clip(RoundedCornerShape(HanaTheme.radius.full))
            .background(HanaTheme.color.surfaceSecondary)
            .padding(horizontal = HanaTheme.space.s4, vertical = HanaTheme.space.s3),
    ) {
        HTypingIndicator(label = "Hana is typing")
    }
}`,
      },
      props: [
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the indicator Row.', ko: '인디케이터 Row에 적용할 Modifier.' }],
        ['label', 'String?', 'null', { en: 'Optional caption displayed beside the 3 animated dots.', ko: '점 세 개 옆에 표시되는 선택 캡션 텍스트.' }],
      ],
      notes: [
        {
          en: 'Uses rememberReducedMotion(): when Android Remove Animations is active, all three dots render statically at 0.7f scale and alpha without scheduling an infinite animation loop.',
          ko: 'rememberReducedMotion()을 확인해 안드로이드 애니메이션 제거가 켜져 있으면 무한 애니메이션을 돌리지 않고 점 세 개를 0.7f 크기·투명도로 고정 표시합니다.',
        },
        {
          en: 'Animations run solely on graphicsLayer scale and alpha over a 900ms wave so layout passes never re-run during streaming waits.',
          ko: '900ms 파동 애니메이션이 graphicsLayer의 scale과 alpha만 갱신하므로 대기 중에도 불필요한 레이아웃 재계산이 발생하지 않습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HTypingIndicator',
      module: 'chat',
      preview: `HTypingIndicator(label: "Hana is typing")`,
      usage: `import HanaUIChat

HTypingIndicator(label: "Hana is typing")`,
      examples: {
        크기: `HStack(spacing: 16) {
    HTypingIndicator()
    HTypingIndicator(label: "Drafting reply")
}`,
        '메신저형 말풍선': `HMessage(
    role: .assistant,
    avatar: AnyView(HAvatar(name: "Hana", size: .sm))
) {
    HTypingIndicator(label: "Hana is typing")
}`,
      },
      props: [
        ['label', 'String', '"Assistant is typing"', { en: 'VoiceOver accessibilityLabel announced for the 3-dot capsule.', ko: '점 세 개 캡슐에 적용되는 VoiceOver accessibilityLabel.' }],
      ],
      notes: [
        {
          en: 'Renders inside a theme.color.surfaceSecondary capsule out of the box and drives dot scaling via a cancellable Swift Concurrency .task loop (320ms step).',
          ko: '기본으로 theme.color.surfaceSecondary 캡슐 안에 렌더링되며, 취소 가능한 Swift Concurrency .task 루프(320ms 간격)로 점 애니메이션을 구동합니다.',
        },
        {
          en: 'Respects @Environment(\\.accessibilityReduceMotion): skips the .task sleep loop completely and keeps dots static at 0.85 scale / 0.45 opacity while preserving the VoiceOver label.',
          ko: '@Environment(\\.accessibilityReduceMotion)이 켜져 있으면 .task 루프를 즉시 건너뛰어 점을 정지 상태로 유지하면서도 VoiceOver 레이블은 그대로 보존합니다.',
        },
      ],
    },
  },

  'working-line': {
    compose: {
      symbol: 'HWorkingLine',
      module: 'chat',
      preview: `HWorkingLine(
    label = "Working on response",
    active = true,
    elapsedLabel = "42s",
)`,
      usage: `import com.dokdo2013.hana.ui.chat.HWorkingLine

HWorkingLine(
    label = "Running tests",
    active = isRunning,
    elapsedLabel = elapsedLabel,
)`,
      examples: {
        '하는 일과 동작': `var active by remember { mutableStateOf(true) }

Row(
    horizontalArrangement = Arrangement.spacedBy(HanaTheme.space.s3),
    verticalAlignment = Alignment.CenterVertically,
) {
    HWorkingLine(
        label = if (active) "Waiting for PR CI" else "Stopped",
        active = active,
        elapsedLabel = "5s",
    )
    if (active) {
        HButton(text = "Stop", variant = HButtonVariant.Ghost, size = HanaControlSize.Sm, onClick = { active = false })
    }
}`,
        '시간 없이': `HWorkingLine(label = "Thinking")`,
      },
      props: [
        ['label', 'String', 'required', { en: 'Status text; shimmers via HShimmer while active, or renders as static secondary text when complete.', ko: '상태 텍스트. active가 true면 HShimmer로, false면 정적 보조 텍스트로 표시.' }],
        ['modifier', 'Modifier', 'Modifier', { en: 'Modifier applied to the horizontal status Row.', ko: '가로 상태 Row에 적용할 Modifier.' }],
        ['active', 'Boolean', 'true', { en: 'Shows HSpinner + HShimmer when true, or HStatusDot(Done) + static HText when false.', ko: 'true이면 HSpinner + HShimmer를, false이면 HStatusDot(Done) + 정적 텍스트를 표시.' }],
        ['elapsedLabel', 'String?', 'null', { en: 'Optional elapsed time caption formatted with tabularNums = true.', ko: 'tabularNums = true로 표시되는 선택 경과 시간 캡션.' }],
      ],
      notes: [
        {
          en: 'Pairs HSpinner(HSpinnerSize.Xs) with HShimmer while active and transitions cleanly to HStatusDot(HStatusDotState.Done) once active becomes false.',
          ko: 'active가 true일 때는 HSpinner(HSpinnerSize.Xs)와 HShimmer를 조합하고, false로 바뀌면 HStatusDot(HStatusDotState.Done)으로 깔끔하게 전환합니다.',
        },
        {
          en: 'Elapsed timers use tabularNums = true so ticking seconds (e.g., 9s -> 10s) do not jitter adjacent trailing buttons.',
          ko: '경과 시간 텍스트에 tabularNums = true를 적용해 초가 바뀌어도(예: 9s -> 10s) 옆의 중지 버튼이 흔들리지 않습니다.',
        },
      ],
    },
    swiftui: {
      symbol: 'HWorkingLine',
      module: 'chat',
      preview: `HWorkingLine(
    label: "Working on response",
    elapsedText: "42s",
    active: true
)`,
      usage: `import HanaUIChat

HWorkingLine(
    label: "Running tests",
    elapsedText: elapsedText,
    active: isRunning
)`,
      examples: {
        '하는 일과 동작': `@State private var active = true

HStack(spacing: 12) {
    HWorkingLine(
        label: active ? "Waiting for PR CI" : "Stopped",
        elapsedText: "5s",
        active: active
    )
    if active {
        HButton("Stop", variant: .ghost, size: .sm) {
            active = false
        }
    }
}`,
        '시간 없이': `HWorkingLine(label: "Thinking")`,
      },
      props: [
        ['label', 'String', 'required', { en: 'Work status text passed into HShimmer.', ko: 'HShimmer에 전달되는 작업 상태 텍스트.' }],
        ['elapsedText', 'String?', 'nil', { en: 'Optional tabular-numeral elapsed duration caption.', ko: '고정폭 숫자로 표시되는 선택 경과 시간 캡션.' }],
        ['active', 'Bool', 'true', { en: 'Displays a pulsing accent HStatusDot + active HShimmer when true, or a filled success checkCircle + static text when false.', ko: 'true이면 맥동하는 accent HStatusDot + HShimmer를, false이면 완료 checkCircle + 정적 텍스트를 표시.' }],
      ],
      notes: [
        {
          en: 'Combines children into a single VoiceOver element (.accessibilityElement(children: .combine)) reading both label and elapsedText together.',
          ko: '.accessibilityElement(children: .combine)으로 자식 요소를 하나로 합쳐 VoiceOver가 작업 내용과 경과 시간을 자연스럽게 이어 읽습니다.',
        },
        {
          en: 'Automatically respects Accessibility Reduce Motion through both HStatusDot(pulse:) and HShimmer(active:).',
          ko: 'HStatusDot(pulse:)과 HShimmer(active:) 모두 손쉬운 사용 동작 줄이기를 자동으로 존중합니다.',
        },
      ],
    },
  },
};
