"use client";

import React, { useEffect, useMemo, useState } from "react";
import { MedicalProduct } from "@/type/farmType";
import { farmService } from "@/service/farmService";
import { useCart } from "@/hook/useCart";
import { formatCurrency, formatNumber } from "@/utils/formatNumber";
import { PageShell } from "./PageShell";
import { MedicalCard } from "./MedicalCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Icon } from "@/components/ui/Icon";
import { toMedicalCartItem } from "@/utils/cartMapper";

type CategoryFilter = "all" | MedicalProduct["category"];
type SortOption = "popular" | "price-asc" | "price-desc";

const CATEGORIES: CategoryFilter[] = [
  "all",
  "บำรุงกำลัง",
  "รักษาแผล",
  "อุปกรณ์ฝึกซ้อม",
  "วิตามิน",
];

export const EquipmentsPageView: React.FC = () => {
  const { cartCount, toastMessage, addItem, buyNow } = useCart();

  const [products, setProducts] = useState<MedicalProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [selectedProduct, setSelectedProduct] = useState<MedicalProduct | null>(null);

  useEffect(() => {
    farmService
      .getMedicalList()
      .then(setProducts)
      .finally(() => setIsLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat = categoryFilter === "all" || item.category === categoryFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return b.soldCount - a.soldCount;
    });
  }, [products, searchQuery, categoryFilter, sortBy]);

  return (
    <PageShell cartCount={cartCount} toastMessage={toastMessage}>
      {/* Page Header Banner */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm">
                เกรดบ่อนชนมาตรฐาน
              </Badge>
              <Badge variant="success" size="sm">
                จัดส่งด่วนทั่วประเทศ
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              อุปกรณ์ & เวชภัณฑ์มาตรฐานฟาร์ม (Farm Supplies)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              ยาสมุนไพรบำรุงกำลัง วิตามินเสริมกระดูกเดือย ยารักษาแผลสด นวมครอบเดือย
              และสังเวียนซ้อมคัดสรรโดยสัตวแพทย์ประจำฟาร์ม
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-right shrink-0">
            <div className="text-xl font-bold text-slate-900">{products.length} รายการ</div>
            <div className="text-[11px] text-slate-500">พร้อมจัดส่งทุกวัน</div>
          </div>
        </div>
      </section>

      {/* Search, Category & Sort */}
      <section className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Icon name="search" size={15} />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อยา วิตามิน หรืออุปกรณ์ฝึกซ้อม..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">เรียงตาม:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
            >
              <option value="popular">ยอดนิยม (ขายดี)</option>
              <option value="price-asc">ราคา: ต่ำ → สูง</option>
              <option value="price-desc">ราคา: สูง → ต่ำ</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-slate-100">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat === "all" ? "ทั้งหมด" : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-72 rounded-xl bg-white border border-slate-200 animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-14 rounded-xl bg-white border border-slate-200 space-y-2">
            <div className="flex justify-center text-slate-400">
              <Icon name="pill" size={28} />
            </div>
            <p className="text-sm font-semibold text-slate-900">ไม่พบสินค้าในหมวดหมู่นี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((med) => (
              <MedicalCard
                key={med.id}
                product={med}
                onClick={setSelectedProduct}
                onAddToCart={(item, sourceEl) => addItem(toMedicalCartItem(item), 1, sourceEl)}
                onBuyNow={(item) => buyNow(toMedicalCartItem(item))}
              />
            ))}
          </div>
        )}
      </section>

      {/* Product Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.name || "รายละเอียดสินค้า"}
        footer={
          selectedProduct ? (
            <>
              <div>
                <div className="text-xs text-slate-500">ราคาจำหน่าย</div>
                <div className="text-xl font-bold text-slate-900">
                  {formatCurrency(selectedProduct.price)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedProduct(null)}>
                  ปิด
                </Button>
                <Button
                  variant="amber"
                  size="sm"
                  onClick={() => {
                    buyNow(toMedicalCartItem(selectedProduct));
                    setSelectedProduct(null);
                  }}
                >
                  ซื้อเลย
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={(e) => {
                    const modalEl = e.currentTarget.closest(".rounded-2xl") as HTMLElement | null;
                    addItem(toMedicalCartItem(selectedProduct), 1, modalEl || e.currentTarget);
                    setSelectedProduct(null);
                  }}
                >
                  + ตะกร้า
                </Button>
              </div>
            </>
          ) : null
        }
      >
        {selectedProduct && (
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs text-slate-700">
            <div className="rounded-xl overflow-hidden bg-slate-100 h-56 border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">
                  {selectedProduct.category}
                </Badge>
                <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                  <Icon name="star" size={13} />
                  <span>{selectedProduct.rating.toFixed(1)}</span>
                </span>
                <span className="text-slate-500">
                  ขายแล้ว {formatNumber(selectedProduct.soldCount)} ชิ้น
                </span>
              </div>

              <p className="text-sm text-slate-800 leading-relaxed">
                {selectedProduct.description}
              </p>

              {selectedProduct.packageSize && (
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-900">ขนาดบรรจุ: </span>
                  <span>{selectedProduct.packageSize}</span>
                </div>
              )}

              {selectedProduct.usageGuide && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <div className="font-semibold text-amber-900 mb-0.5">วิธีใช้งาน / คำแนะนำ:</div>
                  <div className="text-amber-800">{selectedProduct.usageGuide}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageShell>
  );
};
