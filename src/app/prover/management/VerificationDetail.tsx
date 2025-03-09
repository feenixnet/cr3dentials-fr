"use client";
import React, { useEffect } from "react";
import {
  ArrowLeft,
  Clock,
  Shield,
  CheckCircle,
  AlertCircle,
  Download,
  Share2,
  ArrowRight,
  FilterIcon,
  SearchIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import useApi from "@/hooks/useApi";
import {
  formatDate,
  formatWalletAddress,
  mappingTypeToTitle,
  VerificationStatus,
} from "@/lib/utils";
import { useRouter } from "next/navigation";
interface VerificationDetailProps {
  id: string;
  onBack: () => void;
}
export const VerificationDetail = ({ id, onBack }: VerificationDetailProps) => {
  const router = useRouter();
  const getRequestDetails = useApi({
    key: ["getVerifierDetails", id],
    url: `/verification/sessions/${id}`,
    method: "GET",
  }).get;

  useEffect(() => {
    getRequestDetails?.refetch();
  }, []);

  const getIcon = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.COMPLETED:
        return <CheckCircle size={24} className="text-emerald-500" />;
      case VerificationStatus.PENDING:
        return <Clock size={24} className="text-amber-500" />;
      case VerificationStatus.FAILED:
        return <AlertCircle size={24} className="text-red-500" />;
      case VerificationStatus.REVIEWING:
        return <SearchIcon size={24} className="text-blue-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.COMPLETED:
        return "bg-emerald-50 text-emerald-700";
      case VerificationStatus.REVIEWING:
        return "bg-blue-50 text-blue-700";
      case VerificationStatus.PENDING:
        return "bg-amber-50 text-amber-700";
      case VerificationStatus.FAILED:
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-full">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Button
          onClick={onBack}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <ArrowLeft size={20} className="text-gray-500" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {getRequestDetails?.data?.title}
          </h2>
          <p className="text-gray-600">
            Requested by{" "}
            {getRequestDetails?.data?.requester.email ||
              formatWalletAddress(
                getRequestDetails?.data?.requester.walletAddress
              )}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Proof Details */}
          <Card className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Proof Details
              </h3>
              <Shield className="text-blue-600" size={24} />
            </div>
            <div className="space-y-4">
              {getRequestDetails?.data?.verificationSteps.map((step: any) => (
                <div key={step.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-gray-900">
                      {
                        mappingTypeToTitle[
                          step.stepType as keyof typeof mappingTypeToTitle
                        ]
                      }
                    </h4>
                    {getIcon(step.status as VerificationStatus)}
                  </div>
                  <div className="space-y-2">
                    {Object.keys(JSON.parse(step.parameters)).map((subKey) => (
                      <div
                        key={subKey}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-gray-600">
                          {subKey.charAt(0).toUpperCase() + subKey.slice(1)}:
                        </span>
                        <span className="text-gray-900">
                          {String(JSON.parse(step.parameters)[subKey])}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Deadline</span>
                      <span className="text-gray-900">
                        {formatDate(step.expiresAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          {/* Privacy Settings */}
          <Card className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Privacy Settings
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Data Retention
                  </p>
                  <p className="text-xs text-gray-500">
                    Control how long your proof is stored
                  </p>
                </div>
                <div>30 days</div>
              </div>
            </div>
          </Card>
        </div>
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Submitted</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(getRequestDetails?.data?.createdAt)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Deadline</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(getRequestDetails?.data?.expiresAt)}
                </span>
              </div>
              <div className={`flex items-center justify-between `}>
                <span className="text-sm text-gray-600">Status</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 gap-2 rounded-full text-xs font-medium ${getStatusColor(
                    getRequestDetails?.data?.status as VerificationStatus
                  )}`}
                >
                  {getIcon(
                    getRequestDetails?.data?.status as VerificationStatus
                  )}
                  {getRequestDetails?.data?.status}
                </span>
              </div>
            </div>
          </Card>
          {/* Actions */}
          <Card className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <Button
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium"
                onClick={() => {
                  router.push(`/prover/verification/verify?id=${id}`);
                }}
              >
                {getRequestDetails?.data?.status ===
                  VerificationStatus.COMPLETED ||
                getRequestDetails?.data?.status === VerificationStatus.REVIEWING
                  ? "View Request"
                  : "Process Request"}
                <ArrowRight size={16} />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
