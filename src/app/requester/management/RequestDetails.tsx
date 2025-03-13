"use client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetailSkeleton } from "@/components/ui/loading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useApi from "@/hooks/useApi";
import {
  formatDate,
  formatWalletAddress,
  VerificationStatus,
} from "@/lib/utils";
import { getStatusDetails } from "@/utils/status-utils";
import React, { useEffect } from "react";
import { VerificationReview } from "./VerificationReview";

interface RequestDetailsProps {
  requestId: string;
}

export const RequestDetails = React.memo(
  ({ requestId }: RequestDetailsProps) => {
    const getRequestDetails = useApi({
      key: ["getRequestDetails", requestId],
      url: `/verification/sessions/${requestId}`,
      method: "GET",
      validateParams: () => !requestId,
    }).get;

    useEffect(() => {
      getRequestDetails?.refetch();
    }, []);

    const { icon, color, label } = getStatusDetails(
      getRequestDetails?.data?.status as VerificationStatus
    );

    return (
      <div className="h-full flex flex-col">
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <div className="flex justify-start items-start mb-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-semibold text-gray-900">
                  Income Verification Request
                </h2>
                <Badge
                  variant="warning"
                  className={`flex items-center ${color}`}
                >
                  {icon}
                  {label}
                </Badge>
              </div>
              <p className="text-sm text-gray-500">Request ID: {requestId}</p>
            </div>
          </div>
          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="review">Review & Verify</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-0 space-y-6">
              {getRequestDetails?.isPending ? (
                <DetailSkeleton />
              ) : (
                <RequestInformation
                  request={getRequestDetails?.data}
                  isLoading={getRequestDetails?.isPending ?? false}
                />
              )}
            </TabsContent>

            <TabsContent value="review" className="mt-0">
              {getRequestDetails?.isPending ? (
                <DetailSkeleton />
              ) : (
                <VerificationReview
                  request={getRequestDetails?.data}
                  isLoading={getRequestDetails?.isPending ?? false}
                />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }
);

const RequestInformation = ({
  request,
  isLoading,
}: {
  request: any;
  isLoading: boolean;
}) => (
  <Card>
    <CardHeader>
      <CardTitle className="text-lg font-medium text-gray-900">
        Request Information
      </CardTitle>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <DetailSkeleton />
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <InfoItem
            label="Requester"
            value={
              request?.requester?.email ||
              formatWalletAddress(request?.requester?.walletAddress) ||
              "Unknown"
            }
          />
          <InfoItem
            label="Verifier"
            value={
              request?.verifier?.email ||
              formatWalletAddress(request?.verifier?.walletAddress) ||
              "Unknown"
            }
          />
          <InfoItem label="Request Type" value={request?.title} />
          <InfoItem
            label="Created Date"
            value={formatDate(request?.createdAt)}
          />
          <InfoItem label="Due Date" value={formatDate(request?.expiresAt)} />
        </div>
      )}
    </CardContent>
  </Card>
);

const InfoItem = React.memo(
  ({ label, value }: { label: string; value: string }) => (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
  )
);

export default RequestDetails;
