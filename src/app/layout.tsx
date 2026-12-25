import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { FlyToCartLayer } from "@/components/ui/FlyToCartLayer";

export const metadata: Metadata = {
  title: "CYBER GAMECOCK - ศูนย์รวมยอดสายพันธุ์เงินล้าน",
  description: "ระบบบริหารจัดการและซื้อ-ขายไก่ชนออนไลน์ (มาตรฐาน TOR)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900">
        {children}
        <FlyToCartLayer />
        <ToastContainer />
      </body>
    </html>
  );
}
