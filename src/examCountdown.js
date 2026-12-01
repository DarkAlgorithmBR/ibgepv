const examDayUtc = Date.UTC(2027, 0, 31);
const dayInMilliseconds = 24 * 60 * 60 * 1000;

export function getDaysUntilExam(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(now);
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const todayUtc = Date.UTC(date.year, date.month - 1, date.day);
  return Math.round((examDayUtc - todayUtc) / dayInMilliseconds);
}
