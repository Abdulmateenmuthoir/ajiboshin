'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import RegisterForm from '@/app/components/RegisterForm';

export default function RegisterPage() {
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
            <Link href="/register" className="text-yellow-600 font-semibold">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Event Registration</h1>
          <p className="text-xl text-blue-100">Secure your spot at the Ajiboshin Platform</p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <Suspense fallback={<div className="bg-white p-12 rounded-xl shadow-lg text-center">Loading form...</div>}>
          <RegisterForm />
        </Suspense>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2026 Ajiboshin Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
