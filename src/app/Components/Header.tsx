"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";

import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { Menu, LogOut, User, LayoutDashboard } from "lucide-react";

import { deleteCookie, getCookie } from "@/actions/auth/loginAction";
import { UserRole, HeaderAuthState } from "@/types/auth.types";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [role, setRole] = useState<UserRole>("");
  const [registered, setRegistered] = useState<boolean>(false);

  const router = useRouter();

  useEffect(() => {
    const fetchCookies = async () => {
      const token = await getCookie("token");
      const storedRole = (await getCookie("role")) as UserRole;
      const reg = await getCookie("registered");

      setIsLoggedIn(!!token);
      setRole(storedRole || "");
      setRegistered(reg === "true");
    };

    fetchCookies();
  }, []);

  const logout = () => {
    deleteCookie("token");
    deleteCookie("role");
    deleteCookie("registered");

    setIsLoggedIn(false);
    setRole("");
    setRegistered(false);

    toast.success("Logged out successfully!");
    router.push("/login");
  };

  return (
    <header className="w-full backdrop-blur-md bg-white/70 border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link
          href="/"
          className="text-3xl font-extrabold bg-linear-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text cursor-pointer"
        >
          PropertyHub
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">

          <Link href="/properties-list" className="hover:text-blue-600 transition">
            Properties
          </Link>

          {(role === "owner" || role === "service_provider") && (
            <Link href="/service-provider-dashboard" className="hover:text-blue-600 transition">
              Provider
            </Link>
          )}

          {role === "admin" && (
            <Link href="/admin-dashboard" className="hover:text-blue-600 transition">
              Admin
            </Link>
          )}

          {role === "user" && (
            <Link href="/user-dashboard" className="hover:text-blue-600 transition">
              User
            </Link>
          )}

          {/* AUTH STATE */}
          {!isLoggedIn ? (
            <div className="flex items-center gap-3">
              {!registered ? (
                <Button variant="outline" asChild>
                  <Link href="/register">Register</Link>
                </Button>
              ) : (
                <Button asChild className="bg-gray-900 text-white hover:bg-gray-800">
                  <Link href="/login">Login</Link>
                </Button>
              )}
            </div>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger className="cursor-pointer">
                <Avatar className="border">
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-48" align="end">

                {role === "admin" && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin-dashboard"> <LayoutDashboard />Admin Dashboard</Link>
                  </DropdownMenuItem>
                )}

                {(role === "owner" || role === "service_provider") && (
                  <DropdownMenuItem asChild>
                    <Link href="/service-provider-dashboard"> <LayoutDashboard />Provider Dashboard</Link>
                  </DropdownMenuItem>
                )}

                {role === "user" && (
                  <DropdownMenuItem asChild>
                    <Link href="/user-dashboard"> <LayoutDashboard />User Dashboard</Link>
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={logout}
                  className="text-red-600 cursor-pointer flex gap-2"
                >
                  <LogOut size={18} /> Logout
                </DropdownMenuItem>

              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </nav>

        {/* MOBILE NAV */}
        <Sheet>
          <SheetTrigger className="md:hidden">
            <Menu size={28} />
          </SheetTrigger>

          <SheetContent side="right" className="p-6">
            <div className="flex flex-col gap-6 text-lg">

              <Link href="/properties-list">Properties</Link>

              {(role === "owner" || role === "service_provider") && (
                <Link href="/service-provider-dashboard">Provider</Link>
              )}

              {role === "admin" && (
                <Link href="/admin-dashboard">Admin</Link>
              )}


              {!isLoggedIn ? (
                <>
                  {!registered ? (
                    <Button variant="outline" asChild>
                      <Link href="/register">Register</Link>
                    </Button>
                  ) : (
                    <Button asChild className="bg-gray-900 text-white">
                      <Link href="/login">Login</Link>
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <Link
                    href={
                      role === "admin"
                        ? "/admin-dashboard"
                        : role === "owner" || role === "service_provider"
                        ? "/service-provider-dashboard"
                        : "/user-dashboard"
                    }
                  >
                    Dashboard
                  </Link>

                  <Button variant="destructive" onClick={logout} className="flex gap-2">
                    <LogOut size={18} /> Logout
                  </Button>
                </>
              )}

            </div>
          </SheetContent>
        </Sheet>

      </div>
    </header>
  );
}
