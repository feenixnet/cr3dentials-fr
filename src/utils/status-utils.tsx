import { Badge } from "@/components/ui/badge";
import { VerificationStatus } from "@/lib/utils";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  Cog,
  Eye,
  XCircle,
} from "lucide-react";
import React from "react";

export type StatusDisplayOptions = {
  showIcon?: boolean;
  iconSize?: number;
  showLabel?: boolean;
  className?: string;
};

export function getStatusDetails(
  status: VerificationStatus,
  options: StatusDisplayOptions = {}
) {
  const { showIcon = true, iconSize = 16 } = options;

  switch (status) {
    case VerificationStatus.VERIFIED:
    case VerificationStatus.COMPLETED:
      return {
        icon: showIcon ? <CheckCircle size={iconSize} /> : null,
        color: "text-emerald-600 bg-emerald-50",
        label:
          status === VerificationStatus.VERIFIED ? "Verified" : "Completed",
        borderColor: "border-emerald-200",
        badgeVariant: "success",
      };
    case VerificationStatus.PENDING:
      return {
        icon: showIcon ? <Clock size={iconSize} /> : null,
        color: "text-amber-600 bg-amber-50",
        label: "Pending",
        borderColor: "border-amber-200",
        badgeVariant: "warning",
      };
    case VerificationStatus.REVIEWING:
      return {
        icon: showIcon ? <Eye size={iconSize} /> : null,
        color: "text-blue-600 bg-blue-50",
        label: "Under Review",
        borderColor: "border-blue-200",
        badgeVariant: "info",
      };
    case VerificationStatus.REJECTED:
      return {
        icon: showIcon ? <XCircle size={iconSize} /> : null,
        color: "text-purple-600 bg-purple-50",
        label: "Rejected",
        borderColor: "border-purple-200",
        badgeVariant: "secondary",
      };
    case VerificationStatus.FAILED:
      return {
        icon: showIcon ? <AlertCircle size={iconSize} /> : null,
        color: "text-red-600 bg-red-50",
        label: "Failed",
        borderColor: "border-red-200",
        badgeVariant: "destructive",
      };
    case VerificationStatus.PROCESSING:
      return {
        icon: showIcon ? (
          <Cog size={iconSize} className="animate-spin" />
        ) : null,
        color: "text-blue-600 bg-blue-50",
        label: "Processing",
        borderColor: "border-blue-200",
        badgeVariant: "outline",
      };
    default:
      return {
        icon: showIcon ? <AlertCircle size={iconSize} /> : null,
        color: "text-gray-600 bg-gray-50",
        label: "Unknown",
        borderColor: "border-gray-200",
        badgeVariant: "default",
      };
  }
}

// Helper component for status badges using Shadcn Badge
export const StatusBadge = React.memo(
  ({
    status,
    className = "",
    iconSize = 16,
    showIcon = true,
    showLabel = true,
  }: {
    status: VerificationStatus;
    className?: string;
    iconSize?: number;
    showIcon?: boolean;
    showLabel?: boolean;
  }) => {
    const { icon, label, badgeVariant } = getStatusDetails(status, {
      iconSize,
      showIcon,
    });

    return (
      <Badge
        variant={badgeVariant as any}
        className={`flex items-center gap-1.5 ${className}`}
      >
        {showIcon && icon}
        {showLabel && <span>{label}</span>}
      </Badge>
    );
  }
);
