"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CardListSkeleton } from "@/components/ui/loading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useApi from "@/hooks/useApi";
import { calculateTimeLeft, VerificationStatus } from "@/lib/utils";
import { ArrowRight, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ActiveRequestCard } from "./ActiveRequestCard";

export const RequesterView = () => {
  const router = useRouter();
  const getRequests = useApi({
    key: ["getRequests"],
    url: "/verification/requester/sessions",
    method: "GET",
  }).get;

  useEffect(() => {
    getRequests?.refetch();
  }, []);

  return (
    <div className="p-6 bg-gray-50 h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Reviewer Dashboard
          </h2>
          <p className="text-gray-600">Manage your verification requests</p>
        </div>
        <Button
          className="flex items-center"
          onClick={() => router.push("/requester/verification")}
        >
          <Plus size={20} className="mr-2" />
          New Request
        </Button>
      </div>

      <Card className="mb-6">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Active Requests
            </CardTitle>
            <Button
              variant="link"
              className="flex items-center text-sm text-blue-600 hover:text-blue-700 p-0"
              onClick={() => router.push("/requester/management")}
            >
              View all
              <ArrowRight size={16} className="ml-1" />
            </Button>
          </div>
          <CardDescription>
            Your current verification requests in progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Requests</TabsTrigger>
              <TabsTrigger value="in_progress">In Progress</TabsTrigger>
              <TabsTrigger value="review">In Review</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {getRequests?.isPending ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <CardListSkeleton />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getRequests?.data?.proverSessions?.map((request: any) => (
                    <ActiveRequestCard
                      key={request.id}
                      title={request.title}
                      description={request.description}
                      progress={request.progress}
                      timeLeft={calculateTimeLeft(request.expiresAt)}
                      status={request.status}
                      token={request.verificationLink?.token}
                      sessionId={request.id}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="in_progress">
              {getRequests?.isPending ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <CardListSkeleton />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getRequests?.data?.proverSessions
                    ?.filter(
                      (request: any) =>
                        request.status === VerificationStatus.PROCESSING
                    )
                    .map((request: any) => (
                      <ActiveRequestCard
                        key={request.id}
                        title={request.title}
                        description={request.description}
                        progress={request.progress}
                        timeLeft={request.timeLeft}
                        status={request.status}
                        token={request.verificationLink?.token}
                        sessionId={request.id}
                      />
                    ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="review">
              {getRequests?.isPending ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <CardListSkeleton />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getRequests?.data?.proverSessions
                    ?.filter(
                      (request: any) =>
                        request.status === VerificationStatus.REVIEWING
                    )
                    .map((request: any) => (
                      <ActiveRequestCard
                        key={request.id}
                        title={request.title}
                        description={request.description}
                        progress={request.progress}
                        timeLeft={request.timeLeft}
                        status={request.status}
                        token={request.verificationLink?.token}
                        sessionId={request.id}
                      />
                    ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
export default RequesterView;
