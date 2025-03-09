import React, { useEffect, useState } from "react";
import {
  Clock,
  CheckCircle,
  AlertTriangle,
  MessageCircle,
  Calendar,
  Download,
  Share2,
  Archive,
} from "lucide-react";
import { CommunicationThread } from "./CommunicationThread";
import { VerificationReview } from "./VerificationReview";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import useApi from "@/hooks/useApi";
import { formatDate, formatWalletAddress } from "@/lib/utils";

interface RequestDetailsProps {
  requestId: string;
}

export const RequestDetails = ({ requestId }: RequestDetailsProps) => {
  const [activeTab, setActiveTab] = useState("details");

  const getRequestDetails = useApi({
    key: ["getRequestDetails", requestId],
    url: `/verification/sessions/${requestId}`,
    method: "GET",
  }).get;

  useEffect(() => {
    getRequestDetails?.refetch();
  }, []);

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex justify-start items-start mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold text-gray-900">
                Income Verification Request
              </h2>
              <Badge variant="warning" className="flex items-center">
                <Clock size={16} className="mr-1" />
                Pending
              </Badge>
            </div>
            <p className="text-sm text-gray-500">Request ID: {requestId}</p>
          </div>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="details">Details</TabsTrigger>
            {/* <TabsTrigger value="communication">Communication</TabsTrigger>
            <TabsTrigger value="review">Review & Verify</TabsTrigger> */}
          </TabsList>
          <div className="flex-1 overflow-auto p-6">
            <TabsContent value="details" className="mt-0 space-y-6">
              <RequestInformation
                request={getRequestDetails?.data}
                isLoading={getRequestDetails?.isPending}
              />

              <VerificationReview
                request={getRequestDetails?.data}
                isLoading={getRequestDetails?.isPending}
              />
            </TabsContent>

            <TabsContent value="communication" className="mt-0">
              <CommunicationThread requestId={requestId} />
            </TabsContent>

            <TabsContent value="review" className="mt-0"></TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

const RequestStatusTimeline = () => (
  <Card>
    <CardHeader>
      <CardTitle className="text-lg font-medium text-gray-900">
        Status Timeline
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <TimelineItem
        icon={<Clock size={16} />}
        title="Request Created"
        date="Oct 15, 2023"
        status="completed"
      />
      <TimelineItem
        icon={<MessageCircle size={16} />}
        title="Prover Notified"
        date="Oct 15, 2023"
        status="completed"
      />
      <TimelineItem
        icon={<CheckCircle size={16} />}
        title="Documents Submitted"
        date="Pending"
        status="current"
      />
      <TimelineItem
        icon={<AlertTriangle size={16} />}
        title="Verification Review"
        date="Pending"
        status="upcoming"
      />
    </CardContent>
  </Card>
);

const TimelineItem = ({
  icon,
  title,
  date,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  date: string;
  status: "completed" | "current" | "upcoming";
}) => (
  <div className="flex items-start">
    <div
      className={`rounded-full p-1 mr-3 ${
        status === "completed"
          ? "bg-emerald-100 text-emerald-600"
          : status === "current"
          ? "bg-blue-100 text-blue-600"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-sm text-gray-500">{date}</p>
    </div>
  </div>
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
        <div>Loading...</div>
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

const InfoItem = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-sm font-medium text-gray-900">{value}</p>
  </div>
);

const RequestActions = () => (
  <Card>
    <CardHeader>
      <CardTitle className="text-lg font-medium text-gray-900">
        Actions
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-2 gap-3">
        <ActionButton icon={<Calendar size={16} />} label="Extend Deadline" />
        <ActionButton icon={<Download size={16} />} label="Export Details" />
        <ActionButton icon={<Share2 size={16} />} label="Share Request" />
        <ActionButton icon={<Archive size={16} />} label="Archive Request" />
      </div>
    </CardContent>
  </Card>
);

const ActionButton = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <Button variant="outline" className="flex items-center justify-center">
    {React.cloneElement(icon as React.ReactElement, {
      className: "mr-2",
    })}
    {label}
  </Button>
);
