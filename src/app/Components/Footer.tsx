"use client";

import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Twitter, Instagram, Linkedin } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Footer() {
  const { isLoggedIn, role } = useAuth();

  const getDashboardLink = () => {
    if (!isLoggedIn) return null;

    if (role === "admin")
      return { label: "Admin Panel", href: "/admin-dashboard" };
    if (role === "service_provider")
      return {
        label: "Provider Dashboard",
        href: "/service-provider-dashboard",
      };
      if (role === "owner")
        return { label: "service_provider-Dashboard", href: "/service-provider-dashboard" };
    if (role === "user")
      return { label: "User Dashboard", href: "/user-dashboard" };

    return null;
  };

  const dashboard = getDashboardLink();

  return (
    <footer className="w-full mt-16 bg-[#f8f8f8] border-t">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4 col-span-1 md:col-span-1">
          <h2 className="text-2xl font-extrabold bg-linear-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text cursor-pointer">
            PropertyHub
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            A modern platform to explore, manage, and list properties with ease.
          </p>

          <div className="flex gap-4 pt-2">
            <Link
              href="#"
              className="text-gray-700 hover:text-blue-600 transition cursor-pointer"
            >
              <Twitter size={20} />
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-pink-600 transition cursor-pointer"
            >
              <Instagram size={20} />
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-blue-700 transition cursor-pointer"
            >
              <Linkedin size={20} />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 cursor-pointer">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-700 text-sm">
            <li>
              <Link
                href="/properties-list"
                className="hover:text-blue-600 transition cursor-pointer"
              >
                Properties
              </Link>
            </li>

            {/* Role Based Dashboard */}
            {dashboard && (
              <li>
                <Link
                  href={dashboard.href}
                  className="hover:text-blue-600 transition cursor-pointer"
                >
                  {dashboard.label}
                </Link>
              </li>
            )}

            {/* Show login if NOT logged in */}
            {!isLoggedIn && (
              <li>
                <Link
                  href="/auth/login"
                  className="hover:text-blue-600 transition cursor-pointer"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 cursor-pointer">
            Contact
          </h3>

          <p className="text-gray-700 text-sm cursor-pointer">
            vk@propertyhub.com
          </p>
          <p className="text-gray-700 text-sm mt-1 cursor-pointer">
            +91 98765 43210
          </p>
        </div>

        <div></div>
      </div>

      <Separator />

      <div className="py-4 text-center text-gray-600 text-sm cursor-pointer">
        © {new Date().getFullYear()} VK Real Estate PropertyHub — All Rights
        Reserved.
      </div>
    </footer>
  );
}
