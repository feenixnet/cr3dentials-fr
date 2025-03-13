import React from "react";
import { DollarSign, Calendar, Building2 } from "lucide-react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
interface Transaction {
  transactionAmount: number;
  transactionDate: string;
  transactionDescription: string;
  accountIdentifier: string;
}
interface IncomeDetailsProps {
  transactions: Transaction[];
}
export const IncomeDetails = React.memo(
  ({ transactions }: IncomeDetailsProps) => {
    // Group transactions by month
    const groupedByMonth = transactions.reduce((acc, transaction) => {
      const date = new Date(
        transaction.transactionDate.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3")
      );
      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
      if (!acc[monthKey]) {
        acc[monthKey] = [];
      }
      acc[monthKey].push(transaction);
      return acc;
    }, {} as Record<string, Transaction[]>);

    // Calculate monthly totals
    const monthlyTotals = Object.entries(groupedByMonth).map(
      ([month, transactions]) => ({
        month,
        total: transactions.reduce((sum, t) => sum + t.transactionAmount, 0),
        count: transactions.length,
      })
    );
    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Monthly Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {monthlyTotals.map(({ month, total, count }) => {
            const [year, monthNum] = month.split("-");
            const monthName = new Date(
              parseInt(year),
              parseInt(monthNum) - 1
            ).toLocaleString("default", {
              month: "long",
            });
            return (
              <Card
                key={month}
                className="rounded-xl border bg-card text-card-foreground shadow transition-colors hover:shadow-md"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-none">
                          {monthName} {year}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {count} deposits
                        </p>
                      </div>
                    </div>
                    <p className="text-xl font-bold">${total.toFixed(2)}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        {/* Transaction History */}
        <Card className="rounded-xl border bg-card text-card-foreground shadow">
          <CardHeader className="p-6 border-b">
            <h3 className="text-lg font-semibold leading-none tracking-tight">
              Transaction History
            </h3>
          </CardHeader>
          <ScrollArea.Root className="h-[400px] overflow-y-auto">
            <ScrollArea.Viewport className="h-full w-full">
              <CardContent className="divide-y">
                {transactions.map((transaction, index) => {
                  const date = new Date(
                    transaction.transactionDate.replace(
                      /(\d{4})(\d{2})(\d{2})/,
                      "$1-$2-$3"
                    )
                  );
                  return (
                    <div
                      key={index}
                      className="p-4 hover:bg-accent transition-colors"
                    >
                      <div className="flex items-start justify-between space-x-4">
                        <div className="flex items-start space-x-4">
                          <div className="mt-1 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <Building2 className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium leading-none">
                              {transaction.transactionDescription}
                            </p>
                            <div className="flex items-center mt-1 space-x-2">
                              <Calendar className="h-3 w-3 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground">
                                {date.toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/10">
                            +${transaction.transactionAmount.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar
              className="flex touch-none select-none bg-accent p-0.5 transition-colors ease-out hover:bg-accent/50"
              orientation="vertical"
            >
              <ScrollArea.Thumb className="relative flex-1 rounded-full bg-muted-foreground" />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>
        </Card>
      </div>
    );
  }
);
