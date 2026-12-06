
import { useState } from 'react';

import {
  MapPin,
  LoaderCircle,
  LocateFixed,
  Search,
  ChevronRight,
  WifiOff,
} from 'lucide-react';

import { CitySelector } from './CitySelector';

import { formatLocation } from '../utils/formatLocation';

import type {
  City,
  LocationProps,
} from '../../../types';

export function LocationSettings({
  location,
  isLoading,
  error,
  onDetect,
  onSelectCity,
  isResolvingCity,
  cityError,
}: LocationProps) {
  const [showCitySelector, setShowCitySelector] =
    useState(false);

  const isBusy = isLoading || isResolvingCity;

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
    <section className="space-y-3 border-t border-[var(--border)] pt-4">

      <h3 className="text-sm font-semibold">
        Localisation
      </h3>

      {/* Current location */}

      <div className="space-y-3 rounded-xl bg-sage/10 p-3">
        {location ? (
          <div className="flex items-start gap-3">
            <div
              className="flex size-10 shrink-0 items-center
                         justify-center rounded-xl bg-sage/15"
            >
              <MapPin size={20} strokeWidth={1.5} />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-sm font-medium">
                {formatLocation(location)}
              </p>

              {location.city && (
                <p className="text-xs text-[var(--muted)]">
                  {location.timezone}
                </p>
              )}

              {location.accuracy !== null && (
                <p className="text-[11px] text-[var(--muted)]">
                  Précision : {Math.round(location.accuracy)} m
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-xs text-[var(--muted)]">
            Aucune localisation configurée.
          </p>
        )}

        <div className="h-px bg-[var(--border)]" />

        {/* City search */}

        <button
          type="button"
          disabled={isBusy}
          onClick={() => setShowCitySelector(true)}
          className="flex w-full items-center gap-3
                     rounded-lg px-2 py-2.5 text-left
                     transition-colors hover:bg-sage/15
                     disabled:opacity-50"
        >
          <Search size={17} strokeWidth={1.5} />

          <span className="flex-1 text-sm">
            {location
              ? 'Changer de ville'
              : 'Choisir ma ville'}
          </span>

          <ChevronRight
            size={16}
            className="text-[var(--muted)]"
          />
        </button>

        {/* Automatic location */}

        <button
          type="button"
          onClick={onDetect}
          disabled={isBusy}
          className="flex w-full items-center gap-3
                     rounded-lg px-2 py-2.5 text-left
                     transition-colors hover:bg-sage/15
                     disabled:opacity-50"
        >
          {isBusy ? (
            <LoaderCircle
              size={17}
              className="animate-spin"
            />
          ) : (
            <LocateFixed
              size={17}
              strokeWidth={1.5}
            />
          )}

          <span className="flex-1 text-sm">
            {isLoading
              ? 'Localisation en cours...'
              : isResolvingCity
                ? 'Identification en cours...'
                : location
                  ? 'Actualiser ma localisation'
                  : 'Détecter ma localisation'}
          </span>
        </button>
      </div>

      {/* Errors */}

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}

      {cityError && (
        <p role="status" className="text-xs text-[var(--muted)]">
          {cityError}
        </p>
      )}

      {/* Privacy information */}

      <div className="space-y-2">
        <p className="text-[11px] leading-relaxed text-[var(--muted)]">
          Votre localisation est enregistrée sur votre appareil.
          Les horaires de prière sont calculés localement.
        </p>

        <div
          className="flex items-center gap-2
                     text-[11px] text-[var(--muted)]"
        >
          <WifiOff size={14} />

          Disponible hors ligne après configuration.
        </div>
      </div>
    </section>
  );
}
