// 시안 앱 진입점. 실제 앱 진입점(main.tsx)과 같은 CSS·Provider를 여기에 그대로 둔다: 시안과 구현이 같은 환경에서 그려져야 한다.
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import './base.css';
// 앱 CSS도 실제 앱과 같은 순서로 가져온다. 예: import '@hanana/chat-ui/styles.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SianApp, type SianModule } from '@dokdo2013/hana-ui-sian';

const modules = import.meta.glob<SianModule>('./*/*.sian.tsx', { eager: true });

const root = document.getElementById('root');
if (!root) throw new Error('#root가 없다');

createRoot(root).render(
  <StrictMode>
    <SianApp modules={modules} />
  </StrictMode>,
);
