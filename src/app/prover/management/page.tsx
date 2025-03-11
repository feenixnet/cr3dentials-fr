"use client";
import React, { useEffect, useState } from "react";
import {
  Search,
  Filter,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { VerificationDetail } from "./VerificationDetail";
import { Button } from "@/components/ui/button";
import {
  formatDate,
  formatWalletAddress,
  VerificationStatus,
} from "@/lib/utils";
import { Input } from "@/components/ui/input";
import useApi from "@/hooks/useApi";

export const VerificationList = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedVerification, setSelectedVerification] = useState<
    string | null
  >(null);

  const getRequests = useApi({
    key: ["getRequests"],
    url: "/verification/verifier/sessions",
    method: "GET",
  }).get;

  useEffect(() => {
    getRequests?.refetch();
  }, []);

  const getStatusIcon = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.COMPLETED:
        return <CheckCircle size={16} className="text-emerald-500" />;
      case VerificationStatus.PENDING:
        return <Clock size={16} className="text-amber-500" />;
      case VerificationStatus.FAILED:
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return null;
    }
  };
  const getStatusColor = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.COMPLETED:
        return "bg-emerald-50 text-emerald-700";
      case VerificationStatus.PENDING:
        return "bg-amber-50 text-amber-700";
      case VerificationStatus.FAILED:
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };
  if (selectedVerification) {
    return (
      <VerificationDetail
        id={selectedVerification}
        onBack={() => setSelectedVerification(null)}
      />
    );
  }
  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Verifications
          </h2>
          <p className="text-gray-600">
            Manage and track your verification requests
          </p>
        </div>
      </div>
      {/* Filters and Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <Input
              type="text"
              placeholder="Search verifications..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <Button className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
            <Filter size={16} />
            <span>Filter</span>
          </Button>
          <Button className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
            <Calendar size={16} />
            <span>Date Range</span>
          </Button>
        </div>
        {/* Status Filters */}
        <div className="flex items-center space-x-2 mt-4">
          {["all", "pending", "completed", "failed"].map((status) => (
            <Button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                selectedStatus === status
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>
      </div>
      {/* Verifications List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {getRequests?.isFetching ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {(
              getRequests?.data && (getRequests?.data as any)?.verifierSessions
            )?.map((verification: any) => (
              <div
                key={verification.id}
                onClick={() => setSelectedVerification(verification.id)}
                className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {verification.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Requested by{" "}
                      {verification.requester.email ||
                        formatWalletAddress(
                          verification.requester.walletAddress
                        )}
                    </p>
                  </div>
                  <span
                    className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      verification.status as VerificationStatus
                    )}`}
                  >
                    {getStatusIcon(verification.status as VerificationStatus)}
                    <span className="ml-2">
                      {verification.status.charAt(0).toUpperCase() +
                        verification.status.slice(1)}
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span>Submitted: {formatDate(verification.createdAt)}</span>
                    <span>Deadline: {formatDate(verification.expiresAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
                    View Details <ArrowRight size={16} className="ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default VerificationList;
