import React, { useEffect, useState } from "react";
import {
  Building2,
  Lock,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  HelpCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";
import useApi from "@/hooks/useApi";
import { Button } from "@/components/ui/button";
interface BankConnectionProps {
  session: any;
  onUpdate: (connection: any) => void;
  isLoading: boolean;
}
export const BankConnection = ({
  session,
  onUpdate,
  isLoading,
}: BankConnectionProps) => {
  const [selectedBank, setSelectedBank] = useState<string>("");
  const [showHelp, setShowHelp] = useState(false);
  const updateBankConnection = useApi({
    key: ["verification", "session", session?.id, "metadata"],
    url: `verification/session/${session?.id}/metadata`,
    method: "POST",
    validateParams: () => !session?.id,
  }).post;
  const banks = [
    {
      id: "chase",
      name: "Chase",
      icon: "🏦",
    },
  ];

  useEffect(() => {
    if (session?.metadata?.bank) {
      setSelectedBank(session?.metadata?.bank);
    }
  }, [session?.metadata?.bank]);

  const handleBankSelect = async (bankId: string) => {
    setSelectedBank(bankId);
  };

  const handleConnect = async () => {
    await updateBankConnection?.mutateAsync({
      metadata: {
        bank: selectedBank,
      },
    });
    onUpdate({
      bankId: selectedBank,
    });
  };
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-900">
            Connect Your Bank
          </h3>
          <p className="text-sm text-gray-600">
            Securely connect your bank account to verify your financial
            information
          </p>
        </div>
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-lg bg-white"
        >
          <HelpCircle size={20} />
        </button>
      </div>
      {showHelp && (
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">
            How it works
          </h4>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• We use bank-level security to protect your information</li>
            <li>• Only read access is granted - we cannot make any changes</li>
            <li>• Connection can be removed at any time</li>
            <li>• Data is encrypted and stored securely</li>
          </ul>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="animate-spin" />
            <span className="text-sm text-gray-600">Connecting to bank...</span>
          </div>
        ) : (
          banks.map((bank) => (
            <div
              key={bank.id}
              onClick={() => handleBankSelect(bank.id)}
              className={`flex items-center p-4 border-2 rounded-lg transition-colors ${
                selectedBank === bank.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <span className="text-2xl mr-3">{bank.icon}</span>
              <span className="text-sm font-medium text-gray-900">
                {bank.name}
              </span>
              {session?.metadata?.bank &&
                session?.metadata?.bank === bank.id && (
                  <CheckCircle size={16} className="ml-auto text-emerald-600" />
                )}
            </div>
          ))
        )}
      </div>
      {selectedBank && !session?.metadata?.bank && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Lock size={16} />
            <span>Secure connection with bank-level encryption</span>
          </div>
          <div className="flex items-center justify-between border-t border-gray-200 pt-4">
            <div className="flex items-center space-x-2">
              <Building2 size={20} className="text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {banks.find((b) => b.id === selectedBank)?.name}
                </p>
                <p className="text-xs text-gray-500">Ready to connect</p>
              </div>
            </div>
            <Button
              onClick={handleConnect}
              disabled={updateBankConnection?.isPending}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300"
            >
              {updateBankConnection?.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin mr-2" />
                  Connecting...
                </>
              ) : (
                <>
                  Connect Account
                  <ExternalLink size={16} className="ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      )}
      {session?.metadata?.bank && (
        <>
          <div className="bg-emerald-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-emerald-700">
              <CheckCircle size={20} />
              <span className="text-sm font-medium">
                Successfully connected to{" "}
                {banks.find((b) => b.id === selectedBank)?.name}
              </span>
            </div>
          </div>
          <div className="flex justify-end">
            <Button
              onClick={onUpdate}
              className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue to Verification
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
const StatusItem = ({
  icon,
  title,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  status: "complete" | "pending" | "error";
}) => {
  const getStatusColor = () => {
    switch (status) {
      case "complete":
        return "text-emerald-600";
      case "error":
        return "text-red-600";
      default:
        return "text-gray-400";
    }
  };
  return (
    <div className="flex items-center space-x-2">
      <div className={getStatusColor()}>{icon}</div>
      <span className="text-sm text-gray-600">{title}</span>
    </div>
  );
};
