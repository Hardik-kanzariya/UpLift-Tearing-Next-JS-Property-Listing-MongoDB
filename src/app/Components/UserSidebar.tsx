"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { CircleUserRound, ClipboardClock, HeartPlus, LayoutDashboard, LogOut } from "lucide-react";

export default function UserSidebar() {

  return (
    <div className="w-64 bg-white h-screen p-6 sticky top-0 ">
      <h2 className="text-xl font-bold mb-6 cursor-pointer">
        User Dashboard
      </h2>

      <nav className="space-y-4">

        {/* DASHBOARD */}
        <Link
          href="/user-dashboard"
          className="flex items-center gap-2 text-left w-full hover:text-blue-600 cursor-pointer"
        >
          <LayoutDashboard /> Dashboard
        </Link>

        {/* MY APPOINTMENTS */}
        <Link
          href="/user-dashboard"
          className="flex items-center gap-2 text-left w-full hover:text-green-600 cursor-pointer"
        >
          <ClipboardClock /> My Appointments
        </Link>

        {/* MY FAVORITES */}
        <Link
          href="/user-dashboard/favorites"
          className="flex items-center gap-2 text-left w-full hover:text-red-600 cursor-pointer"
        >
          <HeartPlus /> My Favorites
        </Link>

        {/* MY PROFILE */}
        <Link
          href="/user-dashboard/profile"
          className="flex items-center gap-2   text-left w-full hover:text-purple-600 cursor-pointer"
        >
          <CircleUserRound /> My Profile
        </Link>

        {/* LOGOUT */}
        <button
          className="flex items-center gap-2 text-left mt-4 w-full text-red-600 hover:text-red-800 cursor-pointer"
        >
          <LogOut /> Logout
        </button>
      </nav>
    </div>
  );
}
