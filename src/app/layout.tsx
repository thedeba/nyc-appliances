import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emergency Appliance Repair NYC | Same Day Repair 24/7",
  description: "Fast 24/7 emergency appliance repair in NYC. Same day repairs for refrigerators, washers, dryers, ovens, and dishwashers in Manhattan, Brooklyn, Queens, Bronx, and Staten Island. Call now!",
  keywords: [
    "Emergency Appliance Repair NYC",
    "Same Day Appliance Repair NYC",
    "24 Hour Appliance Repair NYC",
    "Refrigerator Repair NYC",
    "Washer Repair NYC",
    "Dryer Repair NYC",
    "Dishwasher Repair NYC",
    "Oven Repair NYC",
    "Repair Appliances in NYC",
    "Appliance Repair Service in NYC",
    "Best Appliance Repair NYC",
  ],
  metadataBase: new URL('https://emergencyappliancerepairnyc.com'),
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-light text-brand-dark">
        {children}
      </body>
    </html>
  );
}
