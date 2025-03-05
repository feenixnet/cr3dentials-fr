"use client";

import { usePrivy } from "@privy-io/react-auth";

import { useSidebar } from "@/components/ui/sidebar";
export default function Home() {
  const { authenticated } = usePrivy();

  return <></>;
}
