import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EnquiryModalProvider } from "@/components/EnquiryModalContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  ScrollProgress,
  PageTransitionShell,
} from "@/components/EditorialPrimitives";
import { siteConfig } from "@/content/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tseagency.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TSE Agency – Business & Technology Consultancy & Solutions",
    template: "%s | TSE Agency – Business & Technology",
  },
  description: `${siteConfig.company.whatWeAre} ${siteConfig.company.positioning}`,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "TSE Agency – Business & Technology",
    title: "TSE Agency – Business & Technology Consultancy & Solutions",
    description: siteConfig.company.whatWeAre,
  },
  twitter: {
    card: "summary_large_image",
    title: "TSE Agency – Business & Technology",
    description: siteConfig.company.whatWeAre,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.company.fullName,
    description: siteConfig.company.whatWeAre,
    url: siteUrl,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phonePrimary,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: "IN",
    priceRange: "₹₹–₹₹₹",
  };

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Prevent flash of wrong theme before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('tse-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(s==='light'||s==='dark')?s:(d?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-cream text-ink font-sans">
        <ThemeProvider>
          <EnquiryModalProvider>
            <ScrollProgress />
            <Navbar />
            <main className="flex-1">
              <PageTransitionShell>{children}</PageTransitionShell>
            </main>
            <Footer />
          </EnquiryModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
