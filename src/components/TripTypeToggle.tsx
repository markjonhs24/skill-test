'use client';

import { TripType } from '@/types';

interface TripTypeToggleProps {
  value: TripType;
  onChange: (value: TripType) => void;
}

export function TripTypeToggle({ value, onChange }: TripTypeToggleProps) {
  return (
    <div className="flex border border-gray-300 rounded-md overflow-hidden">
      <button
        type="button"
        onClick={() => onChange('one-way')}
        className={`flex-1 px-6 py-3 flex items-center justify-center gap-2 transition-all ${
          value === 'one-way'
            ? 'bg-amber-500 text-white border-2 border-amber-500'
            : 'bg-white text-gray-600 hover:bg-gray-50'
        }`}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8M8 12l4-4 4 4" />
        </svg>
        <span className="font-medium">One-way</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('hourly')}
        className={`flex-1 px-6 py-3 flex items-center justify-center gap-2 transition-all ${
          value === 'hourly'
            ? 'bg-amber-500 text-white border-2 border-amber-500'
            : 'bg-white text-gray-600 hover:bg-gray-50'
        }`}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span className="font-medium">Hourly</span>
      </button>
    </div>
  );
}
