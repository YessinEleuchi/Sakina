export function formatTime(
  date: Date,
  timezone: string,
  locale = 'fr-FR',
): string {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: timezone,
  }).format(date);
}