import React from "react";
import { Wallet, DollarSign, Building2, FileCheck, User } from "lucide-react";
import { Label } from "@/components/ui/label";
export const verificationTypes = [
  {
    id: "income",
    title: "Income Verification",
    description: "Verify monthly income and sources",
    icon: DollarSign,
  },
  // {
  //   id: "account",
  //   title: "Account Verification",
  //   description: "Verify ownership of accounts and balances",
  //   icon: Wallet,
  // },
  // {
  //   id: "employment",
  //   title: "Employment Verification",
  //   description: "Verify current employment status",
  //   icon: Building2,
  // },
  // {
  //   id: "identity",
  //   title: "Identity Verification",
  //   description: "Verify personal identity details",
  //   icon: User,
  // },
  // {
  //   id: "custom",
  //   title: "Custom Verification",
  //   description: "Create a custom verification request",
  //   icon: FileCheck,
  // },
];
interface VerificationTypeSelectProps {
  selected: string;
  onSelect: (type: string) => void;
}
export const VerificationTypeSelect = ({
  selected,
  onSelect,
}: VerificationTypeSelectProps) => {
  return (
    <div className="space-y-4">
      <Label className="text-lg font-medium text-gray-900 mb-4">
        Select Verification Type
      </Label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {verificationTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => onSelect(type.id)}
              className={`flex items-start p-4 rounded-lg border-2 transition-colors ${
                selected === type.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  selected === type.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <Icon size={24} />
              </div>
              <div className="ml-4 text-left">
                <h4 className="font-medium text-gray-900">{type.title}</h4>
                <p className="text-sm text-gray-500">{type.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
