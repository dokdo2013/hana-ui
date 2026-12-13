import type { Localized } from '../i18n';

/** Phone screen frame for examples (390px wide, app background). Layout only: tokens, no colors of its own. */
export const PHONE = `{ width: '100%', maxWidth: 390, margin: '0 auto', background: 'var(--color-background)', border: 'var(--border-width-thin) solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }`;

/** The one control size rule, shown on Dashboard, Search & Filter and Settings (also in guidelines/AGENTS.md). */
export const DENSITY: Localized = {
  en: 'Pick the control size from how dense the screen is, not per component. Information-dense screens (admin, tables, developer tools) use size="sm" (32px), regular web screens use md (40px) and phone screens use lg (52px). Every input component (Button, TextField, SearchField, Select, Combobox, NumberField) has the same sm, md and lg heights, so mixed controls in one row line up. Use one size per toolbar or form; Table density="sm" goes with sm controls. There is no separate density setting.',
  ko: '컨트롤 크기는 컴포넌트마다 정하지 않고 화면의 정보 밀도로 선택합니다. 정보가 많은 화면(관리자, 표, 개발 도구)은 size="sm"(32px), 일반 웹 화면은 md(40px), 휴대폰 화면은 lg(52px)를 씁니다. 모든 입력 컴포넌트(Button, TextField, SearchField, Select, Combobox, NumberField)에 sm, md, lg가 같은 높이로 있어서, 한 줄에 섞어 놓아도 맞습니다. 툴바나 폼 하나에는 한 크기만 씁니다. Table density="sm"은 sm 컨트롤과 함께 씁니다. 따로 밀도 설정은 없습니다.',
};
