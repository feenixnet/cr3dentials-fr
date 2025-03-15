import React, { useEffect, useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, Loader2 } from "lucide-react";
import { CommandItem } from "@/components/ui/command";
import { CommandGroup } from "@/components/ui/command";
import { CommandEmpty } from "@/components/ui/command";
import { CommandList } from "@/components/ui/command";
import { CommandInput } from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown } from "lucide-react";
import { Command } from "@/components/ui/command";
import useApi from "@/hooks/useApi";
import { cn } from "@/lib/utils";
import { debounce } from "lodash";
import { validateInputString } from "@/lib/string-validator";

interface ProverInfoProps {
  proverInfo: any;
  onChange: (info: any) => void;
}

export const ProverInfo = ({ proverInfo, onChange }: ProverInfoProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [manualInput, setManualInput] = useState(false);
  const [manualValue, setManualValue] = useState("");

  const handleChange = (field: string, value: any) => {
    onChange({
      ...proverInfo,
      [field]: value,
    });
  };

  // Create a simple API request that we'll call directly
  const proverInfoRequest = useApi({
    key: ["prover-info", search],
    url: `user/find/prover?search=${search}`,
    method: "GET",
  }).get;

  // Fetch provers with the search term
  const fetchProvers = useCallback(
    async (searchTerm: string) => {
      if (!searchTerm || manualInput) return;

      try {
        await proverInfoRequest?.refetch();
      } catch (error) {
        console.error("Error fetching provers:", error);
      }
    },
    [manualInput, proverInfoRequest]
  );

  // Create debounced version of fetchProvers
  const debouncedFetchProvers = useCallback(
    debounce((searchTerm: string) => fetchProvers(searchTerm), 300),
    [fetchProvers]
  );

  // Handle search input changes
  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (value.length > 0) {
      debouncedFetchProvers(value);
    }
  };

  // Fetch initial data when dropdown opens
  useEffect(() => {
    if (open && !manualInput && search.length > 0) {
      fetchProvers(search);
    }
  }, [open, manualInput, search, fetchProvers]);

  // When manual input changes, update the prover info
  useEffect(() => {
    if (manualInput && manualValue) {
      // Determine if the input is an email, wallet address, or phone number
      let type = "email"; // Default assumption
      if (manualValue.startsWith("0x")) {
        type = "walletAddress";
      } else if (/^\+?\d+$/.test(manualValue)) {
        type = "phoneNumber";
      }

      handleChange("prover", {
        id: null, // No ID for manual input
        [type]: manualValue,
        manuallyEntered: true,
      });
    }
  }, [manualValue, manualInput]);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-foreground mb-4">
        Send Verification Request to:
      </h3>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address, Wallet Address, or Phone Number
          </Label>

          {/* Toggle between dropdown and manual input */}
          <div className="flex items-center space-x-2 mb-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setManualInput(false)}
              className={
                !manualInput ? "bg-primary text-primary-foreground" : ""
              }
            >
              Select from list
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setManualInput(true)}
              className={
                manualInput ? "bg-primary text-primary-foreground" : ""
              }
            >
              Enter manually
            </Button>
          </div>

          {manualInput ? (
            <Input
              onChange={(e) =>
                handleChange("verifierData", {
                  data: e.target.value.trim(),
                  type: validateInputString(e.target.value.trim()).type,
                })
              }
              placeholder="Enter email, wallet address, or phone number"
              className="w-full"
            />
          ) : (
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="w-full justify-between"
                >
                  {proverInfo.prover?.id
                    ? proverInfoRequest?.data?.find(
                        (prover: any) => prover.id === proverInfo.prover?.id
                      )?.email ||
                      proverInfo.prover?.email ||
                      proverInfo.prover?.walletAddress ||
                      proverInfo.prover?.phoneNumber
                    : "Select prover..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[500px]">
                <Command shouldFilter={false}>
                  <CommandInput
                    placeholder="Search prover..."
                    value={search}
                    onValueChange={handleSearchChange}
                  />
                  <CommandList>
                    <CommandEmpty></CommandEmpty>
                    <CommandGroup>
                      {proverInfoRequest?.data?.map((prover: any) => (
                        <CommandItem
                          key={prover.id}
                          value={prover.id}
                          onSelect={(currentValue) => {
                            const selectedProver =
                              proverInfoRequest?.data?.find(
                                (p: any) => p.id === currentValue
                              );
                            if (selectedProver) {
                              handleChange("prover", selectedProver);
                              setOpen(false);
                            }
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              prover.id === proverInfo.prover?.id
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                          {prover.email ||
                            prover.walletAddress ||
                            prover.phoneNumber}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                    {proverInfoRequest?.isPending && (
                      <div className="py-6 text-center text-sm text-muted-foreground flex items-center justify-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading results...
                      </div>
                    )}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiration">Applicant Last Name</Label>
          <Input
            id="expiration"
            type="text"
            value={proverInfo.applicantLastName || ""}
            onChange={(e) => handleChange("applicantLastName", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiration">Applicant First Name</Label>
          <Input
            id="expiration"
            type="text"
            value={proverInfo.applicantFirstName || ""}
            onChange={(e) => handleChange("applicantFirstName", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiration">Request Expiration</Label>
          <Input
            id="expiration"
            type="date"
            value={proverInfo.expiration || ""}
            onChange={(e) => handleChange("expiration", e.target.value)}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="instructions">Additional Instructions</Label>
          <Textarea
            id="instructions"
            value={proverInfo.instructions || ""}
            onChange={(e) => handleChange("instructions", e.target.value)}
            placeholder="Add any specific instructions or requirements..."
            rows={4}
          />
        </div>
      </div>
    </div>
  );
};
