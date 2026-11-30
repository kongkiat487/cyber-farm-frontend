"use client";

import React from "react";
import Link from "next/link";
import { useRegister } from "@/hook/useRegister";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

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
      <div className="space-y-2 mb-5">
        <div className="flex items-center gap-2 lg:hidden mb-2">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl">
            👑
          </div>
          <span className="text-sm font-extrabold text-white">
            CYBER <span className="text-amber-400">GAMECOCK</span>
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
          <span>สมัครสมาชิก VIP</span>
          <span className="text-xs bg-amber-500 text-black px-2 py-0.5 rounded-full font-bold">
            ฟรี
          </span>
        </h1>
        <p className="text-xs text-gray-400">
          เปิดบัญชีเพื่อรับสิทธิพิเศษ ส่วนลด 5% ทุกออเดอร์ และร่วมประมูลสายพันธุ์แท้
        </p>
      </div>

      {/* Account Type Selector */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-gray-300 block mb-2">
          เลือกประเภทบัญชีผู้ใช้:
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleFieldChange("accountType", "buyer")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
              form.accountType === "buyer"
                ? "border-amber-500 bg-amber-500/15 text-white shadow-md shadow-amber-500/10"
                : "border-gray-800 bg-[#080d18] text-gray-400 hover:border-gray-700"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-base">🛒</span>
              <span className="font-bold text-xs text-white">ลูกค้า / ซุ้มชนไก่</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-1">ซื้อไก่ชน ไข่เชื้อ ประมูลสด</p>
          </button>

          <button
            type="button"
            onClick={() => handleFieldChange("accountType", "breeder")}
            className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
              form.accountType === "breeder"
                ? "border-emerald-500 bg-emerald-500/15 text-white shadow-md shadow-emerald-500/10"
                : "border-gray-800 bg-[#080d18] text-gray-400 hover:border-gray-700"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-base">🧬</span>
              <span className="font-bold text-xs text-white">บรีดเดอร์ฟาร์ม</span>
            </div>
            <p className="text-[10px] text-gray-400 mt-1">ฝากขาย & ออกใบรับรอง DNA</p>
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {state.error && (
        <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <span>⚠️</span>
          <span>{state.error}</span>
        </div>
      )}

      {/* Registration Form */}
      <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
        <div>
          <Input
            label="ชื่อ-นามสกุล / ชื่อผู้ติดต่อ *"
            placeholder="เช่น สมชาย ใจมั่น"
            value={form.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            required
            disabled={state.isLoading}
            className="text-white placeholder:text-gray-500 bg-[#080d18] border-gray-800 focus:border-amber-500 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="เบอร์โทรศัพท์มือถือ *"
            placeholder="เช่น 0891234567"
            value={form.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            required
            disabled={state.isLoading}
            className="text-white placeholder:text-gray-500 bg-[#080d18] border-gray-800 focus:border-amber-500 text-xs"
          />
          <Input
            label="ชื่อฟาร์ม / ซุ้มไก่ (ถ้ามี)"
            placeholder="เช่น ซุ้มพายุเงินล้าน"
            value={form.farmName || ""}
            onChange={(e) => handleFieldChange("farmName", e.target.value)}
            disabled={state.isLoading}
            className="text-white placeholder:text-gray-500 bg-[#080d18] border-gray-800 focus:border-amber-500 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-300">รหัสผ่าน *</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="อย่างน้อย 6 ตัวอักษร"
                value={form.password}
                onChange={(e) => handleFieldChange("password", e.target.value)}
                required
                disabled={state.isLoading}
                className="w-full px-3 py-2 border rounded-lg text-xs bg-[#080d18] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 border-gray-800 focus:ring-amber-500 focus:border-amber-500 text-white placeholder:text-gray-500 pr-9"
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 text-xs cursor-pointer select-none"
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-300">ยืนยันรหัสผ่าน *</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="กรอกรหัสผ่านซ้ำอีกครั้ง"
                value={form.confirmPassword}
                onChange={(e) => handleFieldChange("confirmPassword", e.target.value)}
                required
                disabled={state.isLoading}
                className="w-full px-3 py-2 border rounded-lg text-xs bg-[#080d18] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 border-gray-800 focus:ring-amber-500 focus:border-amber-500 text-white placeholder:text-gray-500 pr-9"
              />
              <button
                type="button"
                onClick={toggleShowConfirmPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 text-xs cursor-pointer select-none"
              >
                {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>
        </div>

        {/* Terms checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2 text-gray-400 hover:text-gray-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.acceptTerms}
              onChange={(e) => handleFieldChange("acceptTerms", e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-gray-800 bg-[#080d18] text-amber-500 focus:ring-amber-500/30"
            />
            <span className="text-[11px] leading-relaxed">
              ฉันยอมรับ <span className="text-amber-400 underline">เงื่อนไขการใช้งาน</span> และ{" "}
              <span className="text-amber-400 underline">นโยบายความเป็นส่วนตัว</span> ของ Cyber Farm
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="amber"
            size="lg"
            className="w-full text-sm font-bold shadow-lg shadow-amber-500/20 py-2.5 transition-all hover:shadow-amber-500/30"
            disabled={state.isLoading}
          >
            {state.isLoading ? (
              <div className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>กำลังลงทะเบียนสมาชิก VIP...</span>
              </div>
            ) : (
              "ยืนยันการสมัครสมาชิก VIP (ฟรี) →"
            )}
          </Button>
        </div>
      </form>

      {/* Switch to Login Link */}
      <div className="mt-6 pt-4 border-t border-gray-800/80 text-center text-xs text-gray-400 space-y-1.5">
        <div>
          มีบัญชีสมาชิกอยู่แล้ว?{" "}
          <Link
            href="/login"
            className="text-amber-400 font-semibold hover:text-amber-300 transition-colors ml-1"
          >
            เข้าสู่ระบบที่นี่
          </Link>
        </div>
        <div>
          <Link
            href="/"
            className="text-gray-400 hover:text-gray-300 transition-colors text-[11px] inline-flex items-center gap-1"
          >
            <span>← กลับสู่หน้าร้านค้าหลัก</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
