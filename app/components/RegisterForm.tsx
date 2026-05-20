'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function RegisterForm() {
  const searchParams = useSearchParams();
  const eventParam = searchParams.get('event') || 'main-symposium';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    eventType: eventParam,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/events/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: 'Registration successful! Check your email for your QR code and confirmation.',
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          organization: '',
          eventType: formData.eventType,
        });
      } else {
        setMessage({
          type: 'error',
          text: data.error || 'Registration failed. Please try again.',
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'An error occurred. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-12 rounded-xl shadow-lg">
      {/* Event Selection */}
      <div className="mb-8">
        <label className="block text-lg font-bold text-blue-900 mb-3">Event *</label>
        <select
          name="eventType"
          value={formData.eventType}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none text-gray-700"
        >
          <option value="london-launch">London Launch</option>
          <option value="nigeria-launch">Nigeria Launch</option>
          <option value="main-symposium">Main Symposium (Oct 30)</option>
          <option value="coronation-dinner">Coronation Dinner (Oct 31)</option>
        </select>
      </div>

      {/* Personal Information */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-lg font-bold text-blue-900 mb-3">First Name *</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none"
            placeholder="Your first name"
          />
        </div>
        <div>
          <label className="block text-lg font-bold text-blue-900 mb-3">Last Name *</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none"
            placeholder="Your last name"
          />
        </div>
      </div>

      {/* Contact Information */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-lg font-bold text-blue-900 mb-3">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none"
            placeholder="your.email@example.com"
          />
        </div>
        <div>
          <label className="block text-lg font-bold text-blue-900 mb-3">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      {/* Organization */}
      <div className="mb-8">
        <label className="block text-lg font-bold text-blue-900 mb-3">Organization / Company</label>
        <input
          type="text"
          name="organization"
          value={formData.organization}
          onChange={handleChange}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-600 focus:outline-none"
          placeholder="Your organization"
        />
      </div>

      {/* Messages */}
      {message && (
        <div className={`p-4 rounded-lg mb-8 ${
          message.type === 'success'
            ? 'bg-green-100 text-green-800 border-l-4 border-green-600'
            : 'bg-red-100 text-red-800 border-l-4 border-red-600'
        }`}>
          {message.text}
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 p-6 rounded-lg mb-8 border-l-4 border-yellow-600">
        <p className="text-gray-700 mb-2">
          <strong>✓ What happens next:</strong>
        </p>
        <ul className="text-gray-700 space-y-1 text-sm">
          <li>• You'll receive a confirmation email immediately</li>
          <li>• Your unique QR code will be attached to the email</li>
          <li>• Present the QR code at check-in on event day</li>
          <li>• Event details will be sent 24 hours before</li>
        </ul>
      </div>

      {/* Terms */}
      <div className="mb-8 text-sm text-gray-600">
        <p>By registering, you agree to receive event updates and communications from the Ajiboshin Platform.</p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-yellow-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-yellow-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing Registration...' : 'Complete Registration'}
      </button>

      {/* Questions */}
      <div className="mt-8 text-center">
        <p className="text-gray-700 mb-4">Have questions?</p>
        <Link href="/contact" className="text-yellow-600 font-bold hover:text-yellow-700">
          Contact our support team
        </Link>
      </div>
    </form>
  );
}
