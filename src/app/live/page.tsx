import { Metadata } from "next";
import { LiveStreamPageView } from "@/components/feature/LiveStreamPageView";

export const metadata: Metadata = {
  title: "ถ่ายทอดสดสนามชน & คลิปเตะเป้า | CYBER GAMECOCK",
  description: "รับชมถ่ายทอดสดทดสอบเชิงชนและซื้อบัตร Live Pass ความคมชัด Full HD",
};

export default function LivePage() {
  return <LiveStreamPageView />;
}
