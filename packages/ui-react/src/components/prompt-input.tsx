/* Hana UI React: PromptInput (입력창, 조합형) · usePromptAttachments */
import * as React from 'react';
import { cx, mergeRefs, useControllableState } from '../internal';
import { ChatIcon } from './_chat';

export type PromptInputStatus = 'idle' | 'submitting' | 'streaming';

type Ctx = {
  value: string;
  setValue: (v: string) => void;
  submit: () => void;
  stop?: () => void;
  status: PromptInputStatus;
  disabled: boolean;
  canSubmit: boolean;
  submitOnEnter: boolean;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onFiles?: (files: File[]) => void;
};
const PromptContext = React.createContext<Ctx | null>(null);

/** PromptInput 안에서 값·상태·보내기를 읽는다(직접 만든 버튼·선택기용) */
export function usePromptInput() {
  const c = React.useContext(PromptContext);
  if (!c) throw new Error('usePromptInput must be used inside PromptInput.Root.');
  return c;
}

export type PromptInputRootProps = Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'defaultValue'> & {
  ref?: React.Ref<HTMLFormElement>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 보내기. 기본으로 보낸 뒤 입력을 비운다(clearOnSubmit) */
  onSubmit?: (value: string) => void;
  /** status가 streaming일 때 Submit이 중지로 바뀌고 이것을 부른다 */
  onStop?: () => void;
  status?: PromptInputStatus;
  disabled?: boolean;
  /** 보낼 수 있는지. 기본은 글이 있을 때. 첨부만 보낼 때나 올리는 중 막을 때 넘긴다 */
  canSubmit?: boolean;
  /** true면 Enter로 보내고 Shift+Enter로 줄을 바꾼다. false면 ⌘/Ctrl+Enter로 보낸다 */
  submitOnEnter?: boolean;
  clearOnSubmit?: boolean;
  /** 붙여 넣은 파일과 끌어 놓은 파일을 받는다(usePromptAttachments().add) */
  onFiles?: (files: File[]) => void;
};

function Root({
  ref,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  onSubmit,
  onStop,
  status = 'idle',
  disabled = false,
  canSubmit: canSubmitProp,
  submitOnEnter = true,
  clearOnSubmit = true,
  onFiles,
  className,
  children,
  ...rest
}: PromptInputRootProps) {
  const [value, setValue] = useControllableState({ value: valueProp, defaultValue, onChange: onValueChange });
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const depth = React.useRef(0);
  const canSubmit = !disabled && status === 'idle' && (canSubmitProp ?? value.trim().length > 0);

  const submit = React.useCallback(() => {
    if (!canSubmit) return;
    onSubmit?.(value);
    if (clearOnSubmit) setValue('');
  }, [canSubmit, onSubmit, value, clearOnSubmit, setValue]);

  const ctx: Ctx = {
    value,
    setValue,
    submit,
    stop: onStop,
    status,
    disabled,
    canSubmit,
    submitOnEnter,
    textareaRef,
    onFiles,
  };

  const hasFiles = (e: React.DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes('Files');
  const dropProps = onFiles && !disabled
    ? {
        onDragEnter(e: React.DragEvent) {
          if (!hasFiles(e)) return;
          e.preventDefault();
          depth.current += 1;
          setDragging(true);
        },
        onDragOver(e: React.DragEvent) {
          if (hasFiles(e)) e.preventDefault();
        },
        onDragLeave(e: React.DragEvent) {
          if (!hasFiles(e)) return;
          depth.current = Math.max(0, depth.current - 1);
          if (depth.current === 0) setDragging(false);
        },
        onDrop(e: React.DragEvent) {
          if (!hasFiles(e)) return;
          e.preventDefault();
          depth.current = 0;
          setDragging(false);
          const files = Array.from(e.dataTransfer.files);
          if (files.length) onFiles(files);
        },
        onPaste(e: React.ClipboardEvent) {
          const files = Array.from(e.clipboardData?.files ?? []);
          if (!files.length) return;
          if (!e.clipboardData.getData('text/plain')) e.preventDefault();
          onFiles(files);
        },
      }
    : {};

  return (
    <PromptContext.Provider value={ctx}>
      <form
        ref={ref}
        className={cx('h-prompt', className)}
        data-status={status}
        data-disabled={disabled || undefined}
        data-dragging={dragging || undefined}
        aria-busy={status !== 'idle' || undefined}
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        onMouseDown={(e) => {
          // 빈 곳을 누르면 입력칸으로
          const t = e.target as HTMLElement;
          if (t === e.currentTarget || t.classList.contains('h-prompt-toolbar') || t.classList.contains('h-prompt-toolbar-start')) {
            e.preventDefault();
            textareaRef.current?.focus();
          }
        }}
        {...dropProps}
        {...rest}
      >
        {children}
      </form>
    </PromptContext.Provider>
  );
}

type DivProps = React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> };

