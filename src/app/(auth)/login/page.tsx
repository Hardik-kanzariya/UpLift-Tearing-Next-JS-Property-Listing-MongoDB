"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { loginAction, setCookie } from "@/actions/auth/loginAction";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { toast } from "react-toastify";

import { LoginFormType} from "@/types/auth.types";

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit } = useForm<LoginFormType>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: LoginFormType) => {
    setLoading(true);

    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);

    const response = await loginAction(formData);
    setLoading(false);

    if (!response.success) {
      toast.error(response.message);
      return;
    }

    // store cookies
    await setCookie("token", response.token!);
    await setCookie("role", response.role!);
    await setCookie("registered", "true");

    toast.success("Logged in successfully!");

    // Redirect based on role
    const redirectPath =
      response.role === "admin"
        ? "/admin-dashboard"
        : ["owner", "service_provider"].includes(response.role!)
        ? "/service-provider-dashboard"
        : "/user-dashboard";
        

    router.push(redirectPath);
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Login</CardTitle>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <Label>Email</Label>
              <Input {...register("email")} type="email" required />
            </div>

            <div>
              <Label>Password</Label>
              <Input {...register("password")} type="password" required />
            </div>

            <Button className="w-full" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>

            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => router.push("/register")}
              >
                Register
              </span>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
