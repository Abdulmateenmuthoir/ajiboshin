import nodemailer from 'nodemailer';

let transporter: nodemailer.Transporter | null = null;

export function initializeEmailService() {
  transporter = nodemailer.createTransport({
    host: process.env.NEXT_PUBLIC_SMTP_HOST,
    port: Number(process.env.NEXT_PUBLIC_SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.NEXT_PUBLIC_SMTP_USER,
      pass: process.env.NEXT_PUBLIC_SMTP_PASSWORD,
    },
  });
}

export async function sendRegistrationConfirmation(
  email: string,
  firstName: string,
  qrCodeDataUrl: string,
  eventType: string
) {
  if (!transporter) initializeEmailService();

  const eventNames: Record<string, string> = {
    symposium: 'Main Symposium',
    dinner: 'Coronation Dinner',
    nigeria: 'Nigeria Launch',
    london: 'London Launch',
  };

  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background-color: #fafafa; }
          .container { max-width: 600px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .header { text-align: center; border-bottom: 3px solid #d4af37; padding-bottom: 20px; margin-bottom: 20px; }
          .header h1 { color: #1a1a2e; margin: 0; font-size: 24px; }
          .header .gold { color: #d4af37; }
          .content { line-height: 1.6; color: #333; }
          .qr-section { text-align: center; margin: 30px 0; padding: 20px; background: #f5f5f5; border-radius: 8px; }
          .qr-section h3 { color: #1a1a2e; margin-top: 0; }
          .qr-image { max-width: 300px; margin: 15px 0; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
          .event-details { background: #e6c757; color: #1a1a2e; padding: 15px; border-radius: 4px; margin: 20px 0; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to <span class="gold">Ajiboshin Platform</span></h1>
            <p>Registration Confirmed</p>
          </div>
          
          <div class="content">
            <p>Dear ${firstName},</p>
            <p>Thank you for registering for the Ajiboshin Platform event. We're thrilled to have you join us!</p>
            
            <div class="event-details">
              Event: ${eventNames[eventType] || eventType}
              <br>
              Date: October 30-31, 2026
            </div>
            
            <h3>Your Event QR Code</h3>
            <div class="qr-section">
              <p>Please save this QR code. You'll need to present it at the event for check-in.</p>
              <img src="${qrCodeDataUrl}" alt="Event QR Code" class="qr-image">
              <p>You can also show this email on your phone at the entrance.</p>
            </div>
            
            <h3>Important Information</h3>
            <ul>
              <li>Arrival: Please arrive 30 minutes before the event starts</li>
              <li>Location: Details will be sent via email 24 hours before the event</li>
              <li>Questions? Contact us at admin@ajiboshinplatform.com</li>
            </ul>
            
            <p>We look forward to seeing you at the Ajiboshin Platform event!</p>
          </div>
          
          <div class="footer">
            <p>&copy; 2026 Ajiboshin Platform. All rights reserved.</p>
            <p>This is an automated message, please do not reply.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    await transporter!.sendMail({
      from: process.env.NEXT_PUBLIC_SMTP_USER,
      to: email,
      subject: `Your ${eventNames[eventType] || eventType} Registration Confirmation - Ajiboshin Platform`,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
}

export async function sendSponsorshipInquiry(
  adminEmail: string,
  company: string,
  contactEmail: string,
  contactPhone: string,
  tier: string
) {
  if (!transporter) initializeEmailService();

  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: white; }
          .header { background: linear-gradient(135deg, #1a1a2e 0%, #d4af37 100%); color: white; padding: 20px; text-align: center; border-radius: 4px; }
          .content { margin: 20px 0; line-height: 1.6; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New Sponsorship Inquiry</h2>
          </div>
          
          <div class="content">
            <p><strong>Company:</strong> ${company}</p>
            <p><strong>Sponsorship Tier:</strong> ${tier}</p>
            <p><strong>Contact Email:</strong> ${contactEmail}</p>
            <p><strong>Contact Phone:</strong> ${contactPhone}</p>
            <p><strong>Date Received:</strong> ${new Date().toLocaleString()}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    await transporter!.sendMail({
      from: process.env.NEXT_PUBLIC_SMTP_USER,
      to: adminEmail,
      replyTo: contactEmail,
      subject: `New Sponsorship Inquiry: ${company} - ${tier} Tier`,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
}
