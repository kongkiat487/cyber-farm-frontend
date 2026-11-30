import { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/feature/LoginForm";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | CYBER GAMECOCK FARM",
  description: "เข้าสู่ระบบสมาชิกฟาร์มไก่ชนไซเบอร์ เพื่อจัดการระบบ ซื้อ-ขาย และตรวจสอบสายเลือด",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-black">
      {/* Top minimal header */}
      <header className="p-4 sm:px-8 flex items-center justify-between max-w-7xl mx-auto w-full z-10">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl shadow-inner shadow-amber-500/20 group-hover:scale-105 transition-transform">
            🐓
          </div>
          <div className="leading-tight">
            <span className="text-base font-extrabold tracking-wide text-white">
              CYBER <span className="text-amber-400">GAMECOCK</span>
            </span>
            <div className="text-[10px] text-amber-400/80 font-light tracking-wider">
              HIGH-TECH BREEDING PLATFORM
            </div>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-800 hover:border-gray-700 bg-gray-900/50 backdrop-blur-sm"
        >
          <span>← กลับสู่หน้าหลัก</span>
        </Link>
      </header>

      {/* Main Split-Screen Container */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 my-auto">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-gray-800 bg-[#0e1422]/90 shadow-2xl backdrop-blur-xl">
          {/* Left Column: Farm Branding & Showcase Hero (Hidden on small screens) */}
          <div className="hidden lg:flex lg:col-span-6 relative flex-col justify-between p-10 overflow-hidden bg-gradient-to-br from-[#121929] via-[#0b101c] to-[#1c140d]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80"
                alt="Cyber Gamecock Champion"
                className="w-full h-full object-cover object-center opacity-30 filter contrast-125 saturate-150 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1422] via-[#0e1422]/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0e1422]/40 to-[#0e1422]" />
            </div>

            {/* Glowing Accent Orbs */}
            <div className="absolute -top-16 -left-16 w-56 h-56 bg-amber-500/15 rounded-full blur-3xl pointer-events-none z-0" />
            <div className="absolute bottom-10 left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none z-0" />

            {/* Top Left Tag */}
            <div className="relative z-10 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                มาตรฐานสายเลือดเงินล้าน
              </span>
            </div>

            {/* Middle Feature Highlights */}
            <div className="relative z-10 space-y-6 my-auto py-8">
              <div>
                <h2 className="text-3xl font-black text-white leading-tight tracking-tight">
                  ยกระดับวงการไก่ชน <br />
                  <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                    ด้วยระบบไซเบอร์ฟาร์ม
                  </span>
                </h2>
                <p className="text-xs text-gray-300 mt-2.5 leading-relaxed">
                  เชื่อมโยงข้อมูลสายเลือด 3 รุ่น (DNA Pedigree Verified) ตลาดกลางประมูลสด
                  และระบบจัดการสต็อกไก่ชนอย่างมืออาชีพ
                </p>
              </div>

              {/* Feature Badges */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-900/60 border border-gray-800/80 backdrop-blur-md">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-sm text-amber-400">
                    🧬
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">ผังพันธุกรรมดิจิทัล 100%</h4>
                    <p className="text-[10px] text-gray-400">ตรวจสอบพ่อพันธุ์-แม่พันธุ์ย้อนหลังได้ทุกตัว</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-900/60 border border-gray-800/80 backdrop-blur-md">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-sm text-emerald-400">
                    🛡️
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">รับรองมาตรฐาน TOR</h4>
                    <p className="text-[10px] text-gray-400">ใบเซอร์และคลิปเตะเป้าชัดเจน ไร้การสวมสิทธิ์</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-900/60 border border-gray-800/80 backdrop-blur-md">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-sm text-blue-400">
                    🚚
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">ระบบขนส่งควบคุมอุณหภูมิ</h4>
                    <p className="text-[10px] text-gray-400">ติดตามสถานะ GPS สดตลอดเส้นทางถึงหน้าบ้าน</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Quote / Social Proof */}
            <div className="relative z-10 pt-4 border-t border-gray-800/60 flex items-center justify-between text-[11px] text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="text-amber-400">★★★★★</span>
                <span>ฟาร์มยอดนิยมอันดับ 1</span>
              </span>
              <span className="text-gray-400">สมาชิกกว่า 12,000+ ซุ้มทั่วประเทศ</span>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
            <LoginForm />
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="p-4 text-center text-xs text-gray-400 border-t border-gray-900/80">
        © {new Date().getFullYear()} CYBER GAMECOCK FARM. สงวนลิขสิทธิ์ทั้งหมด
      </footer>
    </div>
  );
}
