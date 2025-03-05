"use client";

import React, { useState } from "react";
import { Shield, Lock, Eye, EyeOff, CheckCircle } from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ProofReviewProps {
  verificationData: {
    incomeProof: any;
    employmentProof: any;
    privacySettings: any;
  };
  onUpdate: (key: string, value: any) => void;
}

export const ProofReview = ({
  verificationData,
  onUpdate
}: ProofReviewProps) => {
  const [showPrivacySettings, setShowPrivacySettings] = useState(false);

  return (
    <div className="space-y-6">
      {/* Income Verification Proof */}
      {verificationData.incomeProof && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Income Verification Proof
            </CardTitle>
            <Shield className="text-blue-600" size={20} />
          </CardHeader>
          <Separator />
          <CardContent className="pt-4">
            <div className="space-y-2">
              {Object.entries(verificationData.incomeProof).map(([key, value]: [string, any]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-gray-600">{key}:</span>
                  <span className="text-gray-900">{String(value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Employment Verification Proof */}
      {verificationData.employmentProof && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Employment Verification Proof
            </CardTitle>
            <Shield className="text-blue-600" size={20} />
          </CardHeader>
          <Separator />
          <CardContent className="pt-4">
            <div className="space-y-2">
              {Object.entries(verificationData.employmentProof).map(([key, value]: [string, any]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-gray-600">{key}:</span>
                  <span className="text-gray-900">{String(value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Privacy Controls */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <CardTitle className="text-sm font-medium">
              Privacy Settings
            </CardTitle>
            <CardDescription className="text-xs">
              Control what information is shared with the requester
            </CardDescription>
          </div>
          <Button 
            variant="ghost"
            onClick={() => setShowPrivacySettings(!showPrivacySettings)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            {showPrivacySettings ? "Hide Settings" : "Show Settings"}
          </Button>
        </CardHeader>
        
        {showPrivacySettings && (
          <>
            <Separator />
            <CardContent className="pt-4 space-y-4">
              <PrivacyControl
                title="Share Income Amount"
                description="Allow requester to see your exact income amount"
                enabled={verificationData.privacySettings?.shareIncomeAmount ?? true}
                onChange={() => onUpdate("privacySettings", {
                  ...verificationData.privacySettings,
                  shareIncomeAmount: !(verificationData.privacySettings?.shareIncomeAmount ?? true)
                })}
              />
              
              <Separator />
              
              <PrivacyControl
                title="Share Employment Details"
                description="Allow requester to see your employment details"
                enabled={verificationData.privacySettings?.shareEmploymentDetails ?? true}
                onChange={() => onUpdate("privacySettings", {
                  ...verificationData.privacySettings,
                  shareEmploymentDetails: !(verificationData.privacySettings?.shareEmploymentDetails ?? true)
                })}
              />
              
              <Separator />
              
              <PrivacyControl
                title="Share Proof Metadata"
                description="Allow requester to see proof generation details"
                enabled={verificationData.privacySettings?.shareProofMetadata ?? false}
                onChange={() => onUpdate("privacySettings", {
                  ...verificationData.privacySettings,
                  shareProofMetadata: !(verificationData.privacySettings?.shareProofMetadata ?? false)
                })}
              />
            </CardContent>
          </>
        )}
        
        <CardFooter className="flex justify-start space-x-3 pt-4">
          <Button variant="outline">
            Save Draft
          </Button>
          <Button>
            Submit Verification
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

const PrivacyControl = ({
  title,
  description,
  enabled,
  onChange
}: {
  title: string;
  description: string;
  enabled: boolean;
  onChange: () => void;
}) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h5 className="text-sm font-medium text-gray-900">{title}</h5>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      <div className="flex items-center space-x-2">
        <Switch
          checked={enabled}
          onCheckedChange={onChange}
          aria-label={title}
        />
        <span className="text-sm text-gray-600">
          {enabled ? "Visible" : "Hidden"}
        </span>
      </div>
    </div>
  );
};