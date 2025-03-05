"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PropsWithChildren, useState } from "react";
import { Toaster } from "./ui/sonner";
import { PrivyProvider } from "@privy-io/react-auth";
import { Sidebar } from "./ui/sidebar";
import { SidebarProvider } from "./ui/sidebar";
import { TopNav } from "./layout/topnav";

export default function Root({ children }: PropsWithChildren) {
  const [client] = useState(
    new QueryClient({ defaultOptions: { queries: { staleTime: 1000 } } })
  );

  return (
    <PrivyProvider
      appId="cm7n6okwn00xgwvzke760x8uy"
      config={{
        loginMethods: ["email", "wallet"],
        appearance: {
          theme: "light",
          accentColor: "#676FFF",
          showWalletLoginFirst: false,
        },
        embeddedWallets: {
          createOnLogin: "all-users",
        },
      }}
    >
      <QueryClientProvider client={client}>
        <SidebarProvider>
          <div className="flex h-screen w-full">
            <Sidebar />
            <div className="flex flex-col flex-grow w-full">
              <TopNav />
              <main className="flex-grow w-full overflow-auto">{children}</main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </QueryClientProvider>
    </PrivyProvider>
  );
}
