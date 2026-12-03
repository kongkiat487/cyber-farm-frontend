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
  const { cartCount, toastMessage, addToCart } = useCart();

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
      <section className="rounded-2xl bg-gradient-to-br from-[#0c1424] via-[#121d33] to-[#0f172a] border border-blue-500/25 p-6 sm:p-8 shadow-xl">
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
            <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
              <span>💊</span>
              <span>อุปกรณ์ & เวชภัณฑ์มาตรฐานฟาร์ม (Farm Supplies)</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
              ยาสมุนไพรบำรุงกำลัง วิตามินเสริมกระดูกเดือย ยารักษาแผลสด นวมครอบเดือย
              และสังเวียนซ้อมคัดสรรโดยสัตวแพทย์ประจำฟาร์ม
            </p>
          </div>

          <div className="bg-black/40 border border-gray-800 rounded-xl px-4 py-3 text-right shrink-0">
            <div className="text-xl font-black text-blue-400">{products.length} รายการ</div>
            <div className="text-[11px] text-gray-400">พร้อมจัดส่งทุกวัน</div>
          </div>
        </div>
      </section>

      {/* Search, Category & Sort */}
      <section className="rounded-2xl bg-[#111827] border border-gray-800 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
              🔍
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อยา วิตามิน หรืออุปกรณ์ฝึกซ้อม..."
              className="w-full bg-[#0b101b] border border-gray-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-400">เรียงตาม:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#0b101b] border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="popular">ยอดนิยม (ขายดี)</option>
              <option value="price-asc">ราคา: ต่ำ → สูง</option>
              <option value="price-desc">ราคา: สูง → ต่ำ</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs pt-2 border-t border-gray-800/80">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? "bg-blue-600 text-white border-blue-500 font-bold"
                  : "bg-[#0b101b] text-gray-300 border-gray-800 hover:border-gray-700"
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
                className="h-72 rounded-xl bg-[#131a29] border border-gray-800 animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-14 rounded-2xl bg-[#111827] border border-gray-800 space-y-2">
            <div className="text-3xl">💊</div>
            <p className="text-sm font-semibold text-white">ไม่พบสินค้าในหมวดหมู่นี้</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((med) => (
              <MedicalCard
                key={med.id}
                product={med}
                onClick={setSelectedProduct}
                onAddToCart={(item) => addToCart(1, item.name)}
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
                <div className="text-[11px] text-gray-500">ราคาจำหน่าย</div>
                <div className="text-xl font-black text-blue-600">
                  {formatCurrency(selectedProduct.price)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedProduct(null)}>
                  ปิด
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    addToCart(1, selectedProduct.name);
                    setSelectedProduct(null);
                  }}
                >
                  + เพิ่มลงตะกร้า
                </Button>
              </div>
            </>
          ) : null
        }
      >
        {selectedProduct && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-700">
            <div className="rounded-xl overflow-hidden bg-gray-100 h-56">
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
                <span className="text-amber-600 font-semibold">
                  ★ {selectedProduct.rating.toFixed(1)}
                </span>
                <span className="text-gray-500">
                  ขายแล้ว {formatNumber(selectedProduct.soldCount)} ชิ้น
                </span>
              </div>

              <p className="text-sm text-gray-800 leading-relaxed">
                {selectedProduct.description}
              </p>

              {selectedProduct.packageSize && (
                <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                  <span className="font-bold text-gray-900">ขนาดบรรจุ: </span>
                  <span>{selectedProduct.packageSize}</span>
                </div>
              )}

              {selectedProduct.usageGuide && (
                <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="font-bold text-blue-900 mb-0.5">วิธีใช้งาน / คำแนะนำ:</div>
                  <div className="text-blue-800">{selectedProduct.usageGuide}</div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageShell>
  );
};
