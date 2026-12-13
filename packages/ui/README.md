# @dokdo2013/hana-ui

Hana UI 코어. 웹이 원장이고 같은 원본에서 Android(Compose)·iOS(SwiftUI) 출력을 만든다.

## 토큰

- 원본: `tokens/*.json` (DTCG 2025.10 꼴). primitive(`color.primitive.json`), 글자(`typography.json`), 간격·반경·테두리·크기·움직임·쌓임·레이아웃, 테마별 semantic(`theme/light.json`, `theme/dark.json`).
- 웹 식이 필요한 값(calc, color-mix, transparent)은 `$extensions["com.haenu.hana"].css`에 적고, `$value`에는 다른 플랫폼이 쓸 고정값을 둔다. 빌드가 두 값이 같은지 다시 계산해 검사한다.
- 글자 간격은 DTCG dimension에 `em` 단위를 쓴다(표준은 px·rem).
- `pnpm --filter @dokdo2013/hana-ui build`
  - `css/tokens.css` (커밋한다. CI가 원본과 다르면 실패)
  - `dist/tokens.json` (평탄화, 테마별 해석값)
  - `dist/compose/HanaTokens.kt` (`HanaTokens.radiusMd`, `HanaLightColorScheme`·`HanaDarkColorScheme`, `LocalHanaColorScheme`)
  - `dist/swiftui/HanaTokens.swift` (`HanaTokens.radiusMd`, `Color.hanaTextPrimary` 등 라이트·다크 자동 전환 색)
- 이름은 웹 CSS 변수를 camelCase로 옮긴다: `--color-text-primary` → Compose `textPrimary`, SwiftUI `Color.hanaTextPrimary`.
- 두 tokens.css 비교: `node scripts/check-tokens-css.mjs <이전.css> [새.css]`

## 아이콘

- UI: `icons/ui/{regular,bold,fill}/<이름>.svg`, 목록과 원본 이름·검색 별칭은 `icons/ui/icons.json` (Phosphor, MIT, `icons/ui/LICENSE`).
- 브랜드: `icons/brand/{mono,color}/<이름>.svg`, 목록·공식 색·출처는 `icons/brand/brands.json` (Simple Icons CC0, lobehub MIT, theSVG MIT, 회사 공식 SVG `icons/brand/official/`, Wikimedia Commons SVG `icons/brand/wikimedia/`, 하나 자체 마크, `icons/brand/LICENSES.md`). 원본을 다시 들여오려면 `node scripts/vendor-icons.mjs`(svgo, 여러 색 로고의 단색판을 만들 때 rsvg-convert·magick·potrace 필요).
- 새 아이콘: json에 한 줄 더하고 `pnpm --filter @dokdo2013/hana-ui vendor:icons` (하나 마크를 다시 들일 때만 `-- --hana <hana-mark-mono.svg>`).
- 빌드 출력:
  - `dist/web/icons.ts` → `@dokdo2013/hana-ui/icons` (`@dokdo2013/hana-ui-react`의 `Icon`·`BrandIcon`이 쓴다)
  - `dist/android/drawable/hana_ic_<이름>[_bold|_fill].xml`, `hana_brand_<이름>[_color].xml`, 짙은 로고의 다크용은 `drawable-night/`
  - `dist/ios/Icons.xcassets`: `ui/<이름>[-bold|-fill]`(template), `brand/<이름>`(template), `brand/<이름>-color`(original, 다크 모양 포함)
  - `dist/icons.json`: 이름·별칭·색·출처·플랫폼 리소스 이름
- Antigravity 컬러 로고는 mask·filter를 써서 웹에만 있다(Android·iOS는 단색).
