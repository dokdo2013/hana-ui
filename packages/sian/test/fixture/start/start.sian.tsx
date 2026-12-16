// hana-sian 자체 시험용 시안: 실제 Hana UI 컴포넌트만으로 그린 두 화면(목록·설정). CI가 다시 찍어 approved/와 비교한다.
import { Avatar, Card, ConversationListItem, PageHeader, Switch } from '@dokdo2013/hana-ui-react';
import { defineSian } from '@dokdo2013/hana-ui-sian';

const NOW = Date.parse('2026-12-16T10:00:00+09:00');
const MIN = 60_000;

const rooms = [
  { id: 'r1', title: '보안 패치 살피기', preview: '공개 진입점 nginx에 픽스 없는 CVE가 6건 있어요', time: NOW - 12 * MIN, unread: 1 },
  { id: 'r2', title: '서버 목록 맞추기', preview: 'Docker 버전 두 대가 다릅니다', time: NOW - 3 * 60 * MIN, unread: 0 },
  { id: 'r3', title: '논문 살피기', preview: '새 논문 4편을 골랐어요', time: NOW - 26 * 60 * MIN, unread: 0 },
];

const column = { maxWidth: 'var(--container-narrow)', margin: '0 auto', padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' } as const;

export default defineSian({
  slug: 'start',
  title: '시안 도구 시험',
  now: NOW,
  screens: [
    {
      id: 'list',
      title: '대화 목록',
      render: () => (
        <div style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
          <div style={column}>
            <PageHeader title="메시지" />
            <Card padding="none">
              {rooms.map((r) => (
                <ConversationListItem key={r.id} value={r.id} title={r.title} preview={r.preview} time={r.time} unread={r.unread} now={NOW} leading={<Avatar name={r.title} />} />
              ))}
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'settings',
      title: '설정',
      render: () => (
        <div style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
          <div style={column}>
            <PageHeader title="설정" />
            <Card title="알림">
              <Switch label="새 글" description="피드에 새 글이 오면" defaultChecked />
              <Switch label="결정 필요" description="메시지로 묻는 일" defaultChecked />
            </Card>
          </div>
        </div>
      ),
    },
  ],
});
