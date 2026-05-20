'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateCountdown = () => {
      const eventDate = new Date('2026-10-30T09:00:00').getTime();
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / 1000 / 60) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    };

    calculateCountdown();
    const timer = setInterval(calculateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">
            <span className="text-blue-900">Ajiboshin</span>
            <span className="text-yellow-600"> Platform</span>
          </h1>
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

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
          Welcome to Ajiboshin Platform
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          A prestigious gathering celebrating community development, innovation, and leadership
        </p>

        {/* Countdown Timer */}
        <div className="bg-blue-900 text-white p-12 rounded-xl shadow-lg mb-12">
          <h3 className="text-2xl font-bold mb-8">Countdown to Main Event</h3>
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div className="bg-yellow-600 p-6 rounded-lg">
              <div className="text-4xl font-bold">{countdown.days}</div>
              <div className="text-sm mt-2">Days</div>
            </div>
            <div className="bg-yellow-600 p-6 rounded-lg">
              <div className="text-4xl font-bold">{countdown.hours}</div>
              <div className="text-sm mt-2">Hours</div>
            </div>
            <div className="bg-yellow-600 p-6 rounded-lg">
              <div className="text-4xl font-bold">{countdown.minutes}</div>
              <div className="text-sm mt-2">Minutes</div>
            </div>
            <div className="bg-yellow-600 p-6 rounded-lg">
              <div className="text-4xl font-bold">{countdown.seconds}</div>
              <div className="text-sm mt-2">Seconds</div>
            </div>
          </div>
          <p className="text-lg">October 30-31, 2026</p>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/register" className="bg-yellow-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-yellow-700 transition shadow-lg">
            Register Now
          </Link>
          <Link href="/events" className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-lg text-lg font-bold hover:bg-blue-50 transition">
            View Events
          </Link>
        </div>
      </section>

      {/* 4-in-1 Events Preview */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center text-blue-900 mb-12">The 4-in-1 Event</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'London Launch', date: 'Early Q4', icon: '🇬🇧' },
              { title: 'Nigeria Launch', date: 'Mid Q4', icon: '🇳🇬' },
              { title: 'Main Symposium', date: 'Oct 30', icon: '🎓' },
              { title: 'Coronation Dinner', date: 'Oct 31', icon: '🎭' },
            ].map((event, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition text-center">
                <div className="text-4xl mb-4">{event.icon}</div>
                <h4 className="text-xl font-bold text-blue-900 mb-2">{event.title}</h4>
                <p className="text-gray-600">{event.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2026 Ajiboshin Platform. All rights reserved.</p>
          <p className="text-sm text-gray-300 mt-2">A VVIP Presidential Event</p>
        </div>
      </footer>
    </main>
  );
}
