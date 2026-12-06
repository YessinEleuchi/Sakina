
import { LoaderCircle, MapPin } from 'lucide-react';

import { formatLocation } from '../utils/formatLocation';

import type {
  LocationIndicatorProps,
} from '../../../types';

export function LocationIndicator({
  location,
  isLoading,
  error,
  onDetect,
}: LocationIndicatorProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={onDetect}
        disabled={isLoading}
        className="flex items-center justify-center gap-1
                   text-xs text-[var(--muted)]
                   disabled:opacity-50"
      >
        {isLoading ? (
          <LoaderCircle
            size={12}
            className="animate-spin"
          />
        ) : (
          <MapPin size={12} />
        )}

        {isLoading
          ? 'Actualisation...'
          : formatLocation(location)}
      </button>

      {error && (
        <p
          role="alert"
          className="text-center text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
