"use server";

import axiosApi from "@/lib/axios";
import { EP } from "@/config/endpoints";

import {
  LoginFormType,
  LoginResponse,
  RegisterFormType,
  UserType,
  LogoutResponse,
} from "@/types/auth.types";
import { id } from "zod/v4/locales";

/* ====================== LOGIN SERVICE ================================= */
export const loginService = async (
  data: LoginFormType
): Promise<LoginResponse> => {
  const res = await axiosApi.post(EP.auth.signin, data);
  return res.data as LoginResponse;
};

/* ========================== REGISTER SERVICE ============================ */
export const registerService = async (
  data: RegisterFormType
): Promise<LoginResponse> => {
  const res = await axiosApi.post(EP.auth.signup, data);
  return res.data as LoginResponse;
};

/* ====================== LOGOUT SERVICE ================================ */
export const logoutService = async (): Promise<LogoutResponse> => {
  const res = await axiosApi.post(EP.auth.signout);
  return res.data as LogoutResponse;
};

/* ======================= GET PROFILE SERVICE =============================== */
export const getProfileService = async (): Promise<UserType> => {
  const res = await axiosApi.get(EP.user.profile);
  return res.data as UserType;
};

/* ======================= UPDATE PROFILE SERVICE ============================ */
export const updateProfileService = async (
  userId: string,
  data: { username?: string }
): Promise<UserType> => {
  const res = await axiosApi.put(EP.user.update(userId), data);
  return res.data.data as UserType;
};





