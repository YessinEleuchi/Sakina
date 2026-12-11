// ==================== Adhkar category ====================

export type AdhkarCategory =
  | 'morning'
  | 'evening'
  | 'after-prayer';

// ==================== Dhikr source ====================

export interface DhikrSource {
  collection: string;
  reference: string;
  url: string;
}

// ==================== Dhikr ====================

export interface Dhikr {
  id: string;

  arabic: string;

  repetitions: number;

  source: DhikrSource;
}

// ==================== Adhkar components ====================

export interface AdhkarTabsProps {
  activeCategory: AdhkarCategory;

  onChange: (category: AdhkarCategory) => void;
}

export interface DhikrCardProps {
  dhikr: Dhikr;
}

export interface AdhkarListProps {
  adhkar: readonly Dhikr[];
}