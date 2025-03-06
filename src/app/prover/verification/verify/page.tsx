"use client";
import React, {
  useState,
  Fragment,
  useEffect,
  Suspense,
  useCallback,
} from "react";
import { ReclaimVerification } from "../steps/ReclaimVerificaton";
import { ProofReview } from "../steps/ProofReview";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSearchParams, useRouter } from "next/navigation";
import useApi from "@/hooks/useApi";
import { mappingTypeToTitle, VerificationStatus } from "@/lib/utils";

const VerificationProcess = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const getRequestDetails = useApi({
    key: ["getVerifierDetails", id],
    url: `/verification/sessions/${id}`,
    method: "GET",
  }).get;

  const [currentStep, setCurrentStep] = useState(0);

  const steps = React.useMemo(() => {
    return (
      getRequestDetails?.data?.verificationSteps.sort(
        (a: any, b: any) => a.order - b.order
      ) || []
    );
  }, [getRequestDetails?.data]);

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    getRequestDetails?.refetch();
  }, []);

  useEffect(() => {}, [getRequestDetails?.data]);

  const renderStep = useCallback(() => {
    console.log(currentStep);
    switch (currentStep) {
      case steps.length:
        return <ProofReview steps={steps} onGoBack={handleBack} />;
      default:
        return (
          <ReclaimVerification
            stepId={steps[currentStep]?.id}
            proofType={steps[currentStep]?.stepType}
            onComplete={() => setCurrentStep((prev) => prev + 1)}
          />
        );
    }
  }, [currentStep, steps]);

  const isStepComplete = (step: any) => {
    if (typeof step === "number") {
      return steps[step - 1]?.status === VerificationStatus.VERIFIED;
    }
    switch (step.status) {
      case VerificationStatus.VERIFIED:
        return true;
      case VerificationStatus.FAILED:
        return false;
      default:
        return false;
    }
  };

  const canProceed = () => {
    if (currentStep === steps.length - 1) return true;
    return isStepComplete(currentStep);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">
          Complete Verification
        </h2>
        <p className="text-gray-600">
          Follow the steps below to complete your verification using Reclaim
          Protocol
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center">
          {steps.map((step: any, index: number) => (
            <Fragment key={step.id}>
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center
                    ${
                      isStepComplete(step)
                        ? "bg-emerald-600 text-white"
                        : index <= currentStep
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                >
                  {isStepComplete(step) ? <CheckCircle size={16} /> : index + 1}
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  {
                    mappingTypeToTitle[
                      step.stepType as keyof typeof mappingTypeToTitle
                    ]
                  }
                </span>
              </div>
              {index < steps.length && (
                <div className="flex-1 h-px bg-gray-200 mx-4" />
              )}
            </Fragment>
          ))}
          <Fragment>
            <div className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center
                    ${
                      isStepComplete(steps.length + 1)
                        ? "bg-emerald-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
              >
                {isStepComplete(steps.length + 1) ? (
                  <CheckCircle size={16} />
                ) : (
                  steps.length + 1
                )}
              </div>
              <span className="ml-2 text-sm font-medium text-gray-900">
                "Review"
              </span>
            </div>
          </Fragment>
        </div>
      </div>

      {/* Step Content */}
      <Card className="mb-6">
        <CardContent className="p-6">{renderStep()}</CardContent>
      </Card>
    </div>
  );
};
export const VerificationProcessPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerificationProcess />
    </Suspense>
  );
};

export default VerificationProcessPage;
