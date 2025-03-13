"use client";

import React, { useEffect, useState } from "react";
import {
  ExternalLink,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Shield,
  Loader,
  Loader2,
} from "lucide-react";
import { mappingTypeToTitle, VerificationStatus } from "@/lib/utils";
import useApi from "@/hooks/useApi";
import { usePoll } from "@/hooks/use-poll";
import { Button } from "@/components/ui/button";
import { Proof } from "@reclaimprotocol/js-sdk";
import { useSearchParams } from "next/navigation";
import { IncomeDetails } from "../../components/IncomeDetail";
interface ReclaimVerificationProps {
  stepId: string;
  proofType: string;
  onComplete: (proofs: any) => void;
  isLoading?: boolean;
}

export const ReclaimVerification = React.memo(
  ({ stepId, proofType, onComplete, isLoading }: ReclaimVerificationProps) => {
    const [proofDetails, setProofDetails] = useState<any>(null);
    const searchParams = useSearchParams();
    const stepIdFromParams = searchParams.get("stepId") || stepId;

    const getStepDetails = useApi({
      key: ["getVerifierDetails", stepIdFromParams || ""],
      url: `/verification/steps/${stepIdFromParams}`,
      method: "GET",
      validateParams: () => !stepIdFromParams,
    }).get;

    const initialProvingRequest = useApi({
      key: ["initialProvingRequest", stepIdFromParams || ""],
      url: `/verification/initiate-chase-verification`,
      method: "POST",
    }).post;

    usePoll(() => getStepDetails?.refetch(), 10000, true);

    useEffect(() => {
      if (getStepDetails?.data?.status === VerificationStatus.VERIFIED) {
        const proof = getStepDetails?.data?.proofData;
        if (!Array.isArray(proof)) {
          if (proof.publicData) {
            // const totalAmount = proof.publicData.reduce(
            //   (acc: number, item: any) => acc + item.transactionAmount,
            //   0
            // );
            setProofDetails(proof.publicData);
            return;
          }
          const context = proof.claimData.context;
          try {
            const extractedData = JSON.parse(context);
            setProofDetails(extractedData.extractedParameters);
          } catch (error) {
            console.error(error);
          }
        } else {
          let proofDetails = {};
          proof.forEach((item: Proof) => {
            const context = item.claimData.context;
            try {
              const extractedData = JSON.parse(context);
              proofDetails = {
                ...proofDetails,
                ...extractedData.extractedParameters,
              };
            } catch (error) {
              console.error(error);
            }
          });
          setProofDetails(proofDetails);
        }
      }
    }, [getStepDetails?.data?.status]);

    const startVerification = async () => {
      const response = await initialProvingRequest?.mutateAsync({
        stepId,
      });
      console.log(response);
    };

    if (!stepId) {
      return (
        <div className="flex flex-col items-center justify-center p-8">
          <div className="flex flex-col items-center justify-center p-4 mb-4">
            <Loader className="h-12 w-12 text-blue-600 animate-spin mb-3" />
            <p className="text-gray-600 text-sm">
              Initializing verification...
            </p>
          </div>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="animate-spin" />
          <span className="text-sm text-gray-600">Verifying your data...</span>
        </div>
      );
    }
    return (
      <div className="bg-white">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              {mappingTypeToTitle[proofType as keyof typeof mappingTypeToTitle]}
            </h3>
            <p className="text-sm text-gray-600">Step ID: {stepId}</p>
          </div>
          <Shield className="text-blue-600" size={24} />
        </div>

        {getStepDetails?.data?.status === VerificationStatus.PENDING && (
          <div className="text-center py-8">
            <Button
              onClick={startVerification}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              disabled={initialProvingRequest?.isPending}
              isLoading={initialProvingRequest?.isPending}
            >
              Initiate Verification
              <ExternalLink size={16} className="ml-2" />
            </Button>
            <p className="text-sm text-gray-500 mt-4">
              You'll be redirected to securely connect your data source
            </p>
          </div>
        )}

        {getStepDetails?.data?.status === VerificationStatus.INITIATED && (
          <div className="space-y-4 flex flex-col items-center justify-center">
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
            <p className="text-center text-sm text-gray-600">
              Waiting for verification to complete...
            </p>
            <Button
              onClick={() => {
                window.open(getStepDetails?.data?.reclaimUrl, "_blank");
              }}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Start Verification
              <ExternalLink size={16} className="ml-2" />
            </Button>
          </div>
        )}

        {getStepDetails?.data?.status === VerificationStatus.VERIFIED && (
          <div className="space-y-4">
            <div className="flex items-center text-emerald-600 bg-emerald-50 rounded-lg p-4">
              <CheckCircle size={20} className="mr-2" />
              <span className="text-sm font-medium">
                Verification Completed Successfully
              </span>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-3">
                Proof Details
              </h4>
              {proofDetails && !Array.isArray(proofDetails) && (
                <div className="space-y-2">
                  {Object.entries(proofDetails).map(
                    ([key, value]: [string, any]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-600">{key}:</span>
                        <span className="text-gray-900">{String(value)}</span>
                      </div>
                    )
                  )}
                </div>
              )}
              {Array.isArray(proofDetails) && proofDetails.length > 0 && (
                <IncomeDetails transactions={proofDetails} />
              )}
            </div>

            <div className="text-center">
              <Button
                onClick={onComplete}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Continue
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        )}

        {getStepDetails?.data?.status === VerificationStatus.FAILED && (
          <div className="space-y-4">
            <div className="flex items-center text-red-600 bg-red-50 rounded-lg p-4">
              <AlertCircle size={20} className="mr-2" />
              <span className="text-sm font-medium">Verification Failed</span>
            </div>
            <p className="text-sm text-gray-600">
              We couldn't complete the verification. Please try again or contact
              support.
            </p>
            <Button
              onClick={startVerification}
              className="w-full py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
            >
              Try Again
            </Button>
          </div>
        )}

        <div className="mt-6 bg-blue-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-blue-900 mb-2">
            About Reclaim Protocol
          </h4>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• Secure and private proof generation</li>
            <li>• No sensitive data is stored or shared</li>
            <li>• Cryptographically verified proofs</li>
            <li>• Compliant with privacy regulations</li>
          </ul>
        </div>
      </div>
    );
  }
);
