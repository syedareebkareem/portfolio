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
  title: "Syed Areeb Kareem | BSIT Student & AI / Software Developer",
  description:
    "Portfolio of Syed Areeb Kareem — BSIT (7A) student at Bahria University (3.55 CGPA), working on DeepFake Detection FYP, Girah, and full-stack web solutions.",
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
