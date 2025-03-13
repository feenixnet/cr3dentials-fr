import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { VerificationStatus } from "@/lib/utils";
import { StatusBadge } from "@/utils/status-utils";
import { Link } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

interface ActiveRequestCardProps {
  title: string;
  description: string;
  progress: number;
  timeLeft: string;
  status: VerificationStatus;
  token: string;
  sessionId: string;
}

export const ActiveRequestCard = React.memo(
  ({
    title,
    description,
    progress,
    timeLeft,
    status,
    token,
    sessionId,
  }: ActiveRequestCardProps) => {
    const router = useRouter();
    const { copyToClipboard, isCopied } = useCopyToClipboard();

    const handleCopyLink = () => {
      const requestLink = `${window.location.origin}?token=${token}&sessionId=${sessionId}`;
      copyToClipboard(requestLink);
    };

    return (
      <Card
        onClick={() => router.push(`/requester/detail?id=${sessionId}`)}
        className="cursor-pointer"
      >
        <div className="flex justify-between items-center">
          <CardHeader className="pb-2">
            <h3 className="font-medium text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">Description: {description}</p>
          </CardHeader>
        </div>
        <CardContent className="pb-2">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Progress</span>
            <span className="text-gray-900">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
        <CardFooter className="flex flex-col pt-2 w-full gap-4">
          <div className="flex items-center justify-between pt-2 w-full">
            <span className="text-sm text-gray-500">{timeLeft}</span>
            <StatusBadge status={status} />
          </div>

          <div
            onClick={handleCopyLink}
            className="flex items-center gap-1 hover:bg-gray-100 rounded-lg transition-colors text-sm p-2"
            title="Copy verification link"
          >
            <Link size={12} className="text-gray-500" />
            Copy verification link
          </div>
          {isCopied && (
            <div className="mt-2 text-xs text-emerald-600">
              Link copied to clipboard!
            </div>
          )}
        </CardFooter>
      </Card>
    );
  }
);
