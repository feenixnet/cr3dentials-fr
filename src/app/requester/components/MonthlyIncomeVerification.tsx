import React, { useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  DollarSign,
  Building2,
} from "lucide-react";
import { VerificationStatus } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
interface Transaction {
  transactionAmount: number;
  transactionDate: string;
  transactionDescription: string;
  accountIdentifier: string;
  creditDebitCode: string;
}

interface MonthlyIncomeVerificationProps {
  minimumAmount: number;
  transactions: Transaction[];
}
export const MonthlyIncomeVerification = React.memo(
  ({ minimumAmount, transactions }: MonthlyIncomeVerificationProps) => {
    const verifications = useMemo(() => {
      const monthlyGroups = transactions.reduce(
        (acc, transaction) => {
          if (transaction.creditDebitCode !== "C") return acc;
          const date = new Date(
            transaction.transactionDate.replace(
              /(\d{4})(\d{2})(\d{2})/,
              "$1-$2-$3"
            )
          );
          const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
          if (!acc[key]) {
            acc[key] = {
              transactions: [],
              totalAmount: 0,
            };
          }
          acc[key].transactions.push(transaction);
          acc[key].totalAmount += transaction.transactionAmount;
          return acc;
        },
        {} as Record<
          string,
          {
            transactions: Transaction[];
            totalAmount: number;
          }
        >
      );
      return Object.entries(monthlyGroups)
        .map(([key, data]) => {
          const [year, month] = key.split("-");
          return {
            month: new Date(parseInt(year), parseInt(month) - 1).toLocaleString(
              "default",
              {
                month: "long",
              }
            ),
            year: parseInt(year),
            status:
              data.totalAmount >= minimumAmount
                ? VerificationStatus.VERIFIED
                : VerificationStatus.FAILED,
            meetsMinimum: data.totalAmount >= minimumAmount,
            transactions: data.transactions,
            totalAmount: data.totalAmount,
          };
        })
        .sort((a, b) => {
          if (a.year !== b.year) return b.year - a.year;
          return (
            new Date(0, b.month).getMonth() - new Date(0, a.month).getMonth()
          );
        });
    }, [transactions, minimumAmount]);
    const getStatusIcon = (
      status: VerificationStatus,
      meetsMinimum: boolean
    ) => {
      switch (status) {
        case VerificationStatus.VERIFIED:
          return meetsMinimum ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          ) : (
            <XCircle className="h-5 w-5 text-red-500" />
          );
        case VerificationStatus.FAILED:
          return <AlertCircle className="h-5 w-5 text-amber-500" />;
        default:
          return <XCircle className="h-5 w-5 text-red-500" />;
      }
    };
    const getStatusColor = (
      status: VerificationStatus,
      meetsMinimum: boolean
    ) => {
      if (status === VerificationStatus.FAILED)
        return "bg-amber-50 text-amber-700 border-amber-200";
      return meetsMinimum
        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
        : "bg-red-50 text-red-700 border-red-200";
    };
    return (
      <Card className="rounded-xl border border-gray-200 bg-white">
        <CardHeader className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  Monthly Income Verification
                </h3>
                <p className="text-sm text-gray-500">
                  Minimum Required: ${minimumAmount.toLocaleString()}/month
                </p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {verifications.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              No verified income data available
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {verifications.map((verification) => (
                <div
                  key={`${verification.month}-${verification.year}`}
                  className="rounded-xl border bg-card transition-colors hover:bg-accent/5"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`rounded-full p-2 ${
                            verification.status === VerificationStatus.FAILED
                              ? "bg-amber-100"
                              : verification.meetsMinimum
                              ? "bg-emerald-100"
                              : "bg-red-100"
                          }`}
                        >
                          {getStatusIcon(
                            verification.status as VerificationStatus,
                            verification.meetsMinimum
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {verification.month} {verification.year}
                          </p>
                          <p
                            className={`text-sm ${getStatusColor(
                              verification.status,
                              verification.meetsMinimum
                            )}`}
                          >
                            {verification.status === VerificationStatus.FAILED
                              ? "Verification Failed"
                              : verification.meetsMinimum
                              ? `Verified Income: Greater than $${minimumAmount}`
                              : "Below Minimum Requirement"}
                          </p>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        {verification.transactions.length} transactions
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);
