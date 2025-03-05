import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNav } from "@/components/layout/topnav";
import { SidebarProvider } from "@/components/ui/sidebar";
import Root from "@/components/root";
import Provider from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cr3dentials",
  description: "Secure verification platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Root>
          <Provider>
            <SidebarProvider>
              <div className="flex h-screen w-full">
                <Sidebar />
                <div className="flex flex-col flex-grow w-full">
                  <TopNav />
                  <main className="flex-grow w-full overflow-auto">
                    {children}
                  </main>
                </div>
              </div>
            </SidebarProvider>
          </Provider>
        </Root>
      </body>
    </html>
  );
}
