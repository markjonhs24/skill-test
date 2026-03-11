'use client';

import { Header, TripTypeToggle, DateTimePicker,LocationTypeToggle,LocationSelect} from "@/components";
import { PhoneInput,ContactFormFields,PassengerInput,Button ,AdditionalStop,} from "@/components";
import { useBookingForm, usePhoneLookup } from '@/hooks';

export function BookingForm() {
  const {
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
  } = useBookingForm();

  const { isLoading: isLookingUp, customerFound, customerName, lookupPhone, reset: resetLookup } = usePhoneLookup();

  const handlePhoneLookup = (fullNumber: string) => {
    lookupPhone(fullNumber);
  };

  const handlePhoneChange = (value: string) => {
    setPhoneNumber(value);
    const digits = value.replace(/\D/g, '');
    if (digits.length < 10) {
      resetLookup();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isNewCustomer = !customerFound;
    await submit(isNewCustomer);
  };

  
  if (submitResult?.success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-6">{submitResult.message}</p>
          <Button onClick={resetForm}>Book Another Trip</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
          <Header />

          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-6">
            Let&apos;s get you on your way!
          </h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Trip Type */}
            <TripTypeToggle value={formData.tripType} onChange={setTripType} />

            {/* Pickup Section */}
            <section>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Pickup</h2>
              
              <div className="space-y-4">
                <DateTimePicker
                  date={formData.pickup.date}
                  time={formData.pickup.time}
                  onDateChange={setPickupDate}
                  onTimeChange={setPickupTime}
                  dateError={errors.pickupDate}
                  timeError={errors.pickupTime}
                />

                <LocationTypeToggle
                  value={formData.pickup.locationType}
                  onChange={setPickupLocationType}
                />

                <LocationSelect
                  value={formData.pickup.location}
                  onChange={setPickupLocation}
                  locationType={formData.pickup.locationType}
                  placeholder="Select pickup location"
                  error={errors.pickupLocation}
                />

                {/* Additional Stops */}
                {formData.additionalStops.map((stop) => (
                  <AdditionalStop
                    key={stop.id}
                    stop={stop}
                    onLocationTypeChange={(type) => updateStop(stop.id, { locationType: type, location: '' })}
                    onLocationChange={(location) => updateStop(stop.id, { location })}
                    onRemove={() => removeStop(stop.id)}
                    error={errors.additionalStops?.[stop.id]}
                  />
                ))}

                <button
                  type="button"
                  onClick={addStop}
                  className="text-amber-600 hover:text-amber-700 text-sm font-medium flex items-center gap-1"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add a stop
                </button>
              </div>
            </section>

            {/* Drop Off Section */}
            <section>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Drop off</h2>
              
              <div className="space-y-4">
                <LocationTypeToggle
                  value={formData.dropoff.locationType}
                  onChange={setDropoffLocationType}
                />

                <LocationSelect
                  value={formData.dropoff.location}
                  onChange={setDropoffLocation}
                  locationType={formData.dropoff.locationType}
                  placeholder="Select drop off location"
                  error={errors.dropoffLocation}
                />
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h2>
              
              <div className="space-y-4">
                <PhoneInput
                  value={formData.contact.phoneNumber}
                  countryCode={formData.contact.countryCode}
                  onChange={handlePhoneChange}
                  onCountryCodeChange={setCountryCode}
                  onPhoneLookup={handlePhoneLookup}
                  error={errors.phoneNumber}
                />

                {/* Loading state */}
                {isLookingUp && (
                  <p className="text-gray-500 text-sm flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Looking up phone number...
                  </p>
                )}

                {/* Customer found greeting */}
                {!isLookingUp && customerFound && customerName && (
                  <div className="bg-green-50 border border-green-200 rounded-md p-4">
                    <p className="text-green-700 font-medium">
                      Welcome back, {customerName}! 👋
                    </p>
                    <p className="text-green-600 text-sm mt-1">
                      We found your information on file.
                    </p>
                  </div>
                )}

                {/* New customer form */}
                {!isLookingUp && !customerFound && formData.contact.phoneNumber.replace(/\D/g, '').length >= 10 && (
                  <ContactFormFields
                    firstName={formData.contact.firstName}
                    lastName={formData.contact.lastName}
                    email={formData.contact.email}
                    onFirstNameChange={setFirstName}
                    onLastNameChange={setLastName}
                    onEmailChange={setEmail}
                    errors={{
                      firstName: errors.firstName,
                      lastName: errors.lastName,
                      email: errors.email,
                    }}
                  />
                )}
              </div>
            </section>

            {/* Passengers */}
            <section>
              <PassengerInput
                value={formData.passengers}
                onChange={setPassengers}
                error={errors.passengers}
              />
            </section>

            {/* Submit Error */}
            {submitResult && !submitResult.success && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-red-700">{submitResult.message}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button type="submit" isLoading={isSubmitting}>
              Continue
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
