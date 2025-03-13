"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
    <Suspense fallback={<div>Loading...</div>}>
      <RequestDetail />
    </Suspense>
  );
};

export default RequestDetailPage;
