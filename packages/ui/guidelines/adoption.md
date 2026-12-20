# 앱에 적용하기

앱 화면은 가능한 한 100% Hana UI 컴포넌트와 시맨틱 토큰으로 만듭니다. 이 문서는 설치부터 린트, CI, 리뷰, 예외 절차, 단계적 이행까지 앱 저장소에 넣을 장치를 순서대로 정리합니다.

## 목표

- 화면의 모든 누르는 요소, 입력, 떠 있는 요소, 목록, 표는 `@dokdo2013/hana-ui-react` 컴포넌트로 렌더링합니다.
- 색상, 간격, 곡률, 타이포그래피, 모션은 시맨틱 토큰(`--color-*`, `--space-*`, `--radius-*`, `--font-*`, `--duration-*`)만 씁니다.
- 컴포넌트가 없거나 모자라면 앱에서 새로 만들지 않고 디자인 시스템에 추가합니다([예외 절차](#예외-절차)).
- 이 규칙은 사람이 기억하는 것이 아니라 린트와 CI가 지킵니다.

## 설치

```bash
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
pnpm add -D @dokdo2013/hana-ui-eslint eslint
```

## 스타일과 프로바이더

앱 진입점에서 토큰과 컴포넌트 스타일을 한 번 가져오고, 최상위를 프로바이더로 감쌉니다.

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { ToastProvider, TooltipProvider } from '@dokdo2013/hana-ui-react';

export function Root() {
  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TooltipProvider>
  );
}
```

`<html data-theme="light">` 또는 `"dark"`는 첫 렌더링 전에 인라인 스크립트로 정합니다. 앱 CSS는 `@dokdo2013/hana-ui-react/styles.css` 뒤에 가져오고, 컴포넌트 내부 클래스(`h-*`)를 덮어쓰지 않습니다.

## ESLint 설정

`eslint.config.js`(ESLint 9 이상 flat config)에 플러그인의 규칙 세트를 넣습니다. 처음에는 `recommended`, 이행이 끝나면 `strict`를 씁니다. 규칙별 설명은 [린트 규칙](./lint-rules.md)에 있습니다.

```js
// eslint.config.js
import tseslint from 'typescript-eslint';
import hana from '@dokdo2013/hana-ui-eslint';

export default [
  { ignores: ['dist', '.next', 'node_modules'] },
  ...tseslint.configs.recommended,
  hana.configs.recommended,
  {
    // 디자인 시스템 밖에서 꼭 필요한 예외만 좁게 연다
    files: ['src/features/payment/**'],
    rules: {
      '@hana/no-foreign-ui': ['error', { allow: ['@tosspayments/payment-widget-sdk'] }],
    },
  },
];
```

| 규칙 세트 | 언제 | 무엇이 다른가 |
| --- | --- | --- |
| `recommended` | 처음 들일 때 | 다른 UI 라이브러리, 네이티브 요소, 하드코딩 색은 error. 간격 px와 네이티브 svg는 warn |
| `strict` | 이행을 끝낸 앱, 새 앱 | 전부 error. `<a>`, `<label>`, `<fieldset>`과 Tailwind 기본 팔레트(`bg-red-500`)까지 막음. 모든 eslint-disable에 사유 필요 |

규칙을 끌 때는 반드시 `--` 뒤에 사유를 적습니다. 사유 없는 주석은 `@hana/require-disable-reason`이 막습니다.

```tsx
// eslint-disable-next-line @hana/no-raw-element -- 결제 PG 위젯이 네이티브 form 안의 input을 요구함
<input name="cardNumber" />
```

## import 경로 제한

플러그인의 `no-foreign-ui`가 알려진 UI 라이브러리를 막고, 앱마다 따로 막을 경로는 ESLint 기본 규칙 `no-restricted-imports`(TS는 `@typescript-eslint/no-restricted-imports`)로 더합니다. 앱 안에 컴포넌트를 복사해 두는 폴더와 옛 공용 컴포넌트 폴더를 막는 것이 핵심입니다.

```js
{
  rules: {
    '@typescript-eslint/no-restricted-imports': ['error', {
      patterns: [
        { group: ['**/components/common/*'], message: '옛 공용 컴포넌트입니다. @dokdo2013/hana-ui-react 컴포넌트를 씁니다.' },
        { group: ['@dokdo2013/hana-ui-react/src/*'], message: '내부 파일을 직접 가져오지 않습니다. @dokdo2013/hana-ui-react에서 가져옵니다.' },
        { group: ['@dokdo2013/hana-ui/css/*'], message: '@dokdo2013/hana-ui/tokens.css만 가져옵니다.' },
      ],
      allowTypeImports: true,
    }],
  },
}
```

TS 경로 별칭으로 컴포넌트 폴더를 만들지 않습니다. `tsconfig.json`의 `paths`에 `@/components/ui/*` 같은 별칭이 있으면 지우고, 남은 파일은 [단계적 이행](#단계적-이행)으로 옮깁니다.

## Stylelint

`.css`, `.scss`, CSS Modules 안의 하드코딩도 막습니다. 기본 규칙만으로 색 함수와 hex를 막고, `stylelint-declaration-strict-value`로 색과 간격 속성에 `var()`만 허락합니다.

```js
// stylelint.config.mjs
export default {
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch'],
    'scale-unlimited/declaration-strict-value': [
      ['/color$/', 'fill', 'stroke', 'background', '/^(margin|padding|gap|row-gap|column-gap|inset)/', 'border-radius', 'font-size', 'transition-duration'],
      { ignoreValues: ['0', 'auto', 'inherit', 'transparent', 'currentColor', 'none', '100%'] },
    ],
    // 프리미티브 토큰(--gray-12, --yellow-6)은 테마 정의에서만 쓴다
    'declaration-property-value-disallowed-list': {
      '/.*/': ['/var\\(--(gray|yellow|red|green|blue|violet)-\\d+\\)/'],
    },
  },
};
```

## CI

PR마다 린트와 위반 수 예산을 봅니다. `hana-ui-audit`은 `@dokdo2013/hana-ui-eslint`에 들어 있는 CLI로, 남은 위반을 파일별로 세고 대체 컴포넌트를 제안합니다.

```yaml
# .github/workflows/ui.yml
name: ui
on: pull_request
jobs:
  hana-ui:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm eslint . --max-warnings 0
      - run: pnpm stylelint "src/**/*.css"
      # 본문 폭·사이드바 폭·화면 폭 조건이 Hana UI 단계 밖이면 실패(layout.md)
      - run: pnpm exec hana-ui-check-layout src
      # 위반 수가 main보다 늘면 실패
      - run: pnpm hana-ui-audit src --baseline .hana-ui-audit.json --json > audit.json
      - uses: actions/upload-artifact@v4
        with: { name: hana-ui-audit, path: audit.json }
