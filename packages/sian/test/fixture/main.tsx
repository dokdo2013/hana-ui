// hana-sian 자체 시험용 시안 앱(template/main.tsx와 같은 꼴).
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import './base.css';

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
