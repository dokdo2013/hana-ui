/* Hana UI React: Conversation (대화 스크롤 영역, 조합형) */
import * as React from 'react';
import { cx } from '../internal';
import { ChatIcon } from './_chat';
import { useAppShell } from './app-shell';
import { formatDateDivider, toDate, type DateInput } from './group-messages';

type Ctx = {
  /** 바닥 근처에 있는지 */
  atBottom: boolean;
  /** 맨 아래로. smooth는 움직임 줄이기에서 바로 이동 */
  scrollToBottom: (behavior?: ScrollBehavior) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
};
const ConversationContext = React.createContext<Ctx | null>(null);

/** Conversation.Root 안에서 바닥 상태와 scrollToBottom을 쓴다 */
export function useConversation() {
  const c = React.useContext(ConversationContext);
  if (!c) throw new Error('useConversation must be used inside Conversation.Root.');
  return c;
}

export type ConversationRootProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 바닥에서 이만큼(px) 안이면 바닥으로 본다(기본 80) */
  threshold?: number;
  /** 바닥에 있을 때 새 내용이 생기면 따라 내려간다(기본 true) */
  stickToBottom?: boolean;
  /** 처음 그릴 때 맨 아래에서 시작(기본 true) */
  initialScroll?: 'bottom' | 'top';
  onAtBottomChange?: (atBottom: boolean) => void;
  /** 스크롤 요소에 붙일 props(aria-label 등) */
  viewportProps?: React.HTMLAttributes<HTMLDivElement>;
};

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function Root({ ref, threshold = 80, stickToBottom = true, initialScroll = 'bottom', onAtBottomChange, viewportProps, className, children, ...rest }: ConversationRootProps) {
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const [atBottom, setAtBottom] = React.useState(true);
  const stuck = React.useRef(initialScroll === 'bottom');
  const programmatic = React.useRef(false);
  const cb = React.useRef(onAtBottomChange);
  cb.current = onAtBottomChange;
  // AppShell.Bar variant="overlay"의 아래 페이드는 대화가 위로 밀렸을 때만 보인다
  const shell = useAppShell();
  const reportScroll = shell?.setContentScrolled;
  React.useEffect(() => () => reportScroll?.(false), [reportScroll]);

  const measure = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
  }, [threshold]);

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = 'smooth') => {
    const el = scrollRef.current;
    if (!el) return;
    stuck.current = true;
    programmatic.current = true;
    el.scrollTo({ top: el.scrollHeight, behavior: reducedMotion() ? 'auto' : behavior });
    setAtBottom(true);
    window.setTimeout(() => (programmatic.current = false), 400);
  }, []);

  React.useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && initialScroll === 'bottom') el.scrollTop = el.scrollHeight;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onChange = () => {
      if (stickToBottom && stuck.current) el.scrollTop = el.scrollHeight;
      const b = measure();
      setAtBottom((prev) => (prev === b ? prev : b));
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onChange) : null;
    const observeChildren = () => {
      if (!ro) return;
      ro.disconnect();
      ro.observe(el);
      Array.from(el.children).forEach((c) => ro.observe(c));
    };
    observeChildren();
    const mo = new MutationObserver((muts) => {
      if (muts.some((m) => m.type === 'childList' && m.target === el)) observeChildren();
      onChange();
    });
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      ro?.disconnect();
      mo.disconnect();
    };
  }, [measure, stickToBottom]);

  React.useEffect(() => {
    cb.current?.(atBottom);
  }, [atBottom]);

  const ctx = React.useMemo(() => ({ atBottom, scrollToBottom, scrollRef }), [atBottom, scrollToBottom]);

  return (
    <ConversationContext.Provider value={ctx}>
      <div ref={ref} className={cx('h-convo', className)} data-at-bottom={atBottom || undefined} {...rest}>
        <div
          {...viewportProps}
          ref={scrollRef}
          className={cx('h-convo-viewport', viewportProps?.className)}
          role={viewportProps?.role ?? 'log'}
          aria-live={viewportProps?.['aria-live'] ?? 'polite'}
          tabIndex={viewportProps?.tabIndex ?? 0}
          onScroll={(e) => {
            viewportProps?.onScroll?.(e);
            const b = measure();
            if (!programmatic.current) stuck.current = b;
            setAtBottom(b);
            reportScroll?.(e.currentTarget.scrollTop > 0);
          }}
          onWheel={(e) => {
            viewportProps?.onWheel?.(e);
            if (e.deltaY < 0) {
              programmatic.current = false;
              stuck.current = false;
            }
          }}
          onTouchMove={(e) => {
            viewportProps?.onTouchMove?.(e);
            programmatic.current = false;
          }}
        >
          {children}
        </div>
      </div>
    </ConversationContext.Provider>
  );
}

