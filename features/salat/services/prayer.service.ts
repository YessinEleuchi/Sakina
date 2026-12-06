
import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
  HighLatitudeRule,
} from 'adhan';

import {
  PRAYER_NAMES,
  DEFAULT_PRAYER_SETTINGS,
} from '../../../constants';

import type {
  Prayer,
  UserLocation,
  DailyPrayerSchedule,
  PrayerCalculationSettings,
  PrayerCalculationMethod,
} from '../../../types';

const CALCULATION_METHODS = {
  'muslim-world-league': CalculationMethod.MuslimWorldLeague,
  egyptian: CalculationMethod.Egyptian,
  karachi: CalculationMethod.Karachi,
  'umm-al-qura': CalculationMethod.UmmAlQura,
  'north-america': CalculationMethod.NorthAmerica,
  dubai: CalculationMethod.Dubai,
  kuwait: CalculationMethod.Kuwait,
  qatar: CalculationMethod.Qatar,
  singapore: CalculationMethod.Singapore,
  turkey: CalculationMethod.Turkey,
} satisfies Record<
  PrayerCalculationMethod,
  () => ReturnType<typeof CalculationMethod.MuslimWorldLeague>
>;


export function getLocalDateKey(
  date: Date,
  timezone: string,
): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return [
    getPart('year'),
    getPart('month'),
    getPart('day'),
  ].join('-');
}

function getCalculationDate(
  dateKey: string,
  dayOffset = 0,
): Date {
  const [year, month, day] =
    dateKey.split('-').map(Number);

  if (
    year === undefined ||
    month === undefined ||
    day === undefined ||
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    throw new Error(
      `Invalid calculation date: ${dateKey}`,
    );
  }

  return new Date(
    year,
    month - 1,
    day + dayOffset,
    12,
  );
}

function createCalculationParameters(
  coordinates: Coordinates,
  settings: PrayerCalculationSettings,
) {
  const parameters =
    CALCULATION_METHODS[settings.method]();

  parameters.madhab =
    settings.madhab === 'hanafi'
      ? Madhab.Hanafi
      : Madhab.Shafi;

  parameters.highLatitudeRule =
    HighLatitudeRule.recommended(coordinates);

  parameters.adjustments = {
    ...parameters.adjustments,
    ...settings.adjustments,
  };

  return parameters;
}

export function calculatePrayerSchedule(
  location: UserLocation,
  date: Date = new Date(),
  settings: PrayerCalculationSettings =
    DEFAULT_PRAYER_SETTINGS,
  dayOffset = 0,
): DailyPrayerSchedule {
  const coordinates = new Coordinates(
    location.latitude,
    location.longitude,
  );

  const parameters = createCalculationParameters(
    coordinates,
    settings,
  );

  const dateKey = getLocalDateKey(
    date,
    location.timezone,
  );

  const calculationDate = getCalculationDate(
    dateKey,
    dayOffset,
  );

  const times = new PrayerTimes(
    coordinates,
    calculationDate,
    parameters,
  );

  const prayers: Prayer[] = PRAYER_NAMES.map(
    (name) => ({
      name,
      time: times[name],
    }),
  );

  const hasInvalidTime = prayers.some(
    (prayer) =>
      !Number.isFinite(prayer.time.getTime()),
  );

  if (hasInvalidTime) {
    throw new Error(
      'Impossible de calculer les horaires pour cette position.',
    );
  }

  const year = calculationDate.getFullYear();

  const month = String(
    calculationDate.getMonth() + 1,
  ).padStart(2, '0');

  const day = String(
    calculationDate.getDate(),
  ).padStart(2, '0');

  return {
    date: `${year}-${month}-${day}`,
    prayers,
  };
}

export function findNextPrayer(
  prayers: Prayer[],
  now: Date = new Date(),
): Prayer | null {
  return prayers
    .filter(
      (prayer) =>
        prayer.time.getTime() > now.getTime(),
    )
    .sort(
      (a, b) =>
        a.time.getTime() - b.time.getTime(),
    )[0] ?? null;
}
