import { Metadata } from "next";
import { AuctionsPageView } from "@/components/feature/AuctionsPageView";

export const metadata: Metadata = {
  title: "ห้องประมูลสดออนไลน์ | CYBER GAMECOCK",
  description: "ร่วมประมูลไก่ชนสายพันธุ์ท็อปฟาร์มแบบเรียลไทม์ เฉพาะสมาชิก Cyber Farm",
};

export default function AuctionsPage() {
  return <AuctionsPageView />;
}
