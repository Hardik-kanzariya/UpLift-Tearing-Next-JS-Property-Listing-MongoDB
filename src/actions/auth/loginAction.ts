"use server";

import API from "@/lib/axios";
import { cookies } from "next/headers";
import {
  LoginFormType,
  LoginResponse,
} from "@/types/auth.types";

/* ======================================================
   SET COOKIE
====================================================== */
export const setCookie = async (
  name: string,
  value: string
): Promise<void> => {
  (await cookies()).set(name, value, {
    maxAge: 60 * 60 * 5, // 5 hours
    path: "/",
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
};

/* ======================================================
   GET COOKIE
====================================================== */
export async function getCookie(
  name: string
): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const value = cookieStore.get(name);
    return value?.value ?? null;
  } catch {
    return null;
  }
}

/* ======================================================
   DELETE COOKIE
====================================================== */
export const deleteCookie = async (name: string): Promise<void> => {
  (await cookies()).delete(name);
};

/* ======================================================
   GET ACCESS TOKEN (specific cookie helper)
====================================================== */
export async function getAccessToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token");
    return token?.value ?? null;
  } catch {
    return null;
  }
}

/* ======================================================
   LOGIN ACTION (fully typed)
====================================================== */
export async function loginAction(
  formData: FormData
): Promise<LoginResponse> {
  try {
    console.log("login action called");

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const payload: LoginFormType = { email, password };
    console.log(payload);

    const res = await API.post("/auth/signin", payload);

    const { token, role } = res.data.data;

    // set cookies
    await setCookie("token", token);
    await setCookie("role", role);
    await setCookie("registered", "true");

    return {
      success: true,
      token,
      role,
      message: "Login successful",
    };
  } catch (error) {
    return {
      success: false,
      message: "Invalid email or password",
    };
  }
}
