/**
 * =====================================================
 * ROOT LAYOUT — ESTRUTURA GERAL DO SITE
 * =====================================================
 *
 * Aqui ficam:
 *  - Fontes (Cormorant Garamond + Inter via next/font);
 *  - Metadata/SEO global (Open Graph, Twitter, robots);
 *  - Schema.org (LegalService);
 *  - Header, Footer e link "pular para conteúdo".
 */

import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { SITE } from '@/config/site';

/* ------------------------------------------------------------------ */
/* Fontes                                                              */
/* ------------------------------------------------------------------ */

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

/** Serifada elegante de alto contraste (logotipo e títulos). */
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

/* ------------------------------------------------------------------ */
/* SEO — Metadata global (Next.js App Router)                          */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: 'Souza & Campos | Advocacia e Consultoria Jurídica',
    template: '%s | Souza & Campos',
  },

  description: SITE.description,

  applicationName: SITE.name,

  authors: [{ name: SITE.name }],

  keywords: [
    'advocacia',
    'advogado',
    'escritório de advocacia',
    'consultoria jurídica',
    'direito civil',
    'direito do trabalho',
    'direito de família',
    'direito do consumidor',
    'contratos',
    'São Paulo',
  ],

  /** Open Graph (compartilhamento em redes sociais). */
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE.url,
    siteName: SITE.name,
    title: 'Souza & Campos | Advocacia e Consultoria Jurídica',
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 1500,
        alt: 'Souza & Campos — Advocacia e Consultoria Jurídica',
      },
    ],
  },

  /** Twitter Card. */
  twitter: {
    card: 'summary_large_image',
    title: 'Souza & Campos | Advocacia e Consultoria Jurídica',
    description: SITE.description,
    images: [SITE.ogImage],
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: SITE.url,
  },

  category: 'law',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

/* ------------------------------------------------------------------ */
/* Schema.org — LegalService (dados estruturados)                      */
/* ------------------------------------------------------------------ */

const legalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phones[0].tel,
  foundingDate: String(SITE.foundingYear),
  areaServed: 'BR',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
};

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }}
        />
      </head>
      <body className="font-sans">
        {/** Acessibilidade: pular para o conteúdo principal. */}
        <a
          href="#conteudo"
          className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-full focus:bg-gold focus:px-6 focus:py-3 focus:text-sm focus:font-semibold focus:text-black"
        >
          Pular para o conteúdo
        </a>

        <Header />

        <main id="conteudo">{children}</main>

        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}