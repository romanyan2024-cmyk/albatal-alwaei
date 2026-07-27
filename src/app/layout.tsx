import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { HeroProvider } from "@/context/HeroContext";
import HeroStatus from "@/components/HeroStatus";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "البطل الواعي",
  description: "رحلة اكتشاف وبناء شخصية الطفل",

  manifest: "/manifest.webmanifest",

  applicationName: "البطل الواعي",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "البطل الواعي",
  },

  icons: {
    icon: "/chiko.png",
    apple: "/chiko.png",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <HeroProvider>

  <HeroStatus />

  {children}

</HeroProvider>
      </body>
    </html>
  );
}