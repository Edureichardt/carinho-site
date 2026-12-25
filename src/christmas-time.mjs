// Evento único: 25/12/2026, no fuso de Brasília (UTC−03:00).
export const CHRISTMAS_START = Date.parse('2026-12-25T00:00:00-03:00');
export const CHRISTMAS_END = Date.parse('2026-12-26T00:00:00-03:00');
export function isChristmasActive(now = Date.now()) {
  return now >= CHRISTMAS_START && now < CHRISTMAS_END;
}
export function christmasRemaining(now = Date.now()) {
  const s = Math.max(0, Math.ceil((CHRISTMAS_END - now) / 1000));
  return { hours: Math.floor(s / 3600), minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
}
