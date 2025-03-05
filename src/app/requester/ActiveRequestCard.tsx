import React from "react";
import { Clock, CheckCircle, AlertTriangle } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ActiveRequestCardProps {
  title: string;
  description: string;
  progress: number;
  timeLeft: string;
  status: "waiting" | "in_progress" | "review";
}

export const ActiveRequestCard = ({
  title,
  description,
  progress,
  timeLeft,
  status,
}: ActiveRequestCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "waiting":
        return <Clock size={16} />;
      case "in_progress":
        return <CheckCircle size={16} />;
      case "review":
        return <AlertTriangle size={16} />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "waiting":
        return "warning";
      case "in_progress":
        return "info";
      case "review":
        return "secondary";
      default:
        return "default";
    }
  };

  const getStatusText = (status: string) => {
    return status
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">Description: {description}</p>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Progress</span>
          <span className="text-gray-900">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-2">
        <span className="text-sm text-gray-500">{timeLeft}</span>
        <Badge
          variant={getStatusBadgeVariant(status)}
          className="flex items-center gap-1"
        >
          {getStatusIcon(status)}
          <span>{getStatusText(status)}</span>
        </Badge>
      </CardFooter>
    </Card>
  );
};
