"use client";

import { DetailSkeleton } from "@/components/ui/loading";
import { useSearchParams } from "next/navigation";
import React, { Suspense } from "react";
const RequestDetailsComponent = React.lazy(
  () => import("../management/RequestDetails")
);

const RequestDetail = () => {
  const searchParams = useSearchParams();
  const requestId = searchParams.get("id");

  if (!requestId) {
    return <div className="p-6">No request ID provided</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <RequestDetailsComponent requestId={requestId} />
    </div>
  );
};

export const RequestDetailPage = () => {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <RequestDetail />
    </Suspense>
  );
};

export default RequestDetailPage;