/** 입력칸 위 자리: 첨부 미리보기, 인용 칩. 비면 자리를 차지하지 않는다 */
function Header({ className, ...rest }: DivProps) {
  return <div className={cx('h-prompt-header', className)} {...rest} />;
}

export type PromptInputTextareaProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue'> & {
  ref?: React.Ref<HTMLTextAreaElement>;
  /** 늘어나는 최대 줄 수(기본 8). 넘으면 안에서 스크롤 */
  maxRows?: number;
  minRows?: number;
};

function Textarea({ ref, maxRows = 8, minRows = 1, placeholder = 'Message', className, onChange, onKeyDown, style, disabled, ...rest }: PromptInputTextareaProps) {
  const c = usePromptInput();
  const inner = c.textareaRef;
  const composing = React.useRef(false);

  React.useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const cs = window.getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || 22;
    const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    el.style.height = 'auto';
    const min = lh * minRows + pad;
    const max = lh * maxRows + pad;
    const h = Math.min(max, Math.max(min, el.scrollHeight));
    el.style.height = `${h}px`;
    el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden';
  }, [c.value, maxRows, minRows, inner]);

  return (
    <textarea
      ref={mergeRefs(inner, ref)}
      className={cx('h-prompt-textarea', className)}
      rows={minRows}
      value={c.value}
      placeholder={placeholder}
      disabled={c.disabled || disabled}
      enterKeyHint={c.submitOnEnter ? 'send' : 'enter'}
      style={style}
      onChange={(e) => {
        onChange?.(e);
        c.setValue(e.target.value);
      }}
      onCompositionStart={() => (composing.current = true)}
      onCompositionEnd={() => (composing.current = false)}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || e.key !== 'Enter') return;
        // 한글 조합 중 Enter는 글자 확정용이라 보내지 않는다
        if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) return;
        const mod = e.metaKey || e.ctrlKey;
        if (c.submitOnEnter ? !e.shiftKey && !e.altKey : mod) {
          e.preventDefault();
          c.submit();
        }
      }}
      {...rest}
    />
  );
}

/** 도구줄. ToolbarStart·ToolbarEnd에 무엇이든 놓는다 */
function Toolbar({ className, ...rest }: DivProps) {
  return <div className={cx('h-prompt-toolbar', className)} {...rest} />;
}
function ToolbarStart({ className, ...rest }: DivProps) {
  return <div className={cx('h-prompt-toolbar-start', className)} {...rest} />;
}
function ToolbarEnd({ className, ...rest }: DivProps) {
  return <div className={cx('h-prompt-toolbar-end', className)} {...rest} />;
}

export type PromptInputButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: React.Ref<HTMLButtonElement>;
  /** 아이콘만 있을 때 접근성 이름(필수) */
  label?: string;
  /** 켜고 끄는 버튼(웹 검색·자율 주행) */
  pressed?: boolean;
  /** 글 앞 아이콘 */
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
};
/** 도구줄 버튼. 아이콘만이면 둥근 버튼, 글이 있으면 알약 */
function PromptButton({ ref, label, pressed, leading, trailing, className, children, type = 'button', ...rest }: PromptInputButtonProps) {
  const iconOnly = children == null && trailing == null;
  return (
    <button
      ref={ref}
      type={type}
      className={cx('h-prompt-btn', className)}
      data-icon-only={iconOnly || undefined}
      data-pressed={pressed || undefined}
      aria-pressed={pressed}
      aria-label={iconOnly ? label : undefined}
      title={label}
      {...rest}
    >
      {leading}
      {children != null && <span className="h-prompt-btn-label">{children}</span>}
      {trailing}
    </button>
  );
}

