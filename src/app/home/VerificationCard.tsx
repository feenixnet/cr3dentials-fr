import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { VerificationStatus } from "@/lib/utils";
import { getStatusDetails, StatusBadge } from "@/utils/status-utils";

interface VerificationCardProps {
  type: string;
  status: VerificationStatus;
  date: string;
  user: string;
}

export const VerificationCard = ({
  type,
  status,
  date,
  user,
}: VerificationCardProps) => {
  const { icon } = getStatusDetails(status, { iconSize: 20 });

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{type}</h3>
          <p className="text-sm text-gray-500">{user}</p>
        </div>
        {icon}
      </CardHeader>
      <CardFooter className="pt-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">{date}</span>
        <StatusBadge status={status} showLabel={false} />
      </CardFooter>
    </Card>
  );
};
