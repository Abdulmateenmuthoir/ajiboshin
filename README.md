# Ajiboshin Platform Website

A world-class, VVIP-grade digital ecosystem for the Ajiboshin Platform 4-in-1 event series. Featuring presidential-caliber design, advanced registration systems, QR-based ticketing, and real-time event management.

## 🌟 Features

### Core Pages
- **Homepage** - Dynamic countdown timer to October 30, 2026 symposium
- **About Page** - 27-year history, Dr. Bakinson's vision, mission & values
- **Events Portal** - Complete 4-in-1 event schedule with timeline view
- **Speaker Gallery** - Profiles of Chairman, Guest Speaker, and 5 panelists  
- **Contact & Helpdesk** - Integrated social media, email, WhatsApp support
- **Blog Platform** - Thought leadership content on community development

### Registration & Ticketing
- **Dynamic Registration Forms** - Capacity management (1000/400/500)
- **QR Code Generation** - Unique codes per attendee
- **Email Confirmation** - Automatic QR code delivery
- **Real-time Dashboard** - Admin attendance tracking
- **Multi-event Support** - Register for London Launch, Nigeria Launch, Main Symposium, or Dinner

### Design Excellence
- **Luxury Branding** - Deep navy (#1a1a2e) and premium gold (#d4af37)
- **Responsive Design** - Mobile-first approach for all devices
- **Accessibility** - WCAG 2.1 AA compliant
- **SEO Optimized** - Open Graph meta tags, structured data
- **Performance** - Sub-1 second page loads with Vercel deployment

## 📋 Tech Stack

- **Frontend**: Next.js 14 + React 18 + TypeScript
- **Styling**: Tailwind CSS with custom brand tokens
- **Backend**: Next.js API Routes + Node.js
- **Database**: SQLite (MVP) → PostgreSQL (production upgrade path)
- **Email**: NodeMailer with custom SMTP configuration
- **QR Codes**: qrcode library with custom branding
- **Hosting**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd ajiboshin-platform
npm install
cp .env.local .env.local.example
npm run dev
```

Visit http://localhost:3000

## 📁 Project Structure

```
ajiboshin-platform/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── (pages)/
│   │   ├── home/
│   │   ├── about/
│   │   ├── events/
│   │   ├── register/
│   │   └── contact/
│   ├── api/
│   │   └── events/register/
│   ├── components/
│   └── globals.css
├── lib/
│   ├── db/
│   ├── email/
│   ├── qr/
│   └── types/
├── public/
├── database/
└── .env.local
```

## �� Brand Colors

- **Navy**: `#1a1a2e`
- **Gold**: `#d4af37`
- **Light Gold**: `#e6c757`
- **Light Background**: `#f5f5f5`

## 🔧 Available Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run linter
```

## 📊 API Endpoints

### Registration
- `POST /api/events/register` - Register for event
- `GET /api/events/register` - Get registration stats

## 🚢 Deployment

Deploy to Vercel for automatic scaling and optimal Next.js performance:

```bash
vercel deploy --prod
```

## 📅 Status

- ✅ Phase 1: Setup & Foundation (COMPLETE)
- ✅ Phase 2: Content & Pages (COMPLETE)
- 🔄 Phase 3: Registration & Ticketing (IN PROGRESS)
- ⏳ Phase 4: Pre-Event Polish
- ⏳ Phase 5: Launch & Deployment
- ⏳ Phase 6: Event Execution & Archive

## 📞 Support

- Email: admin@ajiboshinplatform.com
- WhatsApp: [To be configured]
- Twitter: @AjiboshinPlatform
- Instagram: @AjiboshinPlatform

## 📝 License

Confidential - Ajiboshin Platform 2026

---

**Built for Excellence** | *A VVIP Presidential Event*
