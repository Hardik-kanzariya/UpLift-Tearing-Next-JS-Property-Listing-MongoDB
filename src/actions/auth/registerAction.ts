"use server";

import API from "@/lib/axios";

export async function registerAction(formData: FormData) {
  try {
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");
    const role = formData.get("role");

    const res = await API.post("/auth/signup", {
      username,
      email,
      password,
      role,
    });

    return {
      success: true,
      role: res.data.data.role,
    };
  } catch (err) {
    return {
      success: false,
      message: "Registration failed",
    };
  }
}

