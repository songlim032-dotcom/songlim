import { closedDates, format, hours, lunchBreak, opens } from '../data/schedule';

function seoulNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date()).map(({ type, value }) => [type, value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

function dayOf(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
function nextDate(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}
// hours는 월요일부터, getUTCDay는 일요일이 0
const hoursOn = (date: string) => hours[(dayOf(date) + 6) % 7];
const isOpenDay = (date: string) => hoursOn(date).closes !== null && !closedDates[date];
const clock = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return `${h < 12 ? '오전' : '오후'} ${h > 12 ? h - 12 : h}시${m ? ` ${m}분` : ''}`;
};

function nextOpening(today: string) {
  let date = nextDate(today);
  for (let i = 0; i < 30 && !isOpenDay(date); i++) date = nextDate(date);
  const label = date === nextDate(today) ? `내일 ${format(date)}` : format(date);
  return `${label} ${clock(opens)}에 진료합니다`;
}

export function todayStatus() {
  const { date, time } = seoulNow();
  const { day, closes } = hoursOn(date);
  if (closedDates[date]) return `오늘은 ${closedDates[date]}. ${nextOpening(date)}.`;
  if (closes === null) return `오늘(${day})은 쉽니다. ${nextOpening(date)}.`;
  if (time < opens) return `오늘(${day})은 ${clock(opens)}부터 ${clock(closes)}까지 진료합니다.`;
  if (time >= closes) return `오늘 진료는 끝났습니다. ${nextOpening(date)}.`;
  if (closes > lunchBreak.end && time >= lunchBreak.start && time < lunchBreak.end) {
    return `지금은 점심시간입니다. ${clock(lunchBreak.end)}에 다시 진료합니다.`;
  }
  return `지금 진료 중입니다. 오늘은 ${clock(closes)}까지 진료합니다.`;
}

export function showNotices() {
  const { date } = seoulNow();
  let shown = 0;
  document.querySelectorAll<HTMLElement>('.notice[data-from]').forEach((notice) => {
    const active = notice.dataset.from! <= date && date <= notice.dataset.to!;
    notice.hidden = !active;
    if (active) shown++;
  });
  const box = document.querySelector<HTMLElement>('[data-notices]');
  if (box) box.hidden = shown === 0;
}

export function markToday() {
  const { date } = seoulNow();
  const { day } = hoursOn(date);
  const status = todayStatus();
  document.querySelectorAll<HTMLTableRowElement>('[data-day]').forEach((row) => {
    if (row.dataset.day !== day) return;
    row.setAttribute('aria-current', 'date');
    row.querySelector<HTMLElement>('.today-label')!.hidden = false;
  });
  document.querySelectorAll('[data-today-status]').forEach((el) => { el.textContent = status; });
}
