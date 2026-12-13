# @dokdo2013/hana-ui-react API 규칙

모든 부품이 지킨다. 실제 앱을 감사했을 때 가장 큰 문제였던 "부품을 밖에서 다룰 수 없음"을 막는 규칙이다.

## 1. 제어형과 비제어형을 둘 다 받는다
- 값: `value` / `defaultValue` / `onValueChange(value, details?)`
- 열림: `open` / `defaultOpen` / `onOpenChange(open, details?)`
- 눌림: `pressed` / `defaultPressed` / `onPressedChange`
- 펼침: `open` (Collapsible), `expanded` 대신 `open`으로 통일
- Base UI 부품을 감쌀 때는 Base UI의 같은 이름 prop을 그대로 넘긴다. 직접 만드는 부품은 `useControllableState`(`src/internal.tsx`)를 쓴다.

## 2. 트리거 없이 쓸 수 있다
- 떠 있는 부품(Dialog, BottomSheet, Drawer, Menu, Popover, ContextMenu)은 `trigger` prop 없이 `open`만으로 열린다. trigger는 선택이다.
- 조합형 API(compound)를 기본으로 둔다: `Dialog.Root`, `Dialog.Trigger`, `Dialog.Content` …. 자주 쓰는 꼴은 프리셋(`ConfirmDialog`, `ActionSheet`)으로 따로 준다.

## 3. 링크로 그릴 수 있다
- 누를 수 있는 부품(Button, IconButton, ListRow, Card, Tabs 항목, TabBar 항목, Sidebar 항목, Menu 항목, Chip)은 `render` prop을 받는다(Base UI `useRender`). 예: `<Button render={<a href="/kb" />}>KB</Button>`, Next.js는 `render={<Link href="/kb" />}`.
- 편의로 `href`를 주면 `<a>`로 그린다. 라우터 링크는 `render`로 넘긴다.

## 4. 자리(slot)는 ReactNode로
- 제목 옆, 오른쪽 동작, 앞쪽 그림, 칸 내용처럼 바뀌는 자리는 문자열이 아니라 `React.ReactNode`로 받는다.
- 이름: `leading`, `trailing`, `action`(s), `meta`, `title`, `description`. 같은 뜻에 다른 이름을 쓰지 않는다.

## 5. 길게 누르기와 우클릭
- `onLongPress`로 받는다. 웹에서는 `contextmenu`와 500ms 길게 누르기(10px 넘게 움직이면 취소) 둘 다 부른다. 앱(Compose·SwiftUI)은 같은 이름으로 햅틱을 낸다.

## 6. 움직임 줄이기
- `prefers-reduced-motion: reduce`에서 도는 표시·숨쉬는 점·반짝이는 글자는 멈춘다. 멈춘 상태로도 뜻이 전해져야 한다(라벨이나 접근성 이름).

## 7. 기타
- `ref`는 바깥 DOM 요소로 넘긴다(React 19 `ref` prop).
- `className`·`style`은 바깥 요소에 붙는다. 색·간격은 semantic 토큰(`--color-*`, `--space-*`)만 쓴다. primitive 토큰과 하드코딩 색은 쓰지 않는다.
- 상태는 `data-*` 속성으로 드러낸다(`data-state`, `data-variant`, `data-size`, `data-tone`). CSS는 그 속성으로 꾸민다.
- 클래스 접두어는 `h-`. 부품마다 CSS 파일 하나(`styles/<부품>.css`)를 두고 `styles.css`에서 모은다.
- 화면에 설명 글을 붙이지 않는다. "Z 키로 되돌릴 수 있습니다" 같은 사용법 안내, 줄마다 아이콘 상자, 가운뎃점(·)으로 이어 붙인 메타 글은 쓰지 않는다. 기본 문구는 짧은 동사·명사로.
- 새 부품은 Base UI에 해당 primitive가 있으면 그것을 감싼다(dialog, drawer, menu, context-menu, popover, collapsible, number-field, combobox, autocomplete, toggle, toggle-group, scroll-area, tabs, toast, select, slider 등).

## 8. 다른 플랫폼과 같은 이름
- 부품 이름, prop 이름, variant·tone·size 값은 Compose(`HButton(variant = HButtonVariant.Outline)`)와 SwiftUI(`HButton(.outline)`)에서도 같은 낱말로 쓴다. 웹에만 있는 이름을 만들지 않는다.
