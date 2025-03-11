import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
/**
 * Formats a date string or Date object into a human-friendly format
 * @param dateString - ISO date string or Date object
 * @param options - Optional formatting options
 * @returns Formatted date string
 */
export function formatDate(
  dateString: string | Date,
  options: {
    format?: "relative" | "absolute";
    includeTime?: boolean;
  } = {}
): string {
  const { format = "absolute", includeTime = false } = options;
  const date =
    typeof dateString === "string" ? new Date(dateString) : dateString;

  if (format === "relative") {
    return formatRelativeDate(date);
  }

  // Format as absolute date
  const formatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(includeTime && {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }),
  });

  return formatter.format(date);
}

/**
 * Formats a date relative to the current time (e.g., "2 hours ago")
 * @param date - Date to format
 * @returns Formatted relative time string
 */
function formatRelativeDate(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? "minute" : "minutes"} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? "hour" : "hours"} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays} ${diffInDays === 1 ? "day" : "days"} ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} ${diffInMonths === 1 ? "month" : "months"} ago`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  return `${diffInYears} ${diffInYears === 1 ? "year" : "years"} ago`;
}

/**
 * Formats a blockchain wallet address by showing only the first and last few characters
 * @param address - The full wallet address to format
 * @param startChars - Number of characters to show at the start (default: 6)
 * @param endChars - Number of characters to show at the end (default: 4)
 * @returns Formatted wallet address with ellipsis in the middle
 */
export function formatWalletAddress(
  address: string,
  startChars: number = 6,
  endChars: number = 4
): string {
  if (!address) return "";
  if (address.length <= startChars + endChars) return address;

  const start = address.substring(0, startChars);
  const end = address.substring(address.length - endChars);

  return `${start}...${end}`;
}

export enum VerificationStatus {
  VERIFIED = "VERIFIED",
  PENDING = "PENDING",
  REJECTED = "REJECTED",
  REVIEWING = "REVIEWING",
  COMPLETED = "COMPLETED",
  ERROR = "ERROR",
  FAILED = "FAILED",
  VERIFYING = "VERIFYING",
  INITIATED = "INITIATED",
  PROCESSING = "PROCESSING",
}

export enum VerificationStepType {
  BANK_ACCOUNT_OWNERSHIP = "BANK_ACCOUNT_OWNERSHIP",
  BANK_INCOME = "BANK_INCOME",
  CREDIT_REPORT = "CREDIT_REPORT",
  IDENTITY = "IDENTITY",
  EMPLOYMENT = "EMPLOYMENT",
}

export const mappingTypeToTitle = {
  BANK_ACCOUNT_OWNERSHIP: "Bank Account Ownership",
  BANK_INCOME: "Bank Income",
  CREDIT_REPORT: "Credit Report",
  IDENTITY: "Identity",
  EMPLOYMENT: "Employment",
};

export const verificationTypeParameters = {
  income: [
    {
      id: "minAmount",
      label: "Minimum Amount",
      type: "number",
    },
    {
      id: "period",
      label: "Time Period",
      type: "select",
      options: [
        { label: "Last 3 Months", value: "3" },
        { label: "Last 6 Months", value: "6" },
        { label: "Last Year", value: "12" },
      ],
    },
  ],
};

/**
 * Calculates the time left until a deadline in a human-readable format
 * @param deadline - The deadline date as a string or Date object
 * @returns A human-readable string representing the time left (e.g., "2 days left", "3 hours left")
 */
export function calculateTimeLeft(deadline: string | Date): string {
  const now = new Date();
  const deadlineDate = deadline instanceof Date ? deadline : new Date(deadline);

  // If the deadline has passed
  if (deadlineDate <= now) {
    return "Expired";
  }

  const diffMs = deadlineDate.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(
    (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  if (diffDays > 0) {
    return `${diffDays} ${diffDays === 1 ? "day" : "days"} left`;
  } else if (diffHours > 0) {
    return `${diffHours} ${diffHours === 1 ? "hour" : "hours"} left`;
  } else if (diffMinutes > 0) {
    return `${diffMinutes} ${diffMinutes === 1 ? "minute" : "minutes"} left`;
  } else {
    return "Less than a minute left";
  }
}
