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
      {/* Login Card */}
      <div className="bg-[#111827]/90 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Card Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/5 border border-amber-500/30 text-3xl shadow-inner shadow-amber-500/20 mb-1">
            🐓
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-1.5">
            <span>เข้าสู่ระบบ</span>
            <span className="text-amber-400">CYBER FARM</span>
          </h1>
          <p className="text-xs text-gray-400">
            ระบบจัดการไก่ชน พันธุกรรม และตลาดกลางซื้อขายสายพันธุ์เงินล้าน
          </p>
        </div>

        {/* Quick Demo Switcher Pills */}
        <div className="mb-6 p-2.5 rounded-2xl bg-[#0b0f19]/80 border border-gray-800/80">
          <div className="text-[11px] text-gray-400 mb-2 font-medium flex items-center justify-between">
            <span>⚡ ทดสอบเลือกบทบาท (Demo Account):</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setDemoAccount("buyer")}
              className="py-1.5 px-2 rounded-lg bg-gray-800/70 hover:bg-amber-500/20 hover:text-amber-300 text-gray-300 text-[11px] font-medium transition-all border border-gray-700/50 hover:border-amber-500/30"
            >
              👑 ลูกค้า VIP
            </button>
            <button
              type="button"
              onClick={() => setDemoAccount("breeder")}
              className="py-1.5 px-2 rounded-lg bg-gray-800/70 hover:bg-emerald-500/20 hover:text-emerald-300 text-gray-300 text-[11px] font-medium transition-all border border-gray-700/50 hover:border-emerald-500/30"
            >
              🧬 บรีดเดอร์
            </button>
            <button
              type="button"
              onClick={() => setDemoAccount("admin")}
              className="py-1.5 px-2 rounded-lg bg-gray-800/70 hover:bg-blue-500/20 hover:text-blue-300 text-gray-300 text-[11px] font-medium transition-all border border-gray-700/50 hover:border-blue-500/30"
            >
              🛡️ เจ้าของฟาร์ม
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {state.error && (
          <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2 animate-shake">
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
              className="text-white placeholder:text-gray-500"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-300">รหัสผ่าน</label>
              <Link
                href="/forgot-password"
                className="text-[11px] text-amber-400/90 hover:text-amber-300 transition-colors"
              >
                ลืมรหัสผ่าน?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="กรอกรหัสผ่านของคุณ"
                value={form.password}
                onChange={(e) => handleFieldChange("password", e.target.value)}
                required
                disabled={state.isLoading}
                className="w-full px-3 py-2 border rounded-lg text-sm bg-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:bg-gray-800 border-gray-700 focus:ring-amber-500 focus:border-amber-500 text-white placeholder:text-gray-500 pr-10"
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

          {/* Remember me & Auto login */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-gray-400 hover:text-gray-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.rememberMe}
                onChange={(e) => handleFieldChange("rememberMe", e.target.checked)}
                className="w-4 h-4 rounded border-gray-700 bg-gray-900 text-amber-500 focus:ring-amber-500/30"
              />
              <span>จดจำการเข้าสู่ระบบ</span>
            </label>
            <span className="text-gray-500 text-[11px]">ระบบรักษาความปลอดภัย SSL</span>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="amber"
              size="lg"
              className="w-full text-sm font-bold shadow-lg shadow-amber-500/20 py-2.5"
              disabled={state.isLoading}
            >
              {state.isLoading ? (
                <div className="flex items-center gap-2">
                  <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>กำลังเข้าสู่ระบบ...</span>
                </div>
              ) : (
                "เข้าสู่ระบบ (Sign In)"
              )}
            </Button>
          </div>
        </form>

        {/* Register CTA */}
        <div className="mt-6 pt-5 border-t border-gray-800 text-center text-xs text-gray-400 space-y-2">
          <div>
            ยังไม่มีบัญชีสมาชิก?{" "}
            <Link
              href="/register"
              className="text-amber-400 font-semibold hover:text-amber-300 transition-colors ml-1"
            >
              สมัครสมาชิกใหม่ (ฟรี VIP)
            </Link>
          </div>
          <div className="text-[11px] text-gray-500">
            หรือกลับสู่{" "}
            <Link href="/" className="text-gray-300 hover:underline">
              หน้าร้านค้าหลัก
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
