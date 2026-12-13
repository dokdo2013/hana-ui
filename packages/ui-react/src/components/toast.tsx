/* Hana UI React: ToastProvider, toast(명령형), useToast */
import * as React from 'react';
import { Toast as BToast } from '@base-ui/react/toast';
import { usePortal } from '../internal';
import { Spinner } from './spinner';
import { Icon } from './icon';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type ToastPlacement = 'bottom' | 'top';

export type ToastOptions = {
  /** 같은 id로 다시 부르면 새로 쌓지 않고 그 자리에서 바꾼다 */
  id?: string;
  /** 결과 한 줄 */
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: ToastTone;
  /** 오른쪽 동작 하나(되돌리기 등). 누르면 토스트가 닫힌다 */
  action?: { label: React.ReactNode; onClick: () => void };
  /** 자동으로 닫히기까지(ms). 0이면 닫지 않는다. 기본 5000 */
  duration?: number;
  /** bottom: 아래 결과 알림(기본) · top: 위에서 내려오는 알림(답 도착 등) */
  placement?: ToastPlacement;
  /** 토스트 전체를 누르면 부른다(top에서 쓴다). 부른 뒤 닫힌다 */
  onClick?: () => void;
  /** 앞 칸(아바타·로고). 주면 tone 아이콘 대신 */
  leading?: React.ReactNode;
  /** 닫기(X) 버튼. 기본: top은 보임, bottom은 숨김 */
  closeButton?: boolean;
  /** high면 스크린 리더가 바로 읽는다. danger는 기본 high */
  priority?: 'low' | 'high';
  onClose?: () => void;
};

type ToastData = {
  tone: ToastTone | 'loading';
  placement: ToastPlacement;
  onClick?: () => void;
  leading?: React.ReactNode;
  closeButton: boolean;
};

/* 위·아래 자리마다 관리자 하나. Provider 밖(이벤트·함수)에서도 부를 수 있다 */
const managers: Record<ToastPlacement, ReturnType<typeof BToast.createToastManager>> = {
  bottom: BToast.createToastManager(),
  top: BToast.createToastManager(),
};
const placementOf = new Map<string, ToastPlacement>();

const isOptions = (v: unknown): v is ToastOptions =>
  typeof v === 'object' && v !== null && !React.isValidElement(v) && !Array.isArray(v) && 'title' in (v as object);

let seq = 0;

function show(input: React.ReactNode | ToastOptions, extra?: Partial<ToastOptions>): string {
  const o: ToastOptions = isOptions(input) ? { ...input, ...extra } : { ...extra, title: input };
  const placement = o.placement ?? 'bottom';
  const tone = o.tone ?? 'neutral';
  const id = o.id ?? `h-toast-${++seq}`;
  const prev = placementOf.get(id);
  if (prev && prev !== placement) managers[prev].close(id);
  const manager = managers[placement];
  placementOf.set(id, placement);
  const data: ToastData = {
    tone,
    placement,
    onClick: o.onClick,
    leading: o.leading,
    closeButton: o.closeButton ?? placement === 'top',
  };
  manager.add<ToastData>({
    id,
    title: o.title,
    description: o.description,
    type: tone,
    timeout: o.duration,
    priority: o.priority ?? (tone === 'danger' ? 'high' : 'low'),
    onClose: o.onClose,
    onRemove: () => {
      if (placementOf.get(id) === placement) placementOf.delete(id);
    },
    actionProps: o.action
      ? {
          children: o.action.label,
          onClick: () => {
            o.action!.onClick();
            manager.close(id);
          },
        }
      : undefined,
    data,
  });
  return id;
}

const toned = (tone: ToastTone) => (title: React.ReactNode, options?: Omit<ToastOptions, 'title' | 'tone'>) => show({ ...options, title, tone });

type PromiseMessages<T> = {
  loading: React.ReactNode;
  success: React.ReactNode | ((value: T) => React.ReactNode);
  error: React.ReactNode | ((error: unknown) => React.ReactNode);
};

/**
 * 명령형 토스트. Provider 밖 함수·이벤트에서도 부른다(ToastProvider는 앱에 한 번 둔다).
 * toast('보존함', { action: { label: '되돌리기', onClick } }) · toast.success('저장함') · toast.close(id)
 */
