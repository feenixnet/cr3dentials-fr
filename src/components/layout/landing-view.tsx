"use client";
import React from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export const LandingView = () => {
  const router = useRouter();
  return (
    <div className="min-h-screen from-gray-50 to-white flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-2xl mx-auto">
        {/* Logo and Branding */}
        <div className="mb-8 flex items-center justify-center">
          <Image 
            src="/logo.svg" 
            alt="Cr3dentials Logo" 
            width={48} 
            height={48} 
          />
          <h1 className="text-4xl font-bold text-gray-900 ml-3">Cr3dentials</h1>
        </div>
        {/* Welcome Message */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Welcome to Secure Credential Verification
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          Create and manage verification requests with end-to-end encryption and
          blockchain security.
        </p>
        {/* Create Request Button */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <button
            onClick={() => router.push("/requester/verification")}
            className="inline-flex items-center px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create New Request
            <ArrowRight size={20} className="ml-2" />
          </button>
          <button
            onClick={() => router.push("/prover")}
            className="inline-flex items-center px-6 py-3 text-lg font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
          >
            View Verification Requests
            <ArrowRight size={20} className="ml-2" />
          </button>
        </div>
        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Image 
                src="/locked.svg" 
                alt="Secure Verification" 
                width={24} 
                height={24} 
              />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">
              Secure and Private Verification
            </h3>
            <p className="text-gray-600 text-sm">
              End-to-end encrypted verification process
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Image 
                src="/lightning.svg" 
                alt="Easy Management" 
                width={24} 
                height={24} 
              />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Easy Management</h3>
            <p className="text-gray-600 text-sm">
              Track and manage all verification requests
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Image 
                src="/nodes.svg" 
                alt="Blockchain Based" 
                width={24} 
                height={24} 
              />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">
              Blockchain Based
            </h3>
            <p className="text-gray-600 text-sm">
              Immutable proof of verification onchain
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
