import React, { Suspense } from "react";
import { Clock, AlertCircle, CheckCircle } from "lucide-react";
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
}
export const PendingRequestCard = ({
  id,
  type,
  requester,
  deadline,
  steps,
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

  const shouldBeginVerification = React.useMemo(
    () => !steps.every((step) => step.status === VerificationStatus.VERIFIED),
    [steps]
  );
  return (
    <Card className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-medium text-gray-900">{type}</h3>
          <p className="text-sm text-gray-500">From {requester}</p>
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
            onClick={() => router.push(`/prover/verification/verify?id=${id}`)}
            className="px-3 py-1 text-sm font-medium"
          >
            Begin Verification
          </Button>
        )}
      </div>
    </Card>
  );
};
