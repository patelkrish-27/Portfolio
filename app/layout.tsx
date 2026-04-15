import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import DotGrid from "@/components/ui/DotGrid";
import GraffitiCursor from "@/components/ui/GraffitiCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const viewport: import("next").Viewport = {
  themeColor: "#1db954",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ptlkrish.vercel.app"),
  title: {
    template: "%s | Krish Patel Portfolio",
    default: "Krish Patel | Full-Stack & Mobile Developer",
  },
  description:
    "Portfolio of Krish Patel — Computer Engineering student specializing in React Native, MERN Stack, and IoT solutions. Based in Vadodara, Gujarat.",
  keywords: ["Krish Patel", "Full Stack Developer", "React Native", "MERN Stack", "IoT", "Portfolio", "Mobile App Developer"],
  openGraph: {
    title: "Krish Patel | Full-Stack & Mobile Developer",
    description: "React Native, MERN Stack, IoT Developer based in Vadodara, Gujarat.",
    url: "https://ptlkrish.vercel.app",
    siteName: "Krish Patel Portfolio",
    images: [
      { 
        url: "/og-image.png", 
        width: 1200, 
        height: 630,
        alt: "Krish Patel - Full-Stack & Mobile Developer" 
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krish Patel | Full-Stack & Mobile Developer",
    description: "React Native, MERN Stack, IoT Developer based in Vadodara, Gujarat.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    title: "Krish Portfolio",
    statusBarStyle: "default",
    capable: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} antialiased`}>
      <body
        className="min-h-screen flex flex-col bg-bg text-text-primary"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        suppressHydrationWarning
      >
        <noscript>
          <div className="bg-red-600 text-white p-4 text-center font-bold">
            JavaScript is disabled in your browser. Some interactive features of this portfolio may not work correctly. Please enable JavaScript for the complete experience.
          </div>
        </noscript>
        <GraffitiCursor />
        <DotGrid />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
