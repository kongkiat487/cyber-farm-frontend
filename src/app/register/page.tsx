import { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/feature/RegisterForm";

export const metadata: Metadata = {
  title: "สมัครสมาชิก VIP | CYBER GAMECOCK FARM",
  description: "สมัครสมาชิกฟาร์มไก่ชนไซเบอร์ รับส่วนลด 5% และสิทธิพิเศษการประมูล",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-black">
      {/* Top minimal header */}
      <header className="p-4 sm:p-6 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl shadow-inner shadow-amber-500/20">
            🐓
          </div>
          <div className="leading-tight">
            <span className="text-sm font-extrabold tracking-wide text-white">
              CYBER <span className="text-amber-400">GAMECOCK</span>
            </span>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-1"
        >
          <span>← กลับสู่หน้าหลัก</span>
        </Link>
      </header>

      {/* Main Register Form Area */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <RegisterForm />
      </main>

      {/* Bottom Footer */}
      <footer className="p-4 text-center text-xs text-gray-500 border-t border-gray-900">
        © {new Date().getFullYear()} CYBER GAMECOCK FARM. สงวนลิขสิทธิ์ทั้งหมด
      </footer>
    </div>
  );
}
