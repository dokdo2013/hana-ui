# Tag 쓰는 기준

화면에 짧은 표시를 붙일 때 어떤 컴포넌트를 쓸지, Tag라면 tone·variant·size를 어떻게 선택할지 정한다. 위에서부터 차례로 보고 처음 맞는 줄을 따른다. 웹(`Tag`), Compose(`HTag`), SwiftUI(`HTag`)에서 같은 이름과 값을 쓴다.

## 1. 컴포넌트 선택

- If 누르면 무언가 바뀐다(필터 켜고 끄기, 지우기, 동작) → `Chip`. Tag는 누를 수 없다.
- If 처리할 양을 숫자로 알린다(안 읽음 3, 대기 128) 또는 숫자 없이 "새것"만 알린다 → `Badge`(아이콘·아바타 위 오버레이면 `Badge` children 또는 `IconButton badge`).
- If 지금 살아 있는 진행 상태다(에이전트 실행 중·대기·완료·실패·멈춤, 연결됨·끊김을 행 앞에 작게) → `StatusDot` + 레이블. 움직이는 상태는 Tag로 쓰지 않는다.
- If 이름이 있는 상태나 분류를 한두 단어로 붙인다(완료, 대기, 실패, 비공개, KB, 오늘까지) → `Tag`.
- If 문장이다(이유, 안내, 설명) → Tag가 아니다. `Text`나 `Banner`를 쓰거나 아예 쓰지 않는다.

## 2. tone 선택 (뜻으로만 선택한다, 장식으로 선택하지 않는다)

- If 끝났다·연결됐다·성공했다 → `success`.
- If 기다린다·곧 만료된다·주의가 필요하다 → `warning`.
- If 실패했다·끊겼다·거절됐다·지워진다 → `danger`.
- If 진행 중이다·정보다(상태가 바뀌는 중이지만 움직임은 필요 없음) → `info`.
- If 추천·새것·하나가 선택한 것 → `accent`.
- If 꺼짐·닫힘·보관·기본값, 또는 뜻 색이 필요 없는 분류 → `neutral`(기본).
- If 상태가 아닌 분류다(비공개, 등급 S2, 기록, 개인용) → `violet`. violet은 성공·실패·대기 같은 상태에 절대 쓰지 않는다.
- If 같은 뜻인데 화면마다 다른 tone을 쓰고 싶다 → 쓰지 않는다. 같은 단어는 어디서나 같은 tone이다(예: "대기"는 늘 warning).

## 3. variant 선택 (이 순서로 본다)

- If 썸네일·영상·사진 위에 얹는다 → `overlay`(라이트·다크 테마 모두 `--color-surface-on-media` 어두운 유리). 뜻 색은 점(`dot`)으로만 보이고, `danger`(LIVE·REC)와 `accent`(NEW)만 꽉 찬 배경이다. 위치는 쓰는 쪽이 정한다.
- Else if 상태다(완료·대기·실패) → `subtle`(기본).
- Else if 기한·종류·출처처럼 상태보다 약한 정보이고, 같은 행에 `subtle` Tag가 이미 있다 → `outline`.
- Else → `subtle`.

## 4. size·앞 표시

- If 행 제목 옆, 표 셀, 썸네일 위처럼 좁다 → `size="sm"`(18px). 그 밖은 `md`(22px).
- If 연결·실시간 여부를 Tag 하나로 보이려 한다 → `dot`. 점은 tone 색을 따른다.
- If 단어만으로 뜻이 약하다(잠금, 시계) → `leading` 아이콘 하나. `dot`과 `leading`을 함께 쓰지 않는다.
- If 아이콘이 단어와 같은 뜻을 되풀이할 뿐이다 → 아이콘을 뺀다.

## 5. 개수 제한

- 한 행(목록 한 행, 카드 헤더)에 Tag는 최대 2개: 상태 하나 + 분류 하나.
- If 3개 이상 필요하다 → 가장 중요한 2개만 남기고 나머지는 상세 화면으로 옮기거나 `Text`(tertiary)로 낮춘다.
- 한 행에서 tone은 최대 2가지. neutral·violet 분류 + 상태 tone 하나가 기본 형태다.
- 썸네일 하나 위 `overlay` Tag는 모서리마다 하나, 최대 3개(예: 왼쪽 위 REC, 왼쪽 아래 플랫폼, 오른쪽 아래 재생 시간).

## 6. 텍스트

- 한두 단어, 명사나 짧은 상태말(완료, 대기, 3일 남음). 마침표·문장 금지.
- 가운뎃점(·)으로 여러 정보를 한 Tag에 이어 붙이지 않는다. 필요하면 Tag를 나누되 5번 제한을 지킨다.
- 숫자만 있는 Tag는 쓰지 않는다(개수는 Badge, 값은 Text).

## 7. 예시

- 결정 목록 한 행: `<Tag tone="violet" size="sm">비공개</Tag> <Tag tone="warning" size="sm">대기</Tag>`
- 기기 연결: `<Tag tone="success" dot>연결됨</Tag>`
- 마감: `<Tag variant="outline">오늘까지</Tag>`
- 영상 썸네일: `<Tag variant="overlay" tone="danger" size="sm" dot>REC</Tag>`, `<Tag variant="overlay" size="sm">12:34</Tag>`
- 에이전트 행: `<StatusDot state="running" /> 실행 중` (Tag 아님)
- 알림 아이콘: `<IconButton label="알림" badge={3}>…</IconButton>` (Tag 아님)
- 필터: `<ChipGroup><Chip value="open">열림</Chip></ChipGroup>` (Tag 아님)
