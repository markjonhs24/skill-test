'use client';

import { useState, useRef } from 'react';

interface PhoneInputProps {
  value: string;
  countryCode: string;
  onChange: (value: string) => void;
  onCountryCodeChange: (code: string) => void;
  onPhoneLookup: (fullNumber: string) => void;
  error?: string;
}

const countryCodes = [
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
];

export function PhoneInput({
  value,
  countryCode,
  onChange,
  onCountryCodeChange,
  onPhoneLookup,
  error,
}: PhoneInputProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const lastLookedUpRef = useRef<string>('');
  const selectedCountry = countryCodes.find((c) => c.code === countryCode) || countryCodes[0];

  // Format phone number as user types
  const formatPhoneNumber = (input: string): string => {
    const digits = input.replace(/\D/g, '');
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    onChange(formatted);
    
    // Only trigger lookup when phone number is complete (10 digits)
    const digits = formatted.replace(/\D/g, '');
    if (digits.length === 10) {
      const fullNumber = `${countryCode}${digits}`;
      // Only lookup if this is a new number we haven't looked up yet
      if (lastLookedUpRef.current !== fullNumber) {
        lastLookedUpRef.current = fullNumber;
        onPhoneLookup(fullNumber);
      }
    } else {
      // Reset the ref when number becomes incomplete
      lastLookedUpRef.current = '';
    }
  };

  return (
    <div>
      <div className={`flex border rounded-md ${error ? 'border-red-500' : 'border-gray-300'}`}>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 px-3 py-3 border-r border-gray-300 hover:bg-gray-50 min-w-[80px]"
          >
            <span className="text-lg">{selectedCountry.flag}</span>
            <span className="text-gray-600 text-sm">{selectedCountry.code}</span>
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {showDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-10 min-w-[150px]">
              {countryCodes.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => {
                    onCountryCodeChange(country.code);
                    setShowDropdown(false);
                    // Trigger lookup if phone is already complete with new country code
                    const digits = value.replace(/\D/g, '');
                    if (digits.length === 10) {
                      const fullNumber = `${country.code}${digits}`;
                      lastLookedUpRef.current = fullNumber;
                      onPhoneLookup(fullNumber);
                    }
                  }}
                  className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-50 text-left"
                >
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-gray-600 text-sm">{country.code}</span>
                  <span className="text-gray-500 text-sm">{country.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <input
          type="tel"
          value={value}
          onChange={handleChange}
          placeholder="774 415 3244"
          className="flex-1 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-r-md"
          maxLength={12}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
