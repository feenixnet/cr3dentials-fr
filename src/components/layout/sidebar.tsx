"use client";

import React from "react";
import {
  Home,
  FileText,
  Shield,
  Users,
  BarChart,
  ClipboardList,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <ShadcnSidebar>
      <SidebarHeader className="p-4">
        <h2 className="text-xl font-semibold">Cr3dentials</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/home"}>
              <Link href="/home">
                <Home size={20} />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/prover")}
            >
              <Link href="/prover">
                <FileText size={20} />
                <span>Applicant Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/requester")}
            >
              <Link href="/requester">
                <ClipboardList size={20} />
                <span>Reviewer Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </ShadcnSidebar>
  );
};