```

`hana-ui-audit` 옵션:

| 옵션 | 뜻 |
| --- | --- |
| `[경로...]` | 검사할 폴더나 파일(기본 `src`) |
| `--json` | 파일별 위반 수, 규칙별 수, 대체 컴포넌트 제안을 JSON으로 출력 |
| `--config strict` | 셀 규칙 세트(기본 `strict`, 모든 규칙을 warn으로 세어 숫자만 봄) |
| `--max N` | 위반이 N개보다 많으면 exit 1 |
| `--baseline 파일` | 저장해 둔 결과보다 늘면 exit 1 |
| `--write 파일` | 이번 결과를 저장(main에서 돌려 baseline으로 커밋) |
| `--parser 모듈` | TS 파서. 기본은 앱의 `@typescript-eslint/parser` 또는 `typescript-eslint` |

JSON의 `suppressed`는 사유를 적고 끈 위반 수입니다. 예외가 늘어나는지도 같이 봅니다.

## PR 리뷰 체크

- 새 화면에 네이티브 `button`, `input`, `select`, `dialog`, `table`이 없다(린트 통과).
- `style`과 `className`에 hex, `rgb()`, px 간격이 없다. 필요한 값은 토큰으로 있다.
- 다른 UI 라이브러리와 아이콘 라이브러리 import가 없다. 아이콘은 `Icon`으로 쓴다.
- `eslint-disable`마다 사유가 있고, 사유가 "디자인 시스템에 아직 없음"이면 디자인 시스템 이슈 링크가 있다.
- 컴포넌트를 감싸서 모양을 바꾼 앱 전용 래퍼가 없다. 바꿔야 하면 디자인 시스템에 variant를 더한다.
- 화면에 설명 텍스트, 행마다 아이콘 박스, 가운뎃점으로 이어 붙인 메타 텍스트, em dash가 없다.
- `hana-ui-audit` 위반 수가 줄었거나 같다.

## 예외 절차

컴포넌트가 없거나 모자랄 때 앱에서 만들지 않고 디자인 시스템에 넣는 길입니다.

1. 기존 컴포넌트의 조합(compound API, `render`, `leading`, `trailing` 슬롯)으로 되는지 먼저 봅니다. 대부분 여기서 끝납니다.
2. 안 되면 `dokdo2013/hana-ui`에 이슈를 엽니다. 쓰려는 화면, 필요한 모습, 비슷한 컴포넌트가 왜 안 되는지 적습니다.
3. 급하면 앱에서 임시로 만들되 한 파일에 두고 `// eslint-disable-next-line @hana/no-raw-element -- hana-ui#이슈번호 임시` 형식으로 이슈 번호를 사유에 적습니다. `hana-ui-audit`의 `suppressed`로 셉니다.
4. 디자인 시스템 PR은 `packages/ui-react/CONVENTIONS.md`를 따릅니다(제어형과 비제어형, 트리거 없이, `render`, ReactNode 슬롯, 다른 플랫폼과 같은 이름). 컴포넌트 문서와 예시를 같이 넣습니다.
5. 새 버전이 나오면 임시 구현을 지우고 주석도 지웁니다. 위반 수와 `suppressed`가 함께 줄어야 끝입니다.

