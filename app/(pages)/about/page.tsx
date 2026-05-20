'use client';

import Link from 'next/link';

export default function AboutPage() {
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
            <Link href="/about" className="text-yellow-600 font-semibold">
              About
            </Link>
            <Link href="/events" className="text-gray-700 hover:text-yellow-600 transition">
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
          <h1 className="text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-xl text-blue-100">Celebrating 27 years of excellence and leadership</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        {/* Origin */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">The Ajiboshin Journey</h2>
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">
            Founded in 1999, the Ajiboshin Platform has served as a beacon of intellectual discourse and community development for over two decades. What began as a small gathering of thought leaders has evolved into a prestigious international platform that attracts distinguished guests, policymakers, and innovators from across the globe.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our mission is simple yet profound: to foster meaningful conversations about community development, drive positive social change, and create networks of excellence that transcend geographical boundaries.
          </p>
        </div>

        {/* Dr. Bakinson */}
        <div className="bg-blue-50 p-12 rounded-xl mb-16">
          <h3 className="text-3xl font-bold text-blue-900 mb-4">Dr. Bakinson - Founder & Vision Bearer</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <p className="text-gray-700 mb-4">
                Dr. Bakinson, a visionary leader and thought pioneer, founded the Ajiboshin Platform with a singular vision: to create a space where ideas flourish and communities are strengthened through dialogue and strategic thinking.
              </p>
              <p className="text-gray-700 mb-4">
                With a distinguished career spanning multiple continents and industries, Dr. Bakinson has consistently demonstrated a commitment to excellence, innovation, and the advancement of human potential. His leadership philosophy emphasizes inclusion, merit, and the transformative power of knowledge-sharing.
              </p>
              <div className="bg-yellow-50 p-4 border-l-4 border-yellow-600 mt-6">
                <p className="italic text-gray-800">
                  "Community development is not a destination but a journey. The Ajiboshin Platform exists to accelerate that journey and empower those who lead it."
                </p>
                <p className="font-bold text-blue-900 mt-3">— Dr. Bakinson</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900 to-yellow-600 p-8 rounded-lg text-white text-center flex flex-col justify-center">
              <p className="text-5xl mb-4">👤</p>
              <p className="font-bold text-lg">Dr. Bakinson</p>
              <p className="text-sm text-blue-100">Founder & Director</p>
            </div>
          </div>
        </div>

        {/* Past Editions */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-blue-900 mb-8">Previous Editions</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-l-4 border-yellow-600 pl-6">
              <h4 className="text-2xl font-bold text-blue-900 mb-2">1st Edition (2010)</h4>
              <p className="text-gray-700 mb-2">
                Launched with over 500 attendees, featuring emerging voices in community development and establishing the platform's reputation for intellectual rigor and inclusive dialogue.
              </p>
              <p className="text-sm text-gray-600">Highlights: Groundbreaking research presentations, panel discussions with government officials, inaugural awards ceremony</p>
            </div>
            <div className="border-l-4 border-yellow-600 pl-6">
              <h4 className="text-2xl font-bold text-blue-900 mb-2">2nd Edition (2018)</h4>
              <p className="text-gray-700 mb-2">
                Expanded to 1,200+ attendees with international representation, solidifying the platform's status as a premier thought leadership forum.
              </p>
              <p className="text-sm text-gray-600">Highlights: Presidential address, multinational corporate partnerships, media coverage across 15 countries</p>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-2xl font-bold text-blue-900 mb-4">🎯 Our Mission</h4>
            <p className="text-gray-700">To create a world-class platform for dialogue, learning, and collaboration that drives sustainable community development and social progress.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-2xl font-bold text-blue-900 mb-4">✨ Our Values</h4>
            <ul className="text-gray-700 space-y-2">
              <li>• Excellence & Quality</li>
              <li>• Inclusivity & Equity</li>
              <li>• Innovation & Vision</li>
              <li>• Integrity & Trust</li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-2xl font-bold text-blue-900 mb-4">🌍 Our Impact</h4>
            <p className="text-gray-700">Over 3,000+ professionals impacted, 50+ corporate partnerships, and countless initiatives that have improved community outcomes across multiple nations.</p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-900 to-yellow-600 text-white p-12 rounded-xl text-center">
          <h3 className="text-3xl font-bold mb-4">Be Part of Our Legacy</h3>
          <p className="text-lg mb-8 text-blue-100">Join us for the 3rd Edition - a celebration of excellence, innovation, and community.</p>
          <Link href="/register" className="inline-block bg-white text-blue-900 font-bold px-10 py-4 rounded-lg hover:bg-blue-50 transition text-lg">
            Register for the Event
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2026 Ajiboshin Platform. All rights reserved.</p>
          <p className="text-sm text-gray-300 mt-2">A VVIP Presidential Event | Celebrating Excellence Since 1999</p>
        </div>
      </footer>
    </main>
  );
}