export const toast = Object.assign(show, {
  neutral: toned('neutral'),
  success: toned('success'),
  warning: toned('warning'),
  danger: toned('danger'),
  info: toned('info'),
  /** id가 없으면 모두 닫는다 */
  close(id?: string) {
    if (id) managers[placementOf.get(id) ?? 'bottom'].close(id);
    else {
      managers.bottom.close();
      managers.top.close();
    }
  },
  /** 떠 있는 토스트의 글·tone·시간을 바꾼다 */
  update(id: string, options: Partial<Omit<ToastOptions, 'id' | 'placement' | 'action'>>) {
    managers[placementOf.get(id) ?? 'bottom'].update<ToastData>(id, (t) => ({
      ...(options.title !== undefined ? { title: options.title } : null),
      ...(options.description !== undefined ? { description: options.description } : null),
      ...(options.tone ? { type: options.tone } : null),
      ...(options.duration !== undefined ? { timeout: options.duration } : null),
      data: {
        ...(t.data as ToastData),
        ...(options.tone ? { tone: options.tone } : null),
        ...(options.onClick ? { onClick: options.onClick } : null),
        ...(options.leading !== undefined ? { leading: options.leading } : null),
        ...(options.closeButton !== undefined ? { closeButton: options.closeButton } : null),
      },
    }));
  },
  /** Promise가 도는 동안 loading, 끝나면 success나 danger로 바꾼다 */
  promise<T>(promise: Promise<T>, messages: PromiseMessages<T>) {
    const base: Omit<ToastData, 'tone'> = { placement: 'bottom', closeButton: false };
    return managers.bottom.promise<T, ToastData>(promise, {
      loading: { title: messages.loading, type: 'loading', timeout: 0, data: { ...base, tone: 'loading' } },
      success: (v: T) => ({
        title: typeof messages.success === 'function' ? (messages.success as (v: T) => React.ReactNode)(v) : messages.success,
        type: 'success',
        data: { ...base, tone: 'success' },
      }),
      error: (e: unknown) => ({
        title: typeof messages.error === 'function' ? (messages.error as (e: unknown) => React.ReactNode)(e) : messages.error,
        type: 'danger',
        priority: 'high',
        data: { ...base, tone: 'danger' },
      }),
    });
  },
});

/** 컴포넌트 안에서 쓰는 이름. toast와 같은 것을 돌려준다 */
export const useToast = () => toast;

/* ── 그리기 ── */

const TONE_ICON: Partial<Record<ToastData['tone'], React.ReactNode>> = {
  success: <Icon name="check-circle" weight="fill" size="md" />,
  warning: <Icon name="warning-circle" weight="fill" size="md" />,
  danger: <Icon name="x-circle" weight="fill" size="md" />,
  info: <Icon name="info" weight="fill" size="md" />,
  loading: <Spinner size="sm" />,
};

function ToastItem({ t, placement }: { t: BToast.Root.ToastObject<ToastData>; placement: ToastPlacement }) {
  const d = (t.data ?? { tone: 'neutral', placement, closeButton: placement === 'top' }) as ToastData;
  const icon = d.leading ?? TONE_ICON[d.tone];
  const main = (
    <>
      {icon && (
        <span className="h-toast-icon" aria-hidden>
          {icon}
        </span>
      )}
      <span className="h-toast-text">
        <BToast.Title className="h-toast-title" />
        {t.description != null && <BToast.Description className="h-toast-desc" />}
      </span>
    </>
  );
  return (
    <BToast.Root
      toast={t}
      className="h-toast"
      data-tone={d.tone}
      data-placement={placement}
      swipeDirection={placement === 'top' ? ['up', 'right'] : ['down', 'right']}
    >
      <BToast.Content className="h-toast-content">
        {d.onClick ? (
          <button
            type="button"
            className="h-toast-main"
            data-pressable
            onClick={() => {
              d.onClick!();
              managers[placement].close(t.id);
            }}
          >
            {main}
          </button>
        ) : (
          <div className="h-toast-main">{main}</div>
        )}
        {t.actionProps && <BToast.Action className="h-toast-action" />}
        {d.closeButton && (
          <BToast.Close className="h-toast-close" aria-label="Close">
            <Icon name="close" weight="bold" size="sm" />
          </BToast.Close>
        )}
      </BToast.Content>
    </BToast.Root>
  );
}

function ToastList({ placement }: { placement: ToastPlacement }) {
  const { toasts } = BToast.useToastManager<ToastData>();
  return toasts.map((t) => <ToastItem key={t.id} t={t} placement={placement} />);
}

export type ToastProviderProps = {
  children?: React.ReactNode;
  /** 자리마다 한 번에 보이는 수. 기본 3 */
  limit?: number;
  /** 기본 자동 닫힘(ms). 기본 5000 */
  duration?: number;
  container?: BToast.Portal.Props['container'];
};

/** 앱 최상위에 한 번 둔다. 아래·위 두 자리를 그린다 */
export function ToastProvider({ children, limit = 3, duration = 5000, container }: ToastProviderProps) {
  const scoped = usePortal();
  const target = container ?? scoped;
  return (
    <>
      <BToast.Provider toastManager={managers.bottom} limit={limit} timeout={duration}>
        {children}
        <BToast.Portal container={target}>
          <BToast.Viewport className="h-toast-viewport" data-placement="bottom">
            <ToastList placement="bottom" />
          </BToast.Viewport>
        </BToast.Portal>
      </BToast.Provider>
      <BToast.Provider toastManager={managers.top} limit={limit} timeout={duration}>
        <BToast.Portal container={target}>
          <BToast.Viewport className="h-toast-viewport" data-placement="top">
            <ToastList placement="top" />
          </BToast.Viewport>
        </BToast.Portal>
      </BToast.Provider>
    </>
  );
}
