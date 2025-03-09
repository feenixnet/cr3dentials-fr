"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { RequestDetails } from "../management/RequestDetails";

export default function RequestDetailPage() {
  const searchParams = useSearchParams();
  const requestId = searchParams.get("id");

  if (!requestId) {
    return <div className="p-6">No request ID provided</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <RequestDetails requestId={requestId} />
    </div>
  );
}
