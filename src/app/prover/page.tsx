"use client";
import React, { useEffect } from "react";
import { Clock, Shield, AlertCircle, ArrowRight } from "lucide-react";
import { PendingRequestCard } from "./PendingRequestCard";
import { StatsOverview } from "./StatsOverview";
import useApi from "@/hooks/useApi";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { formatDate, formatWalletAddress } from "@/lib/utils";
export const ProverDashboard = () => {
  const router = useRouter();
  const getRequests = useApi({
    key: ["getRequests"],
    url: "/verification/verifier/sessions",
    method: "GET",
  }).get;

  useEffect(() => {
    getRequests?.refetch();
  }, []);

  console.log(getRequests?.data);
  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Prover Dashboard
        </h2>
        <p className="text-gray-600">
          Manage your verification requests and proofs
        </p>
      </div>
      <StatsOverview />
      {/* Pending Requests */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Pending Requests
          </h3>
          <Button
            onClick={() => router.push("/prover/management")}
            className="flex items-center text-sm text-blue-600 hover:text-blue-700 bg-white"
          >
            View all
            <ArrowRight size={16} className="ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {getRequests?.data?.verifierSessions?.map((request: any) => (
            <PendingRequestCard
              key={request.id}
              type={request.title}
              id={request.id}
              requester={
                request.requester.email ||
                formatWalletAddress(request.requester.walletAddress)
              }
              deadline={formatDate(request.expiresAt)}
              steps={request.verificationSteps}
            />
          ))}
        </div>
      </div>
      {/* Privacy Notice */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <Shield className="text-blue-600 mt-0.5" size={20} />
          <div className="ml-3">
            <h4 className="text-sm font-medium text-blue-900">
              Your Privacy is Protected
            </h4>
            <p className="mt-1 text-sm text-blue-700">
              All verifications are encrypted and you maintain control over your
              data. Learn more about our privacy practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProverDashboard;
