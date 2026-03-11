'use client';

interface ContactFormFieldsProps {
  firstName: string;
  lastName: string;
  email: string;
  onFirstNameChange: (value: string) => void;
  onLastNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  errors?: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
  showMessage?: boolean;
}

export function ContactFormFields({
  firstName,
  lastName,
  email,
  onFirstNameChange,
  onLastNameChange,
  onEmailChange,
  errors,
  showMessage = true,
}: ContactFormFieldsProps) {
  return (
    <div className="space-y-4">
      {showMessage && (
        <p className="text-gray-600 text-sm">
          We don&apos;t have that phone number on file. Please provide additional contact information.
        </p>
      )}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className={`relative border rounded-md ${errors?.firstName ? 'border-red-500' : 'border-gray-300'}`}>
            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500">
              First name
            </label>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <input
              type="text"
              value={firstName}
              onChange={(e) => onFirstNameChange(e.target.value)}
              placeholder="First name"
              className="w-full pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          {errors?.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
        </div>
        <div className="flex-1">
          <div className={`relative border rounded-md ${errors?.lastName ? 'border-red-500' : 'border-gray-300'}`}>
            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500">
              Last name
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => onLastNameChange(e.target.value)}
              placeholder="Last name"
              className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          {errors?.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
        </div>
      </div>
      <div>
        <div className={`relative border rounded-md ${errors?.email ? 'border-red-500' : 'border-gray-300'}`}>
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-gray-500">
            Email
          </label>
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <span className="text-lg">@</span>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="name@example.com"
            className="w-full pl-10 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        {errors?.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>
    </div>
  );
}
