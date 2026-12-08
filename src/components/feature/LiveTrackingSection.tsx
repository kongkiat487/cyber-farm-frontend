"use client";

import React, { useEffect } from "react";
import { useTracking } from "@/hook/useTracking";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const LiveTrackingSection: React.FC = () => {
  const {
    trackingId,
    setTrackingId,
    order,
    isSearching,
    errorMessage,
    searchTracking,
  } = useTracking("CY-8801");

  useEffect(() => {
    searchTracking("CY-8801");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
    searchTracking();
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 text-slate-900 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
              <Icon name="truck" size={18} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              ระบบติดตามการขนส่งแบบเรียลไทม์ (Climate-Controlled Van)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            รถตู้ติดแอร์พิเศษสำหรับส่งไก่ชนและไข่เชื้อ ดูแลระดับอุณหภูมิและสุขภาพสัตว์ตลอดทาง
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 max-w-sm w-full">
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="กรอกรหัส CY-XXXX"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 uppercase font-mono"
          />
          <Button
            size="sm"
            variant="primary"
            onClick={handleSearch}
            disabled={isSearching}
            className="shrink-0 text-xs"
          >
            {isSearching ? "ค้นหา..." : "ค้นหา"}
          </Button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg">
          {errorMessage}
        </div>
      )}

      {order && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-[11px] text-slate-500 block">หมายเลขพัสดุ</span>
                <span className="font-mono text-base font-bold text-amber-700">
                  {order.trackingId}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block">ผู้รับสินค้า</span>
                <span className="text-sm font-semibold text-slate-900">{order.recipientName}</span>
              </div>
              <Badge variant="warning" pulse size="md">
                {order.status}
              </Badge>
            </div>

            {/* Stepper Status */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                <div className="flex justify-center mb-1.5">
                  <Icon name="package" size={18} />
                </div>
                <span className="font-semibold block">1. รับพัสดุเข้าระบบ</span>
                <span className="text-[11px] text-emerald-700/80">08:00 น. อยุธยา</span>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900">
                <div className="flex justify-center mb-1.5">
                  <Icon name="truck" size={18} />
                </div>
                <span className="font-semibold block">2. กำลังเดินทาง (รถตู้แอร์)</span>
                <span className="text-[11px] text-amber-800/80">บนมอเตอร์เวย์</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500">
                <div className="flex justify-center mb-1.5">
                  <Icon name="check" size={18} />
                </div>
                <span className="font-semibold block">3. ส่งมอบถึงมือ</span>
                <span className="text-[11px]">คาดว่า {order.estArrival}</span>
              </div>
            </div>
          </div>

          {/* Climate Telemetry Card */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  สภาพแวดล้อมในรถขนส่ง
                </span>
                <Badge variant="primary" size="sm">
                  Live Sensor
                </Badge>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-bold text-slate-900">25.4 °C</span>
                <p className="text-xs text-slate-500 mt-1">
                  ระบบควบคุมอุณหภูมิคงที่ ลดความเครียดของสัตว์ปีก ปลอดภัย 100%
                </p>
              </div>
            </div>

            <div className="text-xs text-slate-600 pt-3 border-t border-slate-200 space-y-1">
              <div>จุดเริ่มต้น: {order.origin}</div>
              <div>ปลายทาง: {order.destination}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
