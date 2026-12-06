
export function formatCountdown(
  target: Date,
  now: Date = new Date(),
): string {
  const totalSeconds = Math.max(
    0,
    Math.ceil(
      (target.getTime() - now.getTime()) / 1000,
    ),
  );

  const hours = Math.floor(
    totalSeconds / 3600,
  );

  const minutes = Math.floor(
    (totalSeconds % 3600) / 60,
  );

  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((value) =>
      String(value).padStart(2, '0'),
    )
    .join(':');
}
