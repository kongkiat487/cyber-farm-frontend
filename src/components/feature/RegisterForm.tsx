"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export const RegisterForm: React.FC = () => {
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    accountType: "buyer" as "buyer" | "breeder",
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName || !form.phone || !form.password) {
      setError("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
      return;
    }

    if (form.password.length < 6) {
      setError("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน");
      return;
    }

    if (!form.acceptTerms) {
      setError("กรุณายอมรับเงื่อนไขและข้อตกลงการใช้งานฟาร์ม");
      return;
    }

    setIsLoading(true);
    setError(null);

    // Simulate API registration
    await new Promise((resolve) => setTimeout(resolve, 800));

    const mockProfile = {
      id: "usr-" + Date.now(),
      name: form.fullName,
      role: form.accountType,
      memberCode: `CF-VIP${Math.floor(1000 + Math.random() * 9000)}`,
      phone: form.phone,
      vipTier: "gold",
    };

    if (typeof window !== "undefined") {
      localStorage.setItem("cyber_farm_user", JSON.stringify(mockProfile));
    }

    alert(`ยินดีต้อนรับคุณ ${form.fullName} สมาชิก VIP Cyber Gamecock ฟาร์ม`);
    setIsLoading(false);
    router.push("/");
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-[#111827]/90 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Card Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/5 border border-amber-500/30 text-3xl shadow-inner shadow-amber-500/20 mb-1">
            👑
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-1.5">
            <span>สมัครสมาชิก</span>
            <span className="text-amber-400">VIP ฟรี</span>
          </h1>
          <p className="text-xs text-gray-400">
            รับสิทธิพิเศษส่วนลด 5% ทุกออเดอร์ พร้อมระบบติดตามสายเลือดไก่ชนแท้ 100%
          </p>
        </div>

        {/* Account Type Selector */}
        <div className="mb-6">
          <label className="text-xs font-semibold text-gray-300 block mb-2">
            เลือกประเภทบัญชีผู้ใช้:
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleChange("accountType", "buyer")}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                form.accountType === "buyer"
                  ? "border-amber-500 bg-amber-500/10 text-white shadow-md shadow-amber-500/10"
                  : "border-gray-800 bg-[#0e1422] text-gray-400 hover:border-gray-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🛒</span>
                <span className="font-bold text-xs text-white">ลูกค้า / ผู้ซื้อ VIP</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">ซื้อไก่ชน ไข่เชื้อ ประมูลสด</p>
            </button>

            <button
              type="button"
              onClick={() => handleChange("accountType", "breeder")}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                form.accountType === "breeder"
                  ? "border-emerald-500 bg-emerald-500/10 text-white shadow-md shadow-emerald-500/10"
                  : "border-gray-800 bg-[#0e1422] text-gray-400 hover:border-gray-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🧬</span>
                <span className="font-bold text-xs text-white">บรีดเดอร์ / ผู้เพาะพันธุ์</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">จัดการสายเลือดและฝากขาย</p>
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <Input
              label="ชื่อ-นามสกุล / ชื่อฟาร์ม *"
              placeholder="เช่น สมชาย ใจดี หรือ ซุ้มพายุเงินล้าน"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              required
              disabled={isLoading}
              className="text-white placeholder:text-gray-500 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="เบอร์โทรศัพท์มือถือ *"
              placeholder="เช่น 0891234567"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              required
              disabled={isLoading}
              className="text-white placeholder:text-gray-500 text-xs"
            />
            <Input
              label="อีเมล (ไม่บังคับ)"
              placeholder="email@example.com"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              disabled={isLoading}
              className="text-white placeholder:text-gray-500 text-xs"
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
                  onChange={(e) => handleChange("password", e.target.value)}
                  required
                  disabled={isLoading}
                  className="w-full px-3 py-2 border rounded-lg text-xs bg-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 border-gray-700 focus:ring-amber-500 focus:border-amber-500 text-white placeholder:text-gray-500 pr-9"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-300">ยืนยันรหัสผ่าน *</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="กรอกรหัสผ่านซ้ำอีกครั้ง"
                  value={form.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  required
                  disabled={isLoading}
                  className="w-full px-3 py-2 border rounded-lg text-xs bg-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 border-gray-700 focus:ring-amber-500 focus:border-amber-500 text-white placeholder:text-gray-500 pr-9"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="text-gray-400 hover:text-gray-200 text-[11px] cursor-pointer"
            >
              {showPassword ? "👁️ ซ่อนรหัสผ่าน" : "👁️‍🗨️ แสดงรหัสผ่าน"}
            </button>
          </div>

          {/* Terms checkbox */}
          <div className="pt-2">
            <label className="flex items-start gap-2 text-gray-400 hover:text-gray-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.acceptTerms}
                onChange={(e) => handleChange("acceptTerms", e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-gray-700 bg-gray-900 text-amber-500 focus:ring-amber-500/30"
              />
              <span className="text-[11px] leading-relaxed">
                ฉันยอมรับ{" "}
                <span className="text-amber-400 underline">เงื่อนไขการให้บริการ</span> และ{" "}
                <span className="text-amber-400 underline">นโยบายความเป็นส่วนตัว</span>{" "}
                ของฟาร์มไก่ชนมาตรฐาน Cyber Farm
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-3">
            <Button
              type="submit"
              variant="amber"
              size="lg"
              className="w-full text-sm font-bold shadow-lg shadow-amber-500/20 py-2.5"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>กำลังลงทะเบียนสมาชิก VIP...</span>
                </div>
              ) : (
                "ยืนยันการสมัครสมาชิก VIP (ฟรี)"
              )}
            </Button>
          </div>
        </form>

        {/* Login CTA */}
        <div className="mt-6 pt-5 border-t border-gray-800 text-center text-xs text-gray-400 space-y-2">
          <div>
            มีบัญชีสมาชิกอยู่แล้ว?{" "}
            <Link
              href="/login"
              className="text-amber-400 font-semibold hover:text-amber-300 transition-colors ml-1"
            >
              เข้าสู่ระบบที่นี่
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
