"use client";
import React, { useState, Fragment } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  verificationTypes,
  VerificationTypeSelect,
} from "./steps/VerificationTypeSelect";
import { ParameterConfig } from "./steps/ParameterConfig";
import { ProverInfo } from "./steps/ProverInfo";
import { ReviewSubmit } from "./steps/ReviewSubmit";
import { Button } from "@/components/ui/button";
import useApi from "@/hooks/useApi";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
const steps = [
  {
    id: "type",
    title: "Verification Type",
  },
  {
    id: "parameters",
    title: "Parameters",
  },
  {
    id: "prover",
    title: "Prover Details",
  },
  {
    id: "review",
    title: "Review & Submit",
  },
];
export const CreateVerificationRequest = () => {
  const router = useRouter();
  const createVerificationRequest = useApi({
    key: ["create-verification-request"],
    url: "/verification/sessions/income",
    method: "POST",
  }).post;
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    type: "",
    title: "",
    description: "",
    parameters: {
      period: "",
      minAmount: "",
    },
    proverInfo: {
      prover: {
        id: "",
        email: "",
        walletAddress: "",
      },
      expiration: "",
      instructions: "",
      verifierData: {
        data: "",
        type: "",
      },
      applicantFirstName: "",
      applicantLastName: "",
    },
  });
  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleNext = async () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));

    if (currentStep === steps.length - 1) {
      const verificationType = verificationTypes.find(
        (type) => type.id === formData.type
      );
      if (!verificationType) {
        toast.error("Invalid verification type");
        return;
      }
      await createVerificationRequest?.mutateAsync({
        verifierId: formData.proverInfo.prover.id,
        verifierData: formData.proverInfo.verifierData,
        params: {
          requiredMonths: formData.parameters.period,
          minAmount: formData.parameters.minAmount,
          expiryDate: formData.proverInfo.expiration,
          instructions: formData.proverInfo.instructions,
          title: verificationType?.title,
          description: verificationType?.description,
          applicantFirstName: formData.proverInfo.applicantFirstName,
          applicantLastName: formData.proverInfo.applicantLastName,
        },
      });
      router.push(`/reviewer`);
    }
  };
  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const shouldDisableNext = React.useMemo(() => {
    if (currentStep === 0) {
      return formData.type === "";
    }
    if (currentStep === 1) {
      return (
        formData.parameters.period === "" ||
        formData.parameters.minAmount === ""
      );
    }
    if (currentStep === 2) {
      return (
        (formData.proverInfo.prover.id === "" &&
          formData.proverInfo.verifierData.data === "") ||
        formData.proverInfo.expiration === ""
      );
    }
    return false;
  }, [currentStep, formData]);
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <VerificationTypeSelect
            selected={formData.type}
            onSelect={(type) => updateFormData("type", type)}
          />
        );
      case 1:
        return (
          <ParameterConfig
            type={formData.type}
            parameters={formData.parameters}
            onChange={(params) => updateFormData("parameters", params)}
          />
        );
      case 2:
        return (
          <ProverInfo
            proverInfo={formData.proverInfo}
            onChange={(info) => updateFormData("proverInfo", info)}
          />
        );
      case 3:
        return <ReviewSubmit formData={formData} />;
      default:
        return null;
    }
  };
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">
          Create Verification Request
        </h2>
        <p className="text-gray-600">Set up a new verification request</p>
      </div>
      {/* Step Progress */}
      <div className="mb-8">
        <div className="flex items-center">
          {steps.map((step, index) => (
            <Fragment key={step.id}>
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index <= currentStep
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {index + 1}
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900 hidden sm:inline">
                  {step.title}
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
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        {renderStep()}
      </div>
      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          onClick={handleBack}
          className={`flex items-center px-4 py-2 rounded-lg text-black ${
            currentStep === 0
              ? "bg-gray-100  cursor-not-allowed"
              : "bg-gray-100  hover:bg-gray-200"
          }`}
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={createVerificationRequest?.isPending || shouldDisableNext}
          isLoading={createVerificationRequest?.isPending}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {currentStep === steps.length - 1 ? "Submit" : "Next"}
          {currentStep < steps.length - 1 && (
            <ArrowRight size={20} className="ml-2" />
          )}
        </Button>
      </div>
    </div>
  );
};

export default CreateVerificationRequest;
