import React from "react";
import { Check } from "lucide-react";
import useApi from "@/hooks/useApi";
interface ReviewSubmitProps {
  formData: any;
}
export const ReviewSubmit = ({ formData }: ReviewSubmitProps) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Review Request</h3>
      <div className="space-y-4">
        <ReviewSection
          title="Verification Type"
          items={[
            {
              label: "Type",
              value:
                formData.type?.charAt(0).toUpperCase() +
                formData.type?.slice(1),
            },
          ]}
        />
        <ReviewSection
          title="Parameters"
          items={Object.entries(formData.parameters || {}).map(
            ([key, value]) => ({
              label: key.charAt(0).toUpperCase() + key.slice(1),
              value: Array.isArray(value) ? value.join(", ") : value,
            })
          )}
        />
        <ReviewSection
          title="Prover Details"
          items={[
            {
              label: formData.proverInfo?.prover?.email
                ? "Email"
                : "Wallet Address",
              value:
                formData.proverInfo?.prover?.email ||
                formData.proverInfo?.prover?.walletAddress,
            },
            {
              label: "Expiration",
              value: formData.proverInfo?.expiration,
            },
          ]}
        />
        {formData.proverInfo?.instructions && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              Additional Instructions
            </h4>
            <p className="text-sm text-gray-600">
              {formData.proverInfo.instructions}
            </p>
          </div>
        )}
      </div>
      <div className="border-t border-gray-200 pt-4 mt-6">
        <div className="flex items-center">
          <Check className="text-emerald-500 mr-2" size={20} />
          <span className="text-sm text-gray-600">
            Review the information above and click Submit to create the
            verification request
          </span>
        </div>
      </div>
    </div>
  );
};
const ReviewSection = ({
  title,
  items,
}: {
  title: string;
  items: Array<{
    label: string;
    value: any;
  }>;
}) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h4 className="text-sm font-medium text-gray-900 mb-2">{title}</h4>
      <dl className="grid grid-cols-1 gap-2">
        {items.map(({ label, value }) => (
          <div key={label} className="flex justify-between">
            <dt className="text-sm text-gray-600">{label}:</dt>
            <dd className="text-sm font-medium text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
