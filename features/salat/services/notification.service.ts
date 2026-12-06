
import { browser } from 'wxt/browser';

import { PRAYER_DETAILS } from '../../../constants';

import type { ScheduledReminder } from '../../../types';

interface NotificationContent {
  title: string;
  message: string;
}

// ==================== Notification content ====================

export function buildNotificationContent(
  reminder: ScheduledReminder,
): NotificationContent {
  const prayer = PRAYER_DETAILS[reminder.prayer];

  const title = 'Sakina · سكينة';

  if (reminder.kind === 'before-prayer') {
    const remainingMinutes = Math.max(
      1,
      Math.ceil(
        (reminder.prayerTime - Date.now()) / 60000,
      ),
    );

    return {
      title,

      message:
        `La prière de ${prayer.label} est dans ` +
        `${remainingMinutes} min.`,
    };
  }

  return {
    title,

    message:
      `Il est l’heure de la prière de ${prayer.label}.`,
  };
}

// ==================== Show notification ====================

export async function showPrayerNotification(
  reminder: ScheduledReminder,
): Promise<void> {
  if (
    typeof browser.notifications?.create !== 'function'
  ) {
    throw new Error(
      'Les notifications ne sont pas disponibles.',
    );
  }

  const content =
    buildNotificationContent(reminder);

  await browser.notifications.create(
    reminder.id,
    {
      type: 'basic',

      iconUrl: browser.runtime.getURL(
        '/icon/128.png',
      ),

      title: content.title,

      message: content.message,
    },
  );
}

// ==================== Clear notification ====================

export async function clearPrayerNotification(
  reminderId: string,
): Promise<boolean> {
  if (
    typeof browser.notifications?.clear !== 'function'
  ) {
    return false;
  }

  return browser.notifications.clear(reminderId);
}
