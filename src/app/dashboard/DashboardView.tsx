import React from "react";
import { VerificationCard } from "./VerificationCard";
export const DashboardView = () => {
  return (
    <div className="p-6 bg-gray-50 h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
        <p className="text-gray-600">
          Welcome back, here's your verification overview
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <VerificationCard 
          type="Income Verification" 
          status="pending" 
          date="Oct 15, 2023" 
          user="Alice Johnson" 
        />
        <VerificationCard 
          type="Account Verification" 
          status="verified" 
          date="Oct 14, 2023" 
          user="Bob Smith" 
        />
        <VerificationCard 
          type="Identity Verification" 
          status="failed" 
          date="Oct 13, 2023" 
          user="Carol Williams" 
        />
      </div>
    </div>
  );
};