import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Shorty - Lightning Fast URL Shortener | Open Source Link Shortening Service",
    template: "%s | Shorty - URL Shortener"
  },
  description: "Free, fast, and secure URL shortener powered by Cloudflare's global edge network. Create short links instantly with enterprise-grade performance and reliability. Open source project by killcod3.",
  keywords: [
    "URL shortener", 
    "link shortener", 
    "short URL", 
    "free URL shortener",
    "fast link shortening",
    "Cloudflare",
    "edge network",
    "open source",
    "secure links",
    "custom short links",
    "link management",
    "URL redirect"
  ],
  authors: [
    { 
      name: "Jawad Shafique", 
      url: "https://github.com/killcod3" 
    }
  ],
  creator: "Jawad Shafique",
  publisher: "Shorty",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://shorty.killcod3.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shorty.killcod3.com',
    title: 'Shorty - Lightning Fast URL Shortener',
    description: 'Free, fast, and secure URL shortener powered by Cloudflare\'s global edge network. Create short links instantly with enterprise-grade performance.',
    siteName: 'Shorty',
    images: [
      {
        url: '/og-image.png', // We'll need to add this
        width: 1200,
        height: 630,
        alt: 'Shorty - Lightning Fast URL Shortener',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shorty - Lightning Fast URL Shortener',
    description: 'Free, fast, and secure URL shortener powered by Cloudflare\'s global edge network.',
    images: ['/og-image.png'],
    creator: '@killcod3', // Add your Twitter handle if you have one
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add these when you set up Google Search Console and Bing Webmaster Tools
    // google: 'your-google-verification-code',
    // bing: 'your-bing-verification-code',
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Shorty',
    description: 'Free, fast, and secure URL shortener powered by Cloudflare\'s global edge network',
    url: 'https://shorty.killcod3.com',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Person',
      name: 'killcod3',
      url: 'https://github.com/killcod3',
    },
    sourceOrganization: {
      '@type': 'Organization',
      name: 'Shorty',
      url: 'https://shorty.killcod3.com',
    },
    codeRepository: 'https://github.com/killcod3/shorty',
    programmingLanguage: ['TypeScript', 'Go', 'JavaScript'],
    runtimePlatform: ['Cloudflare Workers', 'Vercel', 'Heroku'],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="canonical" href="https://shorty.killcod3.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
