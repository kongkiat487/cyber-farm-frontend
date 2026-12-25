"use client";

import React from "react";
import Link from "next/link";
import { useLogin } from "@/hook/useLogin";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Icon } from "@/components/ui/Icon";
import { toast } from "@/utils/toast";

export const LoginForm: React.FC = () => {
  const {
    form,
    showPassword,
    state,
    handleFieldChange,
    toggleShowPassword,
    handleLogin,
  } = useLogin();

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Form Header */}
      <div className="space-y-1.5 mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          เข้าสู่ระบบสมาชิก
        </h1>
        <p className="text-xs text-slate-500">
          กรอกข้อมูลประจำตัวของคุณเพื่อเข้าสู่ระบบศูนย์รวมสายพันธุ์ไก่ชน
        </p>
      </div>

      {/* Error Alert */}
      {state.error && (
        <div className="mb-5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <Icon name="info" size={15} />
          <span>{state.error}</span>
        </div>
      )}

      {/* Main Login Form */}
      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          label="เบอร์โทรศัพท์ / อีเมล / รหัสสมาชิก"
          placeholder="เช่น 089-xxx-xxxx หรือ CF-881"
          value={form.identifier}
          onChange={(e) => handleFieldChange("identifier", e.target.value)}
          required
          disabled={state.isLoading}
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-700">รหัสผ่าน</label>
            <button
              type="button"
              onClick={() => toast.info("ระบบกู้คืนรหัสผ่านจะเปิดให้บริการในเฟสถัดไป")}
              className="text-xs text-amber-700 hover:underline cursor-pointer"
            >
              ลืมรหัสผ่าน?
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="กรอกรหัสผ่านของคุณ"
              value={form.password}
              onChange={(e) => handleFieldChange("password", e.target.value)}
              required
              disabled={state.isLoading}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-200 disabled:opacity-50 disabled:bg-slate-100 border-slate-200 focus:border-amber-600 text-slate-900 placeholder:text-slate-400 pr-10"
            />
            <button
              type="button"
              onClick={toggleShowPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            >
              <Icon name={showPassword ? "eyeOff" : "eye"} size={16} />
            </button>
          </div>
        </div>

        {/* Remember me & Security */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-slate-600 hover:text-slate-900 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(e) => handleFieldChange("rememberMe", e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
            />
            <span>จดจำการเข้าสู่ระบบ</span>
          </label>
          <span className="text-slate-400 text-[11px] inline-flex items-center gap-1">
            <Icon name="lock" size={12} />
            <span>SSL 256-bit</span>
          </span>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full font-semibold py-2.5"
            disabled={state.isLoading}
          >
            {state.isLoading ? (
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>กำลังตรวจสอบข้อมูล...</span>
              </div>
            ) : (
              "เข้าสู่ระบบ (Sign In)"
            )}
          </Button>
        </div>
      </form>

      {/* Footer Return Link */}
      <div className="mt-7 pt-5 border-t border-slate-100 text-center text-xs text-slate-500 space-y-2">
        <div>
          ยังไม่มีบัญชีสมาชิก?{" "}
          <Link
            href="/register"
            className="text-amber-700 font-semibold hover:underline ml-1"
          >
            สมัครสมาชิก VIP ฟรี
          </Link>
        </div>
        <div>
          <Link
            href="/"
            className="text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
          >
            <Icon name="arrowLeft" size={13} />
            <span>กลับสู่หน้าร้านค้าหลัก</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
