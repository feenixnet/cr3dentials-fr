import React, { useEffect } from "react";
import {
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import useApi from "@/hooks/useApi";
import {
  formatDate,
  formatWalletAddress,
  VerificationStatus,
} from "@/lib/utils";

interface RequestListProps {
  onSelectRequest: (id: string) => void;
  selectedId: string | null;
}

const mockRequests = [
  {
    id: "1",
    type: "Income Verification",
    recipient: "Alice Johnson",
    status: "pending",
    date: "2023-10-15",
    lastActivity: "2 hours ago",
  },
  {
    id: "2",
    type: "Account Verification",
    recipient: "Bob Smith",
    status: "in_review",
    date: "2023-10-14",
    lastActivity: "1 day ago",
  },
  {
    id: "3",
    type: "Employment Status",
    recipient: "Carol Williams",
    status: "completed",
    date: "2023-10-13",
    lastActivity: "3 days ago",
  },
];

export const RequestList = ({
  onSelectRequest,
  selectedId,
}: RequestListProps) => {
  const getRequests = useApi({
    key: ["getRequests"],
    url: "/verification/requester/sessions",
    method: "GET",
  }).get;

  useEffect(() => {
    getRequests?.refetch();
  }, []);
  const getStatusIcon = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.VERIFIED:
      case VerificationStatus.COMPLETED:
        return <CheckCircle size={16} className="text-emerald-500" />;
      case VerificationStatus.PENDING:
        return <Clock size={16} className="text-amber-500" />;
      case VerificationStatus.REJECTED:
        return <AlertTriangle size={16} className="text-purple-500" />;
      default:
        return <XCircle size={16} className="text-red-500" />;
    }
  };

  const getStatusBadgeVariant = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.VERIFIED:
      case VerificationStatus.COMPLETED:
        return "success";
      case VerificationStatus.PENDING:
        return "warning";
      case VerificationStatus.REJECTED:
        return "secondary";
      default:
        return "destructive";
    }
  };

  return (
    <ScrollArea className="h-full">
      <div className="divide-y divide-gray-200">
        {getRequests?.isFetching ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          getRequests?.data?.proverSessions?.map((request: any) => (
            <Button
              key={request.id}
              onClick={() => onSelectRequest(request.id)}
              variant="ghost"
              className={`w-full p-4 h-auto justify-start text-left hover:bg-gray-50 transition-colors rounded-none ${
                selectedId === request.id ? "bg-blue-50" : ""
              }`}
            >
              <div className="w-full">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-medium text-gray-900">{request.title}</h3>
                  <Badge
                    variant={getStatusBadgeVariant(request.status)}
                    className="flex items-center gap-1"
                  >
                    {getStatusIcon(request.status)}
                  </Badge>
                </div>
                <p className="text-sm text-gray-500 mb-2">
                  Requested to{" "}
                  {request.verifier?.email ||
                    formatWalletAddress(request.verifier?.walletAddress) ||
                    request.verifier?.phoneNumber ||
                    "Unknown"}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{formatDate(request.createdAt)}</span>
                  <span>Last activity: {formatDate(request.updatedAt)}</span>
                </div>
              </div>
            </Button>
          ))
        )}
      </div>
    </ScrollArea>
  );
};
