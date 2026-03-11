'use client';

import { LocationType } from '@/types';

interface LocationTypeToggleProps {
  value: LocationType;
  onChange: (value: LocationType) => void;
}

export function LocationTypeToggle({ value, onChange }: LocationTypeToggleProps) {
  return (
    <div className="flex gap-0">
      <button
        type="button"
        onClick={() => onChange('location')}
        className={`px-4 py-2 text-sm font-medium border rounded-l-md transition-all ${
          value === 'location'
            ? 'bg-amber-100 text-amber-700 border-amber-500'
            : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
        }`}
      >
        Location
      </button>
      <button
        type="button"
        onClick={() => onChange('airport')}
        className={`px-4 py-2 text-sm font-medium border-t border-b border-r rounded-r-md transition-all ${
          value === 'airport'
            ? 'bg-amber-100 text-amber-700 border-amber-500'
            : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
        }`}
      >
        Airport
      </button>
    </div>
  );
}
