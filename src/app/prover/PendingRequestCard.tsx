import React, { Suspense } from "react";
import {
  Clock,
  AlertCircle,
  CheckCircle,
  Activity,
  Power,
  XCircle,
  Eye,
  Loader2,
  Cog,
} from "lucide-react";
import {
  calculateTimeLeft,
  mappingTypeToTitle,
  VerificationStatus,
} from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
interface Step {
  stepType: string;
  status: VerificationStatus;
}
interface PendingRequestCardProps {
  id: string;
  type: string;
  requester: string;
  deadline: string;
  steps: Step[];
  requestStatus: VerificationStatus;
}
export const PendingRequestCard = React.memo(
  ({
    id,
    type,
    requester,
    deadline,
    steps,
    requestStatus,
  }: PendingRequestCardProps) => {
    const router = useRouter();
    const getStepIcon = (status: VerificationStatus) => {
      switch (status) {
        case VerificationStatus.VERIFIED:
        case VerificationStatus.COMPLETED:
          return <CheckCircle size={16} className="text-emerald-500" />;
        case VerificationStatus.ERROR:
          return <AlertCircle size={16} className="text-red-500" />;
        default:
          return <Clock size={16} className="text-gray-400" />;
      }
    };

    const getSessionStatusInfo = (status: VerificationStatus) => {
      switch (status) {
        case VerificationStatus.VERIFIED:
          return {
            icon: <CheckCircle size={14} />,
            color: "text-emerald-600 bg-emerald-50",
            label: "Verified",
          };
        case VerificationStatus.PENDING:
          return {
            icon: <Clock size={14} />,
            color: "text-amber-600 bg-amber-50",
            label: "Pending",
          };
        case VerificationStatus.REJECTED:
          return {
            icon: <XCircle size={14} />,
            color: "text-red-600 bg-red-50",
            label: "Rejected",
          };
        case VerificationStatus.REVIEWING:
          return {
            icon: <Eye size={14} />,
            color: "text-purple-600 bg-purple-50",
            label: "Under Review",
          };
        case VerificationStatus.COMPLETED:
          return {
            icon: <CheckCircle size={14} />,
            color: "text-emerald-600 bg-emerald-50",
            label: "Completed",
          };

        case VerificationStatus.FAILED:
          return {
            icon: <XCircle size={14} />,
            color: "text-red-600 bg-red-50",
            label: "Failed",
          };

        case VerificationStatus.PROCESSING:
          return {
            icon: <Cog size={14} className="animate-spin" />,
            color: "text-blue-600 bg-blue-50",
            label: "Processing",
          };
        default:
          return {
            icon: <Activity size={14} />,
            color: "text-gray-600 bg-gray-50",
            label: "Unknown",
          };
      }
    };
    const sessionStatusInfo = getSessionStatusInfo(requestStatus);

    const shouldBeginVerification = React.useMemo(
      () => !steps.every((step) => step.status === VerificationStatus.VERIFIED),
      [steps]
    );
    return (
      <Card
        className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow"
        onClick={() => router.push(`/prover/detail?id=${id}`)}
      >
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-medium text-gray-900">{type}</h3>
            <p className="text-sm text-gray-500">From {requester}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${sessionStatusInfo.color}`}
            >
              {sessionStatusInfo.icon}
              {sessionStatusInfo.label}
            </span>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center text-sm">
              {getStepIcon(step.status)}
              <span className="ml-2 text-gray-600">
                {
                  mappingTypeToTitle[
                    step.stepType as keyof typeof mappingTypeToTitle
                  ]
                }
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div className="flex items-center text-sm text-gray-500">
            <Clock size={16} className="mr-1" />
            Due {deadline}
          </div>
          {shouldBeginVerification && (
            <Button
              onClick={() =>
                router.push(`/prover/verification/verify?sessionId=${id}`)
              }
              className="px-3 py-1 text-sm font-medium"
            >
              Begin Verification
            </Button>
          )}
        </div>
      </Card>
    );
  }
);
