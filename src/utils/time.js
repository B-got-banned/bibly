// 24h <-> 12h helpers for the time picker.
export function to12h(hour24) {
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return { hour, period };
}

export function to24h(hour12, period) {
  const h = hour12 % 12;
  return period === 'PM' ? h + 12 : h;
}

const pad = (n) => String(n).padStart(2, '0');

// formatTime(7, 30) -> "07:30 AM"
export function formatTime(hour24, minute) {
  const { hour, period } = to12h(hour24);
  return `${pad(hour)}:${pad(minute)} ${period}`;
}
