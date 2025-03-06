"use client";

import { getAccessToken, usePrivy } from "@privy-io/react-auth";

import { useSidebar } from "@/components/ui/sidebar";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export default function Home() {
  const { authenticated, ready } = usePrivy();
  const router = useRouter();
  const { setOpen } = useSidebar();

  useEffect(() => {
    const checkToken = async () => {
      const token = await getAccessToken();
      if (token) {
        localStorage.setItem("token", token);
        setOpen(true);
      }
    };
    if (!authenticated) {
      setOpen(false);
      router.push("/login");
    } else {
      checkToken();
    }
  }, [authenticated]);

  return (
    <>
      <div className="flex flex-col items-center justify-center h-full w-full">
        {!ready ? (
          // Loading state when authentication status is being checked
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-xl font-medium">Checking authentication...</h2>
          </div>
        ) : authenticated ? (
          // User is authenticated - show welcome message
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-3xl font-bold">Welcome to Cr3dentials</h1>
            <p className="text-muted-foreground text-center max-w-md">
              Your secure verification platform. Navigate using the sidebar to
              access your dashboard.
            </p>
          </div>
        ) : (
          // This should not be visible as the useEffect will redirect to login
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-xl font-medium">Redirecting to login...</h2>
          </div>
        )}
      </div>
    </>
  );
}
