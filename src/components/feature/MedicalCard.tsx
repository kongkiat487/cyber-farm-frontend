import React from "react";
import { MedicalProduct } from "@/type/farmType";
import { formatCurrency, formatNumber } from "@/utils/formatNumber";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

export interface MedicalCardProps {
  product: MedicalProduct;
  onAddToCart?: (product: MedicalProduct, sourceEl?: HTMLElement | null) => void;
  onBuyNow?: (product: MedicalProduct) => void;
  onClick?: (product: MedicalProduct) => void;
}

export const MedicalCard: React.FC<MedicalCardProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onClick,
}) => {
  return (
    <div
      data-product-card="true"
      onClick={() => onClick?.(product)}
      className="rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col group text-slate-900 cursor-pointer"
    >
      <div className="relative h-40 bg-slate-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-3 left-3">
          <Badge variant="neutral" size="sm" className="bg-white/95">
            {product.category}
          </Badge>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-bold text-sm text-slate-900 group-hover:text-amber-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
            <Icon name="star" size={13} />
            <span>{product.rating.toFixed(1)}</span>
          </span>
          <span>ขายแล้ว {formatNumber(product.soldCount)} ชิ้น</span>
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-slate-500">ราคาจำหน่าย</span>
            <span className="text-base font-bold text-slate-900">
              {formatCurrency(product.price)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="amber"
              className="flex-1 text-xs"
              onClick={(e) => {
                e.stopPropagation();
                if (onBuyNow) {
                  onBuyNow(product);
                } else {
                  onAddToCart?.(product);
                }
              }}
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
                onAddToCart?.(product, cardEl);
              }}
            >
              <Icon name="cart" size={13} />
              <span>+ ตะกร้า</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
