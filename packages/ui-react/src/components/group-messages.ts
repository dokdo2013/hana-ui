/* Hana UI React: 메신저 도우미(순수 함수). 메시지 묶기, 날짜 구분, 시각·날짜 서식. 화면 없이 시험한다. */

/** Date, ISO 문자열, epoch ms 어느 것이든 */
export type DateInput = Date | string | number;
/** 같은 보낸이 연속 메시지 묶음에서의 자리 */
export type MessageGroup = 'single' | 'first' | 'middle' | 'last';

export type MessengerFormatOptions = {
  /** 'ko'(기본) 또는 'en' 등 BCP 47 로캘 */
  locale?: string;
  /** 오늘·어제를 가르는 기준 시각(기본 지금) */
  now?: DateInput;
};

/** DateInput을 Date로. 읽을 수 없으면 undefined */
export function toDate(value: DateInput | null | undefined): Date | undefined {
  if (value == null || value === '') return undefined;
  const d = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

const isKo = (locale?: string) => !locale || locale.toLowerCase().startsWith('ko');
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** 두 시각이 같은 날(로컬 시간대)인가 */
export function isSameDay(a: DateInput, b: DateInput): boolean {
  const x = toDate(a);
  const y = toDate(b);
  if (!x || !y) return false;
  return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate();
}

/** a가 기준일 b보다 며칠 앞인가(달력 기준, 로컬 시간대) */
function dayDiff(a: Date, b: Date) {
  return Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / 86_400_000);
}

/** 메시지 시각: "오후 3:12" / "3:12 PM" */
export function formatMessageTime(value: DateInput, options: Pick<MessengerFormatOptions, 'locale'> = {}): string {
  const d = toDate(value);
  if (!d) return '';
  return new Intl.DateTimeFormat(isKo(options.locale) ? 'ko-KR' : options.locale, { hour: 'numeric', minute: '2-digit' }).format(d);
}

/** 날짜 구분 글: 오늘 · 어제 · 12월 15일 (월) · 2025년 11월 6일 (영어 Today · Yesterday · Mon, Dec 15 · Nov 6, 2025) */
export function formatDateDivider(value: DateInput, options: MessengerFormatOptions = {}): string {
  const d = toDate(value);
  if (!d) return '';
  const now = toDate(options.now) ?? new Date();
  const ko = isKo(options.locale);
  const diff = dayDiff(d, now);
  if (diff === 0) return ko ? '오늘' : 'Today';
  if (diff === 1) return ko ? '어제' : 'Yesterday';
  const sameYear = d.getFullYear() === now.getFullYear();
  if (ko) {
    if (!sameYear) return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
    const wd = new Intl.DateTimeFormat('ko-KR', { weekday: 'short' }).format(d);
    return `${d.getMonth() + 1}월 ${d.getDate()}일 (${wd})`;
  }
  return new Intl.DateTimeFormat(options.locale, sameYear ? { weekday: 'short', month: 'short', day: 'numeric' } : { month: 'short', day: 'numeric', year: 'numeric' }).format(d);
}

