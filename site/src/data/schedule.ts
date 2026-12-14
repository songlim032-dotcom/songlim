// 진료시간·공휴일·공지. 브라우저 스크립트도 이 파일을 불러 쓰므로 import.meta.env를 쓰지 않는다.
import data from '../../notices.json';

const fullDay = { label: '오전 9시 – 오후 6시', closes: '18:00' };
const shortDay = { label: '오전 9시 – 오후 1시', closes: '13:00' };
export const opens = '09:00';
export const lunchBreak = { start: '13:00', end: '14:00' };

export const hours = [
  { day: '월', schemaDay: 'Monday', ...fullDay },
  { day: '화', schemaDay: 'Tuesday', ...fullDay },
  { day: '수', schemaDay: 'Wednesday', ...shortDay },
  { day: '목', schemaDay: 'Thursday', ...fullDay },
  { day: '금', schemaDay: 'Friday', ...fullDay },
  { day: '토', schemaDay: 'Saturday', ...shortDay },
  { day: '일', schemaDay: 'Sunday', label: '휴진', closes: null },
];
export const hoursSummary = `월·화·목·금 ${fullDay.label}, 수·토 ${shortDay.label} · 일·공휴일 휴진`;
export const lunch = '점심시간 오후 1시 – 2시';

// 공지와 공휴일은 site/notices.json에서 고친다(파일 안 "_안내" 참고).
type Holiday = { name: string; dates: string[]; major?: boolean };
type ManualNotice = { title: string; body?: string; from: string; to: string; closed?: string[]; open?: string[]; top?: boolean };
export const holidays: Holiday[] = data.holidays;
export const notices: ManualNotice[] = data.notices;

/** 빌드 때 notices.json을 검사한다. 틀리면 빌드가 멈춰 이전 사이트가 그대로 남는다. */
export function checkNoticesFile() {
  const isDate = (value: unknown) =>
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
  const errors: string[] = [];
  notices.forEach((notice, i) => {
    const where = `notices ${i + 1}번째 공지`;
    if (typeof notice.title !== 'string' || !notice.title.trim()) errors.push(`${where}: title(제목)이 없습니다`);
    if (notice.body !== undefined && typeof notice.body !== 'string') errors.push(`${where}: body는 글자여야 합니다`);
    if (!isDate(notice.from)) errors.push(`${where}: from 날짜를 2026-12-24 형식으로 써 주세요 (지금: ${notice.from})`);
    if (!isDate(notice.to)) errors.push(`${where}: to 날짜를 2026-12-24 형식으로 써 주세요 (지금: ${notice.to})`);
    if (isDate(notice.from) && isDate(notice.to) && notice.from > notice.to) errors.push(`${where}: from이 to보다 늦습니다`);
    if (notice.top !== undefined && typeof notice.top !== 'boolean') errors.push(`${where}: top은 true 또는 false로 써 주세요`);
    (notice.open ?? []).forEach((date) => {
      if (!isDate(date)) errors.push(`${where}: open 날짜를 2026-12-24 형식으로 써 주세요 (지금: ${date})`);
    });
    (notice.closed ?? []).forEach((date) => {
      if (!isDate(date)) errors.push(`${where}: closed 날짜를 2026-12-24 형식으로 써 주세요 (지금: ${date})`);
    });
  });
  holidays.forEach((holiday, i) => {
    const where = `holidays ${i + 1}번째(${holiday.name ?? '이름 없음'})`;
    if (typeof holiday.name !== 'string' || !holiday.name.trim()) errors.push(`${where}: name이 없습니다`);
    if (!Array.isArray(holiday.dates) || holiday.dates.length === 0) errors.push(`${where}: dates가 비었습니다`);
    else holiday.dates.forEach((date) => {
      if (!isDate(date)) errors.push(`${where}: 날짜를 2027-01-01 형식으로 써 주세요 (지금: ${date})`);
    });
  });
  if (errors.length) throw new Error(`site/notices.json을 고쳐 주세요:\n- ${errors.join('\n- ')}`);
}

export type Notice = { title: string; body?: string; from: string; to: string; top?: boolean };

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
function parse(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}
export function format(date: string) {
  const day = parse(date);
  return `${day.getUTCMonth() + 1}월 ${day.getUTCDate()}일(${weekdays[day.getUTCDay()]})`;
}
function shift(date: string, days: number) {
  const day = parse(date);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

/** 쉬는 날(공휴일 + 공지의 휴진일) → '오늘은 …' 뒤에 붙일 말 */
const hasBatchim = (word: string) => (word.charCodeAt(word.length - 1) - 0xac00) % 28 !== 0;
export const closedDates: Record<string, string> = {};
for (const { name, dates } of holidays) {
  for (const date of dates) closedDates[date] = `${name}${hasBatchim(name) ? '이라' : '라'} 쉽니다`;
}
for (const { closed = [] } of notices) for (const date of closed) closedDates[date] ??= '휴진합니다';
// 공휴일이라도 진료하는 날(공지의 open)은 쉬는 날에서 뺀다.
const openDates = new Set(notices.flatMap(({ open = [] }) => open));
for (const date of openDates) delete closedDates[date];

// 직접 쓴 공지의 휴진 기간(첫 휴진일~마지막 휴진일) 안에 든 공휴일은 따로 알리지 않는다.
const noticedRanges = notices
  .filter(({ closed = [] }) => closed.length > 0)
  .map(({ closed = [] }) => [...closed].sort())
  .map((dates) => [dates[0], dates[dates.length - 1]]);
const covered = (date: string) => noticedRanges.some(([first, last]) => first <= date && date <= last);

/** 직접 쓴 공지 + 공휴일 자동 공지(직접 쓴 공지가 이미 휴진으로 알린 공휴일은 뺀다). 일요일만 걸친 공휴일은 원래 쉬는 날이라 알리지 않는다. */
export const allNotices: Notice[] = [
  ...notices,
  ...holidays
    .filter(({ dates }) => !dates.every(covered))
    .map(({ name, dates, major }) => ({ name, dates: dates.filter((date) => parse(date).getUTCDay() !== 0 && !openDates.has(date)), major }))
    .filter(({ dates }) => dates.length > 0)
    .map(({ name, dates, major }) => {
      const first = dates[0];
      const last = dates[dates.length - 1];
      const when = dates.length === 1 ? format(first) : `${format(first)}부터 ${format(last)}까지`;
      return {
        title: `${name}에는 쉽니다`,
        body: `${when} 휴진합니다.`,
        from: shift(first, major ? -10 : -7),
        to: last,
      };
    }),
].sort((a, b) => a.from.localeCompare(b.from));
