import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fashion Boutique",
  description: "Elegant fashion boutique website",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Navbar appears on all pages */}
        <Navbar />

        {/* Page content */}
        <main className="flex-grow">{children}</main>

        {/* Optional footer */}
        <footer className="bg-gray-100 text-center py-6 text-gray-600">
          © {new Date().getFullYear()} ElegantFashion. All rights reserved.
        </footer>
      </body>
    </html>
  );
}