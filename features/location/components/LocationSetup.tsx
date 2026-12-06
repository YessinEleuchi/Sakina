
import { useState } from 'react';

import {
  LoaderCircle,
  LocateFixed,
  Search,
  WifiOff,
} from 'lucide-react';

import { CitySelector } from './CitySelector';

import type {
  City,
  LocationSetupProps,
} from '../../../types';

export function LocationSetup({
  isLoading,
  error,
  onDetect,
  onSelectCity,
}: LocationSetupProps) {
  const [showCitySelector, setShowCitySelector] =
    useState(false);

  const handleSelectCity = async (city: City) => {
    await onSelectCity(city);

    setShowCitySelector(false);
  };

  if (showCitySelector) {
    return (
      <CitySelector
        onSelect={handleSelectCity}
        onCancel={() => setShowCitySelector(false)}
      />
    );
  }

  return (
    <section
      className="flex flex-col items-center gap-4
                 rounded-2xl bg-sage/10 px-5 py-8 text-center"
    >
      <div
        className="flex h-16 w-16 items-center
                   justify-center rounded-full bg-sage/20"
      >
        {isLoading ? (
          <LoaderCircle
            size={30}
            className="animate-spin"
          />
        ) : (
          <LocateFixed
            size={30}
            strokeWidth={1.5}
          />
        )}
      </div>

      <h2 className="text-lg font-semibold">
        Votre localisation
      </h2>

      <p className="text-sm leading-relaxed text-[var(--muted)]">
        Configurez votre localisation pour obtenir
        les horaires de prière adaptés à votre position.
      </p>

      {/* Automatic location */}

      <button
        type="button"
        onClick={onDetect}
        disabled={isLoading}
        className="flex w-full items-center justify-center
                   gap-2 rounded-xl bg-forest px-4 py-3
                   text-sm font-medium text-ivory
                   hover:bg-forest/90 disabled:opacity-50"
      >
        {isLoading ? (
          <LoaderCircle
            size={16}
            className="animate-spin"
          />
        ) : (
          <LocateFixed size={16} />
        )}

        {isLoading
          ? 'Localisation en cours...'
          : 'Détecter ma localisation'}
      </button>

      {/* Separator */}

      <div className="flex w-full items-center gap-3">
        <div className="h-px flex-1 bg-[var(--border)]" />

        <span className="text-xs text-[var(--muted)]">
          ou
        </span>

        <div className="h-px flex-1 bg-[var(--border)]" />
      </div>

      {/* City selection */}

      <button
        type="button"
        disabled={isLoading}
        onClick={() => setShowCitySelector(true)}
        className="flex w-full items-center justify-center
                   gap-2 rounded-xl border border-sage/50
                   px-4 py-3 text-sm font-medium
                   transition-colors hover:bg-sage/15
                   disabled:opacity-50"
      >
        <Search size={16} />

        Choisir ma ville
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}

      {/* Offline information */}

      <div className="space-y-2">
        <p className="text-[11px] text-[var(--muted)]">
          Votre position est enregistrée localement
          par Sakina.
        </p>

        <div
          className="flex items-center justify-center
                     gap-2 text-[11px] text-[var(--muted)]"
        >
          <WifiOff size={14} />

          Horaires disponibles hors ligne
          après configuration.
        </div>
      </div>
    </section>
  );
}
