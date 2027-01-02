# @dokdo2013/hana-ui-sian

시안(mockup)을 **실제 앱과 같은 환경에서 Hana UI 컴포넌트로만** 그리는 도구입니다. 그림 도구나 손으로 쓴 HTML·CSS로 만든 시안은 구현으로 옮기는 단계에서 모양이 빠집니다. 이 도구는 옮기는 단계를 없앱니다. 시안이 곧 실제 컴포넌트가 그린 화면이고, 승인한 이미지는 잠겨서 구현 화면과 픽셀로 비교됩니다.

## 흐름

1. `hana-sian init` : 레포 안에 `sian/` 뼈대를 만듭니다. `main.tsx`에 실제 앱 진입점과 같은 CSS·Provider를 넣습니다.
2. `sian/<slug>/<slug>.sian.tsx` : `defineSian(...)`으로 화면을 정의합니다. 화면은 Hana UI 컴포넌트와 그 레포의 실제 부품으로만 그리고, 데이터는 고정 값(fixture)으로 둡니다.
3. `hana-sian lint` : Hana UI strict 감사(위반 0)와 시안 규칙(CSS는 배치만, HTML·`<style>`·`<iframe>`·내부 클래스 금지)을 봅니다.
4. `hana-sian shot` : 빌드한 뒤 공식 Playwright 컨테이너(CI와 같은 렌더 환경)에서 화면마다 라이트·다크 × 1440·390과 보드 한 장을 찍어 `sian/<slug>/shots/`에 둡니다.
5. 승인 : 보드 그림을 현우님께 보이고, 현우님이 승인 메시지를 직접 보내면 하네스 도구 `sian_receipt`가 그 메시지와 직전에 보인 그림(파일 sha256)을 대조해 원장 영수증(Ed25519 서명)을 발급합니다. 그 영수증으로 `hana-sian approve <slug> --receipt <영수증 파일>`을 돌려 `approved/`에 잠급니다(`approval.json` version 3에 영수증 봉투가 그대로 남음).
6. CI : `hana-sian verify`(승인 이미지가 기록과 같은지, version 3은 서명까지), `hana-sian ledger --repo <owner/name>`(모든 승인이 서명됐거나 고정 레거시인지), `hana-sian guard --require-ledger --repo <owner/name>`(새·바뀐 승인은 서명 필수), `hana-sian check`(시안을 다시 찍어 승인 이미지와 0.1% 안에서 같은지)를 돌립니다. 승인 뒤 시안 소스를 바꾸면 다시 승인을 받아야 통과합니다.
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
| `hana-sian approve <slug> [폴더] --receipt <file>` | shots를 `approved/`로 잠금(version 3). 영수증 서명(패키지 고정 공개키), `slug`, `files` = shots PNG 전부(정확히 같은 집합), `sourceCommit` = HEAD, `sourceTreeHash` = 지금 소스 해시, `prevApprovalHash` = 지금 `approval.json` 해시(없으면 null)가 모두 맞아야 함. 재승인도 같은 명령(새 영수증의 `prevApprovalHash`로 이어짐). 커밋된 소스에서, 한 번에 slug 하나만 |
| `hana-sian approve <slug> [폴더] --quote "..." --unsigned [--approval-ref <링크>]` | 원장 없는 레포용(version 2). `--unsigned` 없이 `--quote`만 주면 거부. 원장 레포의 `ledger` 검사는 실패 |
| `hana-sian approve <slug> ... --unsigned --force-reapprove --prev-hash <sha256>` | 원장 없는 레포에서 이미 승인된 slug를 재승인 뒤 갱신. 지금 `approval.json`의 sha256이 맞아야 하고 새 기록의 `prevApprovalHash`로 이어짐 |
| `hana-sian request <slug> [폴더] --repo <owner/name>` | 하네스 `sian_receipt`에 넘길 칸(slug·HEAD·소스 해시·이전 승인 해시·shots 해시)을 JSON으로. 커밋 안 된 변경이 있으면 거부 |
| `hana-sian verify [폴더]` | 승인 이미지가 기록(해시)과 같은지. version 3은 영수증 서명과 기록·영수증 일치(slug·files·sourceTreeHash·prevApprovalHash·approvalRef·quote·approvedAt)까지. 서로 다른 화면의 이미지가 같으면 경고. 브라우저 없음 |
| `hana-sian ledger [폴더] --repo <owner/name>` | 승인된 slug마다 version 3 서명이 유효하고 영수증 `repo`가 같거나, `approval.json` 바이트 sha256이 패키지 고정 레거시 목록과 정확히 같아야 통과. 브라우저 없음 |
| `hana-sian guard [폴더] [--base-ref origin/main] [--require-approval-ref] [--require-ledger --repo <owner/name>]` | 승인 기록을 base와 비교: 승인한 시안 삭제, 무단 변경·옛 승인으로 되돌림(prevApprovalHash가 base 기록과 안 이어짐), commit 없는 version 2 기록을 막는다. `--require-ledger`면 새·바뀐 `approval.json`은 유효한 version 3 서명이어야 함 |
| `hana-sian coverage [폴더] --report coverage.jsonl [--debt debt.json]` | 승인된 모든 화면 이미지가 `expectSian`에서 한 번은 통과했는지. `debt.json`(`{"exemptSlugs": [...]}`)의 옛 시안만 예외 |
| `hana-sian check [폴더] [--max-diff 0.001]` | 승인된 시안을 다시 찍어 비교 |

