# @dokdo2013/hana-ui-eslint

앱이 Hana UI 컴포넌트(`@dokdo2013/hana-ui-react`)와 시맨틱 토큰만 쓰게 하는 ESLint 9 이상 flat config 플러그인과 위반 수를 세는 `hana-ui-audit` CLI입니다.

```js
// eslint.config.js
import hana from '@dokdo2013/hana-ui-eslint';

export default [hana.configs.recommended];
```

```bash
pnpm hana-ui-audit src --json
```

- 규칙과 옵션: [packages/ui/guidelines/lint-rules.md](../ui/guidelines/lint-rules.md)
- 앱 적용 순서(CI, 예외 절차, 단계적 이행): [packages/ui/guidelines/adoption.md](../ui/guidelines/adoption.md)

시험: `pnpm --filter @dokdo2013/hana-ui-eslint test` (node:test와 ESLint RuleTester).
