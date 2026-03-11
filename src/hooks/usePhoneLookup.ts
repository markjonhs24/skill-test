import { useState, useCallback } from 'react';
import { PhoneLookupResponse } from '@/types';

interface UsePhoneLookupResult {
  isLoading: boolean;
  customerFound: boolean;
  customerName: string | null;
  lookupPhone: (phoneNumber: string) => Promise<void>;
  reset: () => void;
}

export function usePhoneLookup(): UsePhoneLookupResult {
  const [isLoading, setIsLoading] = useState(false);
  const [customerFound, setCustomerFound] = useState(false);
  const [customerName, setCustomerName] = useState<string | null>(null);

  const lookupPhone = useCallback(async (phoneNumber: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/phone-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber }),
      });

      const data: PhoneLookupResponse = await response.json();

      if (data.found && data.customer) {
        setCustomerFound(true);
        setCustomerName(data.customer.firstName);
      } else {
        setCustomerFound(false);
        setCustomerName(null);
      }
    } catch (error) {
      console.error('Phone lookup failed:', error);
      setCustomerFound(false);
      setCustomerName(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setCustomerFound(false);
    setCustomerName(null);
  }, []);

  return {
    isLoading,
    customerFound,
    customerName,
    lookupPhone,
    reset,
  };
}
