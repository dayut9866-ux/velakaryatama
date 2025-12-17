import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CV VELA KARYATAMA MANDIRI - Supplier Material Konstruksi Terpercaya di Banjarmasin",
  description: "CV VELA KARYATAMA MANDIRI adalah supplier terpercaya untuk bahan dan barang konstruksi di Banjarmasin. Menyediakan material struktur, finishing, dan penunjang dengan kualitas terbaik dan harga kompetitif.",
  keywords: ["VELA KARYATAMA MANDIRI", "material konstruksi", "supplier bangunan", "Banjarmasin", "Kalimantan Selatan", "besi beton", "semen", "batu", "pasir", "bahan bangunan", "konstruksi"],
  authors: [{ name: "CV VELA KARYATAMA MANDIRI" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "CV VELA KARYATAMA MANDIRI - Supplier Material Konstruksi Terpercaya",
    description: "Solusi lengkap untuk kebutuhan material konstruksi Anda di Banjarmasin. Kualitas terjamin, harga bersaing.",
    url: "https://velakaryatama.com",
    siteName: "VELA KARYATAMA MANDIRI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV VELA KARYATAMA MANDIRI - Supplier Material Konstruksi",
    description: "Supplier terpercaya material konstruksi di Banjarmasin dengan kualitas terbaik dan harga kompetitif.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
         <meta name="facebook-domain-verification" content="bb3oe3y83hksupvff3bjtw9lwkh21n" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
