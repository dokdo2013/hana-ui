import { Button, ListRow } from '@dokdo2013/hana-ui-react';
import { Bell } from 'lucide-react';
import { Dialog } from '@radix-ui/react-dialog';

export function Settings({ onSave }) {
  return (
    <div style={{ padding: 12, color: '#333' }}>
      <ListRow leading={<Bell />} title="알림" />
      <button onClick={onSave}>저장</button>
      <input type="checkbox" />
      <Button render={<a href="/kb" />}>KB</Button>
      {/* eslint-disable-next-line @hana/no-raw-element -- 결제 PG 위젯이 네이티브 select를 요구함 */}
      <select />
      <Dialog />
    </div>
  );
}