export type PromptInputSubmitProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  ref?: React.Ref<HTMLButtonElement>;
  /** 상태별 아이콘을 바꿀 때 */
  children?: React.ReactNode | ((status: PromptInputStatus) => React.ReactNode);
  label?: string;
  stopLabel?: string;
};
/** 보내기. submitting이면 막히고, streaming이면 중지가 된다 */
function Submit({ ref, children, label = 'Send', stopLabel = 'Stop', className, onClick, disabled, ...rest }: PromptInputSubmitProps) {
  const c = usePromptInput();
  const stopping = c.status === 'streaming';
  const icon =
    typeof children === 'function'
      ? children(c.status)
      : children ?? (stopping ? <ChatIcon name="stop" weight="fill" /> : <ChatIcon name="arrow-up" weight="bold" />);
  return (
    <button
      ref={ref}
      type={stopping ? 'button' : 'submit'}
      className={cx('h-prompt-submit', className)}
      data-status={c.status}
      data-ready={(stopping || c.canSubmit) || undefined}
      aria-label={stopping ? stopLabel : label}
      title={stopping ? stopLabel : label}
      disabled={disabled || (stopping ? !c.stop : !c.canSubmit)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (stopping) {
          e.preventDefault();
          c.stop?.();
        }
      }}
      {...rest}
    >
      {c.status === 'submitting' && children == null ? <span className="h-prompt-submit-spin" aria-hidden /> : icon}
    </button>
  );
}

export type PromptInputAttachButtonProps = Omit<PromptInputButtonProps, 'onChange'> & {
  /** input accept(예: 'image/*,.pdf') */
  accept?: string;
  multiple?: boolean;
  /** 고른 파일. 없으면 Root의 onFiles */
  onFiles?: (files: File[]) => void;
};
/** 파일 고르기 버튼(숨은 input). 기본 아이콘은 + */
function AttachButton({ accept, multiple = true, onFiles, label = 'Attach', leading, children, disabled, onClick, ...rest }: PromptInputAttachButtonProps) {
  const c = usePromptInput();
  const input = React.useRef<HTMLInputElement>(null);
  const handler = onFiles ?? c.onFiles;
  return (
    <>
      <PromptButton
        label={label}
        leading={leading ?? (children == null ? <ChatIcon name="add" weight="bold" /> : undefined)}
        disabled={c.disabled || disabled}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) input.current?.click();
        }}
        {...rest}
      >
        {children}
      </PromptButton>
      <input
        ref={input}
        type="file"
        hidden
        tabIndex={-1}
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = '';
          if (files.length) handler?.(files);
        }}
      />
    </>
  );
}

export const PromptInput = {
  Root,
  Header,
  Textarea,
  Toolbar,
  ToolbarStart,
  ToolbarEnd,
  Button: PromptButton,
  Submit,
  AttachButton,
};

/* ── 첨부 상태 ── */
export type PromptAttachmentStatus = 'ready' | 'uploading' | 'failed';
export type PromptAttachment = {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  /** 그림이면 미리보기 주소(object URL) */
  previewUrl?: string;
  status: PromptAttachmentStatus;
  /** 0~1 */
  progress?: number;
  error?: string;
  /** upload가 돌려준 값(서버 파일 id 등) */
  result?: unknown;
};

export type UsePromptAttachmentsOptions = {
  /** input accept와 같은 꼴('image/*,.pdf'). 맞지 않으면 onReject */
  accept?: string;
  /** 파일 하나 최대 바이트 */
  maxSize?: number;
  maxFiles?: number;
  onReject?: (rejected: { file: File; reason: 'type' | 'size' | 'count' }[]) => void;
  /** 주면 넣자마자 올린다. onProgress(0~1), 실패는 throw */
  upload?: (file: File, ctx: { onProgress: (p: number) => void; signal: AbortSignal }) => Promise<unknown>;
};

