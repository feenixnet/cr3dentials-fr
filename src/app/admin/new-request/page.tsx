'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function NewRequest() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    customerFullName: '',
    contactMethod: 'email',
    emailAddress: '',
    phoneNumber: '',
    requiredStatementPeriod: '3 months',
    minimumMonthlyIncome: '',
    minimumAccountBalance: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Verification parameters:', formData);
    // Handle form submission logic here
  };

  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Set Verification Parameters</h1>
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="text-gray-600 hover:text-gray-800"
          >
            Back to Home
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Customer Full Name */}
            <div>
              <label className="block text-blue-600 font-medium mb-2">
                Customers Full Name
              </label>
              <input
                type="text"
                value={formData.customerFullName}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  customerFullName: e.target.value
                }))}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>

            {/* Contact Method */}
            <div>
              <label className="block text-blue-600 font-medium mb-2">
                Contact Method
              </label>
              <div className="space-x-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    value="email"
                    checked={formData.contactMethod === 'email'}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      contactMethod: e.target.value
                    }))}
                    className="mr-2"
                  />
                  Email
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    value="phone"
                    checked={formData.contactMethod === 'phone'}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      contactMethod: e.target.value
                    }))}
                    className="mr-2"
                  />
                  Phone
                </label>
              </div>
            </div>

            {/* Conditional Contact Input */}
            <div>
              <label className="block text-blue-600 font-medium mb-2">
                {formData.contactMethod === 'email' ? 'Email Address' : 'Phone Number'}
              </label>
              {formData.contactMethod === 'email' ? (
                <input
                  type="email"
                  value={formData.emailAddress}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    emailAddress: e.target.value
                  }))}
                  className="w-full p-2 border rounded-lg"
                  placeholder="johndoe@example.com"
                  required
                />
              ) : (
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    phoneNumber: e.target.value
                  }))}
                  className="w-full p-2 border rounded-lg"
                  placeholder="+1 (555) 000-0000"
                  required
                />
              )}
            </div>

            {/* Required Statement Period */}
            <div>
              <label className="block text-blue-600 font-medium mb-2">
                Required Statement Period
              </label>
              <select
                value={formData.requiredStatementPeriod}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  requiredStatementPeriod: e.target.value
                }))}
                className="w-full p-2 border rounded-lg"
                required
              >
                <option value="3 months">3 months</option>
                <option value="6 months">6 months</option>
                <option value="12 months">12 months</option>
              </select>
            </div>

            {/* Minimum Monthly Income */}
            <div>
              <label className="block text-blue-600 font-medium mb-2">
                Minimum Monthly Income
              </label>
              <input
                type="number"
                value={formData.minimumMonthlyIncome}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  minimumMonthlyIncome: e.target.value
                }))}
                className="w-full p-2 border rounded-lg"
                placeholder="$2500.00"
                required
              />
            </div>

            {/* Minimum Account Balance */}
            <div>
              <label className="block text-blue-600 font-medium mb-2">
                Minimum account balance monthly
              </label>
              <input
                type="number"
                value={formData.minimumAccountBalance}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  minimumAccountBalance: e.target.value
                }))}
                className="w-full p-2 border rounded-lg"
                placeholder="$500"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 text-lg"
            >
              Send Verification Link
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}