"use client";
import React, { useEffect, useState } from "react";
import { Search, Filter, Download } from "lucide-react";
import { RequestList } from "./RequestList";
import { RequestDetails } from "./RequestDetails";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const RequestManagementView = () => {
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null
  );

  return (
    <div className="h-full flex">
      {/* Request List Sidebar */}
      <div className="w-1/3 border-r border-gray-200 bg-white h-full overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Verification Requests
          </h2>

          {/* Search and Filters */}
          <div className="space-y-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                placeholder="Search requests..."
                className="w-full pl-10 pr-4 py-2"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="flex items-center">
                <Filter size={16} className="mr-2" />
                Filters
              </Button>
              <Button variant="outline" size="sm" className="flex items-center">
                <Download size={16} className="mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <RequestList
            onSelectRequest={setSelectedRequestId}
            selectedId={selectedRequestId}
          />
        </div>
      </div>

      {/* Request Details */}
      <div className="flex-1 bg-gray-50 h-full overflow-auto">
        {selectedRequestId ? (
          <RequestDetails requestId={selectedRequestId} />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-500">
            Select a request to view details
          </div>
        )}
      </div>
    </div>
  );
};
export default RequestManagementView;
