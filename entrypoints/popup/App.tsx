
import { useState } from 'react';

import { Header } from
  '../../components/layout/Header';

import { BottomNavigation } from
  '../../components/layout/BottomNavigation';

import { SalatView } from
  '../../features/salat/SalatView';

import { AdhkarView } from
  '../../features/adhkar/AdhkarView';

import { SettingsView } from
  '../../features/settings/SettingsView';

import { useTheme } from
  '../../hooks/useTheme';

import { useLocation } from
  '../../hooks/useLocation';

import { usePrayerPreferences } from
  '../../hooks/usePrayerPreferences';

import { useCalculationSettings } from
  '../../hooks/useCalculationSettings';

import { useAudioSettings } from
  '../../hooks/useAudioSettings';

import type {
  NavigationTab,
  LocationProps,
} from '../../types';

export default function App() {

  // ==================== Theme ====================

  const {
    isDark,
    toggleTheme,
    isReady,
  } = useTheme();

  // ==================== Location ====================

  const {
    location,
    error,
    isReady: isLocationReady,
    isLoading,
    detectLocation,
    selectCity,
    isResolvingCity,
    cityError,
  } = useLocation();

  // ==================== Prayer preferences ====================

  const prayerPreferencesState =
    usePrayerPreferences();

  const {
    preferences,
    toggleReminder,
    isReady: isPreferencesReady,
  } = prayerPreferencesState;

  // ==================== Calculation settings ====================

  const calculationState =
    useCalculationSettings();

  // ==================== Audio settings ====================

  const audioState =
    useAudioSettings();

  // ==================== Navigation ====================

  const [activeTab, setActiveTab] =
    useState<NavigationTab>('salat');

  const [showSettings, setShowSettings] =
    useState(false);

  // ==================== Location detection ====================

  const handleDetectLocation = async () => {
    const identifyCity = window.confirm(
      'Autorisez-vous Sakina à transmettre vos coordonnées ' +
      'et votre adresse IP à BigDataCloud pour identifier votre ville ?',
    );

    await detectLocation(identifyCity);
  };

  const locationState: LocationProps = {
    location,
    error,
    isLoading,

    onDetect: handleDetectLocation,
    onSelectCity: selectCity,

    isResolvingCity,
    cityError,
  };

  // ==================== Navigation handler ====================

  const handleTabChange = (
    tab: NavigationTab,
  ) => {
    setActiveTab(tab);
    setShowSettings(false);
  };

  // ==================== Initialization ====================

  if (
    !isReady ||
    !isLocationReady ||
    !isPreferencesReady ||
    !calculationState.isReady
  ) {
    return null;
  }

  // ==================== Render ====================

  const isSalatPage =
  !showSettings && activeTab === 'salat';

  return (
    <div
      className={`
        flex w-full flex-col
        ${isSalatPage ? 'gap-2 p-3' : 'gap-3 p-3'}
      `}
    >

      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenSettings={() =>
          setShowSettings(true)
        }
      />

      <main
          className={`
            flex min-h-0 flex-1 flex-col
            ${isSalatPage ? 'gap-2' : 'gap-4'}
          `}
        >

        {showSettings ? (
          <SettingsView
            isDark={isDark}
            onToggleTheme={toggleTheme}
            locationState={locationState}
            calculationState={calculationState}
            prayerPreferencesState={
              prayerPreferencesState
            }
            audioState={audioState}
            onBack={() =>
              setShowSettings(false)
            }
          />
        ) : (
          <>
            {activeTab === 'salat' && (
              <SalatView
                locationState={locationState}
                calculationPreferences={
                  calculationState.preferences
                }
                preferences={preferences}
                audioState={audioState}
                onToggleReminder={toggleReminder}
              />
            )}
            {activeTab === 'adhkar' && (
              <AdhkarView />
            )}
          </>
        )}

      </main>

      <BottomNavigation
        activeTab={activeTab}
        onChange={handleTabChange}
      />

    </div>
  );
}
