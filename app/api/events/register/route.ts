import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

// Mock database for MVP - replace with actual DB call
const registrations: any[] = [];
const eventCaps: Record<string, number> = {
  'main-symposium': parseInt(process.env.NEXT_PUBLIC_SYMPOSIUM_CAP || '1000'),
  'coronation-dinner': parseInt(process.env.NEXT_PUBLIC_DINNER_CAP || '400'),
  'nigeria-launch': parseInt(process.env.NEXT_PUBLIC_NIGERIA_CAP || '500'),
  'london-launch': 300,
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, organization, eventType } = body;

    // Validation
    if (!firstName || !lastName || !email || !eventType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check for duplicate email
    if (registrations.some(r => r.email === email && r.eventType === eventType)) {
      return NextResponse.json(
        { error: 'You are already registered for this event' },
        { status: 400 }
      );
    }

    // Check capacity
    const eventRegistrations = registrations.filter(r => r.eventType === eventType);
    const cap = eventCaps[eventType] || 1000;
    
    if (eventRegistrations.length >= cap) {
      return NextResponse.json(
        { error: 'This event has reached maximum capacity. Please choose another event.' },
        { status: 400 }
      );
    }

    // Generate registration ID and QR code
    const registrationId = crypto.randomBytes(16).toString('hex');
    const qrCodeData = `${process.env.NEXT_PUBLIC_QR_BASE_URL}/verify/${registrationId}`;

    // Store registration
    const registration = {
      id: registrationId,
      firstName,
      lastName,
      email,
      phone: phone || '',
      organization: organization || '',
      eventType,
      qrCodeData,
      createdAt: new Date(),
      status: 'confirmed',
    };

    registrations.push(registration);

    // TODO: Send email with QR code
    // For now, just log
    console.log('Registration created:', registration);
    console.log('QR Code data:', qrCodeData);

    // In production, generate actual QR code and send email
    // const qrCodeBuffer = await generateQRCodeBuffer(qrCodeData);
    // await sendRegistrationConfirmation(email, firstName, qrCodeBuffer, eventType);

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful! Check your email for QR code.',
        registrationId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'An error occurred during registration' },
      { status: 500 }
    );
  }
}

// GET endpoint to check registration stats (for admin)
export async function GET(request: NextRequest) {
  const stats = Object.entries(eventCaps).map(([event, cap]) => {
    const registered = registrations.filter(r => r.eventType === event).length;
    return {
      event,
      registered,
      capacity: cap,
      available: cap - registered,
      utilization: `${Math.round((registered / cap) * 100)}%`,
    };
  });

  return NextResponse.json({ stats });
}