/** 메시지 열. 가운데 정렬된 읽기 폭 */
function Content({ ref, className, ...rest }: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) {
  return <div ref={ref} className={cx('h-convo-content', className)} {...rest} />;
}

export type ConversationEmptyProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & {
  ref?: React.Ref<HTMLDivElement>;
  leading?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
};
/** 빈 대화 자리. 아무것이나 children으로 놓아도 된다(제안 칩 등) */
function Empty({ ref, leading, title, description, className, children, ...rest }: ConversationEmptyProps) {
  return (
    <div ref={ref} className={cx('h-convo-empty', className)} {...rest}>
      {leading != null && <div className="h-convo-empty-leading">{leading}</div>}
      {title != null && <div className="h-convo-empty-title">{title}</div>}
      {description != null && <div className="h-convo-empty-desc">{description}</div>}
      {children}
    </div>
  );
}

export type ConversationScrollButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: React.Ref<HTMLButtonElement>;
  label?: string;
};
/** 바닥에서 떨어지면 나타나는 '맨 아래로' 버튼 */
function ScrollButton({ ref, label = 'Scroll to bottom', className, children, onClick, ...rest }: ConversationScrollButtonProps) {
  const { atBottom, scrollToBottom } = useConversation();
  return (
    <button
      ref={ref}
      type="button"
      className={cx('h-convo-scroll', className)}
      data-visible={!atBottom || undefined}
      aria-label={label}
      title={label}
      tabIndex={atBottom ? -1 : 0}
      aria-hidden={atBottom || undefined}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) scrollToBottom();
      }}
      {...rest}
    >
      {children ?? <ChatIcon name="arrow-down" weight="bold" />}
    </button>
  );
}

export type ConversationDateDividerProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 이 날짜의 첫 메시지 시각 */
  date: DateInput;
  /** 'ko'(기본) 또는 'en' 등 */
  locale?: string;
  /** 오늘·어제를 가르는 기준 시각(기본 지금) */
  now?: DateInput;
  /** 글을 직접 정할 때 */
  children?: React.ReactNode;
};
/** 날짜가 바뀌는 자리. 가운데 작은 글(오늘·어제·12월 15일 (월)·2025년 11월 6일), 줄 없음 */
function DateDivider({ ref, date, locale = 'ko', now, className, children, ...rest }: ConversationDateDividerProps) {
  const d = toDate(date);
  return (
    <div ref={ref} className={cx('h-convo-date', className)} role="separator" {...rest}>
      <time dateTime={d ? d.toISOString() : undefined}>{children ?? formatDateDivider(date, { locale, now })}</time>
    </div>
  );
}

export type ConversationUnreadDividerProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 기본 '새 메시지'(ko) / 'New messages' */
  label?: React.ReactNode;
  locale?: string;
};
/** 안 읽은 메시지가 시작되는 자리. 강조색 얇은 선과 짧은 글 한 줄 */
function UnreadDivider({ ref, label, locale = 'ko', className, ...rest }: ConversationUnreadDividerProps) {
  const text = label ?? (locale.toLowerCase().startsWith('ko') ? '새 메시지' : 'New messages');
  return (
    <div ref={ref} className={cx('h-convo-unread', className)} role="separator" {...rest}>
      <span className="h-convo-unread-label">{text}</span>
    </div>
  );
}

export const Conversation = { Root, Content, Empty, ScrollButton, DateDivider, UnreadDivider };