const matchesAccept = (file: File, accept?: string) => {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept.split(',').some((raw) => {
    const a = raw.trim().toLowerCase();
    if (!a) return false;
    if (a.startsWith('.')) return name.endsWith(a);
    if (a.endsWith('/*')) return type.startsWith(a.slice(0, -1));
    return type === a;
  });
};

let seq = 0;

/** 붙여넣기·끌어 놓기·파일 고르기로 들어온 첨부를 쥔다. add를 PromptInput.Root onFiles에 넘긴다 */
export function usePromptAttachments(options: UsePromptAttachmentsOptions = {}) {
  const [items, setItems] = React.useState<PromptAttachment[]>([]);
  const opts = React.useRef(options);
  opts.current = options;
  const controllers = React.useRef(new Map<string, AbortController>());
  const itemsRef = React.useRef(items);
  itemsRef.current = items;

  const update = React.useCallback((id: string, patch: Partial<PromptAttachment>) => {
    setItems((list) => list.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }, []);

  const start = React.useCallback(
    (it: PromptAttachment) => {
      const up = opts.current.upload;
      if (!up) return;
      const ac = new AbortController();
      controllers.current.set(it.id, ac);
      update(it.id, { status: 'uploading', progress: 0, error: undefined });
      up(it.file, { onProgress: (p) => update(it.id, { progress: Math.max(0, Math.min(1, p)) }), signal: ac.signal })
        .then((result) => {
          if (!ac.signal.aborted) update(it.id, { status: 'ready', progress: 1, result });
        })
        .catch((err: unknown) => {
          if (!ac.signal.aborted) update(it.id, { status: 'failed', error: err instanceof Error ? err.message : String(err) });
        })
        .finally(() => controllers.current.delete(it.id));
    },
    [update],
  );

  const add = React.useCallback(
    (files: File[] | FileList) => {
      const { accept, maxSize, maxFiles, onReject } = opts.current;
      const rejected: { file: File; reason: 'type' | 'size' | 'count' }[] = [];
      const next: PromptAttachment[] = [];
      let room = maxFiles == null ? Infinity : maxFiles - itemsRef.current.length;
      for (const file of Array.from(files)) {
        if (!matchesAccept(file, accept)) rejected.push({ file, reason: 'type' });
        else if (maxSize != null && file.size > maxSize) rejected.push({ file, reason: 'size' });
        else if (room <= 0) rejected.push({ file, reason: 'count' });
        else {
          room--;
          next.push({
            id: `att-${Date.now().toString(36)}-${(seq++).toString(36)}`,
            file,
            name: file.name || 'Pasted file',
            size: file.size,
            type: file.type,
            previewUrl: file.type.startsWith('image/') && typeof URL !== 'undefined' ? URL.createObjectURL(file) : undefined,
            status: 'ready',
          });
        }
      }
      if (rejected.length) onReject?.(rejected);
      if (!next.length) return;
      setItems((list) => [...list, ...next]);
      next.forEach(start);
    },
    [start],
  );

  const remove = React.useCallback((id: string) => {
    controllers.current.get(id)?.abort();
    controllers.current.delete(id);
    setItems((list) => {
      const it = list.find((x) => x.id === id);
      if (it?.previewUrl) URL.revokeObjectURL(it.previewUrl);
      return list.filter((x) => x.id !== id);
    });
  }, []);

  const clear = React.useCallback(() => {
    controllers.current.forEach((c) => c.abort());
    controllers.current.clear();
    setItems((list) => {
      list.forEach((it) => it.previewUrl && URL.revokeObjectURL(it.previewUrl));
      return [];
    });
  }, []);

  const retry = React.useCallback(
    (id: string) => {
      const it = itemsRef.current.find((x) => x.id === id);
      if (it) start(it);
    },
    [start],
  );

  React.useEffect(
    () => () => {
      controllers.current.forEach((c) => c.abort());
      itemsRef.current.forEach((it) => it.previewUrl && URL.revokeObjectURL(it.previewUrl));
    },
    [],
  );

  return {
    items,
    add,
    remove,
    retry,
    update,
    clear,
    /** 올리는 중인 것이 있음 */
    uploading: items.some((it) => it.status === 'uploading'),
    /** 실패한 것이 있음 */
    failed: items.some((it) => it.status === 'failed'),
  };
}
