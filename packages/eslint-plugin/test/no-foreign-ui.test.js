import { tester } from './_tester.js';
import rule from '../lib/rules/no-foreign-ui.js';

const err = (source, replacement) => ({ messageId: 'foreign', data: { source, replacement } });
const UI = '@dokdo2013/hana-ui-react 컴포넌트';
const ICON = '@dokdo2013/hana-ui-react의 Icon';

tester.run('no-foreign-ui', rule, {
  valid: [
    "import { Button } from '@dokdo2013/hana-ui-react';",
    "import '@dokdo2013/hana-ui/tokens.css';",
    "import { useState } from 'react';",
    "import Link from 'next/link';",
    "import { cx } from './utils';",
    // 다른 폴더 이름의 ui는 막지 않는다
    "import { x } from './uikit/thing';",
    { code: "import { Dialog } from '@radix-ui/react-dialog';", options: [{ allow: ['@radix-ui/react-dialog'] }] },
    { code: "import { Icon } from 'lucide-react';", options: [{ allow: ['lucide-react'] }] },
    "const m = await import('@dokdo2013/hana-ui-react');",
  ],
  invalid: [
    { code: "import { Button } from '@mui/material';", errors: [err('@mui/material', UI)] },
    { code: "import Button from '@mui/material/Button';", errors: [err('@mui/material/Button', UI)] },
    { code: "import { DatePicker } from 'antd';", errors: [err('antd', UI)] },
    { code: "import Btn from 'antd/es/button';", errors: [err('antd/es/button', UI)] },
    { code: "import { Box } from '@chakra-ui/react';", errors: [err('@chakra-ui/react', UI)] },
    { code: "import * as Dialog from '@radix-ui/react-dialog';", errors: [err('@radix-ui/react-dialog', UI)] },
    { code: "import { Menu } from '@headlessui/react';", errors: [err('@headlessui/react', UI)] },
    {
      code: "import { Dialog } from '@base-ui/react/dialog';",
      errors: [err('@base-ui/react/dialog', `${UI}(Base UI는 Hana UI 안에서만 씁니다)`)],
    },
    { code: "import { Button } from '@/components/ui/button';", errors: [err('@/components/ui/button', `${UI}(shadcn 컴포넌트 복사본 대신)`)] },
    { code: "import { Card } from '../../components/ui/card';", errors: [err('../../components/ui/card', `${UI}(shadcn 컴포넌트 복사본 대신)`)] },
    { code: "import { X } from 'lucide-react';", errors: [err('lucide-react', ICON)] },
    { code: "import { Bell } from '@phosphor-icons/react';", errors: [err('@phosphor-icons/react', ICON)] },
    { code: "import { FaBell } from 'react-icons/fa';", errors: [err('react-icons/fa', ICON)] },
    { code: "import { toast } from 'sonner';", errors: [err('sonner', 'Toast')] },
    { code: "export { Button } from '@mui/material';", errors: [err('@mui/material', UI)] },
    { code: "export * from 'antd';", errors: [err('antd', UI)] },
    { code: "const m = await import('@chakra-ui/react');", errors: [err('@chakra-ui/react', UI)] },
    { code: "const { Button } = require('antd');", errors: [err('antd', UI)] },
    {
      code: "import { Thing } from 'my-old-kit';",
      options: [{ extra: [{ pattern: 'my-old-kit', replacement: 'Card' }] }],
      errors: [err('my-old-kit', 'Card')],
    },
    // allow는 정확히 맞는 경로만 푼다
    { code: "import { Popover } from '@radix-ui/react-popover';", options: [{ allow: ['@radix-ui/react-dialog'] }], errors: [err('@radix-ui/react-popover', UI)] },
  ],
});
