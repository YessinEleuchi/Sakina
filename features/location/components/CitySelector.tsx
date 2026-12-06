
import { useRef, useState } from 'react';

import {
  ArrowLeft,
  Search,
  MapPin,
  MapPinOff,
  LoaderCircle,
  ChevronRight,
  WifiOff,
  X,
} from 'lucide-react';

import { useCitySearch } from '../../../hooks/useCitySearch';

import { CITY_SEARCH_CONFIG } from '../../../constants';

import type {
  City,
  CitySelectorProps,
} from '../../../types';

export function CitySelector({
  onSelect,
  onCancel,
}: CitySelectorProps) {
  const {
    query,
    setQuery,
    cities,
    isLoading,
    isEmpty,
    error,
    reset,
  } = useCitySearch();

  const [selectedCityId, setSelectedCityId] =
    useState<number | null>(null);

  const [selectionError, setSelectionError] =
    useState<string | null>(null);

  const busy = useRef(false);

  const isSaving = selectedCityId !== null;

  const handleSelect = async (city: City) => {
    if (busy.current) return;

    busy.current = true;

    setSelectedCityId(city.id);
    setSelectionError(null);

    try {
      await onSelect(city);
    } catch {
      setSelectionError(
        'Impossible d’enregistrer cette ville.',
      );
    } finally {
      busy.current = false;
      setSelectedCityId(null);
    }
  };

  return (
    <section className="space-y-4">

      {/* Back button */}

      <button
        type="button"
        onClick={onCancel}
        disabled={isSaving}
        className="flex items-center gap-2 text-sm
                   disabled:opacity-50"
      >
        <ArrowLeft size={18} />
        Retour
      </button>

      {/* Header */}

      <div className="space-y-2 text-center">
        <div
          className="mx-auto flex size-14 items-center
                     justify-center rounded-full bg-sage/15"
        >
          <MapPin
            size={26}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <h2 className="text-lg font-semibold">
          Choisir ma ville
        </h2>

        <p className="text-xs text-[var(--muted)]">
          Des horaires de prière adaptés à votre
          localisation.
        </p>
      </div>

      {/* Search input */}

      <div className="relative">
        <Search
          size={17}
          className="absolute left-3 top-1/2
                     -translate-y-1/2 text-[var(--muted)]"
          aria-hidden="true"
        />

        <input
          type="search"
          value={query}
          disabled={isSaving}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectionError(null);
          }}
          placeholder="Rechercher une ville..."
          aria-label="Rechercher une ville"
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-xl border
                     border-[var(--border)]
                     bg-[var(--surface)] py-3 pl-10 pr-10
                     text-sm outline-none
                     focus:border-sage
                     disabled:opacity-50
                     [&::-webkit-search-cancel-button]:hidden"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              reset();
              setSelectionError(null);
            }}
            disabled={isSaving}
            aria-label="Effacer la recherche"
            className="absolute right-3 top-1/2
                       -translate-y-1/2
                       text-[var(--muted)]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Search status */}

      <div
        aria-live="polite"
        aria-busy={isLoading}
        className="space-y-2"
      >
        {query.trim().length <
          CITY_SEARCH_CONFIG.MIN_QUERY_LENGTH && (
          <div className="space-y-2 py-6 text-center">
            <Search
              size={26}
              strokeWidth={1.4}
              className="mx-auto text-[var(--muted)]"
            />

            <p className="text-xs text-[var(--muted)]">
              Saisissez au moins{' '}
              {CITY_SEARCH_CONFIG.MIN_QUERY_LENGTH}{' '}
              caractères.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="space-y-2 py-6 text-center">
            <LoaderCircle
              size={24}
              className="mx-auto animate-spin
                         text-[var(--muted)]"
            />

            <p className="text-xs text-[var(--muted)]">
              Recherche en cours...
            </p>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-500/10
                       p-3 text-center text-xs text-red-600"
          >
            {error}
          </p>
        )}

        {isEmpty && (
          <div className="space-y-2 py-6 text-center">
            <MapPinOff
              size={26}
              strokeWidth={1.4}
              className="mx-auto text-[var(--muted)]"
            />

            <p className="text-xs text-[var(--muted)]">
              Aucune ville trouvée.
            </p>
          </div>
        )}
      </div>

      {/* Search results */}

      {!isLoading && !error && cities.length > 0 && (
        <ul className="max-h-64 space-y-1 overflow-y-auto">
          {cities.map((city) => {
            const isSelected =
              selectedCityId === city.id;

            const subtitle = [
              city.region !== city.name
                ? city.region
                : undefined,
              city.country,
            ]
              .filter(Boolean)
              .join(', ');

            return (
              <li key={city.id}>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => handleSelect(city)}
                  className="flex w-full items-center
                             gap-3 rounded-xl bg-sage/5
                             px-3 py-3 text-left
                             transition-colors
                             hover:bg-sage/15
                             disabled:opacity-50"
                >
                  <MapPin
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-[var(--muted)]"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {city.name}
                    </p>

                    <p className="truncate text-xs text-[var(--muted)]">
                      {subtitle}
                    </p>
                  </div>

                  {isSelected ? (
                    <LoaderCircle
                      size={16}
                      className="shrink-0 animate-spin"
                    />
                  ) : (
                    <ChevronRight
                      size={16}
                      className="shrink-0 text-[var(--muted)]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {selectionError && (
        <p role="alert" className="text-xs text-red-600">
          {selectionError}
        </p>
      )}

      {/* Offline information */}

      <div className="space-y-2 border-t border-[var(--border)] pt-3">
        <div
          className="flex items-center justify-center
                     gap-2 text-[11px] text-[var(--muted)]"
        >
          <WifiOff size={14} />

          Disponible hors ligne après configuration.
        </div>

        <p className="text-center text-[10px] text-[var(--muted)]">
          Données géographiques :{' '}

          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Open-Meteo
          </a>

          {' · '}

          <a
            href="https://www.geonames.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            GeoNames
          </a>
        </p>
      </div>
    </section>
  );
}
