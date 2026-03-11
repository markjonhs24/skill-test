'use client';

interface PassengerInputProps {
  value: number;
  onChange: (value: number) => void;
  error?: string;
}

export function PassengerInput({ value, onChange, error }: PassengerInputProps) {
  return (
    <div>
      <p className="text-gray-700 mb-2">How many passengers are expected for the trip?</p>
      <div className={`relative border rounded-md w-32 ${error ? 'border-red-500' : 'border-gray-300'}`}>
        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500">
          # Passengers
        </label>
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <span className="text-lg font-medium">#</span>
        </div>
        <input
          type="number"
          min="1"
          max="50"
          value={value || ''}
          onChange={(e) => onChange(parseInt(e.target.value) || 0)}
          placeholder="#"
          className="w-full pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
