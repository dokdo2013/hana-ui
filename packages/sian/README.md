# @dokdo2013/hana-ui-sian

시안(mockup)을 **실제 앱과 같은 환경에서 Hana UI 컴포넌트로만** 그리는 도구입니다. 그림 도구나 손으로 쓴 HTML·CSS로 만든 시안은 구현으로 옮기는 단계에서 모양이 빠집니다. 이 도구는 옮기는 단계를 없앱니다. 시안이 곧 실제 컴포넌트가 그린 화면이고, 승인한 이미지는 잠겨서 구현 화면과 픽셀로 비교됩니다.

## 흐름

1. `hana-sian init` : 레포 안에 `sian/` 뼈대를 만듭니다. `main.tsx`에 실제 앱 진입점과 같은 CSS·Provider를 넣습니다.
2. `sian/<slug>/<slug>.sian.tsx` : `defineSian(...)`으로 화면을 정의합니다. 화면은 Hana UI 컴포넌트와 그 레포의 실제 부품으로만 그리고, 데이터는 고정 값(fixture)으로 둡니다.
3. `hana-sian lint` : Hana UI strict 감사(위반 0)와 시안 규칙(CSS는 배치만, HTML·`<style>`·`<iframe>`·내부 클래스 금지)을 봅니다.
4. `hana-sian shot` : 빌드한 뒤 공식 Playwright 컨테이너(CI와 같은 렌더 환경)에서 화면마다 라이트·다크 × 1440·390과 보드 한 장을 찍어 `sian/<slug>/shots/`에 둡니다.
5. 승인 : 사람이 shots를 보고 승인하면 `hana-sian approve <slug> --quote "승인한 말 그대로"`로 `approved/`에 잠급니다(이미지 해시와 근거를 `approval.json`에 남김).
6. CI : `hana-sian verify`(승인 이미지가 기록과 같은지)와 `hana-sian check`(시안을 다시 찍어 승인 이미지와 0.1% 안에서 같은지)를 돌립니다. 승인 뒤 시안 소스를 바꾸면 다시 승인을 받아야 통과합니다.
7. 구현 : 앱의 화면 비교 시험에서 시안과 같은 fixture로 구현 화면을 띄우고 `expectSian(page, {...})`로 승인 이미지와 비교합니다.

```ts
// sian/feed/feed.sian.tsx
import { PageHeader } from '@dokdo2013/hana-ui-react';
import { defineSian } from '@dokdo2013/hana-ui-sian';
import { FeedHome } from '../../packages/chat-ui/src/feed/FeedHome';
import { posts } from './fixture';

export default defineSian({
  slug: 'feed',
  title: 'Hana Feed',
  now: '2026-12-16T10:00:00+09:00',
  screens: [{ id: 'home', title: '피드 홈', render: () => <FeedHome posts={posts} /> }],
});
```

```ts
// 구현 화면 비교(Playwright)
import { expectSian } from '@dokdo2013/hana-ui-sian/playwright';
await expectSian(page, { dir: 'sian', slug: 'feed', screen: 'home', theme: 'light', viewport: '1440' });
```

## 명령

| 명령 | 하는 일 |
| --- | --- |
| `hana-sian init [폴더]` | 뼈대(index.html·main.tsx·base.css·vite.config.mjs·.gitignore) |
| `hana-sian dev [폴더]` | 개발 서버. `#/`(목록), `#/b/<slug>`(보드), `#/s/<slug>/<screen>`(화면 한 장) |
| `hana-sian lint [폴더]` | Hana UI strict 감사 + 시안 규칙 |
| `hana-sian shot [폴더] [--only a,b]` | 빌드 후 컨테이너에서 캡처 → `<slug>/shots/` |
| `hana-sian approve <slug> [폴더] --quote "..." [--approval-ref <링크>]` | shots를 `approved/`로 잠금. 커밋된 소스에서, 한 번에 slug 하나만 |
| `hana-sian approve <slug> ... --force-reapprove --prev-hash <sha256>` | 이미 승인된 slug를 현우님 재승인 뒤 갱신. 지금 `approval.json`의 sha256이 맞아야 하고 새 기록의 `prevApprovalHash`로 이어짐 |
| `hana-sian verify [폴더]` | 승인 이미지가 기록(해시)과 같은지. 서로 다른 화면의 이미지가 같으면 경고. 브라우저 없음 |
| `hana-sian guard [폴더] [--base-ref origin/main] [--require-approval-ref]` | 승인 기록을 base와 비교: 승인한 시안 삭제, 무단 변경·옛 승인으로 되돌림(prevApprovalHash가 base 기록과 안 이어짐), commit 없는 version 2 기록을 막는다 |
| `hana-sian coverage [폴더] --report coverage.jsonl [--debt debt.json]` | 승인된 모든 화면 이미지가 `expectSian`에서 한 번은 통과했는지. `debt.json`(`{"exemptSlugs": [...]}`)의 옛 시안만 예외 |
| `hana-sian check [폴더] [--max-diff 0.001]` | 승인된 시안을 다시 찍어 비교 |

찍는 명령은 Docker가 있는 리눅스 장비(작업용 VM·CI 러너)에서 돌립니다. 공식 Playwright 컨테이너 안(CI의 `container:` 잡)이면 Docker 없이 바로 찍습니다.

## 규칙

- 화면은 Hana UI 컴포넌트와 그 레포의 실제 부품으로만 그립니다. 없는 컴포넌트를 시안 안에서 흉내 내지 않습니다. Hana UI에 먼저 넣습니다.
- 시안 폴더의 CSS는 배치(grid·flex·크기·`var(--space-*)` 간격)만 씁니다. 색·글자·테두리·그림자는 컴포넌트가 정합니다.
- 보드에는 화면 번호와 이름만 붙습니다. 화면을 설명하는 글을 시안 안에 넣지 않습니다.
- 승인 이미지는 `approve`로만 바꿉니다. 근거(`--quote`)는 승인한 사람의 말 그대로입니다.
- 승인 기록(`approval.json` version 2)에는 승인한 커밋, 시안 소스 해시(`sourceTreeHash`), 이전 승인 해시(`prevApprovalHash`), 승인 근거 링크(`approvalRef`)가 남습니다. 이미 승인한 시안은 `--force-reapprove --prev-hash`로만 바꿀 수 있고, CI에서 `hana-sian guard`가 base와 이어지는지 확인합니다.
- 구현 화면 시험에서는 `SIAN_BASE_REF=origin/main`(또는 `expectSian`의 `baseRef`)으로 승인 이미지를 base에서 읽어, 같은 PR에서 승인 이미지를 구현에 맞춰 바꿔 끼우는 것을 막습니다. 의도한 재승인이면 `allowWorkingTreeApproved: true`와 이어진 `prevApprovalHash`가 필요합니다. 비교 결과는 `SIAN_COVERAGE_FILE`(기본 `test-results/sian/coverage.jsonl`)에 쌓이고 `hana-sian coverage`가 읽습니다.
