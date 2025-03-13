"use client";

import { DetailSkeleton } from "@/components/ui/loading";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense } from "react";
const VerificationDetail = React.lazy(
  () => import("../management/VerificationDetail")
);
const RequestDetail = () => {
  const searchParams = useSearchParams();
  const requestId = searchParams.get("id");
  const router = useRouter();
  if (!requestId) {
    return <div className="p-6">No request ID provided</div>;
  }

  return (
    <div className="h-full flex flex-col">
      <VerificationDetail id={requestId} onBack={router.back} />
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
