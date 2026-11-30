"use client";

import React from "react";
import Link from "next/link";
import { useLogin } from "@/hook/useLogin";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export const LoginForm: React.FC = () => {
  const {
    form,
    showPassword,
    state,
    handleFieldChange,
    toggleShowPassword,
    setDemoAccount,
    handleLogin,
  } = useLogin();

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Form Header */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 lg:hidden mb-2">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl">
            🐓
          </div>
          <span className="text-sm font-extrabold text-white">
            CYBER <span className="text-amber-400">GAMECOCK</span>
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          เข้าสู่ระบบสมาชิก
        </h1>
        <p className="text-xs text-gray-400">
          กรอกข้อมูลประจำตัวของคุณเพื่อเข้าสู่ระบบศูนย์รวมสายพันธุ์ไก่ชน
        </p>
      </div>

      {/* Quick Demo Switcher Pills */}
      <div className="mb-6 p-3 rounded-2xl bg-[#080d18] border border-gray-800">
        <div className="text-[11px] text-gray-400 mb-2 font-medium flex items-center justify-between">
          <span>⚡ ทดสอบเลือกบทบาท (Demo Account):</span>
          <span className="text-[10px] text-amber-400/80">คลิกเพื่อกรอกอัตโนมัติ</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setDemoAccount("buyer")}
            className="py-2 px-2 rounded-xl bg-gray-900/90 hover:bg-amber-500/20 hover:text-amber-300 text-gray-300 text-[11px] font-semibold transition-all border border-gray-800 hover:border-amber-500/30 text-center cursor-pointer"
          >
            👑 ลูกค้า VIP
          </button>
          <button
            type="button"
            onClick={() => setDemoAccount("breeder")}
            className="py-2 px-2 rounded-xl bg-gray-900/90 hover:bg-emerald-500/20 hover:text-emerald-300 text-gray-300 text-[11px] font-semibold transition-all border border-gray-800 hover:border-emerald-500/30 text-center cursor-pointer"
          >
            🧬 บรีดเดอร์
          </button>
          <button
            type="button"
            onClick={() => setDemoAccount("admin")}
            className="py-2 px-2 rounded-xl bg-gray-900/90 hover:bg-blue-500/20 hover:text-blue-300 text-gray-300 text-[11px] font-semibold transition-all border border-gray-800 hover:border-blue-500/30 text-center cursor-pointer"
          >
            🛡️ เจ้าของฟาร์ม
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {state.error && (
        <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <span>⚠️</span>
          <span>{state.error}</span>
        </div>
      )}

      {/* Main Login Form */}
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <Input
            label="เบอร์โทรศัพท์ / อีเมล / รหัสสมาชิก"
            placeholder="เช่น 089-xxx-xxxx หรือ CF-881"
            value={form.identifier}
            onChange={(e) => handleFieldChange("identifier", e.target.value)}
            required
            disabled={state.isLoading}
            className="text-white placeholder:text-gray-500 bg-[#080d18] border-gray-800 focus:border-amber-500"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-300">รหัสผ่าน</label>
            <button
              type="button"
              onClick={() => alert("ระบบกู้คืนรหัสผ่านจะเปิดให้บริการในเฟสถัดไป")}
              className="text-[11px] text-amber-400/90 hover:text-amber-300 transition-colors"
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
              className="w-full px-3 py-2 border rounded-lg text-sm bg-[#080d18] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:bg-gray-800 border-gray-800 focus:ring-amber-500 focus:border-amber-500 text-white placeholder:text-gray-500 pr-10"
            />
            <button
              type="button"
              onClick={toggleShowPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 text-xs cursor-pointer select-none"
            >
              {showPassword ? "👁️ ซ่อน" : "👁️‍🗨️ ดู"}
            </button>
          </div>
        </div>

        {/* Remember me & Security */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-gray-400 hover:text-gray-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(e) => handleFieldChange("rememberMe", e.target.checked)}
              className="w-4 h-4 rounded border-gray-800 bg-[#080d18] text-amber-500 focus:ring-amber-500/30"
            />
            <span>จดจำการเข้าสู่ระบบ</span>
          </label>
          <span className="text-gray-400 text-[11px] flex items-center gap-1">
            <span>🔒</span> SSL 256-bit
          </span>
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
                <span>กำลังตรวจสอบข้อมูล...</span>
              </div>
            ) : (
              "เข้าสู่ระบบ (Sign In) →"
            )}
          </Button>
        </div>
      </form>

      {/* Footer Return Link */}
      <div className="mt-8 pt-5 border-t border-gray-800/80 text-center text-xs text-gray-400 space-y-2">
        <div>
          ยังไม่มีบัญชีสมาชิก?{" "}
          <Link
            href="/register"
            className="text-amber-400 font-semibold hover:text-amber-300 transition-colors ml-1"
          >
            สมัครสมาชิก VIP ฟรี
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
