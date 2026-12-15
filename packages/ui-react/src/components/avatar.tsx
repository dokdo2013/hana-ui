/* Hana UI React: AvatarProps, Avatar */
import * as React from 'react';
import { Avatar as BAvatar } from '@base-ui/react/avatar';
import { cx } from '../internal';
import { avatarTone } from './group-messages';

/* ── Avatar ── */
export type AvatarProps = {
  src?: string;
  /** 이름. 이미지가 없거나 실패하면 머리글자를 보인다. 없으면 장식(aria-hidden) */
  name?: string;
  /** xs 24, sm 32, md 40, lg 56px 또는 숫자(px) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | number;
  shape?: 'circle' | 'square';
  /** 머리글자 대신 그릴 내용(로고·아이콘) */
  fallback?: React.ReactNode;
  /** 머리글자 배경 톤. auto(기본): 이름 해시로 1~8 중 하나(--color-avatar-N-bg/-fg), neutral: 회색, 숫자: 그 톤 */
  tone?: 'auto' | 'neutral' | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLSpanElement>;
};

/** 한글·한자·가나는 첫 글자, 로마자는 낱말 머리글자 두 개 */
function initials(name: string) {
  const t = name.trim();
  if (!t) return '';
  if (/^[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(t)) return Array.from(t)[0];
  const words = t.split(/\s+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((w) => Array.from(w)[0])
    .join('')
    .toUpperCase();
}

export function Avatar({ src, name, size = 'md', shape = 'circle', fallback, tone = 'auto', className, style, ref }: AvatarProps) {
  const px = typeof size === 'number' ? size : undefined;
  const decorative = !name;
  // 머리글자일 때만 색을 입힌다. 로고·아이콘(fallback)은 회색 바탕 그대로
  const toneValue = typeof tone === 'number' ? tone : tone === 'auto' && name?.trim() && fallback == null ? avatarTone(name) : undefined;
  return (
    <BAvatar.Root
      ref={ref}
      className={cx('h-avatar', className)}
      data-size={px === undefined ? size : 'custom'}
      data-shape={shape}
      data-tone={toneValue}
      role={decorative ? undefined : 'img'}
      aria-label={name || undefined}
      aria-hidden={decorative ? true : undefined}
      style={px === undefined ? style : ({ '--h-avatar-size': `${px}px`, ...style } as React.CSSProperties)}
    >
      {src && <BAvatar.Image src={src} alt="" />}
      <BAvatar.Fallback>{fallback ?? (name ? initials(name) : null)}</BAvatar.Fallback>
    </BAvatar.Root>
  );
}
