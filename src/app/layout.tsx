import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PropertyLearn - Master Property Investment",
  description: "Learn property investment through bite-sized courses designed for busy professionals. Get expert insights, track your progress, and build wealth through real estate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased min-h-screen bg-background`}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
