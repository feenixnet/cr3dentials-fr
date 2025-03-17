import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ReactNode;
}

export const StatsCard = ({
  title,
  value,
  change,
  trend,
  icon
}: StatsCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between pb-2 space-y-0">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        {icon}
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end justify-between">
          <span className="text-2xl font-semibold text-gray-900">{value}</span>
          <div className={`flex items-center text-sm ${trend === "up" ? "text-emerald-600" : "text-red-600"}`}>
            {trend === "up" ? 
              <TrendingUp size={16} className="mr-1" /> : 
              <TrendingDown size={16} className="mr-1" />
            }
            {change}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};