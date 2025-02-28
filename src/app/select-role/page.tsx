'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SelectRole() {
  const { ready, authenticated } = usePrivy();
  const router = useRouter();

  useEffect(() => {
    if (ready && !authenticated) {
      router.push('/');
    }
  }, [ready, authenticated, router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center mb-8">
            Select Your Role
          </h1>

          <div className="space-y-6">
            {/* Admin Option */}
            <div className="p-4 border rounded-lg">
              <h2 className="text-xl font-semibold mb-4">For Admins</h2>
              <p className="text-gray-600 mb-4">
                Create and manage verification requests
              </p>
              <button
                onClick={() => router.push('/admin/dashboard')}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Continue as Admin
              </button>
            </div>

            {/* User Option */}
            <div className="p-4 border rounded-lg">
              <h2 className="text-xl font-semibold mb-4">For Users</h2>
              <p className="text-gray-600 mb-4">
                Verify your credentials using received links
              </p>
              <button
                onClick={() => router.push('/user/dashboard')}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                Continue as User
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}