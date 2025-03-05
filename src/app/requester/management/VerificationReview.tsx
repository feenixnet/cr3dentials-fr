import React from "react";
import {
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { VerificationStatus } from "@/lib/utils";

interface VerificationReviewProps {
  request: any;
  isLoading: boolean;
}

export const VerificationReview = ({
  request,
  isLoading,
}: VerificationReviewProps) => {
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="space-y-6">
      <Card key={request?.id}>
        <CardHeader>
          <CardTitle className="text-lg font-medium text-gray-900">
            Verification Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {request?.verificationSteps?.map((verification: any) => (
            <VerificationItem
              key={verification.id}
              title={verification.stepType}
              status={verification.status}
              details={verification.parameters}
            />
          ))}
        </CardContent>
      </Card>

      {/* Review Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium text-gray-900">
            Review Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Add your review notes..."
            rows={4}
            className="w-full resize-none"
          />
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end space-x-3">
        <Button variant="outline" className="text-gray-600">
          Request More Information
        </Button>
        <Button variant="destructive">Reject</Button>
        <Button
          variant="default"
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          Approve
        </Button>
      </div>
    </div>
  );
};

const DocumentItem = ({
  name,
  size,
  status,
}: {
  name: string;
  size: string;
  status: VerificationStatus;
}) => {
  const getStatusIcon = () => {
    switch (status) {
      case VerificationStatus.VERIFIED:
        return <CheckCircle size={16} className="text-emerald-500" />;
      case VerificationStatus.PENDING:
        return <AlertCircle size={16} className="text-amber-500" />;
      case VerificationStatus.REJECTED:
        return <XCircle size={16} className="text-red-500" />;
    }
  };

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center">
        <FileText size={20} className="text-gray-400 mr-3" />
        <div>
          <p className="text-sm font-medium text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{size}</p>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        {getStatusIcon()}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-gray-400 hover:text-gray-600"
        >
          <Download size={16} />
        </Button>
      </div>
    </div>
  );
};

const VerificationItem = ({
  title,
  status,
  details,
}: {
  title: string;
  status: VerificationStatus;
  details: string;
}) => {
  const getStatusBadgeVariant = () => {
    switch (status) {
      case VerificationStatus.VERIFIED:
        return "success";
      case VerificationStatus.PENDING:
        return "warning";
      case VerificationStatus.REJECTED:
        return "destructive";
    }
  };

  return (
    <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
      <div>
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <div>
          {Object.keys(JSON.parse(details)).map((key) => (
            <p key={key} className="text-sm text-gray-500">
              {key}: {JSON.parse(details)[key]}
            </p>
          ))}
        </div>
      </div>

      <Badge variant={getStatusBadgeVariant()} className="capitalize">
        {status}
      </Badge>
    </div>
  );
};
