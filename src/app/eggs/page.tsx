import { Metadata } from "next";
import { EggsPageView } from "@/components/feature/EggsPageView";

export const metadata: Metadata = {
  title: "ไข่เชื้อพร้อมเพาะสายเลือดแชมป์ | CYBER GAMECOCK",
  description: "จองไข่เชื้อไก่ชนสายพันธุ์เงินล้าน รับประกันมีเชื้อ 100% จัดส่งสุญญากาศทั่วไทย",
};

export default function EggsPage() {
  return <EggsPageView />;
}
