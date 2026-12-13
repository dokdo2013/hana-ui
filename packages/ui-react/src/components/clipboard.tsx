/* Hana UI React: copyText · useCopy (클립보드에 글 넣기) */
import * as React from 'react';

function legacyCopy(text: string) {
  if (typeof document === 'undefined') return false;
  const active = document.activeElement as HTMLElement | null;
  const sel = document.getSelection();
  const ranges = sel ? Array.from({ length: sel.rangeCount }, (_, i) => sel.getRangeAt(i)) : [];
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.setAttribute('aria-hidden', 'true');
  ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  if (sel) {
    sel.removeAllRanges();
    ranges.forEach((r) => sel.addRange(r));
  }
  active?.focus?.({ preventScroll: true });
  return ok;
}

/**
 * 글을 클립보드에 넣고 성공 여부를 돌려준다.
 * 보안 출처(https·localhost)에서는 Clipboard API, 아니면(http 사설 주소 등) 숨긴 textarea + execCommand로 넣는다.
 * 사용자 동작(클릭) 안에서 부른다.
 */
export async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText && (typeof window === 'undefined' || window.isSecureContext)) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* 권한 거부 등: 아래로 */
    }
  }
  return legacyCopy(text);
}

/** copy(text)가 성공했을 때만 ms(기본 1200) 동안 copied가 true다. */
export function useCopy(ms = 1200) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = React.useCallback(
    async (text: string) => {
      const ok = await copyText(text);
      if (!ok) return false;
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), ms);
      return true;
    },
    [ms],
  );
  return { copied, copy };
}