## 단계적 이행

이미 있는 앱은 한 번에 바꾸지 않습니다. 숫자가 늘지 않게 막고, 줄여 갑니다.

1. **측정**: `hana-ui-audit src --write .hana-ui-audit.json`으로 지금 위반 수를 저장하고 커밋합니다.
2. **새 코드 막기**: `recommended`를 켜되 기존 파일이 많으면 규칙을 `warn`으로 시작하고, CI는 `--baseline`으로 숫자만 봅니다. 새 파일은 바로 `error`가 되게 `files`로 나눕니다.
3. **줄이기**: 위반이 많은 파일부터(`hana-ui-audit` 출력이 많은 순서) 컴포넌트로 바꾸고 baseline을 다시 씁니다. 예산을 정하면 `--max`로 걸어 둡니다(예: 이번 달 300개 이하).
4. **error로 올리기**: 규칙별 위반이 0이 되면 그 규칙을 `error`로 올립니다. `no-foreign-ui`, `no-hardcoded-color`, `no-raw-element` 순서가 보통 쉽습니다.
5. **strict**: 전부 0이면 `strict`로 바꾸고 baseline 단계를 지웁니다.

```js
// 이행 중인 앱: 옛 폴더는 warn, 새 폴더는 error
export default [
  hana.configs.recommended,
  {
    files: ['src/legacy/**'],
    rules: {
      '@hana/no-raw-element': 'warn',
      '@hana/no-hardcoded-color': 'warn',
    },
  },
];
```

## 관련 문서

- [린트 규칙](./lint-rules.md)
- [멀티 플랫폼](./multi-platform.md)
- [AI 작업 규칙](./AGENTS.md)
- [API 규칙](../../ui-react/CONVENTIONS.md)
