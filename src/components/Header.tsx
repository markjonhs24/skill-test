'use client';

import { SpeedometerIcon } from './icons/SpeedometerIcon';

export function Header() {
  return (
    <header className="flex items-center justify-center gap-2 py-4">
      <SpeedometerIcon className="w-8 h-8 text-amber-500" />
      <span className="text-xl font-semibold text-gray-700">ExampleIQ</span>
    </header>
  );
}
