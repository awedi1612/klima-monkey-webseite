import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { GameFloatButton } from "@/components/game/game-float-button";
import { CookieConsentProvider } from "@/components/cookie-consent";
import { StatistikZaehler } from "@/components/statistik-zaehler";
import { BetriebsferienBanner, Schneefall } from "@/components/winterzeit";
import { siteConfig, services } from "@/lib/site-config";

// Inter: ruhige, klare Grotesk im Stil von Apples SF Pro, für Fließtext und Überschriften
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} – ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Klimaanlage Heilbronn",
    "Klimatechnik Heilbronn",
    "Wärmepumpe Heilbronn",
    "Photovoltaik Heilbronn",
    "Stromspeicher Heilbronn",
    "Klima-Monkey",
  ],
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: siteConfig.name,
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/klimaanlage-hero.jpg",
        width: 1024,
        height: 788,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/klimaanlage-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.legal.phone,
  email: siteConfig.legal.email,
  image: `${siteConfig.url}/images/klimaanlage-hero.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.legal.street,
    postalCode: siteConfig.legal.zipCity.split(" ")[0],
    addressLocality: "Heilbronn",
    addressCountry: "DE",
  },
  areaServed: siteConfig.serviceArea.map((city) => ({
    "@type": "City",
    name: city,
  })),
  sameAs: [
    siteConfig.social.facebook,
    siteConfig.social.instagram,
    siteConfig.social.tiktok,
    siteConfig.social.youtube,
    siteConfig.social.google,
    siteConfig.social.elf1880,
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Leistungen",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: `${siteConfig.url}/leistungen/${service.slug}`,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning className={`${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col antialiased"
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <CookieConsentProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-brand-dark"
            >
              Zum Inhalt springen
            </a>
            <BetriebsferienBanner />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <aside aria-label="Schnellkontakt">
              <WhatsAppButton />
              <GameFloatButton />
            </aside>
            <StatistikZaehler />
            <Schneefall />
          </CookieConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
