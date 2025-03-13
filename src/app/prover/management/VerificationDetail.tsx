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
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import useApi from "@/hooks/useApi";
import {
  formatDate,
  formatWalletAddress,
  mappingTypeToTitle,
  VerificationStatus,
} from "@/lib/utils";
import { useRouter } from "next/navigation";
import { IncomeDetails } from "../components/IncomeDetail";
interface VerificationDetailProps {
  id: string;
  onBack: () => void;
}
export const VerificationDetail = React.memo(
  ({ id, onBack }: VerificationDetailProps) => {
    const router = useRouter();
    const getRequestDetails = useApi({
      key: ["getVerifierDetails", id],
      url: `/verification/sessions/${id}`,
      method: "GET",
      validateParams: () => !id,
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
        case VerificationStatus.VERIFIED:
        case VerificationStatus.COMPLETED:
          return "bg-emerald-50 text-emerald-700";
        case VerificationStatus.REVIEWING:
          return "bg-blue-50 text-blue-700";
        case VerificationStatus.PENDING:
          return "bg-amber-50 text-amber-700";
        case VerificationStatus.REJECTED:
        case VerificationStatus.FAILED:
          return "bg-red-50 text-red-700";
        default:
          return "bg-gray-50 text-gray-700";
      }
    };

    const getStatusIcon = (status: VerificationStatus) => {
      switch (status) {
        case VerificationStatus.VERIFIED:
        case VerificationStatus.COMPLETED:
          return <CheckCircle size={16} />;
        case VerificationStatus.PENDING:
          return <Clock size={16} />;
        case VerificationStatus.REJECTED:
          return <XCircle size={16} />;
        default:
          return <AlertCircle size={16} />;
      }
    };

    return (
      <div className="p-6 bg-gray-50 min-h-full">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button
            onClick={onBack}
            className="mr-4 p-2 hover:bg-gray-100 rounded-lg "
          >
            <ArrowLeft size={20} className="text-white" />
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
            {getRequestDetails?.data?.status ===
              VerificationStatus.REJECTED && (
              <Card className="relative overflow-hidden bg-gradient-to-r from-red-50 to-rose-50 rounded-xl shadow-lg border-l-4 border-red-500 p-6 animate-fadeIn">
                <CardHeader className="absolute inset-0 opacity-10">
                  <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-red-500" />
                  <div className="absolute -left-4 -bottom-4 w-32 h-32 rounded-full bg-red-500" />
                </CardHeader>
                <CardContent className="relative">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                      <XCircle className="w-6 h-6 text-red-600 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-red-900">
                        Verification Rejected
                      </h3>
                      <p className="text-sm text-red-600">
                        Action required to proceed
                      </p>
                    </div>
                  </div>
                  <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-lg border border-red-200 p-4 mb-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                      <p className="text-red-800 font-medium leading-relaxed">
                        {getRequestDetails?.data?.rejectionReason}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end space-x-3">
                    <Button className="px-4 py-2 text-sm font-medium text-red-700 hover:text-red-800 transition-colors bg-white">
                      Contact Support
                    </Button>
                    <Button
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors inline-flex items-center"
                      onClick={() => {
                        router.push(
                          `/prover/verification/verify?sessionId=${id}`
                        );
                      }}
                    >
                      Start verification again
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Proof Details
                </h3>
                <Shield className="text-blue-600" size={24} />
              </div>
              <div className="space-y-4">
                {getRequestDetails?.data?.status ===
                  VerificationStatus.COMPLETED &&
                  getRequestDetails?.data?.proofs && (
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-gray-900">
                          Income Verification Details
                        </h3>
                        <Shield className="text-blue-600" size={24} />
                      </div>
                      <IncomeDetails
                        transactions={
                          getRequestDetails?.data?.proofs.publicData || []
                        }
                      />
                    </div>
                  )}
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
                    </div>
                    <div className="space-y-2">
                      {Object.keys(step.parameters).map((subKey) => (
                        <div
                          key={subKey}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-gray-600">
                            {subKey.charAt(0).toUpperCase() + subKey.slice(1)}:
                          </span>
                          <span className="text-gray-900">
                            {String(step.parameters[subKey])}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Deadline</span>
                        <span className="text-gray-900">
                          {formatDate(step.expiresAt)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Status</span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            step.status
                          )}`}
                        >
                          {getStatusIcon(step.status)}
                          <span>
                            {step.status.charAt(0).toUpperCase() +
                              step.status.slice(1)}
                          </span>
                        </span>
                      </div>
                      {step.status === VerificationStatus.VERIFIED &&
                        step?.proofData?.publicData && (
                          <div className="rounded-xl">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-md font-medium text-gray-900">
                                Income Verification Details
                              </h3>
                              <Shield className="text-blue-600" size={20} />
                            </div>
                            <IncomeDetails
                              transactions={step.proofData?.publicData || []}
                            />
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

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
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Actions
              </h3>
              <div className="space-y-3">
                <Button
                  className="w-full flex items-center justify-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium"
                  onClick={() => {
                    router.push(`/prover/verification/verify?sessionId=${id}`);
                  }}
                >
                  {getRequestDetails?.data?.status ===
                    VerificationStatus.COMPLETED ||
                  getRequestDetails?.data?.status ===
                    VerificationStatus.REVIEWING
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
  }
);

export default VerificationDetail;