찍는 명령은 Docker가 있는 리눅스 장비(작업용 VM·CI 러너)에서 돌립니다. 공식 Playwright 컨테이너 안(CI의 `container:` 잡)이면 Docker 없이 바로 찍습니다.

## 규칙

- 화면은 Hana UI 컴포넌트와 그 레포의 실제 부품으로만 그립니다. 없는 컴포넌트를 시안 안에서 흉내 내지 않습니다. Hana UI에 먼저 넣습니다.
- 시안 폴더의 CSS는 배치(grid·flex·크기·`var(--space-*)` 간격)만 씁니다. 색·글자·테두리·그림자는 컴포넌트가 정합니다.
- 보드에는 화면 번호와 이름만 붙습니다. 화면을 설명하는 글을 시안 안에 넣지 않습니다.
- 승인 이미지는 `approve`로만 바꿉니다. 원장 레포에서는 현우님 승인 메시지 → 하네스 `sian_receipt` 영수증 → `approve --receipt` 흐름만 씁니다. 영수증은 에이전트가 만들 수 없습니다(개인키는 하네스에만, 공개키는 이 패키지에 고정).
- 원장 영수증 봉투는 `{alg: "Ed25519", keyId, payload, sig}`이고, `sig`는 `canonical(payload)`(객체 키를 재귀 정렬한 공백 없는 JSON)의 UTF-8 바이트에 대한 서명입니다. `payload.receiptId`는 `receiptId`를 뺀 payload의 canonical sha256 앞 24자(`sar_…`)와 같아야 합니다.
- 레거시 목록(`lib/ledger-legacy.json`)은 원장 도입 전 승인의 `approval.json` 바이트 sha256입니다. 패키지 릴리스로만 바뀌고 줄어들기만 합니다. 레거시 승인을 다시 승인하면 version 3으로 바뀝니다.
- `--unsigned` 승인의 근거(`--quote`)는 승인한 사람의 말 그대로입니다.
- 승인 기록(`approval.json` version 2)에는 승인한 커밋, 시안 소스 해시(`sourceTreeHash`), 이전 승인 해시(`prevApprovalHash`), 승인 근거 링크(`approvalRef`)가 남습니다. 이미 승인한 시안은 `--force-reapprove --prev-hash`로만 바꿀 수 있고, CI에서 `hana-sian guard`가 base와 이어지는지 확인합니다.
- 구현 화면 시험에서는 `SIAN_BASE_REF=origin/main`(또는 `expectSian`의 `baseRef`)으로 승인 이미지를 base에서 읽어, 같은 PR에서 승인 이미지를 구현에 맞춰 바꿔 끼우는 것을 막습니다. 의도한 재승인이면 `allowWorkingTreeApproved: true`와 이어진 `prevApprovalHash`가 필요합니다. 비교 결과는 `SIAN_COVERAGE_FILE`(기본 `test-results/sian/coverage.jsonl`)에 쌓이고 `hana-sian coverage`가 읽습니다.
