"use client";

import AdminSidebar from "@/app/Components/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* LEFT SIDEBAR */}
      <AdminSidebar />

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1">

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
