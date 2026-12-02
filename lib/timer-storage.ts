export const STORAGE_KEY = "pomodoro-minutes";
export const DEFAULT_MINUTES = 25;

export function loadMinutes(): number {
  const raw = localStorage.getItem(STORAGE_KEY);
  const n = Number(raw);
  return raw !== null && Number.isInteger(n) && n >= 1 && n <= 60
    ? n
    : DEFAULT_MINUTES;
}

export function saveMinutes(minutes: number) {
  localStorage.setItem(STORAGE_KEY, String(minutes));
}
