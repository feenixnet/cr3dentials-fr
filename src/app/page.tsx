"use client";

import { usePrivy } from "@privy-io/react-auth";

import { useSidebar } from "@/components/ui/sidebar";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export default function Home() {
  const { authenticated } = usePrivy();
  const router = useRouter();
  const { setOpen } = useSidebar();

  useEffect(() => {
    if (!authenticated) {
      setOpen(false);
      router.push("/login");
    }
  }, [authenticated]);

  return <></>;
}
