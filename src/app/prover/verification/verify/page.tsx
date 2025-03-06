"use client";
import React, { useState, Fragment, useEffect, Suspense } from "react";
import { ReclaimVerification } from "../ReclaimVerificaton";
import { ProofReview } from "../steps/ProofReview";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSearchParams, useRouter } from "next/navigation";
import useApi from "@/hooks/useApi";
import { mappingTypeToTitle } from "@/lib/utils";
import { usePoll } from "@/hooks/use-poll";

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
  const [verificationData, setVerificationData] = useState({
    incomeProof: null,
    employmentProof: null,
    privacySettings: {},
  });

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

  const updateVerificationData = (key: string, value: any) => {
    setVerificationData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  useEffect(() => {
    getRequestDetails?.refetch();
  }, []);

  useEffect(() => {}, [getRequestDetails?.data]);

  const renderStep = () => {
    switch (currentStep) {
      case steps.length - 1:
        return (
          <ProofReview
            verificationData={verificationData}
            onUpdate={updateVerificationData}
          />
        );
      default:
        return (
          <ReclaimVerification
            stepId={steps[currentStep]?.id}
            proofType={steps[currentStep]?.stepType}
            onComplete={(proofs) =>
              updateVerificationData("employmentProof", proofs)
            }
          />
        );
    }
  };

  const isStepComplete = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return !!verificationData.incomeProof;
      case 1:
        return !!verificationData.employmentProof;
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
                      isStepComplete(index)
                        ? "bg-emerald-600 text-white"
                        : index <= currentStep
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                >
                  {isStepComplete(index) ? (
                    <CheckCircle size={16} />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  {
                    mappingTypeToTitle[
                      step.stepType as keyof typeof mappingTypeToTitle
                    ]
                  }
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-px bg-gray-200 mx-4" />
              )}
            </Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <Card className="mb-6">
        <CardContent className="p-6">{renderStep()}</CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          onClick={handleBack}
          disabled={currentStep === 0}
          variant="outline"
          className="flex items-center"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </Button>

        <Button
          onClick={handleNext}
          disabled={!canProceed()}
          variant={canProceed() ? "default" : "outline"}
          className="flex items-center"
        >
          {currentStep === steps.length - 1 ? "Submit Verification" : "Next"}
          {currentStep < steps.length - 1 && (
            <ArrowRight size={20} className="ml-2" />
          )}
        </Button>
      </div>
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
