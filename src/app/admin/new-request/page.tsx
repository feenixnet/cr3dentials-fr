"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Define form schema with Zod
const formSchema = z
  .object({
    customerFullName: z.string().min(2, {
      message: "Customer name must be at least 2 characters.",
    }),
    contactMethod: z.enum(["email", "phone"]),
    emailAddress: z.string().email().optional(),
    phoneNumber: z.string().optional(),
    requiredStatementPeriod: z.enum(["3 months", "6 months", "12 months"]),
    minimumMonthlyIncome: z.string().min(1, {
      message: "Minimum monthly income is required.",
    }),
    minimumAccountBalance: z.string().min(1, {
      message: "Minimum account balance is required.",
    }),
  })
  .refine(
    (data) => {
      if (data.contactMethod === "email") {
        return !!data.emailAddress;
      }
      return true;
    },
    {
      message: "Email address is required when contact method is email",
      path: ["emailAddress"],
    }
  )
  .refine(
    (data) => {
      if (data.contactMethod === "phone") {
        return !!data.phoneNumber;
      }
      return true;
    },
    {
      message: "Phone number is required when contact method is phone",
      path: ["phoneNumber"],
    }
  );

export default function NewRequest() {
  const router = useRouter();

  // Initialize form with React Hook Form and Zod validation
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerFullName: "",
      contactMethod: "email",
      emailAddress: "",
      phoneNumber: "",
      requiredStatementPeriod: "3 months",
      minimumMonthlyIncome: "",
      minimumAccountBalance: "",
    },
  });

  // Watch the contact method to conditionally render fields
  const contactMethod = form.watch("contactMethod");

  // Handle form submission
  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Verification parameters:", values);
    // Handle form submission logic here
  }

  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">
            Set Verification Parameters
          </h1>
          <Button
            variant="ghost"
            onClick={() => router.push("/admin/dashboard")}
            className="text-gray-600 hover:text-gray-800"
          >
            Back to Home
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Customer Full Name */}
              <FormField
                control={form.control}
                name="customerFullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-blue-600 font-medium">
                      Customer's Full Name
                    </FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Contact Method */}
              <FormField
                control={form.control}
                name="contactMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-blue-600 font-medium">
                      Contact Method
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="email" id="email" />
                          <label htmlFor="email">Email</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="phone" id="phone" />
                          <label htmlFor="phone">Phone</label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Conditional Contact Input */}
              {contactMethod === "email" ? (
                <FormField
                  control={form.control}
                  name="emailAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-blue-600 font-medium">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="johndoe@example.com"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : (
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-blue-600 font-medium">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {/* Required Statement Period */}
              <FormField
                control={form.control}
                name="requiredStatementPeriod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-blue-600 font-medium">
                      Required Statement Period
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select period" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="3 months">3 months</SelectItem>
                        <SelectItem value="6 months">6 months</SelectItem>
                        <SelectItem value="12 months">12 months</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Minimum Monthly Income */}
              <FormField
                control={form.control}
                name="minimumMonthlyIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-blue-600 font-medium">
                      Minimum Monthly Income
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="number" placeholder="$2500.00" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Minimum Account Balance */}
              <FormField
                control={form.control}
                name="minimumAccountBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-blue-600 font-medium">
                      Minimum Account Balance Monthly
                    </FormLabel>
                    <FormControl>
                      <Input {...field} type="number" placeholder="$500" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 hover:bg-blue-700 text-lg"
              >
                Send Verification Link
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </main>
  );
}
