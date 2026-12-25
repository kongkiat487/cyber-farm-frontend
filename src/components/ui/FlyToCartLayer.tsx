"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CART_LANDED_EVENT,
  FlyToCartPayload,
  subscribeFlyToCart,
} from "@/utils/flyToCart";
import { Icon } from "./Icon";

const FlyingCardItem: React.FC<{
  item: FlyToCartPayload;
  onFinish: (id: string) => void;
}> = ({ item, onFinish }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) {
      item.onLand?.();
      onFinishRef.current(item.id);
      return;
    }

    const fromCenterX = item.fromRect.left + item.fromRect.width / 2;
    const fromCenterY = item.fromRect.top + item.fromRect.height / 2;
    const toCenterX = item.toRect.left + item.toRect.width / 2;
    const toCenterY = item.toRect.top + item.toRect.height / 2;

    const deltaX = toCenterX - fromCenterX;
    const deltaY = toCenterY - fromCenterY;

    // 3-step folding card -> arc -> shrink into cart icon
    const animation = el.animate(
      [
        {
          transform:
            "perspective(900px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)",
          opacity: 1,
          offset: 0,
        },
        {
          transform:
            "perspective(900px) translate3d(0px, -14px, 0px) rotateX(38deg) rotateY(-12deg) scale(0.62)",
          opacity: 0.98,
          offset: 0.34,
        },
        {
          transform: `perspective(900px) translate3d(${deltaX * 0.55}px, ${
            deltaY * 0.45 - 32
          }px, 0px) rotateX(20deg) rotateY(8deg) scale(0.36)`,
          opacity: 0.92,
          offset: 0.68,
        },
        {
          transform: `perspective(900px) translate3d(${deltaX}px, ${deltaY}px, 0px) rotateX(0deg) rotateY(0deg) scale(0.12)`,
          opacity: 0.15,
          offset: 1,
        },
      ],
      {
        duration: 620,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );

    let finished = false;
    const complete = () => {
      if (finished) return;
      finished = true;
      window.dispatchEvent(new Event(CART_LANDED_EVENT));
      item.onLand?.();
      onFinishRef.current(item.id);
    };

    animation.onfinish = complete;
    const safetyTimer = window.setTimeout(complete, 680);

    return () => {
      window.clearTimeout(safetyTimer);
      animation.cancel();
    };
  }, [item]);

  return (
    <div
      ref={cardRef}
      style={{
        left: item.fromRect.left,
        top: item.fromRect.top,
        width: item.fromRect.width,
        height: item.fromRect.height,
        transformOrigin: "center center",
      }}
      className="fixed z-[110] pointer-events-none rounded-xl bg-white border-2 border-amber-500 shadow-2xl overflow-hidden flex flex-col justify-between p-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-14 h-14 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
          {item.imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <Icon name="package" size={20} className="text-amber-700" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          {item.code && (
            <span className="inline-block text-[10px] font-bold bg-slate-900 text-white px-1.5 py-0.5 rounded mb-1">
              {item.code}
            </span>
          )}
          <div className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
            {item.title}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] font-semibold text-amber-700">
        <span>กำลังเพิ่มเข้าตะกร้า</span>
        <Icon name="cart" size={14} />
      </div>
    </div>
  );
};

export const FlyToCartLayer: React.FC = () => {
  const [flyingItems, setFlyingItems] = useState<FlyToCartPayload[]>([]);

  useEffect(() => {
    return subscribeFlyToCart((payload) => {
      setFlyingItems((prev) => [...prev, payload]);
    });
  }, []);

  const handleFinish = useCallback((id: string) => {
    setFlyingItems((prev) => prev.filter((f) => f.id !== id));
  }, []);

  if (flyingItems.length === 0) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[110] pointer-events-none print:hidden">
      {flyingItems.map((item) => (
        <FlyingCardItem
          key={item.id}
          item={item}
          onFinish={handleFinish}
        />
      ))}
    </div>
  );
};
