import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const viewport: Viewport = {
  themeColor: "#0a1128",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://exoduzcivil.com'),
  title: {
    default: "EXODUZ CIVIL CONSTRUCTION | Luxury Homes Nigeria",
    template: "%s | EXODUZ CIVIL CONSTRUCTION"
  },
  description: "Premium luxury residential and commercial construction in Lagos, Nigeria. 50+ projects delivered. From foundation to finishing.",
  keywords: ["luxury home builder Lagos", "construction company Nigeria", "premium construction", "Wonder Court", "real estate Lagos"],
  authors: [{ name: "EXODUZ CIVIL CONSTRUCTION NG.LTD." }],
  creator: "EXODUZ CIVIL CONSTRUCTION NG.LTD.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://exoduzcivil.com",
    siteName: "EXODUZ CIVIL CONSTRUCTION",
    title: "EXODUZ CIVIL CONSTRUCTION | Luxury Homes Nigeria",
    description: "Premium luxury residential and commercial construction in Lagos, Nigeria. 50+ projects delivered.",
    images: [{ url: "/images/logo.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EXODUZ CIVIL CONSTRUCTION | Luxury Homes Nigeria",
    description: "Premium luxury residential and commercial construction in Lagos, Nigeria.",
    images: ["/images/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/images/logo.jpg' },
    ],
    shortcut: '/images/logo.jpg',
    apple: [
      { url: '/images/logo.jpg' },
    ],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-sans">
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:px-6 focus:py-3 focus:rounded-lg focus:font-bold"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
