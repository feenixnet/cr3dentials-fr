import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import useApi from "@/hooks/useApi";
import { formatDate, formatWalletAddress } from "@/lib/utils";
import { StatusBadge } from "@/utils/status-utils";
import { Loader2 } from "lucide-react";
import React, { useEffect } from "react";

interface RequestListProps {
  onSelectRequest: (id: string) => void;
  selectedId: string | null;
}

export const RequestList = React.memo(
  ({ onSelectRequest, selectedId }: RequestListProps) => {
    const getRequests = useApi({
      key: ["getRequests"],
      url: "/verification/requester/sessions",
      method: "GET",
    }).get;

    useEffect(() => {
      getRequests?.refetch();
    }, []);

    return (
      <ScrollArea className="h-full">
        <div className="divide-y divide-gray-200">
          {getRequests?.isFetching ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="animate-spin" />
            </div>
          ) : (
            getRequests?.data?.proverSessions?.map((request: any) => {
              return (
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
                      <h3 className="font-medium text-gray-900">
                        {request.title}
                      </h3>
                      <StatusBadge status={request.status} />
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
                      <span>
                        Last activity: {formatDate(request.updatedAt)}
                      </span>
                    </div>
                  </div>
                </Button>
              );
            })
          )}
        </div>
      </ScrollArea>
    );
  }
);
