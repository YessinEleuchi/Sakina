import { DhikrCard } from './DhikrCard';

import type {
  AdhkarListProps,
} from '../../../types';

export function AdhkarList({
  adhkar,
}: AdhkarListProps) {
  if (adhkar.length === 0) {
    return (
      <p
        className="
          py-6 text-center text-sm
          text-[var(--muted)]
        "
      >
        Aucune invocation disponible.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {adhkar.map((dhikr) => (
        <li key={dhikr.id}>
          <DhikrCard dhikr={dhikr} />
        </li>
      ))}
    </ul>
  );
}