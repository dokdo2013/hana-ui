# 너비와 레이아웃

화면 본문 폭, 옆 패널 폭, 사이드바 폭, 화면이 바뀌는 폭을 정하는 기준입니다. 숫자를 고르지 않고 화면 종류로 단계를 고르면, 모든 제품의 본문 시작선이 같아집니다.

## 1. 본문 폭: 화면 종류로 고른다

위에서부터 읽고 처음 맞는 줄을 따릅니다.

- 지도, 표, 코드·로그 작업대, 둘 이상의 창을 나란히 쓰는 작업 화면 → `full`(제한 없음)
- 카드 격자, 지표 대시보드, 두 열 이상으로 나뉘는 개요 → `wide` 1120
- 목록, 문서, 대화, 설정, 폼, 한 열로 쌓는 패널 → `narrow` 720
- 로그인·인증 카드처럼 혼자 떠 있는 작은 폼 → 패널 `md` 420(아래 2)

| 단계 | 토큰 | 값 | 화면 |
| --- | --- | --- | --- |
| `narrow` | `--container-narrow` | 720 | 목록, 문서, 대화, 설정, 폼 |
| `wide` | `--container-wide` | 1120 | 대시보드, 카드 격자 |
| `full` | 없음 | 제한 없음 | 지도, 표, 작업 화면 |

- 폭은 좌우 여백을 포함합니다(border-box). `narrow`의 글 폭은 넓은 화면에서 720 - 24 × 2 = 672입니다.
- 단계 사이 값(680, 760, 1040, 1240 같은)은 만들지 않습니다. 가까운 단계를 고릅니다.
- 같은 제품 안에서 같은 종류의 화면은 같은 단계를 씁니다. 목록에서 상세로 들어가도 폭이 바뀌지 않게 합니다.

## 2. 옆 패널·시트 폭

| 단계 | 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- | --- |
| `sm` | `--panel-sm` | 360 | 필터, 속성 보기, 지도 위 정보 패널 |
| `md` | `--panel-md` | 420 | 상세 패널, 로그인 카드 |

패널 폭을 화면 폭 비율(29%처럼)로 정하지 않습니다. 좁은 화면에서는 패널 대신 BottomSheet나 Drawer를 씁니다.

## 3. 사이드바 폭

- 펼친 사이드바는 `--sidebar-width` 240 하나입니다. 제품마다 232, 260처럼 바꾸지 않습니다.
- 아이콘만 남긴 rail은 `--sidebar-rail-width` 64입니다.

## 4. 좌우 여백

- 화면 폭이 840(medium)보다 좁으면 `--page-gutter-compact` 16, 그 이상이면 `--page-gutter` 24입니다.
- AppShell 본문과 Container가 이 규칙을 이미 따릅니다. 화면마다 좌우 padding을 따로 주지 않습니다.
- 위아래 여백은 위 16(`--space-6`), 아래 32(`--space-9`)입니다.

## 5. 화면이 바뀌는 폭

- 화면 폭 조건은 600(compact), 840(medium), 1200(expanded) 세 개만 씁니다.
- `max-width` 조건은 경계 바로 아래 값(`599.98px`, `839.98px`, `1199.98px`)을 씁니다.
- `@media`와 `@container` 안에는 CSS 변수를 쓸 수 없으므로 숫자를 적되, 위 세 값만 적습니다.
- 사이드바가 고정되는 폭도 이 셋 중 하나입니다(AppShell `sidebarBreakpoint`).

## 6. 부품

| 상황 | 쓰는 것 |
| --- | --- |
| AppShell 안의 화면 | `AppShell maxWidth="narrow" \| "wide" \| "full"` |
| 자체 틀, 페이지 안의 띠, AppShell 밖 | `Container size="narrow" \| "wide" \| "full"` |
| Android | `HContainer(size = HContainerSize.Narrow)` |
| iOS·macOS | `HContainer(size: .narrow)` |

`Container`의 `inset`은 `page`(좌우 + 위아래 여백, 기본), `inline`(좌우만), `none`입니다. AppShell 본문 안에 다시 넣을 때는 이미 여백이 있으므로 `inset="none"`을 씁니다.

## 7. 검사

`@dokdo2013/hana-ui`에 들어 있는 `hana-ui-check-layout`이 CSS를 검사합니다.

```bash
pnpm exec hana-ui-check-layout src            # 위반이 있으면 exit 1
pnpm exec hana-ui-check-layout --warn src     # 옮기는 중에는 숫자만 본다
```

- `max-width`·`max-inline-size`가 480 이상인데 `--container-*` 값이 아니면 실패합니다. 480보다 작은 값은 부품 치수로 보고 보지 않습니다.
- `@media`·`@container`의 px 폭 조건이 600·840·1200(과 바로 아래 값)이 아니면 실패합니다.
- 사이드바 폭이 240·64가 아니면 실패합니다.
- 꼭 필요한 예외는 같은 줄이나 바로 윗줄 주석에 `hana-layout-ignore: 사유`를 적습니다. 말풍선·대화 상자처럼 부품 자체의 치수일 때만 씁니다. 페이지 본문 폭에는 쓰지 않습니다.
