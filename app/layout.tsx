import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import DotGrid from "@/components/ui/DotGrid";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ptlkrish.vercel.app"),
  title: "Krish Patel | Full-Stack & Mobile Developer",
  description:
    "Portfolio of Krish Patel — Computer Engineering student specializing in React Native, MERN Stack, and IoT solutions. Based in Vadodara, Gujarat.",
  openGraph: {
    title: "Krish Patel | Full-Stack & Mobile Developer",
    description:
      "React Native, MERN Stack, IoT Developer based in Vadodara, Gujarat.",
    url: "https://ptlkrish.vercel.app",
    siteName: "Krish Patel Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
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
        <DotGrid />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
