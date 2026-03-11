// Trip Types
export type TripType = 'one-way' | 'hourly';
export type LocationType = 'location' | 'airport';

// Phone Record for customer lookup
export interface PhoneRecord {
  phoneNumber: string;
  firstName: string;
  lastName: string;
  email: string;
}

// Form Data Types
export interface PickupStop {
  id: string;
  locationType: LocationType;
  location: string;
}

export interface BookingFormData {
  tripType: TripType;
  pickup: {
    date: string;
    time: string;
    locationType: LocationType;
    location: string;
  };
  additionalStops: PickupStop[];
  dropoff: {
    locationType: LocationType;
    location: string;
  };
  contact: {
    phoneNumber: string;
    countryCode: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  passengers: number;
}

// API Response Types
export interface PhoneLookupResponse {
  found: boolean;
  customer?: {
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface BookingResponse {
  success: boolean;
  bookingId?: string;
  message: string;
}

// Validation Errors
export interface FormErrors {
  pickupDate?: string;
  pickupTime?: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  phoneNumber?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  passengers?: string;
  additionalStops?: Record<string, string>;
}
