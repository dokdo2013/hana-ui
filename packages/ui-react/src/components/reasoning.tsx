/* Hana UI React: Reasoning (생각 과정 접기) */
import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { cx } from '../internal';
import { Shimmer } from './shimmer';
import { formatDuration, ChatIcon } from './_chat';

export type ReasoningProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 생각하는 중. 접힌 줄이 '생각 중'으로 빛난다 */
  streaming?: boolean;
  /** 걸린 시간(ms). 없으면 streaming이 끝날 때 잰 값 */
  duration?: number;
  /** 접힌 줄 글 바꾸기 */
  title?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** 모델의 생각 과정. 접힌 채 시작하고, 끝나면 걸린 시간을 보인다 */
export function Reasoning({ ref, streaming = false, duration, title, open, defaultOpen = false, onOpenChange, className, children, ...rest }: ReasoningProps) {
  const started = React.useRef<number | null>(streaming ? Date.now() : null);
  const [measured, setMeasured] = React.useState<number | undefined>(undefined);
  React.useEffect(() => {
    if (streaming) {
      if (started.current == null) started.current = Date.now();
    } else if (started.current != null) {
      setMeasured(Date.now() - started.current);
      started.current = null;
    }
  }, [streaming]);
  const ms = duration ?? measured;
  const label = title ?? (streaming ? 'Thinking' : ms != null ? `Thought for ${formatDuration(ms)}` : 'Reasoning');

  return (
    <Collapsible.Root
      ref={ref}
      className={cx('h-reasoning', className)}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}
      data-streaming={streaming || undefined}
      {...rest}
    >
      <Collapsible.Trigger className="h-fold-trigger">
        <Shimmer active={streaming}>{label}</Shimmer>
        <ChatIcon name="chevron-right" className="h-fold-caret" weight="bold" aria-hidden />
      </Collapsible.Trigger>
      <Collapsible.Panel className="h-fold-panel">
        <div className="h-reasoning-body">{children}</div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
