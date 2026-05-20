'use client';

import Link from 'next/link';

export default function EventsPage() {
  const events = [
    {
      id: 'london-launch',
      title: 'London Launch',
      date: 'Early Q4 2026',
      location: 'London, United Kingdom',
      description: 'The international kickoff of the Ajiboshin Platform 3rd Edition',
      highlights: [
        'Welcome from international thought leaders',
        'Networking with European corporate partners',
        'Preview of symposium agenda',
        'Cultural celebration of the platform\'s 27-year journey'
      ],
      capacity: 300
    },
    {
      id: 'nigeria-launch',
      title: 'Nigeria Launch',
      date: 'Mid Q4 2026',
      location: 'Lagos, Nigeria',
      description: 'Bringing the platform home - celebrating African excellence and leadership',
      highlights: [
        'Presidential reception',
        'Pan-African networking session',
        'Youth and innovation forum',
        'Local community engagement initiatives'
      ],
      capacity: 500
    },
    {
      id: 'main-symposium',
      title: 'Main Symposium',
      date: 'October 30, 2026',
      location: 'Grand Auditorium, Lagos',
      description: 'The crown jewel of the event series - three days of intensive dialogue and learning',
      highlights: [
        'Keynote from prominent Presidential figure',
        'Panel discussions with 5 distinguished panelists',
        'Concurrent breakout sessions',
        'Live media coverage and global streaming',
        'Exclusive press conference'
      ],
      capacity: 1000
    },
    {
      id: 'coronation-dinner',
      title: 'Coronation Dinner',
      date: 'October 31, 2026',
      location: 'Presidential Venue',
      description: 'An exclusive black-tie gala celebrating excellence, achievement, and partnership',
      highlights: [
        'Awards ceremony honoring distinguished leaders',
        'Private networking with VIP guests',
        'Culinary excellence and fine entertainment',
        'Announcement of 4th Edition plans'
      ],
      capacity: 400
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/home" className="text-2xl font-bold">
            <span className="text-blue-900">Ajiboshin</span>
            <span className="text-yellow-600"> Platform</span>
          </Link>
          <div className="flex gap-6">
            <Link href="/about" className="text-gray-700 hover:text-yellow-600 transition">
              About
            </Link>
            <Link href="/events" className="text-yellow-600 font-semibold">
              Events
            </Link>
            <Link href="/register" className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">The 4-in-1 Event Series</h1>
          <p className="text-xl text-blue-100">A Global Celebration of Excellence and Community Development</p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="space-y-12">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="grid md:grid-cols-3 gap-0">
                {/* Left Side - Event Details */}
                <div className="md:col-span-2 p-8">
                  <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                    {event.date}
                  </div>
                  <h3 className="text-3xl font-bold text-blue-900 mb-2">{event.title}</h3>
                  <p className="text-yellow-600 font-semibold mb-4">{event.location}</p>
                  <p className="text-gray-700 text-lg mb-6">{event.description}</p>
                  
                  <h4 className="text-lg font-bold text-blue-900 mb-3">Highlights:</h4>
                  <ul className="space-y-2 mb-6">
                    {event.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start text-gray-700">
                        <span className="text-yellow-600 font-bold mr-3">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link href={`/register?event=${event.id}`} className="inline-block bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition">
                    Register for This Event
                  </Link>
                </div>

                {/* Right Side - Key Info */}
                <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white p-8 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-blue-200 font-semibold mb-2">Event Capacity</h4>
                    <p className="text-4xl font-bold mb-6">{event.capacity}</p>
                    <h4 className="text-sm uppercase tracking-widest text-blue-200 font-semibold mb-2">VIP Status</h4>
                    <p className="text-lg">Premium Access</p>
                  </div>
                  <div className="pt-6 border-t border-blue-700">
                    <p className="text-sm text-blue-200">Early bird registration recommended</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline View */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-blue-900 mb-12 text-center">Event Timeline</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-900 to-yellow-600"></div>
            
            {/* Timeline Items */}
            <div className="space-y-12">
              {events.map((event, index) => (
                <div key={event.id} className={`flex ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1/2"></div>
                  <div className="w-1/2 px-8">
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                      <div className="text-yellow-600 font-bold text-sm mb-2">{event.date}</div>
                      <h4 className="text-xl font-bold text-blue-900">{event.title}</h4>
                      <p className="text-gray-600 text-sm mt-2">{event.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20 bg-blue-50 p-12 rounded-xl">
          <h3 className="text-3xl font-bold text-blue-900 mb-8">Event FAQs</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-blue-900 mb-2">Can I attend all events?</h4>
              <p className="text-gray-700">Yes! We encourage attendees to participate in all events for the full experience. Multi-event packages are available.</p>
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-2">What is the dress code?</h4>
              <p className="text-gray-700">Business formal for symposium sessions. Black-tie optional for the Coronation Dinner.</p>
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-2">Will there be virtual attendance?</h4>
              <p className="text-gray-700">Yes. Limited virtual passes available for the main symposium with streaming access.</p>
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-2">Are meals included?</h4>
              <p className="text-gray-700">Breakfast and lunch included for all on-site attendees. Dinner is part of the Coronation Dinner event.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-900 to-yellow-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-4">Ready to Join Us?</h3>
          <p className="text-xl text-blue-100 mb-8">Secure your spot at the premier platform for community development and leadership.</p>
          <Link href="/register" className="inline-block bg-white text-blue-900 font-bold px-10 py-4 rounded-lg hover:bg-blue-50 transition text-lg">
            Register Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2026 Ajiboshin Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
