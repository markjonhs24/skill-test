'use client';

import { LocationType, PickupStop } from '@/types';
import { LocationTypeToggle } from './LocationTypeToggle';
import { LocationSelect } from './LocationSelect';

interface AdditionalStopProps {
  stop: PickupStop;
  onLocationTypeChange: (type: LocationType) => void;
  onLocationChange: (location: string) => void;
  onRemove: () => void;
  error?: string;
}

export function AdditionalStop({
  stop,
  onLocationTypeChange,
  onLocationChange,
  onRemove,
  error,
}: AdditionalStopProps) {
  return (
    <div className="space-y-3 pl-4 border-l-2 border-amber-200">
      <div className="flex items-center justify-between">
        <LocationTypeToggle value={stop.locationType} onChange={onLocationTypeChange} />
        <button
          type="button"
          onClick={onRemove}
          className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
          Remove
        </button>
      </div>
      <LocationSelect
        value={stop.location}
        onChange={onLocationChange}
        locationType={stop.locationType}
        placeholder="Select stop location"
        error={error}
      />
    </div>
  );
}
