import React from "react";
import { BloodlinePedigree } from "@/type/farmType";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

export interface PedigreeTreeProps {
  pedigree?: BloodlinePedigree;
}

const defaultPedigree: BloodlinePedigree = {
  id: "ped-881",
  cockName: "เจ้าพายุสายฟ้า (#CF-881)",
  generation: "สืบสายพันธุ์แท้ 3 รุ่น (F3 Pedigree)",
  father: "พยัคฆ์พันล้าน (แชมป์ 4.4M)",
  mother: "แม่ดาวประกายพรึก (ธิดาหยกคีรี)",
  grandfather: "เจ้าหยกคีรี (ยอดสถิติไร้พ่าย)",
  grandmother: "แม่นวลจันทร์ (สายยอดมงคล)",
  championships: ["แชมป์สนามเทิดไท", "แชมป์ไก่ชนเงินล้านภาคกลาง", "DNA Certificate No. 88392"],
  dnaVerified: true,
};

export const PedigreeSection: React.FC<PedigreeTreeProps> = ({
  pedigree = defaultPedigree,
}) => {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 text-slate-900 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
              <Icon name="gitBranch" size={18} />
            </div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              แผนผังสายเลือด & พันธุกรรม 3 รุ่น (Pedigree Tree)
            </h2>
            <Badge variant="warning" size="sm">
              DNA Verified 100%
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            แผนผังต้นไม้พันธุกรรมย้อนหลัง 3 เจเนอเรชัน แสดงสายเลือดพ่อ-แม่ และ ปู่-ย่า-ตา-ยาย
          </p>
        </div>

        <div className="self-start sm:self-auto">
          <Badge variant="success" size="md">
            <Icon name="check" size={13} />
            <span>ใบรับรอง DNA No. 88392</span>
          </Badge>
        </div>
      </div>

      {/* Pedigree Visual Tree Graph */}
      <div className="overflow-x-auto pb-2 pt-1">
        <div className="min-w-[720px] max-w-4xl mx-auto flex items-center justify-between gap-0 relative">
          {/* COLUMN 1: OFFSPRING */}
          <div className="w-[30%] flex flex-col justify-center relative z-10">
            <div className="text-[11px] font-semibold text-amber-700 mb-2 uppercase tracking-wider">
              รุ่นลูก (Gen 1 : Target)
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border-2 border-amber-400">
              <div className="flex items-center justify-between">
                <span className="text-[10px] bg-amber-600 text-white font-semibold px-2 py-0.5 rounded">
                  ตัวเป้าหมาย
                </span>
                <span className="text-[11px] text-slate-500 font-mono">#CF-881</span>
              </div>

              <div className="text-base font-bold text-slate-900 mt-2 leading-snug">
                {pedigree.cockName}
              </div>

              <div className="text-xs text-amber-800 mt-1">
                {pedigree.generation}
              </div>

              <div className="mt-3 pt-2.5 border-t border-amber-200/70 flex flex-wrap gap-1.5">
                {pedigree.championships.map((champ, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200"
                  >
                    {champ}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CONNECTOR 1 -> 2 */}
          <div className="w-[8%] h-72 flex items-center justify-center relative">
            <svg className="w-full h-full" viewBox="0 0 100 280" fill="none" preserveAspectRatio="none">
              <path
                d="M 0 140 C 50 140, 50 70, 100 70"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <path
                d="M 0 140 C 50 140, 50 210, 100 210"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle cx="0" cy="140" r="4" fill="#d97706" />
            </svg>
          </div>

          {/* COLUMN 2: PARENTS */}
          <div className="w-[30%] flex flex-col justify-between h-80 relative z-10 py-1">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-blue-200">
              <div className="flex items-center justify-between text-[11px] text-blue-700 font-semibold mb-1">
                <span>พ่อพันธุ์ (Sire 50%)</span>
                <span className="text-emerald-700">ชนะ 5 ไฟต์</span>
              </div>
              <div className="font-bold text-sm text-slate-900">{pedigree.father}</div>
              <div className="text-xs text-slate-500 mt-0.5">สายเลือด: ยอดมงคล + ม้าสีหมอก</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-rose-200">
              <div className="flex items-center justify-between text-[11px] text-rose-700 font-semibold mb-1">
                <span>แม่พันธุ์ (Dam 50%)</span>
                <span className="text-amber-700">จ่ายลูกชน 4 ตัว</span>
              </div>
              <div className="font-bold text-sm text-slate-900">{pedigree.mother}</div>
              <div className="text-xs text-slate-500 mt-0.5">สายเลือด: ธิดาหยกคีรีแท้</div>
            </div>
          </div>

          {/* CONNECTOR 2 -> 3 */}
          <div className="w-[8%] h-80 flex items-center justify-center relative">
            <svg className="w-full h-full" viewBox="0 0 100 320" fill="none" preserveAspectRatio="none">
              <path d="M 0 65 C 50 65, 50 35, 100 35" stroke="#2563eb" strokeWidth="1.75" />
              <path d="M 0 65 C 50 65, 50 115, 100 115" stroke="#2563eb" strokeWidth="1.75" />
              <circle cx="0" cy="65" r="3.5" fill="#2563eb" />

              <path d="M 0 255 C 50 255, 50 205, 100 205" stroke="#e11d48" strokeWidth="1.75" />
              <path d="M 0 255 C 50 255, 50 285, 100 285" stroke="#e11d48" strokeWidth="1.75" />
              <circle cx="0" cy="255" r="3.5" fill="#e11d48" />
            </svg>
          </div>

          {/* COLUMN 3: GRANDPARENTS */}
          <div className="w-[24%] flex flex-col justify-between h-88 py-1 space-y-2 text-xs relative z-10">
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <div className="text-[10px] text-blue-700 font-semibold">ปู่ (Paternal Grandsire 25%)</div>
              <div className="font-semibold text-slate-900 text-xs mt-0.5">{pedigree.grandfather}</div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <div className="text-[10px] text-blue-700 font-semibold">ย่า (Paternal Granddam 25%)</div>
              <div className="font-semibold text-slate-900 text-xs mt-0.5">{pedigree.grandmother}</div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <div className="text-[10px] text-rose-700 font-semibold">ตา (Maternal Grandsire 25%)</div>
              <div className="font-semibold text-slate-900 text-xs mt-0.5">เจ้าหยกเพชร (แสนรัก)</div>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <div className="text-[10px] text-rose-700 font-semibold">ยาย (Maternal Granddam 25%)</div>
              <div className="font-semibold text-slate-900 text-xs mt-0.5">แม่กุหลาบดำ (ม้าเหล็ก)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info Legend */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-amber-600" /> รุ่นเป้าหมาย (100%)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-blue-600" /> สายพ่อ (Sire Line)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-rose-600" /> สายแม่ (Dam Line)
          </span>
        </div>
        <div>
          * ข้อมูลสายเลือดผ่านการตรวจยืนยันอัตลักษณ์พันธุกรรม (DNA Test Approved)
        </div>
      </div>
    </div>
  );
};
