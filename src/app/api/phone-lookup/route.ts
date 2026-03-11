import { NextRequest, NextResponse } from 'next/server';
import { findCustomerByPhone } from '@/lib/mockData';
import { PhoneLookupResponse } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<PhoneLookupResponse>> {
  try {
    const body = await request.json();
    const { phoneNumber } = body;

    if (!phoneNumber || typeof phoneNumber !== 'string') {
      return NextResponse.json(
        { found: false },
        { status: 400 }
      );
    }

    const customer = findCustomerByPhone(phoneNumber);

    if (customer) {
      return NextResponse.json({
        found: true,
        customer: {
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
        },
      });
    }

    return NextResponse.json({ found: false });
  } catch {
    return NextResponse.json(
      { found: false },
      { status: 500 }
    );
  }
}
