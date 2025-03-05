import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface ParameterConfigProps {
  type: string;
  parameters: any;
  onChange: (params: any) => void;
}

export const ParameterConfig = ({
  type,
  parameters,
  onChange,
}: ParameterConfigProps) => {
  const getFields = () => {
    switch (type) {
      case "income":
        return [
          {
            id: "bank",
            label: "Bank",
            type: "select",
            options: [
              {
                label: "Chase",
                value: "chase",
              },
            ],
          },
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
          // {
          //   id: "sources",
          //   label: "Income Sources",
          //   type: "multiselect",
          //   options: ["Salary", "Investments", "Business", "Other"],
          // },
        ];
      case "account":
        return [
          {
            id: "accountType",
            label: "Account Type",
            type: "select",
            options: [
              { label: "Bank Account", value: "bank" },
              { label: "Crypto Wallet", value: "crypto" },
              { label: "Investment Account", value: "investment" },
            ],
          },
          {
            id: "minBalance",
            label: "Minimum Balance",
            type: "number",
          },
          {
            id: "accountAge",
            label: "Minimum Account Age (months)",
            type: "number",
          },
        ];
      default:
        return [];
    }
  };

  const handleChange = (field: string, value: any) => {
    onChange({ ...parameters, [field]: value });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Configure Parameters
      </h3>
      {getFields().map((field) => (
        <div key={field.id} className="space-y-2">
          <Label>{field.label}</Label>

          {field.type === "select" && (
            <Select
              value={parameters[field.id] || ""}
              onValueChange={(value) => handleChange(field.id, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${field.label}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {field.type === "number" && (
            <Input
              type="number"
              value={parameters[field.id] || ""}
              onChange={(e) => handleChange(field.id, e.target.value)}
            />
          )}

          {field.type === "multiselect" && (
            <div className="space-y-2">
              {field.options?.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${field.id}-${option.value}`}
                    checked={parameters[field.id]?.includes(option.value)}
                    onCheckedChange={(checked) => {
                      const current = parameters[field.id] || [];
                      const updated = checked
                        ? [...current, option]
                        : current.filter((item: string) => item !== option);
                      handleChange(field.id, updated);
                    }}
                  />
                  <Label
                    htmlFor={`${field.id}-${option.value}`}
                    className="text-sm font-normal"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
