/* ToggleGroup이 안의 Toggle에 기본 모습을 넘기는 문맥(부품 안 도우미, export 안 함) */
import * as React from 'react';

export type ToggleLook = { size?: 'xs' | 'sm' | 'md' | 'lg'; variant?: 'ghost' | 'outline' | 'secondary'; shape?: 'default' | 'pill' };
export const ToggleLookContext = React.createContext<ToggleLook | null>(null);
