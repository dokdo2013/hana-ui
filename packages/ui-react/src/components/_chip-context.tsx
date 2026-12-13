/* ChipGroup 안인지 Chip에 알리는 문맥(부품 안 도우미, export 안 함) */
import * as React from 'react';

export const ChipGroupContext = React.createContext<{ size?: 'sm' | 'md' } | null>(null);
