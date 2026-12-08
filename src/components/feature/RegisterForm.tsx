"use client";

import React from "react";
import Link from "next/link";
import { useRegister } from "@/hook/useRegister";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Icon } from "@/components/ui/Icon";

export const RegisterForm: React.FC = () => {
  const {
    form,
    showPassword,
    showConfirmPassword,
    state,
    handleFieldChange,
    toggleShowPassword,
    toggleShowConfirmPassword,
    handleRegister,
  } = useRegister();

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Form Header */}
      <div className="space-y-1.5 mb-5">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            สมัครสมาชิก VIP
          </h1>
          <span className="text-xs bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded font-semibold">
            ฟรี
          </span>
        </div>
        <p className="text-xs text-slate-500">
          เปิดบัญชีเพื่อรับสิทธิพิเศษ ส่วนลด 5% ทุกออเดอร์ และร่วมประมูลสายพันธุ์แท้
        </p>
      </div>

      {/* Error Alert */}
      {state.error && (
        <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <Icon name="info" size={15} />
          <span>{state.error}</span>
        </div>
      )}

      {/* Registration Form */}
      <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
        <Input
          label="ชื่อ-นามสกุล / ชื่อผู้ติดต่อ *"
          placeholder="เช่น สมชาย ใจมั่น"
          value={form.fullName}
          onChange={(e) => handleFieldChange("fullName", e.target.value)}
          required
          disabled={state.isLoading}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="เบอร์โทรศัพท์มือถือ *"
            placeholder="เช่น 0891234567"
            value={form.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            required
            disabled={state.isLoading}
          />
          <Input
            label="ชื่อฟาร์ม / ซุ้มไก่ (ถ้ามี)"
            placeholder="เช่น ซุ้มพายุเงินล้าน"
            value={form.farmName || ""}
            onChange={(e) => handleFieldChange("farmName", e.target.value)}
            disabled={state.isLoading}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700 block">รหัสผ่าน *</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="อย่างน้อย 6 ตัวอักษร"
                value={form.password}
                onChange={(e) => handleFieldChange("password", e.target.value)}
                required
                disabled={state.isLoading}
                className="w-full px-3 py-2 border rounded-lg text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-200 border-slate-200 focus:border-amber-600 text-slate-900 placeholder:text-slate-400 pr-9"
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
              >
                <Icon name={showPassword ? "eyeOff" : "eye"} size={15} />
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700 block">ยืนยันรหัสผ่าน *</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="กรอกรหัสผ่านซ้ำอีกครั้ง"
                value={form.confirmPassword}
                onChange={(e) => handleFieldChange("confirmPassword", e.target.value)}
                required
                disabled={state.isLoading}
                className="w-full px-3 py-2 border rounded-lg text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-200 border-slate-200 focus:border-amber-600 text-slate-900 placeholder:text-slate-400 pr-9"
              />
              <button
                type="button"
                onClick={toggleShowConfirmPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label={showConfirmPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
              >
                <Icon name={showConfirmPassword ? "eyeOff" : "eye"} size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Terms checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2 text-slate-600 hover:text-slate-900 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.acceptTerms}
              onChange={(e) => handleFieldChange("acceptTerms", e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
            />
            <span className="text-xs leading-relaxed">
              ฉันยอมรับ <span className="text-amber-700 underline">เงื่อนไขการใช้งาน</span> และ{" "}
              <span className="text-amber-700 underline">นโยบายความเป็นส่วนตัว</span> ของ Cyber Farm
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="amber"
            size="lg"
            className="w-full font-semibold py-2.5"
            disabled={state.isLoading}
          >
            {state.isLoading ? (
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>กำลังลงทะเบียนสมาชิก VIP...</span>
              </div>
            ) : (
              "ยืนยันการสมัครสมาชิก VIP (ฟรี)"
            )}
          </Button>
        </div>
      </form>

      {/* Switch to Login Link */}
      <div className="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-500 space-y-2">
        <div>
          มีบัญชีสมาชิกอยู่แล้ว?{" "}
          <Link
            href="/login"
            className="text-amber-700 font-semibold hover:underline ml-1"
          >
            เข้าสู่ระบบที่นี่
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
