/* Hana UI React: ToolSteps (작업 단계 묶음), ToolCall (도구 호출 한 줄) */
import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { cx } from '../internal';
import { Shimmer } from './shimmer';
import { CodeBlock } from './code-block';
import { formatClock, formatDuration, useNow, ChatIcon } from './_chat';

export type ToolStatus = 'pending' | 'running' | 'done' | 'failed' | 'stopped';

export type ToolStepsProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {
  ref?: React.Ref<HTMLDivElement>;
  status?: Exclude<ToolStatus, 'pending'>;
  /** 시작 시각(ms). running이면 경과 시간을 센다 */
  startedAt?: number;
  /** 걸린 시간(ms). 끝난 머리줄에 쓴다 */
  duration?: number;
  /** 머리줄 글 바꾸기 */
  title?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** 에이전트 작업 묶음. 하는 동안 '작업 중 0:42', 끝나면 'N분 N초 동안 작업함'으로 접힌다 */
export function ToolSteps({ ref, status = 'running', startedAt, duration, title, open, defaultOpen = false, onOpenChange, className, children, ...rest }: ToolStepsProps) {
  const running = status === 'running';
  const now = useNow(running && startedAt != null);
  const ms = duration ?? (running && startedAt != null ? now - startedAt : undefined);
  const label =
    title ??
    (running
      ? 'Working'
      : status === 'failed'
        ? 'Failed'
        : status === 'stopped'
          ? 'Stopped'
          : ms != null
            ? `Worked for ${formatDuration(ms)}`
            : 'Worked');
  return (
    <Collapsible.Root
      ref={ref}
      className={cx('h-steps', className)}
      data-status={status}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}
      {...rest}
    >
      <Collapsible.Trigger className="h-fold-trigger" aria-live={running ? 'polite' : undefined}>
        <Shimmer active={running}>{label}</Shimmer>
        {running && ms != null && <span className="h-steps-time">{formatClock(ms)}</span>}
        <ChatIcon name="chevron-right" className="h-fold-caret" weight="bold" aria-hidden />
      </Collapsible.Trigger>
      <Collapsible.Panel className="h-fold-panel">
        <ol className="h-steps-list">{children}</ol>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

const STATUS_LABEL: Record<ToolStatus, string> = { pending: 'Pending', running: 'Running', done: 'Done', failed: 'Failed', stopped: 'Stopped' };

function StatusIcon({ status }: { status: ToolStatus }) {
  if (status === 'running') return <span className="h-tool-spin" />;
  if (status === 'done') return <ChatIcon name="check" weight="bold" />;
  if (status === 'failed') return <ChatIcon name="close" weight="bold" />;
  if (status === 'stopped') return <ChatIcon name="stop" weight="fill" />;
  return <ChatIcon name="circle" weight="bold" />;
}

export type ToolCallProps = Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> & {
  ref?: React.Ref<HTMLLIElement>;
  /** 도구 이름·동사(읽기, shell, 검색) */
  name: React.ReactNode;
  /** 대상(파일 경로·명령). 고정폭, 넘치면 말줄임 */
  target?: React.ReactNode;
  status?: ToolStatus;
  /** 입력. 문자열이면 코드 상자로 */
  input?: React.ReactNode;
  /** 출력. 문자열이면 코드 상자로 */
  output?: React.ReactNode;
  /** 실패 이유 */
  error?: React.ReactNode;
  /** 오른쪽 흐린 글(걸린 시간) */
  meta?: React.ReactNode;
  /** 상태 아이콘 바꾸기 */
  leading?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Section({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="h-tool-section">
      <div className="h-tool-section-label">{label}</div>
      {typeof value === 'string' ? <CodeBlock bare code={value} foldAfter={8} highlight={false} wrap /> : value}
    </div>
  );
}

/** 도구 호출 한 줄. 입력·출력이 있으면 펼친다 */
export function ToolCall({ ref, name, target, status = 'done', input, output, error, meta, leading, open, defaultOpen = false, onOpenChange, className, ...rest }: ToolCallProps) {
  const expandable = input != null || output != null || error != null;
  const row = (
    <>
      <span className="h-tool-icon" aria-label={STATUS_LABEL[status]} role="img">
        {leading ?? <StatusIcon status={status} />}
      </span>
      <span className="h-tool-name">{name}</span>
      {target != null && <span className="h-tool-target">{target}</span>}
      {meta != null && <span className="h-tool-meta">{meta}</span>}
      {expandable && <ChatIcon name="chevron-right" className="h-fold-caret" weight="bold" aria-hidden />}
    </>
  );
  return (
    <li ref={ref} className={cx('h-tool', className)} data-status={status} {...rest}>
      {expandable ? (
        <Collapsible.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}>
          <Collapsible.Trigger className="h-tool-row" data-expandable="">
            {row}
          </Collapsible.Trigger>
          <Collapsible.Panel className="h-fold-panel">
            <div className="h-tool-detail">
              {input != null && <Section label="Input" value={input} />}
              {output != null && <Section label="Output" value={output} />}
              {error != null && <div className="h-tool-error">{error}</div>}
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
      ) : (
        <div className="h-tool-row">{row}</div>
      )}
    </li>
  );
}
