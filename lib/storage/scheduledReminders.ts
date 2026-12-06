
import { storage } from 'wxt/utils/storage';

import type {
  ScheduledReminder,
} from '../../types';

export const scheduledRemindersStorage =
  storage.defineItem<ScheduledReminder[]>(
    'local:scheduledReminders',
    {
      fallback: [],
    },
  );
