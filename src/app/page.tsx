'use client';

import { usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { login, ready, authenticated } = usePrivy();
  const router = useRouter();

  // Don't render anything until Privy is ready
  if (!ready) {
    return null;
  }

  // Only redirect after authentication
  if (authenticated) {
    router.push('/select-role');
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center mb-8">
            Welcome to Cr3dentials
          </h1>
          
          <button
            onClick={() => {
              try {
                login();
              } catch (error) {
                console.error('Login error:', error);
              }
            }}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Get Started
          </button>
        </div>
      </div>
    </main>
  );
}