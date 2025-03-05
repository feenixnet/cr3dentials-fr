import React from "react";
import { CheckCircle, Clock, AlertTriangle, Shield } from "lucide-react";
export const StatsOverview = () => {
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Pending Verifications" value="3" trend="up" change="+1" icon={<Clock className="text-blue-600" size={24} />} />
      <StatCard title="Completed Proofs" value="12" trend="up" change="+3" icon={<CheckCircle className="text-emerald-600" size={24} />} />
      <StatCard title="Expiring Soon" value="2" trend="down" change="-1" icon={<AlertTriangle className="text-amber-600" size={24} />} />
      <StatCard title="Active ZK Proofs" value="8" trend="up" change="+2" icon={<Shield className="text-purple-600" size={24} />} />
    </div>;
};
interface StatCardProps {
  title: string;
  value: string;
  trend: "up" | "down";
  change: string;
  icon: React.ReactNode;
}
const StatCard = ({
  title,
  value,
  trend,
  change,
  icon
}: StatCardProps) => {
  return <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex justify-between items-start mb-2">
        <span className="text-gray-500 text-sm">{title}</span>
        {icon}
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold text-gray-900">{value}</span>
        <span className={`flex items-center text-sm ${trend === "up" ? "text-emerald-600" : "text-red-600"}`}>
          {change}
        </span>
      </div>
    </div>;
};