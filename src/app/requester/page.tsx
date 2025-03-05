"use client";
import React, { useEffect } from "react";
import {
  Plus,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { StatsCard } from "./StatsCard";
import { ActiveRequestCard } from "./ActiveRequestCard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "next/navigation";
import useApi from "@/hooks/useApi";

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
            Requester Dashboard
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatsCard
          title="Active Requests"
          value="12"
          change="+2"
          trend="up"
          icon={<Clock className="text-blue-600" size={24} />}
        />
        <StatsCard
          title="Completed"
          value="45"
          change="+5"
          trend="up"
          icon={<CheckCircle className="text-emerald-600" size={24} />}
        />
        <StatsCard
          title="Pending Review"
          value="3"
          change="-1"
          trend="down"
          icon={<AlertCircle className="text-amber-600" size={24} />}
        />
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
              <TabsTrigger value="waiting">Waiting</TabsTrigger>
              <TabsTrigger value="review">In Review</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getRequests?.data?.proverSessions?.map((request: any) => (
                  <ActiveRequestCard
                    key={request.id}
                    title={request.title}
                    description={request.description}
                    progress={request.progress}
                    timeLeft={request.timeLeft}
                    status={request.status}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="in_progress">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getRequests?.data?.proverSessions
                  ?.filter((request: any) => request.status === "PROCESSING")
                  .map((request: any) => (
                    <ActiveRequestCard
                      key={request.id}
                      title={request.title}
                      description={request.description}
                      progress={request.progress}
                      timeLeft={request.timeLeft}
                      status={request.status}
                    />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="waiting">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getRequests?.data?.proverSessions
                  ?.filter((request: any) => request.status === "PENDING")
                  .map((request: any) => (
                    <ActiveRequestCard
                      key={request.id}
                      title={request.title}
                      description={request.description}
                      progress={request.progress}
                      timeLeft={request.timeLeft}
                      status={request.status}
                    />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="review">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getRequests?.data?.proverSessions
                  ?.filter((request: any) => request.status === "REVIEWING")
                  .map((request: any) => (
                    <ActiveRequestCard
                      key={request.id}
                      title={request.title}
                      description={request.description}
                      progress={request.progress}
                      timeLeft={request.timeLeft}
                      status={request.status}
                    />
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
export default RequesterView;
