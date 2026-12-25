"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RegisterFormData, AuthState, UserProfile } from "@/type/authType";
import { authService } from "@/service/authService";
import { toast } from "@/utils/toast";

export function useRegister() {
  const router = useRouter();

  const [form, setForm] = useState<RegisterFormData>({
    fullName: "",
    phone: "",
    email: "",
    farmName: "",
    province: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: false,
    error: null,
  });

  const handleFieldChange = (field: keyof RegisterFormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (state.error) {
      setState((prev) => ({ ...prev, error: null }));
    }
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const toggleShowConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const handleRegister = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const user: UserProfile = await authService.register(form);
      setState({
        isAuthenticated: true,
        user,
        isLoading: false,
        error: null,
      });

      if (typeof window !== "undefined") {
        localStorage.setItem("cyber_farm_user", JSON.stringify(user));
      }

      toast.success(
        `ยินดีต้อนรับคุณ ${user.name} (รหัสสมาชิก: ${user.memberCode})`,
        "สมัครสมาชิกสำเร็จ"
      );
      router.push("/");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการลงทะเบียน";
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
    showConfirmPassword,
    state,
    handleFieldChange,
    toggleShowPassword,
    toggleShowConfirmPassword,
    handleRegister,
  };
}
