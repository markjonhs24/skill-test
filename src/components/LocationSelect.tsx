'use client';

import { LocationType } from '@/types';
import { sampleLocations, airportLocations } from '@/lib/mockData';

interface LocationSelectProps {
  value: string;
  onChange: (value: string) => void;
  locationType: LocationType;
  placeholder?: string;
  error?: string;
}

export function LocationSelect({
  value,
  onChange,
  locationType,
  placeholder = 'Select a location',
  error,
}: LocationSelectProps) {
  const locations = locationType === 'airport' ? airportLocations : sampleLocations;

  return (
    <div>
      <div className={`relative border rounded-md ${error ? 'border-red-500' : 'border-gray-300'}`}>
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </div>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-10 py-3 rounded-md appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-700"
        >
          <option value="">{placeholder}</option>
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
