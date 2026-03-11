import { useState, useCallback } from 'react';
import { BookingFormData, FormErrors, LocationType, TripType, PickupStop } from '@/types';

const initialFormData: BookingFormData = {
  tripType: 'one-way',
  pickup: {
    date: '',
    time: '',
    locationType: 'location',
    location: '',
  },
  additionalStops: [],
  dropoff: {
    locationType: 'airport',
    location: '',
  },
  contact: {
    phoneNumber: '',
    countryCode: '+1',
    firstName: '',
    lastName: '',
    email: '',
  },
  passengers: 0,
};

export function useBookingForm() {
  const [formData, setFormData] = useState<BookingFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);

  // Update functions
  const setTripType = useCallback((tripType: TripType) => {
    setFormData((prev) => ({ ...prev, tripType }));
  }, []);

  const setPickupDate = useCallback((date: string) => {
    setFormData((prev) => ({ ...prev, pickup: { ...prev.pickup, date } }));
    setErrors((prev) => ({ ...prev, pickupDate: undefined }));
  }, []);

  const setPickupTime = useCallback((time: string) => {
    setFormData((prev) => ({ ...prev, pickup: { ...prev.pickup, time } }));
    setErrors((prev) => ({ ...prev, pickupTime: undefined }));
  }, []);

  const setPickupLocationType = useCallback((locationType: LocationType) => {
    setFormData((prev) => ({ ...prev, pickup: { ...prev.pickup, locationType, location: '' } }));
  }, []);

  const setPickupLocation = useCallback((location: string) => {
    setFormData((prev) => ({ ...prev, pickup: { ...prev.pickup, location } }));
    setErrors((prev) => ({ ...prev, pickupLocation: undefined }));
  }, []);

  const setDropoffLocationType = useCallback((locationType: LocationType) => {
    setFormData((prev) => ({ ...prev, dropoff: { ...prev.dropoff, locationType, location: '' } }));
  }, []);

  const setDropoffLocation = useCallback((location: string) => {
    setFormData((prev) => ({ ...prev, dropoff: { ...prev.dropoff, location } }));
    setErrors((prev) => ({ ...prev, dropoffLocation: undefined }));
  }, []);

  const addStop = useCallback(() => {
    const newStop: PickupStop = {
      id: `stop-${Date.now()}`,
      locationType: 'location',
      location: '',
    };
    setFormData((prev) => ({
      ...prev,
      additionalStops: [...prev.additionalStops, newStop],
    }));
  }, []);

  const removeStop = useCallback((id: string) => {
    setFormData((prev) => ({
      ...prev,
      additionalStops: prev.additionalStops.filter((stop) => stop.id !== id),
    }));
  }, []);

  const updateStop = useCallback((id: string, updates: Partial<PickupStop>) => {
    setFormData((prev) => ({
      ...prev,
      additionalStops: prev.additionalStops.map((stop) =>
        stop.id === id ? { ...stop, ...updates } : stop
      ),
    }));
  }, []);

  const setPhoneNumber = useCallback((phoneNumber: string) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, phoneNumber } }));
    setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
  }, []);

  const setCountryCode = useCallback((countryCode: string) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, countryCode } }));
  }, []);

  const setFirstName = useCallback((firstName: string) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, firstName } }));
    setErrors((prev) => ({ ...prev, firstName: undefined }));
  }, []);

  const setLastName = useCallback((lastName: string) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, lastName } }));
    setErrors((prev) => ({ ...prev, lastName: undefined }));
  }, []);

  const setEmail = useCallback((email: string) => {
    setFormData((prev) => ({ ...prev, contact: { ...prev.contact, email } }));
    setErrors((prev) => ({ ...prev, email: undefined }));
  }, []);

  const setPassengers = useCallback((passengers: number) => {
    setFormData((prev) => ({ ...prev, passengers }));
    setErrors((prev) => ({ ...prev, passengers: undefined }));
  }, []);

  // Validation
  const validate = useCallback((isNewCustomer: boolean): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.pickup.date) {
      newErrors.pickupDate = 'Pickup date is required';
    }
    if (!formData.pickup.time) {
      newErrors.pickupTime = 'Pickup time is required';
    }
    if (!formData.pickup.location) {
      newErrors.pickupLocation = 'Pickup location is required';
    }
    if (!formData.dropoff.location) {
      newErrors.dropoffLocation = 'Drop off location is required';
    }

    const phoneDigits = formData.contact.phoneNumber.replace(/\D/g, '');
    if (!phoneDigits || phoneDigits.length < 10) {
      newErrors.phoneNumber = 'Valid phone number is required';
    }

    if (isNewCustomer) {
      if (!formData.contact.firstName.trim()) {
        newErrors.firstName = 'First name is required';
      }
      if (!formData.contact.lastName.trim()) {
        newErrors.lastName = 'Last name is required';
      }
      if (!formData.contact.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact.email)) {
        newErrors.email = 'Invalid email format';
      }
    }

    if (!formData.passengers || formData.passengers < 1) {
      newErrors.passengers = 'At least one passenger is required';
    }

    // Validate additional stops
    const stopErrors: Record<string, string> = {};
    formData.additionalStops.forEach((stop) => {
      if (!stop.location) {
        stopErrors[stop.id] = 'Stop location is required';
      }
    });
    if (Object.keys(stopErrors).length > 0) {
      newErrors.additionalStops = stopErrors;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Submit
  const submit = useCallback(async (isNewCustomer: boolean): Promise<boolean> => {
    if (!validate(isNewCustomer)) {
      return false;
    }

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      // Format phone number for submission
      const phoneDigits = formData.contact.phoneNumber.replace(/\D/g, '');
      const submitData = {
        ...formData,
        contact: {
          ...formData.contact,
          phoneNumber: `${formData.contact.countryCode}${phoneDigits}`,
        },
      };

      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      setSubmitResult({
        success: result.success,
        message: result.message,
      });

      return result.success;
    } catch (error) {
      console.error('Booking submission failed:', error);
      setSubmitResult({
        success: false,
        message: 'An error occurred while processing your booking. Please try again.',
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validate]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setSubmitResult(null);
  }, []);

  return {
    formData,
    errors,
    isSubmitting,
    submitResult,
    setTripType,
    setPickupDate,
    setPickupTime,
    setPickupLocationType,
    setPickupLocation,
    setDropoffLocationType,
    setDropoffLocation,
    addStop,
    removeStop,
    updateStop,
    setPhoneNumber,
    setCountryCode,
    setFirstName,
    setLastName,
    setEmail,
    setPassengers,
    submit,
    resetForm,
  };
}
