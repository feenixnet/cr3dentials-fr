import React, { useState } from "react";
import {
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  AlertTriangle,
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
import { VerificationStatus, VerificationStepType } from "@/lib/utils";
import useApi from "@/hooks/useApi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MonthlyIncomeVerification } from "../components/MonthlyIncomeVerification";
interface VerificationReviewProps {
  request: any;
  isLoading: boolean;
}

export const VerificationReview = React.memo(
  ({ request, isLoading }: VerificationReviewProps) => {
    const [rejectReason, setRejectReason] = useState("");
    const [showRejectModal, setShowRejectModal] = useState(false);

    const approveSessionApi = useApi({
      key: ["approve-session", request?.id],
      method: "POST",
      url: `verification/sessions/${request?.id}/approve`,
      validateParams: () => !request?.id,
    }).post;

    const rejectSessionApi = useApi({
      key: ["reject-session", request?.id],
      method: "POST",
      url: `verification/sessions/${request?.id}/reject`,
      validateParams: () => !request?.id,
    }).post;

    const handleApprove = async () => {
      await approveSessionApi?.mutateAsync({});
    };

    const handleReject = async () => {
      setShowRejectModal(false);
      setRejectReason("");
      await rejectSessionApi?.mutateAsync({
        rejectReason,
      });
    };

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

        {request?.status === VerificationStatus.REVIEWING && (
          <MonthlyIncomeVerification
            transactions={
              request?.verificationSteps.find(
                (step: any) =>
                  step.stepType === VerificationStepType.BANK_INCOME
              )?.proofData?.publicData
            }
            minimumAmount={
              Number(
                request?.verificationSteps.find(
                  (step: any) =>
                    step.stepType === VerificationStepType.BANK_INCOME
                )?.parameters?.minAmount
              ) ?? 0
            }
          />
        )}

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3">
          <Button
            variant="destructive"
            onClick={() => setShowRejectModal(true)}
            disabled={rejectSessionApi?.isPending}
            isLoading={rejectSessionApi?.isPending}
          >
            {rejectSessionApi?.isPending ? "Rejecting..." : "Reject"}
          </Button>
          <Button
            variant="default"
            className="bg-emerald-600 hover:bg-emerald-700"
            onClick={handleApprove}
            disabled={approveSessionApi?.isPending}
            isLoading={approveSessionApi?.isPending}
          >
            {approveSessionApi?.isPending ? "Approving..." : "Approve"}
          </Button>
        </div>
        <Dialog open={showRejectModal} onOpenChange={setShowRejectModal}>
          <DialogContent>
            <DialogHeader>
              <div className="flex items-center space-x-3 text-red-600">
                <AlertTriangle size={24} />
                <DialogTitle>Reject Verification</DialogTitle>
              </div>
              <DialogDescription className="bg-red-50 border border-red-100 rounded-lg p-4 mt-4">
                This action cannot be undone. The prover will be notified and
                will need to submit a new verification request.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label
                  htmlFor="rejectReason"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Reason for Rejection
                </label>
                <Textarea
                  id="rejectReason"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-red-500 focus:border-red-500"
                  placeholder="Please provide a detailed reason for rejection..."
                  value={rejectReason}
                  onChange={(e: any) => setRejectReason(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <button
                onClick={() => setShowRejectModal(false)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed ml-2"
              >
                Confirm Rejection
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }
);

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
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Download size={16} />
        </Button>
      </div>
    </div>
  );
};

const VerificationItem = React.memo(
  ({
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
            {Object.entries(details).map(([key, value]) => (
              <p key={key} className="text-sm text-gray-500">
                {key}: {value}
              </p>
            ))}
          </div>
        </div>

        <Badge variant={getStatusBadgeVariant()} className="capitalize">
          {status}
        </Badge>
      </div>
    );
  }
);
