import { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/feature/RegisterForm";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "สมัครสมาชิก VIP ฟรี | CYBER GAMECOCK FARM",
  description: "สมัครสมาชิกฟาร์มไก่ชนไซเบอร์ รับส่วนลด 5% ทุกคำสั่งซื้อ พร้อมสิทธิพิเศษการประมูลสายพันธุ์แท้",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-amber-200 selection:text-slate-900">
      {/* Top minimal header */}
      <header className="p-4 sm:px-8 flex items-center justify-between max-w-6xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center">
            <Icon name="rooster" size={18} />
          </div>
          <div className="leading-tight">
            <span className="text-sm font-bold tracking-wide text-slate-900">
              CYBER <span className="text-amber-700">GAMECOCK</span>
            </span>
            <div className="text-[10px] text-slate-500">ฟาร์มมาตรฐาน TOR</div>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs text-slate-600 hover:text-slate-900 transition-colors inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
        >
          <Icon name="arrowLeft" size={14} />
          <span>กลับสู่หน้าหลัก</span>
        </Link>
      </header>

      {/* Main Split-Screen Container */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 my-auto">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200 bg-white">
          {/* Left Column: Clean Flat VIP Privileges Showcase */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-10 bg-slate-900 text-white">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-800 text-amber-300 border border-slate-700">
                <Icon name="award" size={13} />
                <span>VIP MEMBER PRIVILEGES</span>
              </span>
            </div>

            <div className="space-y-6 my-auto py-6">
              <div>
                <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">
                  เข้าร่วมชุมชนยอดสายพันธุ์
                  <span className="block text-amber-400 mt-1">
                    สิทธิพิเศษสำหรับสมาชิกฟาร์ม
                  </span>
                </h2>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  เป็นส่วนหนึ่งของเครือข่ายฟาร์มไก่ชนมาตรฐาน เข้าถึงพ่อ-แม่พันธุ์เงินล้าน
                  ไข่เชื้อแท้ และห้องประมูลสดก่อนใคร
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-800/70 border border-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Icon name="award" size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">ส่วนลดทันที 5% ทุกออเดอร์</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">ลดอัตโนมัติทั้งไก่ชนมีชีวิต ไข่เชื้อ และเวชภัณฑ์</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-800/70 border border-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-slate-300 flex items-center justify-center shrink-0">
                    <Icon name="gavel" size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">สิทธิ์ร่วมห้องประมูลออนไลน์สด</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">เคาะราคาเรียลไทม์พร้อมระบบการันตีความโปร่งใส 100%</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-800/70 border border-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0">
                    <Icon name="shield" size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">ใบรับรอง DNA และติดตามขนส่ง</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">ดูผังสายเลือด 3 รุ่น และเช็กสถานะรถตู้ควบคุมอุณหภูมิ</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>สมัครง่าย ไม่มีค่าธรรมเนียม</span>
              <span className="text-amber-400 font-semibold">เปิดใช้สิทธิ์ได้ทันที</span>
            </div>
          </div>

          {/* Right Column: Register Form */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center bg-white">
            <RegisterForm />
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="p-4 text-center text-xs text-slate-500 border-t border-slate-200 bg-white">
        © 2026 CYBER GAMECOCK FARM. สงวนลิขสิทธิ์ทั้งหมด
      </footer>
    </div>
  );
}
