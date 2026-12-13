/* MediaCard → MediaThumbnail로 카드 상태(가리킴·선택·흐림)를 넘긴다. export에서 빠지는 도우미 */
import * as React from 'react';

export type MediaCardState = { hovered: boolean; selected: boolean; dimmed: boolean };
export const MediaCardContext = React.createContext<MediaCardState | null>(null);

/** prefers-reduced-motion: reduce 여부 */
export function useReducedMotion() {
  const [reduce, setReduce] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduce;
}
