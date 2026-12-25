import React from "react";
import { ChickenProduct } from "@/type/farmType";
import { formatCurrency } from "@/utils/formatNumber";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export interface ChickenCardProps {
  product: ChickenProduct;
  onSelect?: (product: ChickenProduct, sourceEl?: HTMLElement | null) => void;
  onBuyNow?: (product: ChickenProduct) => void;
  onWatchVideo?: (product: ChickenProduct) => void;
  onClick?: (product: ChickenProduct) => void;
}

export const ChickenCard: React.FC<ChickenCardProps> = ({
  product,
  onSelect,
  onBuyNow,
  onWatchVideo,
  onClick,
}) => {
  return (
    <div
      data-product-card="true"
      onClick={() => onClick?.(product)}
      className="rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col group text-slate-900 cursor-pointer"
    >
      <div className="relative h-52 bg-slate-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <Badge variant="dark" size="sm">
            {product.code}
          </Badge>
          <span className="bg-white/95 text-slate-700 text-[11px] font-medium px-2 py-0.5 rounded border border-slate-200">
            {product.winStats}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <Badge
            variant={
              product.status === "available"
                ? "success"
                : product.status === "reserved"
                ? "warning"
                : "danger"
            }
            size="sm"
          >
            {product.status === "available"
              ? "พร้อมส่ง"
              : product.status === "reserved"
              ? "ติดจอง"
              : "ปิดการขาย"}
          </Badge>
        </div>

        {onWatchVideo && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onWatchVideo(product);
            }}
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900/85 hover:bg-slate-900 text-white text-[11px] font-medium transition-colors cursor-pointer"
          >
            <Icon name="play" size={11} />
            <span>คลิปเป้า</span>
          </button>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <h3 className="font-bold text-sm text-slate-900 group-hover:text-amber-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-1">
            สไตล์: {product.fightStyle}
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
            <span>สายเลือด: {product.bloodline}</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span>นน. {product.weight}</span>
            <span>•</span>
            <span>อายุ {product.age}</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-[11px] text-slate-500 block">ราคาเปิดจำหน่าย</span>
            <span className="text-lg font-bold text-slate-900">
              {formatCurrency(product.price)}
            </span>
          </div>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Button
            size="sm"
            variant="amber"
            className="flex-1 text-xs"
            onClick={(e) => {
              e.stopPropagation();
              if (onBuyNow) {
                onBuyNow(product);
              } else {
                onSelect?.(product);
              }
            }}
            disabled={product.status !== "available"}
          >
            <span>ซื้อเลย</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 text-xs"
            onClick={(e) => {
              e.stopPropagation();
              const cardEl = e.currentTarget.closest("[data-product-card]") as HTMLElement | null;
              onSelect?.(product, cardEl);
            }}
            disabled={product.status !== "available"}
          >
            <Icon name="cart" size={13} />
            <span>เพิ่มลงตะกร้า</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
