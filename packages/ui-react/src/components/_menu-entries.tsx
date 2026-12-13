/* Hana UI React: Menu·ContextMenu 프리셋이 items 배열을 그리는 도우미. export에서 빠진다. */
import { Menu, type MenuEntry } from './menu';

export function renderMenuEntries(items: MenuEntry[]) {
  return items.map((it, i) =>
    it === 'separator' ? (
      <Menu.Separator key={`sep-${i}`} />
    ) : it.href ? (
      <Menu.LinkItem key={it.key ?? i} href={it.href} leading={it.leading} trailing={it.trailing} shortcut={it.shortcut}>
        {it.label}
      </Menu.LinkItem>
    ) : (
      <Menu.Item
        key={it.key ?? i}
        leading={it.leading}
        trailing={it.trailing}
        shortcut={it.shortcut}
        tone={it.tone}
        disabled={it.disabled}
        onSelect={it.onSelect}
      >
        {it.label}
      </Menu.Item>
    ),
  );
}
