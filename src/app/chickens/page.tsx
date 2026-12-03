import { Metadata } from "next";
import { ChickensPageView } from "@/components/feature/ChickensPageView";

export const metadata: Metadata = {
  title: "ไก่ชนมีชีวิตพร้อมขาย | CYBER GAMECOCK",
  description: "เลือกชมและสั่งซื้อไก่ชนสายเลือดแชมป์พร้อมคลิปเตะเป้าและใบรับรอง DNA",
};

export default function ChickensPage() {
  return <ChickensPageView />;
}
