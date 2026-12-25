import { Metadata } from "next";
import { CartPageView } from "@/components/feature/CartPageView";

export const metadata: Metadata = {
  title: "ตะกร้าสินค้าและการสั่งซื้อ | CYBER GAMECOCK",
  description: "ตรวจสอบรายการสินค้าในตะกร้า เลือกวิธีจัดส่งและชำระเงิน Cyber Gamecock Farm",
};

export default function CartPage() {
  return <CartPageView />;
}
