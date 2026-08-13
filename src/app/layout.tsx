import type { Metadata } from "next";
import { Geist } from "next/font/google";

import "./globals.css";


const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_MYDOMAIN;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl!),
  title: {
    default: "Yeabtsega — Web Developer",
    template: "%s | Yeabtsega",
  },
  description:
    "Portfolio of Yeabtsega, a web developer building modern, accessible, and high-performance web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

