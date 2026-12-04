import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Roboto, Ropa_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

const ropaSans = Ropa_Sans({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-ropa-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090D",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.brand.fullName }],
  creator: siteConfig.brand.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: siteConfig.brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${ropaSans.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#08090D] text-white selection:bg-[#3B82F6]/35 selection:text-white">
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
