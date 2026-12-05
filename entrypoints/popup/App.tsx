
import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { BookOpen, Heart, MapPin, ArrowLeft } from 'lucide-react';

import { Header } from '../../components/layout/Header';
import { BottomNavigation } from '../../components/layout/BottomNavigation';

import { PrayerHero } from '../../components/ui/PrayerHero';
import { PrayerList } from '../../features/salat/components/PrayerList';

import {
  createMockPrayers,
  createMockPreferences,
} from '../../features/salat/mock';

import type {
  NavigationTab,
  PrayerName,
  PrayerPreference,
} from '../../types';

export default function App() {
const { isDark, toggleTheme, isReady } = useTheme();

  const [activeTab, setActiveTab] =
    useState<NavigationTab>('salat');

  const [showSettings, setShowSettings] = useState(false);

  const [prayers] = useState(createMockPrayers);

  const [preferences, setPreferences] =
    useState<PrayerPreference[]>(createMockPreferences);

  const toggleReminder = (name: PrayerName) => {
    setPreferences((previous) =>
      previous.map((preference) =>
        preference.prayer === name
          ? {
              ...preference,
              reminderMode:
                preference.reminderMode === 'disabled'
                  ? 'adhan'
                  : 'disabled',
            }
          : preference,
      ),
    );
  };

  const dateLabel = new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(new Date());

    if (!isReady) {
      return null;
    }

    return (
      <div className="flex w-full flex-col gap-3 p-3">

      <Header
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenSettings={() => setShowSettings(true)}
        />

      <main className="flex flex-1 flex-col gap-4">
        {showSettings ? (
          <section className="space-y-5">
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="flex items-center gap-2 text-sm"
            >
              <ArrowLeft size={18} />
              Retour
            </button>

            <h2 className="text-xl font-semibold">
              Paramètres
            </h2>

            <div className="flex items-center justify-between">
              <span className="text-sm">Mode sombre</span>

              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label="Mode sombre"
                onClick={toggleTheme}
                className="rounded-lg bg-sage/20 px-3 py-2 text-xs"
              >
                {isDark ? 'Activé' : 'Désactivé'}
              </button>
            </div>
          </section>
        ) : (
          <>
            {activeTab === 'salat' && (
              <>
                <section className="space-y-1 text-center">
                  <h2
                    lang="ar"
                    dir="rtl"
                    className="font-quran text-2xl"
                  >
                    السلام عليكم
                  </h2>

                  <p className="text-xs capitalize text-[var(--muted)]">
                    {dateLabel}
                  </p>

                  <div
                    className="flex items-center justify-center gap-1
                               text-xs text-[var(--muted)]"
                  >
                    <MapPin size={12} />
                    Tunisie · Démo
                  </div>
                </section>

                <PrayerHero
                  prayer="fajr"
                  time="05:42"
                  countdown="08:18:42"
                />

                <PrayerList
                  prayers={prayers}
                  nextPrayer="fajr"
                  preferences={preferences}
                  onToggleReminder={toggleReminder}
                />

                <section
                  className="border-t border-[var(--border)]
                             py-3 text-center"
                >
                  <p
                    lang="ar"
                    dir="rtl"
                    className="quran-text text-xl"
                  >
                    وَأَقِمِ الصَّلَاةَ لِذِكْرِي
                  </p>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    طه · ١٤
                  </p>
                </section>
              </>
            )}

            {activeTab === 'quran' && (
              <section
                className="flex flex-1 flex-col items-center
                           justify-center gap-4 py-12 text-center"
              >
                <BookOpen
                  size={42}
                  strokeWidth={1.2}
                  className="text-sage"
                />

                <h2 lang="ar" className="font-quran text-3xl">
                  القرآن الكريم
                </h2>

                <p className="text-sm text-[var(--muted)]">
                  Un moment avec le Coran.
                </p>
              </section>
            )}

            {activeTab === 'adhkar' && (
              <section
                className="flex flex-1 flex-col items-center
                           justify-center gap-4 py-12 text-center"
              >
                <Heart
                  size={42}
                  strokeWidth={1.2}
                  className="text-sage"
                />

                <h2 lang="ar" className="font-quran text-3xl">
                  الأذكار
                </h2>

                <p className="text-sm text-[var(--muted)]">
                  Se souvenir d'Allah.
                </p>
              </section>
            )}
          </>
        )}
      </main>

      <BottomNavigation
        activeTab={activeTab}
        onChange={(tab) => {
          setActiveTab(tab);
          setShowSettings(false);
        }}
      />
    </div>
  );
}