/** 대화 목록 시각: 오늘이면 "오후 3:12", 올해면 "12/15", 아니면 "2025. 11. 6." (영어 3:12 PM · Dec 15 · 11/6/2025) */
export function formatListTime(value: DateInput, options: MessengerFormatOptions = {}): string {
  const d = toDate(value);
  if (!d) return '';
  const now = toDate(options.now) ?? new Date();
  const ko = isKo(options.locale);
  if (dayDiff(d, now) === 0) return formatMessageTime(d, options);
  if (d.getFullYear() === now.getFullYear()) {
    return ko ? `${d.getMonth() + 1}/${d.getDate()}` : new Intl.DateTimeFormat(options.locale, { month: 'short', day: 'numeric' }).format(d);
  }
  return ko ? `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.` : `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}

/** 이름 해시로 고른 아바타 톤(1~8). 웹·Compose·SwiftUI가 같은 식을 쓴다: UTF-16 코드 단위마다 h = (h * 31 + c) mod 2^32 */
export function avatarTone(name: string): number {
  let h = 0;
  const t = name.trim();
  for (let i = 0; i < t.length; i++) h = (Math.imul(h, 31) + t.charCodeAt(i)) >>> 0;
  return (h % 8) + 1;
}

export type GroupMessagesOptions<T> = {
  /** 같은 보낸이라도 이만큼(분) 넘게 벌어지면 새 묶음(기본 5) */
  gapMinutes?: number;
  /** 보낸이(기본 item.sender ?? item.role) */
  getSender?: (item: T) => string | undefined;
  /** 보낸 시각(기본 item.time ?? item.createdAt) */
  getTime?: (item: T) => DateInput | undefined;
  /** key(기본 item.id ?? 순번) */
  getKey?: (item: T, index: number) => string | number;
  /** 묶지 않는 항목(기본 role === 'system') */
  isStandalone?: (item: T) => boolean;
};

export type GroupedDate = { type: 'date'; key: string; date: Date };
export type GroupedMessage<T> = {
  type: 'message';
  key: string | number;
  item: T;
  group: MessageGroup;
  /** 묶음 마지막(single·last)이면 true. 시각을 여기에만 둔다 */
  isGroupEnd: boolean;
};
export type GroupedEntry<T> = GroupedDate | GroupedMessage<T>;

type Loose = { id?: string | number; sender?: string; role?: string; time?: DateInput; createdAt?: DateInput };

const pad = (n: number) => String(n).padStart(2, '0');
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/**
 * 메시지를 묶는다: 같은 보낸이·gapMinutes 안이면 한 묶음(first·middle·last, 하나면 single).
 * 날짜(로컬 시간대)가 바뀌면 그 앞에 { type: 'date' } 항목을 넣는다. 입력 순서를 그대로 둔다.
 */
export function groupMessages<T>(items: readonly T[], options: GroupMessagesOptions<T> = {}): GroupedEntry<T>[] {
  const gapMs = (options.gapMinutes ?? 5) * 60_000;
  const sender = options.getSender ?? ((m: T) => (m as Loose).sender ?? (m as Loose).role);
  const time = options.getTime ?? ((m: T) => (m as Loose).time ?? (m as Loose).createdAt);
  const keyOf = options.getKey ?? ((m: T, i: number) => (m as Loose).id ?? i);
  const standalone = options.isStandalone ?? ((m: T) => (m as Loose).role === 'system');

  const out: GroupedEntry<T>[] = [];
  /** 지금 묶음에 든 message 항목의 out 안 위치 */
  let run: number[] = [];
  let prev: { sender?: string; at?: Date; alone: boolean } | undefined;
  let lastDay: string | undefined;

  const close = () => {
    run.forEach((idx, i) => {
      const e = out[idx] as GroupedMessage<T>;
      e.group = run.length === 1 ? 'single' : i === 0 ? 'first' : i === run.length - 1 ? 'last' : 'middle';
      e.isGroupEnd = i === run.length - 1;
    });
    run = [];
  };

  items.forEach((item, index) => {
    const at = toDate(time(item));
    const who = sender(item);
    const alone = standalone(item);
    let newDay = false;
    if (at) {
      const k = dayKey(at);
      if (k !== lastDay) {
        newDay = true;
        lastDay = k;
      }
    }
    const continues =
      !!prev && !newDay && !alone && !prev.alone && who !== undefined && who === prev.sender &&
      (!at || !prev.at || (at.getTime() - prev.at.getTime() >= 0 && at.getTime() - prev.at.getTime() <= gapMs));
    if (!continues) close();
    if (newDay && at) out.push({ type: 'date', key: `date-${dayKey(at)}`, date: startOfDay(at) });
    out.push({ type: 'message', key: keyOf(item, index), item, group: 'single', isGroupEnd: true });
    run.push(out.length - 1);
    prev = { sender: who, at: at ?? prev?.at, alone };
  });
  close();
  return out;
}
