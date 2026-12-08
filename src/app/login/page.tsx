import { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/feature/LoginForm";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | CYBER GAMECOCK FARM",
  description: "เข้าสู่ระบบสมาชิกฟาร์มไก่ชนไซเบอร์ เพื่อจัดการระบบ ซื้อ-ขาย และตรวจสอบสายเลือด",
};

export default function LoginPage() {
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
          {/* Left Column: Clean Flat Showcase */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-10 bg-slate-900 text-white">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-800 text-amber-300 border border-slate-700">
                <Icon name="shield" size={13} />
                <span>มาตรฐานสายเลือดเงินล้าน</span>
              </span>
            </div>

            <div className="space-y-6 my-auto py-8">
              <div>
                <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">
                  ยกระดับวงการไก่ชน
                  <span className="block text-amber-400 mt-1">
                    ด้วยระบบบริหารฟาร์มมาตรฐาน
                  </span>
                </h2>
                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  เชื่อมโยงข้อมูลสายเลือด 3 รุ่น (DNA Pedigree Verified) ห้องประมูลสด
                  และระบบติดตามการขนส่งแบบเรียลไทม์
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/70 border border-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                    <Icon name="gitBranch" size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">ผังพันธุกรรมดิจิทัล 100%</h4>
                    <p className="text-[11px] text-slate-400">ตรวจสอบพ่อพันธุ์-แม่พันธุ์ย้อนหลังได้ทุกตัว</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/70 border border-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0">
                    <Icon name="shield" size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">รับรองมาตรฐาน TOR</h4>
                    <p className="text-[11px] text-slate-400">ใบรับรองและคลิปเตะเป้าชัดเจน ไร้การสวมสิทธิ์</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/70 border border-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-slate-300 flex items-center justify-center shrink-0">
                    <Icon name="truck" size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">ระบบขนส่งควบคุมอุณหภูมิ</h4>
                    <p className="text-[11px] text-slate-400">ติดตามสถานะรถตู้แอร์ตลอดเส้นทาง</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>ฟาร์มมาตรฐานสากล</span>
              <span>สมาชิกกว่า 12,000+ ซุ้มทั่วประเทศ</span>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center bg-white">
            <LoginForm />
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
