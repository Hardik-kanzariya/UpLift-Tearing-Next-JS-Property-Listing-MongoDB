"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import {
  getCookie,
  deleteCookie,
  loginAction,
} from "@/actions/auth/loginAction";

import {
  getProfileService,
  logoutService,
  updateProfileService,
} from "@/actions/auth";

import {
  AuthContextType,
  UserType,
  UserRole,
} from "@/types/auth.types";


// ---------------------- CREATE CONTEXT ----------------------
const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};


// ---------------------- PROVIDER ----------------------
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [role, setRole] = useState<UserRole>("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);


  /* ===========================
        LOAD USER FROM COOKIE
  ============================ */
  const loadUser = async () => {
    try {
      const token = await getCookie("token");
      const roleFromCookie = (await getCookie("role")) as UserRole | undefined;

      if (!token) {
        setUser(null);
        setRole("");
        setIsLoggedIn(false);
        setLoading(false);
        return;
      }

      const res = await getProfileService();

      setUser(res?.data || null);
      setRole(roleFromCookie || "");
      setIsLoggedIn(true);
    } catch (err) {
      console.error("Failed to load user", err);
      setUser(null);
      setRole("");
      setIsLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };


  /* ===========================
              LOGIN
  ============================ */
  const login = async (formData: FormData) => {
    const result = await loginAction(formData);

    if (result.success) {
      await loadUser();
    }

    return result;
  };


  /* ===========================
              LOGOUT
  ============================ */
  const logout = async () => {
    try {
      await logoutService();
      await deleteCookie("token");
      await deleteCookie("role");

      setUser(null);
      setRole("");
      setIsLoggedIn(false);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };


  /* ===========================
        UPDATE PROFILE
=========================== */
const updateProfile = async (data: { username?: string }) => {
  try {
    if (!user?._id) throw new Error("User not logged in");

    const updated = await updateProfileService(user._id, data);

    setUser(updated); 

    return updated;
  } catch (err) {
    console.error("Profile update failed", err);
    throw err;
  }
};



  /* ===========================
        INITIAL LOAD
  ============================ */
  useEffect(() => {
    loadUser();
  }, []);


  /* ===========================
            PROVIDER VALUE
  ============================ */
  const value: AuthContextType = {
    user,
    role,
    isLoggedIn,
    loading,
    login,
    logout,
    updateProfile,
  };


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
