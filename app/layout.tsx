import type { Metadata } from "next";
import { Jost, Philosopher } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileCTA from "@/components/ui/MobileCTA";
import "./globals.css";


const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const philosopher = Philosopher({
  variable: "--font-philosopher",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cardinal BPS | Healthcare Revenue Cycle & M&A Operations",
  description: "Specialized business process solutions, RCM, and M&A operational support for home health, hospice, and home care agencies.",
  openGraph: {
    title: "Cardinal BPS | Healthcare Revenue Cycle & M&A Operations",
    description: "Specialized business process solutions, RCM, and M&A operational support for home health, hospice, and home care agencies.",
    url: "https://cardinalbps.com",
    siteName: "Cardinal BPS",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://cardinalbps.com/images/caridnal bps logo2.png",
        width: 1200,
        height: 630,
        alt: "Cardinal BPS - Healthcare Revenue Cycle & M&A Operations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cardinal BPS | Healthcare Revenue Cycle & M&A Operations",
    description: "Specialized business process solutions, RCM, and M&A operational support for home health, hospice, and home care agencies.",
    images: ["https://cardinalbps.com/images/caridnal bps logo2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${philosopher.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1B365D" />
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Navbar />
        <main id="main-content">
          {children}
        </main>
        <MobileCTA />
        <Footer />
        <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
