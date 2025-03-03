import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Provider } from "./providers";
import { PrivyProvider } from "@privy-io/react-auth";
import Root from "@/components/root";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cr3dentials",
  description: "Your app description",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Root>
          <Provider>{children}</Provider>
        </Root>
      </body>
    </html>
  );
}
