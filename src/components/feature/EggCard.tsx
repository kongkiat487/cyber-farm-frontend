import React from "react";
import { EggProduct } from "@/type/farmType";
import { formatCurrency } from "@/utils/formatNumber";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export interface EggCardProps {
  egg: EggProduct;
  onReserve?: (egg: EggProduct) => void;
}

export const EggCard: React.FC<EggCardProps> = ({ egg, onReserve }) => {
  return (
    <div className="rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col group text-slate-900">
      <div className="relative h-44 bg-slate-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={egg.imageUrl}
          alt={egg.pairName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-3 left-3">
          <Badge variant="success" size="sm">
            {egg.tier}
          </Badge>
        </div>

        <div className="absolute top-3 right-3 bg-white/95 px-2 py-0.5 rounded text-[11px] text-emerald-700 font-semibold border border-emerald-200">
          ประกันเชื้อ {egg.guaranteeRate}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono text-amber-700 font-semibold mb-1">
            {egg.code}
          </div>
          <h3 className="font-bold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
            {egg.pairName}
          </h3>
          <div className="text-xs text-slate-500 mt-1.5 space-y-0.5">
            <p className="line-clamp-1">พ่อ: <span className="text-slate-700">{egg.fatherBloodline}</span></p>
            <p className="line-clamp-1">แม่: <span className="text-slate-700">{egg.motherBloodline}</span></p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
          <div>
            <span className="text-[11px] text-slate-500 block">ราคาต่อฟอง</span>
            <span className="text-lg font-bold text-slate-900">
              {formatCurrency(egg.pricePerEgg)}
            </span>
          </div>
          <Badge variant="warning" size="sm">
            คงเหลือ {egg.availableCount} ฟอง
          </Badge>
        </div>

        <Button
          size="sm"
          variant="primary"
          className="w-full text-xs font-semibold"
          onClick={() => onReserve?.(egg)}
        >
          <Icon name="egg" size={14} />
          <span>จองไข่เชื้อ</span>
        </Button>
      </div>
    </div>
  );
};
