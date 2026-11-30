"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoginCredentials, AuthState, UserProfile } from "@/type/authType";
import { authService } from "@/service/authService";

export function useLogin() {
  const router = useRouter();

  const [form, setForm] = useState<LoginCredentials>({
    identifier: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: false,
    error: null,
  });

  const handleFieldChange = (field: keyof LoginCredentials, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (state.error) {
      setState((prev) => ({ ...prev, error: null }));
    }
  };

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const setDemoAccount = (role: "admin" | "breeder" | "buyer") => {
    const creds: Record<"admin" | "breeder" | "buyer", LoginCredentials> = {
      admin: { identifier: "admin@cyberfarm.com", password: "admin123password", rememberMe: true },
      breeder: { identifier: "breeder@cyberfarm.com", password: "breeder123password", rememberMe: true },
      buyer: { identifier: "0891234567", password: "buyer123password", rememberMe: true },
    };
    setForm(creds[role]);
    if (state.error) {
      setState((prev) => ({ ...prev, error: null }));
    }
  };

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const user: UserProfile = await authService.login(form);
      setState({
        isAuthenticated: true,
        user,
        isLoading: false,
        error: null,
      });

      // Save token or login info in localStorage for persistence in client
      if (typeof window !== "undefined") {
        localStorage.setItem("cyber_farm_user", JSON.stringify(user));
      }

      // Redirect back to home or previous page
      router.push("/");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการเข้าสู่ระบบ";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  };

  return {
    form,
    showPassword,
    state,
    handleFieldChange,
    toggleShowPassword,
    setDemoAccount,
    handleLogin,
  };
}
