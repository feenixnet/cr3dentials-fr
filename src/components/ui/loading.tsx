import { Loader2 } from "lucide-react";
import React from "react";

// Basic spinner for small loading indicators
export const Spinner = ({
  size = "default",
  className = "",
}: {
  size?: "sm" | "default" | "lg";
  className?: string;
}) => {
  const sizeClass = {
    sm: "w-4 h-4",
    default: "w-6 h-6",
    lg: "w-8 h-8",
  }[size];

  return <Loader2 className={`animate-spin ${sizeClass} ${className}`} />;
};

// Centered container for full page/section loading
export const LoadingContainer = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={`flex items-center justify-center p-8 ${className}`}>
      {children}
    </div>
  );
};

// Full page/section loading spinner with optional text
export const FullPageLoading = ({
  text = "Loading...",
  showText = true,
  size = "lg",
}: {
  text?: string;
  showText?: boolean;
  size?: "sm" | "default" | "lg";
}) => {
  return (
    <LoadingContainer>
      <div className="flex flex-col items-center gap-3">
        <Spinner size={size} className="text-primary" />
        {showText && <p className="text-sm text-muted-foreground">{text}</p>}
      </div>
    </LoadingContainer>
  );
};

// Small inline loading indicator
export const InlineLoading = ({ text = "Loading..." }: { text?: string }) => {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner size="sm" />
      <span>{text}</span>
    </div>
  );
};

// Card skeleton for lists
export const CardSkeleton = () => {
  return (
    <div className="rounded-xl border border-muted bg-card p-4 animate-pulse">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <div className="h-5 w-32 bg-muted-foreground/20 rounded"></div>
          <div className="h-4 w-24 bg-muted-foreground/20 rounded"></div>
        </div>
        <div className="h-6 w-16 bg-muted-foreground/20 rounded-full"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-3/4 bg-muted-foreground/20 rounded"></div>
        <div className="h-4 w-1/2 bg-muted-foreground/20 rounded"></div>
      </div>
    </div>
  );
};

// List of card skeletons
export const CardListSkeleton = ({ count = 3 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
};

// Table row skeleton
export const TableRowSkeleton = () => {
  return (
    <div className="flex items-center justify-between p-4 border-b animate-pulse">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 bg-muted-foreground/20 rounded-full"></div>
        <div className="space-y-2">
          <div className="h-4 w-32 bg-muted-foreground/20 rounded"></div>
          <div className="h-3 w-24 bg-muted-foreground/20 rounded"></div>
        </div>
      </div>
      <div className="h-6 w-16 bg-muted-foreground/20 rounded-full"></div>
    </div>
  );
};

// Table skeleton
export const TableSkeleton = ({ rowCount = 5 }: { rowCount?: number }) => {
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="p-4 border-b bg-muted/30">
        <div className="h-5 w-32 bg-muted-foreground/20 rounded"></div>
      </div>
      {Array.from({ length: rowCount }).map((_, i) => (
        <TableRowSkeleton key={i} />
      ))}
    </div>
  );
};

// Detailed card skeleton for verification details
export const DetailSkeleton = () => {
  return (
    <div className="rounded-xl border border-muted bg-card p-6 animate-pulse">
      <div className="flex items-start justify-between mb-6">
        <div className="space-y-3">
          <div className="h-6 w-48 bg-muted-foreground/20 rounded"></div>
          <div className="h-4 w-36 bg-muted-foreground/20 rounded"></div>
        </div>
        <div className="h-10 w-10 bg-muted-foreground/20 rounded-full"></div>
      </div>
      <div className="space-y-4">
        <div className="h-24 w-full bg-muted-foreground/20 rounded-lg"></div>
        <div className="h-24 w-full bg-muted-foreground/20 rounded-lg"></div>
        <div className="h-24 w-full bg-muted-foreground/20 rounded-lg"></div>
      </div>
    </div>
  );
};

// Form skeleton
export const FormSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-4 w-24 bg-muted-foreground/20 rounded"></div>
        <div className="h-10 w-full bg-muted-foreground/20 rounded"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-32 bg-muted-foreground/20 rounded"></div>
        <div className="h-10 w-full bg-muted-foreground/20 rounded"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-28 bg-muted-foreground/20 rounded"></div>
        <div className="h-24 w-full bg-muted-foreground/20 rounded"></div>
      </div>
    </div>
  );
};

// Profile skeleton
export const ProfileSkeleton = () => {
  return (
    <div className="flex flex-col items-center p-6 animate-pulse">
      <div className="h-24 w-24 bg-muted-foreground/20 rounded-full mb-4"></div>
      <div className="h-6 w-36 bg-muted-foreground/20 rounded mb-2"></div>
      <div className="h-4 w-48 bg-muted-foreground/20 rounded mb-6"></div>
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="h-20 w-full bg-muted-foreground/20 rounded"></div>
        <div className="h-20 w-full bg-muted-foreground/20 rounded"></div>
      </div>
    </div>
  );
};
