import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Switch Experiential Events — We Create Experiences People Never Forget",
  description:
    "Africa's premier experiential events agency. Corporate events, brand activations, exhibitions, conferences and experiential marketing across Kenya and East Africa.",
  keywords:
    "experiential events, corporate events, brand activations, Kenya, Nairobi, East Africa, conferences, exhibitions",
  openGraph: {
    title: "Switch Experiential Events",
    description: "We Create Experiences People Never Forget.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} scroll-smooth`}>
      <body className="font-[family-name:var(--font-manrope)] bg-[#0A0A0A] text-white overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
