'use client';

import { useRouter } from 'next/navigation';

export default function UserDashboard() {
  const router = useRouter();

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">User Dashboard</h1>
          <button
            onClick={() => router.push('/')}
            className="text-gray-600 hover:text-gray-800"
          >
            Back to Home
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-xl font-semibold mb-6">Your Verification Requests</h2>
          
          {/* Placeholder for when no requests exist */}
          <div className="text-center py-8 border-2 border-dashed rounded-lg">
            <p className="text-gray-600">
              No verification requests yet. When you receive a verification link via email, 
              you'll be able to complete the verification process here.
            </p>
          </div>

          {/* Example of how a request would look (commented out for now) */}
          {/*
          <div className="mt-4 border rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">Identity Verification</h3>
                <p className="text-sm text-gray-600">Expires: Dec 31, 2024</p>
              </div>
              <span className="px-2 py-1 text-sm bg-yellow-100 text-yellow-800 rounded">
                Pending
              </span>
            </div>
            <button className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
              Complete Verification
            </button>
          </div>
          */}
        </div>
      </div>
    </main>
  );
}