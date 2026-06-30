import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luminary Studio — Award-Winning Design Agency",
  description:
    "We craft digital experiences that make brands unforgettable. UI/UX, Web Development, Branding, and Digital Marketing.",
  keywords: [
    "design agency",
    "UI/UX design",
    "web development",
    "branding",
    "Next.js",
  ],
  openGraph: {
    title: "Luminary Studio",
    description: "Award-Winning Design Agency",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable} dark`}>
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>

      </body>
    </html>
  );
}
