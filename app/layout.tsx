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
  title: "Ajiboshin Platform - VVIP Presidential Event",
  description: "A prestigious gathering celebrating community development, innovation, and leadership. Join us for the 4-in-1 event series featuring Presidential speakers and thought leaders.",
  keywords: "Ajiboshin, Platform, Event, Presidential, Community Development, Leadership",
  openGraph: {
    title: "Ajiboshin Platform - Celebrating Excellence",
    description: "A VVIP event series dedicated to community development and leadership",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
