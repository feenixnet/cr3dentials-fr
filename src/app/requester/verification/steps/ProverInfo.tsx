import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check } from "lucide-react";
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

interface ProverInfoProps {
  proverInfo: any;
  onChange: (info: any) => void;
}

export const ProverInfo = ({ proverInfo, onChange }: ProverInfoProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const handleChange = (field: string, value: any) => {
    onChange({
      ...proverInfo,
      [field]: value,
    });
  };

  const proverInfoRequest = useApi({
    key: ["prover-info"],
    url: `user/find/prover?search=${search}`,
    method: "GET",
  }).get;

  useEffect(() => {
    proverInfoRequest?.refetch();
  }, [search]);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-foreground mb-4">
        Prover Information
      </h3>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address or Wallet Address</Label>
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
                    )?.email
                  : "Select prover..."}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className=" w-[500px]">
              <Command>
                <CommandInput
                  placeholder="Search prover..."
                  onValueChange={(value) => setSearch(value)}
                />
                <CommandList>
                  <CommandEmpty>No prover found.</CommandEmpty>
                  <CommandGroup>
                    {proverInfoRequest?.data?.map((prover: any) => (
                      <CommandItem
                        key={prover.id}
                        value={prover.id}
                        onSelect={(currentValue) => {
                          console.log(currentValue);
                          const prover = proverInfoRequest?.data?.find(
                            (prover: any) => prover.id === currentValue
                          );
                          handleChange("prover", prover);
                          setOpen(false);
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
                        {prover.email || prover.walletAddress}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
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
