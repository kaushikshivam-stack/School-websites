import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EduNova International School | Inspiring Excellence. Shaping Tomorrow.",
    template: "%s | EduNova International School",
  },
  description:
    "EduNova International School is a premier educational institution committed to academic excellence, character building, and holistic student development.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="font-manrope antialiased bg-white text-charcoal overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
