/* Hana UI React: Confirmation (에이전트가 허락을 구하는 카드) */
import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { cx } from '../internal';
import { ChatPillButton, ChatIcon } from './_chat';

export type ConfirmationState = 'pending' | 'approved' | 'rejected' | 'expired';

export type ConfirmationActionProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: React.Ref<HTMLButtonElement>;
  /** primary는 채움, neutral·danger는 테두리 */
  tone?: 'primary' | 'neutral' | 'danger';
  /** 누른 뒤 처리 중 */
  busy?: boolean;
};
/** 카드 안 선택 버튼. 개수 제한 없이 actions에 놓는다 */
function ConfirmationAction({ tone = 'neutral', ...rest }: ConfirmationActionProps) {
  return <ChatPillButton tone={tone} {...rest} />;
}

export type ConfirmationProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 한 줄 제목(무엇을 하려는지) */
  title: React.ReactNode;
  /** 제목 아래 짧은 글 */
  description?: React.ReactNode;
  /** pending이면 카드, 나머지는 한 줄로 접힌다 */
  state?: ConfirmationState;
  onApprove?: () => void;
  onReject?: () => void;
  approveLabel?: React.ReactNode;
  rejectLabel?: React.ReactNode;
  /** 기본 허용·거절 대신 놓을 버튼들(Confirmation.Action) */
  actions?: React.ReactNode;
  /** 처리 중: 모든 버튼을 막는다 */
  busy?: boolean;
  /** 보내지 못함 같은 한 줄 */
  error?: React.ReactNode;
  /** 끝난 뒤 펼쳤을 때 보일 결과 */
  result?: React.ReactNode;
  /** 끝난 줄의 상태 글 바꾸기(기본 허용함·거절함·만료됨) */
  stateLabel?: React.ReactNode;
  /** 끝난 줄 펼침 */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const STATE_LABEL: Record<Exclude<ConfirmationState, 'pending'>, string> = { approved: 'Approved', rejected: 'Rejected', expired: 'Expired' };
const STATE_ICON = { approved: <ChatIcon name="check" weight="bold" />, rejected: <ChatIcon name="close" weight="bold" />, expired: <ChatIcon name="clock" weight="bold" /> };

function ConfirmationRoot({
  ref,
  title,
  description,
  state = 'pending',
  onApprove,
  onReject,
  approveLabel = 'Approve',
  rejectLabel = 'Reject',
  actions,
  busy,
  error,
  result,
  stateLabel,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: ConfirmationProps) {
  if (state !== 'pending') {
    const hasDetail = children != null || result != null;
    const line = (
      <>
        <span className="h-confirm-state-icon" aria-hidden>
          {STATE_ICON[state]}
        </span>
        <span className="h-confirm-line-title">{title}</span>
        <span className="h-confirm-state">{stateLabel ?? STATE_LABEL[state]}</span>
        {hasDetail && <ChatIcon name="chevron-right" className="h-fold-caret" weight="bold" aria-hidden />}
      </>
    );
    return (
      <div ref={ref} className={cx('h-confirm', className)} data-state={state} {...rest}>
        {hasDetail ? (
          <Collapsible.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}>
            <Collapsible.Trigger className="h-confirm-line" data-expandable="">
              {line}
            </Collapsible.Trigger>
            <Collapsible.Panel className="h-fold-panel">
              <div className="h-confirm-detail">
                {children}
                {result != null && <div className="h-confirm-result">{result}</div>}
              </div>
            </Collapsible.Panel>
          </Collapsible.Root>
        ) : (
          <div className="h-confirm-line">{line}</div>
        )}
      </div>
    );
  }

  return (
    <div ref={ref} className={cx('h-confirm', className)} data-state={state} role="group" aria-busy={busy || undefined} {...rest}>
      <div className="h-confirm-card">
        <div className="h-confirm-title">{title}</div>
        {description != null && <div className="h-confirm-desc">{description}</div>}
        {children != null && <div className="h-confirm-content">{children}</div>}
        <div className="h-confirm-actions" data-busy={busy || undefined}>
          {actions ?? (
            <>
              <ConfirmationAction tone="primary" onClick={onApprove} disabled={busy}>
                {approveLabel}
              </ConfirmationAction>
              <ConfirmationAction onClick={onReject} disabled={busy}>
                {rejectLabel}
              </ConfirmationAction>
            </>
          )}
        </div>
        {error != null && (
          <div className="h-confirm-error" role="alert">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

export const Confirmation = Object.assign(ConfirmationRoot, { Action: ConfirmationAction });
