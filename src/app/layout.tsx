import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Lee | Computer Science Student & Aspiring Software Engineer",
  description:
    "Portfolio of Alex Lee — Computer Science student at UC San Diego building AI, computer vision, and full-stack software solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F9FBFE] font-sans text-[#131D30] antialiased selection:bg-[#1D76D2]/15 selection:text-[#123A73]">
        {children}
      </body>
    </html>
  );
}
