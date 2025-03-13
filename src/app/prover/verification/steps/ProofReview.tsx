"use client";

import React, { Suspense, useState } from "react";
import { Shield, Lock, Eye, EyeOff, CheckCircle, Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { mappingTypeToTitle, VerificationStatus } from "@/lib/utils";
import { Proof } from "@reclaimprotocol/js-sdk";
import useApi from "@/hooks/useApi";
import { useSearchParams, useRouter } from "next/navigation";

interface ProofReviewProps {
  steps: any[];
  session: any;
  onGoBack: () => void;
  isLoading?: boolean;
}

export const ProofReview = React.memo(
  ({ steps, session, onGoBack, isLoading }: ProofReviewProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get("sessionId");
    const submitVerification = useApi({
      key: ["submitVerification", id || ""],
      url: `/verification/submit-chase-verification`,
      method: "POST",
    }).post;
    const onSubmit = async () => {
      if (session?.status !== VerificationStatus.REVIEWING) {
        await submitVerification?.mutateAsync({
          sessionId: id,
        });
      }
      router.push(`/prover`);
    };
    const getProofDetails = (proofData: any) => {
      if (!proofData) return {};
      const proof = proofData;
      if (!Array.isArray(proof)) {
        if (proof.publicData) {
          const totalAmount = proof.publicData.reduce(
            (acc: number, item: any) => acc + item.transactionAmount,
            0
          );
          return {
            totalAmount,
          };
        }
        const context = proof.claimData.context;
        try {
          const extractedData = JSON.parse(context);
          return extractedData.extractedParameters;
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
        return proofDetails;
      }
    };
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="animate-spin" />
          <span className="text-sm text-gray-600">Verifying your data...</span>
        </div>
      );
    }
    return (
      <div className="space-y-6">
        {/* Income Verification Proof */}
        {steps
          .filter((step) => step.type !== "template")
          .map((step) => (
            <Card key={step.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {
                    mappingTypeToTitle[
                      step.stepType as keyof typeof mappingTypeToTitle
                    ]
                  }
                </CardTitle>
                <Shield className="text-blue-600" size={20} />
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                <div className="space-y-2">
                  {Object.entries(getProofDetails(step.proofData)).map(
                    ([key, value]: [string, any]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-600">{key}:</span>
                        <span className="text-gray-900">{String(value)}</span>
                      </div>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        <CardFooter className="flex justify-end pt-4 gap-4">
          <Button variant="outline" onClick={onGoBack}>
            Go Back
          </Button>
          <Button
            disabled={submitVerification?.isPending}
            isLoading={submitVerification?.isPending}
            onClick={onSubmit}
          >
            {submitVerification?.isPending
              ? "Submitting..."
              : session?.status === VerificationStatus.REVIEWING
              ? "Go to Dashboard"
              : "Submit Verification"}
          </Button>
        </CardFooter>
      </div>
    );
  }
);
