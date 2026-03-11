import { PhoneRecord } from '@/types';

// Mock database of known phone numbers
export const phoneDatabase: PhoneRecord[] = [
  {
    phoneNumber: '+17744153244',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@example.com',
  },
  {
    phoneNumber: '+16175551234',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.j@example.com',
  },
  {
    phoneNumber: '+18025559876',
    firstName: 'Michael',
    lastName: 'Williams',
    email: 'mwilliams@example.com',
  },
  {
    phoneNumber: '+15085554321',
    firstName: 'Emily',
    lastName: 'Brown',
    email: 'emily.brown@example.com',
  },
  {
    phoneNumber: '+19785558765',
    firstName: 'David',
    lastName: 'Davis',
    email: 'ddavis@example.com',
  },
];

// Sample locations for dropdowns
export const sampleLocations = [
  'Clintons Bar & Grille, High Street, Clinton, MA, USA',
  'Logan Airport Terminal B, Boston, MA, USA',
  'Logan Airport Terminal A, Boston, MA, USA',
  'Logan Airport Terminal C, Boston, MA, USA',
  'Logan Airport Terminal E, Boston, MA, USA',
  'Boston South Station, Boston, MA, USA',
  'Harvard Square, Cambridge, MA, USA',
  'Fenway Park, Boston, MA, USA',
  'Boston Convention Center, Boston, MA, USA',
  'MIT Campus, Cambridge, MA, USA',
];

export const airportLocations = [
  'Logan Airport Terminal A, Boston, MA, USA',
  'Logan Airport Terminal B, Boston, MA, USA',
  'Logan Airport Terminal C, Boston, MA, USA',
  'Logan Airport Terminal E, Boston, MA, USA',
  'Providence T.F. Green Airport, Warwick, RI, USA',
  'Worcester Regional Airport, Worcester, MA, USA',
  'Manchester-Boston Regional Airport, Manchester, NH, USA',
];

// Helper function to normalize phone numbers for comparison
export function normalizePhoneNumber(phone: string): string {
  return phone.replace(/[\s\-\(\)]/g, '');
}

// Lookup function
export function findCustomerByPhone(phoneNumber: string): PhoneRecord | undefined {
  const normalized = normalizePhoneNumber(phoneNumber);
  return phoneDatabase.find(
    (record) => normalizePhoneNumber(record.phoneNumber) === normalized
  );
}
