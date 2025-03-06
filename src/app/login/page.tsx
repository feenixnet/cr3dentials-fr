"use client";

import { useEffect, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useSidebar } from "@/components/ui/sidebar";

export default function LoginPage() {
  const { login, authenticated } = usePrivy();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { setOpen } = useSidebar();
  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await login();
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      router.push("/");
    } else {
      localStorage.clear();
      setOpen(false);
    }
  }, [authenticated]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome to Cr3dentials
            </h1>
            <p className="text-gray-600">
              Secure your credentials on the blockchain
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center"
              >
                <span>Get Started</span>
              </button>

              <p className="text-center text-sm text-gray-600">
                Privy will provide multiple login options including email,
                wallet, and social logins
              </p>
            </div>
          )}

          <div className="mt-8 text-center text-sm text-gray-600">
            By signing in, you agree to our{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
