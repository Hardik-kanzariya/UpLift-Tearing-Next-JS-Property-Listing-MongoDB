"use client";

import React from "react";
import Sidebar from "@/app/Components/Sidebar";
import UserSidebar from "@/app/Components/UserSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* LEFT SIDEBAR */}
      <UserSidebar />

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1">
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
