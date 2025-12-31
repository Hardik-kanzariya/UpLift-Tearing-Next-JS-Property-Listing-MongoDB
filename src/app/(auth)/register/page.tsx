"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { registerAction } from "@/actions/auth/registerAction";
import { setCookie } from "@/actions/auth/loginAction";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "react-toastify";

// Importing Types
import { RegisterFormType} from "@/types/auth.types";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit } = useForm<RegisterFormType>();

  const onSubmit = async (data: RegisterFormType) => {
    setLoading(true);

    const formData = new FormData();
    formData.append("username", data.username);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("role", data.role);

    const result = await registerAction(formData);
    setLoading(false);
    console.log(result);

    if (!result.success) {
      toast.error(result.message || "Registration failed!");
      return;
    }

    toast.success("Account created successfully!");

    // Save role and registration flag
    setCookie("role", result.role || "");
    setCookie("registered", "true");

    // Redirect based on role
    if (result.role === "admin") router.push("/admin-dashboard");
    else if (["owner", "service_provider"].includes(result.role!))
      router.push("/service-provider-dashboard");
    else router.push("/properties-list");
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Create an Account</CardTitle>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>

            <div>
              <Label>Full Name</Label>
              <Input
                placeholder="John Doe"
                {...register("username")}
                required
              />
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                required
              />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                {...register("password")}
                required
              />
            </div>

            <div>
              <Label>Select Role</Label>
              <select
                className="w-full border p-2 rounded mt-1"
                {...register("role")}
                required
              >
                <option value="user">User</option>
                <option value="owner">Owner</option>
                <option value="admin">Admin</option>
                <option value="service_provider">Service Provider</option>
              </select>
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? "Creating..." : "Register"}
            </Button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <span
                className="text-blue-600 hover:underline cursor-pointer"
                onClick={() => router.push("/login")}
              >
                Login
              </span>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
