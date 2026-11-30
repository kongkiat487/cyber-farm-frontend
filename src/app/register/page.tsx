import { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/feature/RegisterForm";

export const metadata: Metadata = {
  title: "สมัครสมาชิก VIP ฟรี | CYBER GAMECOCK FARM",
  description: "สมัครสมาชิกฟาร์มไก่ชนไซเบอร์ รับส่วนลด 5% ทุกคำสั่งซื้อ พร้อมสิทธิพิเศษการประมูลสายพันธุ์แท้",
};

export default function RegisterPage() {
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
          {/* Left Column: VIP Privileges Showcase (Desktop only) */}
          <div className="hidden lg:flex lg:col-span-6 relative flex-col justify-between p-10 overflow-hidden bg-gradient-to-br from-[#1c140d] via-[#10141f] to-[#0a0f1c]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80"
                alt="Cyber Gamecock VIP Member"
                className="w-full h-full object-cover object-center opacity-25 filter contrast-125 saturate-150 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1422] via-[#0e1422]/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0e1422]/50 to-[#0e1422]" />
            </div>

            {/* Glowing Accent Orbs */}
            <div className="absolute -top-16 -left-16 w-56 h-56 bg-amber-500/20 rounded-full blur-3xl pointer-events-none z-0" />
            <div className="absolute bottom-10 left-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none z-0" />

            {/* Top VIP Tag */}
            <div className="relative z-10 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
                <span>👑</span>
                <span>VIP MEMBER PRIVILEGES</span>
              </span>
            </div>

            {/* Middle Feature Highlights */}
            <div className="relative z-10 space-y-6 my-auto py-6">
              <div>
                <h2 className="text-3xl font-black text-white leading-tight tracking-tight">
                  เข้าร่วมชุมชนยอดสายพันธุ์ <br />
                  <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                    สิทธิพิเศษระดับพรีเมียม
                  </span>
                </h2>
                <p className="text-xs text-gray-300 mt-2.5 leading-relaxed">
                  เป็นส่วนหนึ่งของเครือข่ายฟาร์มไก่ชนที่ใหญ่ที่สุดในประเทศ
                  เข้าถึงพ่อ-แม่พันธุ์เงินล้านและไข่เชื้อแท้ก่อนใคร
                </p>
              </div>

              {/* VIP Benefits Cards */}
              <div className="space-y-3">
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-900/70 border border-amber-500/20 backdrop-blur-md">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-base text-amber-400 shrink-0">
                    💰
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>ส่วนลดทันที 5% ทุกออเดอร์</span>
                      <span className="text-[10px] bg-amber-500/30 text-amber-300 px-1.5 py-0.2 rounded font-bold">VIP</span>
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">ลดอัตโนมัติทั้งไก่ชนมีชีวิต ไข่เชื้อ และอุปกรณ์เวชภัณฑ์</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-900/70 border border-gray-800/80 backdrop-blur-md">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-base text-blue-400 shrink-0">
                    🔨
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">สิทธิ์ร่วมห้องประมูลออนไลน์สด</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">เคาะราคาเรียลไทม์พร้อมระบบการันตีความโปร่งใส 100%</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-900/70 border border-gray-800/80 backdrop-blur-md">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-base text-emerald-400 shrink-0">
                    📋
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">ใบรับรอง DNA ดิจิทัล & ติดตามขนส่ง GPS</h4>
                    <p className="text-[10px] text-gray-400 mt-0.5">ดูผังสายเลือด 3 รุ่น และเช็กอุณหภูมิรถส่งสัตว์เลี้ยงสด</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Proof */}
            <div className="relative z-10 pt-4 border-t border-gray-800/60 flex items-center justify-between text-[11px] text-gray-400">
              <span className="flex items-center gap-1">
                <span className="text-emerald-400">✔</span>
                <span>สมัครง่าย ไม่มีค่าธรรมเนียมแอบแฝง</span>
              </span>
              <span className="text-amber-400 font-semibold">เปิดใช้สิทธิ์ได้ทันที</span>
            </div>
          </div>

          {/* Right Column: Register Form */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
            <RegisterForm />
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
