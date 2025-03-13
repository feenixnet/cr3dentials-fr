"use client";
import { Card, CardContent } from "@/components/ui/card";
import { DetailSkeleton } from "@/components/ui/loading";
import { usePoll } from "@/hooks/use-poll";
import useApi from "@/hooks/useApi";
import { mappingTypeToTitle, VerificationStatus } from "@/lib/utils";
import { CheckCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, {
  Fragment,
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import { BankConnection } from "../steps/BankConnection";
import { ProofReview } from "../steps/ProofReview";
import { ReclaimVerification } from "../steps/ReclaimVerificaton";

const VerificationProcess = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("sessionId");
  const stepId = searchParams.get("stepId");
  const getRequestDetails = useApi({
    key: ["getVerifierDetails", id || ""],
    url: `/verification/sessions/${id}`,
    method: "GET",
    validateParams: () => !id,
  }).get;

  const [currentStep, setCurrentStep] = useState(0);

  const steps = React.useMemo(() => {
    const verificationSteps =
      getRequestDetails?.data?.verificationSteps.sort(
        (a: any, b: any) => a.order - b.order
      ) || [];

    return [
      {
        id: "bank",
        title: "Bank Connection",
        type: "template",
      },
      ...verificationSteps,
      {
        id: "review",
        title: "Review & Submit",
        type: "template",
      },
    ];
  }, [getRequestDetails?.data]);

  useEffect(() => {
    if (stepId && steps.length > 2) {
      setCurrentStep(steps.findIndex((step) => step.id === stepId));
    }
  }, [stepId, steps]);

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const renderStep = useCallback(() => {
    if (steps.length <= 2) {
      return <div>Fetching steps...</div>;
    }
    switch (currentStep) {
      case 0:
        return (
          <BankConnection
            session={getRequestDetails?.data}
            isLoading={getRequestDetails?.isFetching}
            onUpdate={() => setCurrentStep((prev) => prev + 1)}
          />
        );
      case steps.length - 1:
        return (
          <ProofReview
            session={getRequestDetails?.data}
            steps={steps}
            onGoBack={handleBack}
            isLoading={getRequestDetails?.isFetching}
          />
        );
      default:
        return (
          <ReclaimVerification
            stepId={steps[currentStep]?.id}
            proofType={steps[currentStep]?.stepType}
            onComplete={() => setCurrentStep((prev) => prev + 1)}
            isLoading={getRequestDetails?.isFetching}
          />
        );
    }
  }, [currentStep, steps]);

  const isStepComplete = (step: any) => {
    if (step.id === "bank") {
      return getRequestDetails?.data?.metadata?.bank;
    }
    if (
      step.id === "review" &&
      getRequestDetails?.data?.status === VerificationStatus.REVIEWING
    ) {
      return true;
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
  usePoll(() => getRequestDetails?.refetch(), 10000, true);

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
      {/* {getRequestDetails?.isFetching && (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="ml-2">Fetching verification step...</span>
        </div>
      )}
      {!getRequestDetails?.isFetching && (
        <> */}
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
                  {step.stepType
                    ? mappingTypeToTitle[
                        step.stepType as keyof typeof mappingTypeToTitle
                      ]
                    : step.title}
                </span>
              </div>
              {index < steps.length && (
                <div className="flex-1 h-px bg-gray-200 mx-4" />
              )}
            </Fragment>
          ))}
        </div>
      </div>

      <Card className="mb-6">
        <CardContent className="p-6">{renderStep()}</CardContent>
      </Card>
      {/* </>
      )} */}
    </div>
  );
};

export const VerificationProcessPage = () => {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <VerificationProcess />
    </Suspense>
  );
};

export default VerificationProcessPage;
