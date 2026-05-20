'use client';

import Link from 'next/link';

export default function ContactPage() {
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
          <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-blue-100">We're here to help with any questions about the Ajiboshin Platform</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="text-3xl">📧</div>
                <div>
                  <h3 className="font-bold text-blue-900 mb-1">Email</h3>
                  <p className="text-gray-700">admin@ajiboshinplatform.com</p>
                  <p className="text-gray-700">support@ajiboshinplatform.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">📱</div>
                <div>
                  <h3 className="font-bold text-blue-900 mb-1">WhatsApp</h3>
                  <p className="text-gray-700">+234 (XXX) XXX-XXXX</p>
                  <p className="text-sm text-gray-600">Available 24/7 for urgent inquiries</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">📍</div>
                <div>
                  <h3 className="font-bold text-blue-900 mb-1">Headquarters</h3>
                  <p className="text-gray-700">Lagos, Nigeria</p>
                  <p className="text-gray-700">London, United Kingdom</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-blue-900 text-white rounded-lg flex items-center justify-center hover:bg-yellow-600 transition">
                  f
                </a>
                <a href="#" className="w-12 h-12 bg-blue-900 text-white rounded-lg flex items-center justify-center hover:bg-yellow-600 transition">
                  🐦
                </a>
                <a href="#" className="w-12 h-12 bg-blue-900 text-white rounded-lg flex items-center justify-center hover:bg-yellow-600 transition">
                  📷
                </a>
                <a href="#" className="w-12 h-12 bg-blue-900 text-white rounded-lg flex items-center justify-center hover:bg-yellow-600 transition">
                  in
                </a>
              </div>
              <p className="text-sm text-gray-600 mt-4">Use #AjiboshinPlatform on social media</p>
            </div>
          </div>

          {/* Quick FAQ */}
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-8">Quick Answers</h2>
            
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">📌 Registration Deadline?</h3>
                <p className="text-gray-700">Early bird registration closes October 15. Final registration October 25.</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">🎟️ Do I need the QR code?</h3>
                <p className="text-gray-700">Yes. You'll need your unique QR code for entry. It will be emailed immediately after registration.</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">💼 Sponsorship Inquiries?</h3>
                <p className="text-gray-700">Contact: sponsorship@ajiboshinplatform.com for information on sponsorship packages.</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">🎥 Media/Press Credentials?</h3>
                <p className="text-gray-700">Submit your request to: press@ajiboshinplatform.com by October 10.</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">📡 Virtual Attendance?</h3>
                <p className="text-gray-700">Limited virtual passes available. Select "Virtual" during registration.</p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-2">♿ Accessibility?</h3>
                <p className="text-gray-700">All venues are fully accessible. Contact support with specific needs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-gradient-to-r from-blue-900 to-yellow-600 text-white py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">Stay Updated</h3>
          <p className="text-lg text-blue-100 mb-8">Subscribe to receive event updates, speaker announcements, and exclusive content.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800 transition">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li><Link href="/home">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/events">Events</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Event Info</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li><Link href="/register">Register</Link></li>
                <li><a href="#">Sponsorship</a></li>
                <li><a href="#">Media Kit</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center">
            <p>&copy; 2026 Ajiboshin Platform. All rights reserved.</p>
            <p className="text-sm text-blue-300 mt-2">A VVIP Presidential Event | Celebrating Excellence Since 1999</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
