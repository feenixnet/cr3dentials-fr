import React from "react";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Status = "pending" | "verified" | "failed";

interface VerificationCardProps {
  type: string;
  status: Status;
  date: string;
  user: string;
}

export const VerificationCard = ({
  type,
  status,
  date,
  user,
}: VerificationCardProps) => {
  const getStatusIcon = (status: Status) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="text-emerald-600" size={20} />;
      case "pending":
        return <Clock className="text-amber-600" size={20} />;
      case "failed":
        return <AlertCircle className="text-red-600" size={20} />;
      default:
        return null;
    }
  };

  const getStatusBadgeVariant = (status: Status) => {
    switch (status) {
      case "verified":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{type}</h3>
          <p className="text-sm text-gray-500">{user}</p>
        </div>
        {getStatusIcon(status)}
      </CardHeader>
      <CardFooter className="pt-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">{date}</span>
        <Badge variant={getStatusBadgeVariant(status)}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      </CardFooter>
    </Card>
  );
};
