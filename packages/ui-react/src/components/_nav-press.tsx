/* 이동·틀 부품 안 도우미: 링크·버튼·div로 그리는 누를 수 있는 겉(Card, ListRow). export 안 됨 */
import * as React from 'react';

/** href 편의를 render 요소로 바꾼다 */
export function linkRender(render: React.ReactElement | undefined, href: string | undefined) {
  return render ?? (href !== undefined ? <a href={href} /> : undefined);
}

/** onClick만 있고 링크가 아닐 때 div를 버튼처럼(안에 다른 버튼이 들어갈 수 있게) */
export function pressableDivProps(onClick: React.MouseEventHandler<HTMLElement> | undefined) {
  if (!onClick) return {};
  return {
    role: 'button',
    tabIndex: 0,
    onKeyDown(e: React.KeyboardEvent<HTMLElement>) {
      if (e.target !== e.currentTarget) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        (e.currentTarget as HTMLElement).click();
      }
    },
  };
}
