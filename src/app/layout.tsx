import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HealthGuard Pro | Affordable Health Insurance Quotes",
  description: "Get matched with the perfect health coverage in under 60 seconds. No hidden fees, no waiting period. Protect your family today with HealthGuard Pro.",
  keywords: "health insurance, affordable health coverage, family health plans, health insurance quotes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-base text-white">{children}</body>
    </html>
  );
}
