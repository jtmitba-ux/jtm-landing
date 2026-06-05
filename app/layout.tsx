import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jtm-technology.com"),
  title: "JTM — Intelligent Business Management | Latin America",
  description:
    "The intelligent business management system built for Latin America. Real-time dashboard, billing automation, and predictive analytics.",
  keywords: [
    "business analytics",
    "ERP Latin America",
    "sistema operativo empresarial",
    "JTM",
    "Peru",
    "gestión empresarial",
  ],
  openGraph: {
    title: "JTM — One Platform. Every Operation.",
    description:
      "The intelligent business management system built for Latin America.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
    locale: "es_PE",
  },
  twitter: {
    card: "summary_large_image",
    title: "JTM — One Platform. Every Operation.",
    description:
      "The intelligent business management system built for Latin America.",
    images: ["/og-image.jpg"],
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
