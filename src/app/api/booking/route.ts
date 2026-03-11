import { NextRequest, NextResponse } from 'next/server';
import { BookingFormData, BookingResponse } from '@/types';
import { findCustomerByPhone, phoneDatabase } from '@/lib/mockData';
import { normalizePhoneNumber } from '@/lib/mockData';

export async function POST(request: NextRequest): Promise<NextResponse<BookingResponse>> {
  try {
    const body: BookingFormData = await request.json();

    // Validate required fields
    const errors: string[] = [];

    if (!body.pickup?.date) {
      errors.push('Pickup date is required');
    }
    if (!body.pickup?.time) {
      errors.push('Pickup time is required');
    }
    if (!body.pickup?.location) {
      errors.push('Pickup location is required');
    }
    if (!body.dropoff?.location) {
      errors.push('Drop off location is required');
    }
    if (!body.contact?.phoneNumber) {
      errors.push('Phone number is required');
    }
    if (!body.passengers || body.passengers < 1) {
      errors.push('At least one passenger is required');
    }

    // Check if it's a new customer - they need contact details
    const existingCustomer = findCustomerByPhone(body.contact?.phoneNumber || '');
    
    if (!existingCustomer) {
      if (!body.contact?.firstName) {
        errors.push('First name is required for new customers');
      }
      if (!body.contact?.lastName) {
        errors.push('Last name is required for new customers');
      }
      if (!body.contact?.email) {
        errors.push('Email is required for new customers');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.contact.email)) {
        errors.push('Invalid email format');
      }
    }

    if (errors.length > 0) {
      return NextResponse.json({
        success: false,
        message: errors.join(', '),
      }, { status: 400 });
    }

    // If new customer, save to "database" (in-memory for this mock)
    if (!existingCustomer && body.contact) {
      const newRecord = {
        phoneNumber: normalizePhoneNumber(body.contact.phoneNumber),
        firstName: body.contact.firstName,
        lastName: body.contact.lastName,
        email: body.contact.email,
      };
      phoneDatabase.push(newRecord);
    }

    // Generate a mock booking ID
    const bookingId = `BK-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    // In a real application, you would save the booking to a database here

    return NextResponse.json({
      success: true,
      bookingId,
      message: `Booking confirmed! Your booking ID is ${bookingId}`,
    });

  } catch {
    return NextResponse.json({
      success: false,
      message: 'An error occurred while processing your booking',
    }, { status: 500 });
  }
}
