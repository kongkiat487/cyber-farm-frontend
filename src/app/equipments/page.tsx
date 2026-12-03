import { Metadata } from "next";
import { EquipmentsPageView } from "@/components/feature/EquipmentsPageView";

export const metadata: Metadata = {
  title: "อุปกรณ์ & เวชภัณฑ์มาตรฐานฟาร์ม | CYBER GAMECOCK",
  description: "สมุนไพรบำรุงกำลัง วิตามิน ยารักษาแผล และอุปกรณ์ฝึกซ้อมเกรดบ่อนชนมาตรฐาน",
};

export default function EquipmentsPage() {
  return <EquipmentsPageView />;
}
