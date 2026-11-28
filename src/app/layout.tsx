import type { Metadata, Viewport } from 'next';
import './globals.css';
import StructuredData from '@/components/StructuredData';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#6eb6a6',
};

export const metadata: Metadata = {
  title: 'Echoes of Bathala - Vertical Multiplayer Stack',
  description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
  keywords: ['multiplayer', 'game development', 'C#', 'Unity', 'open-source', 'Philippines', 'game server', 'indie games', 'bare metal'],
  authors: [
    { name: 'Mark Joseph D. Amarille' },
    { name: 'Andrei Dimasaka' },
    { name: 'Ron Sherwin Bugarin' },
    { name: 'Matthew Molina' },
  ],
  creator: 'Echoes of Bathala Team',
  publisher: 'Echoes of Bathala',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
  metadataBase: new URL('https://project-echoes.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Echoes of Bathala - Vertical Multiplayer Stack',
    description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
    type: 'website',
    locale: 'en_US',
    url: 'https://project-echoes.vercel.app',
    siteName: 'Echoes of Bathala',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Echoes of Bathala - Vertical Multiplayer Stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Echoes of Bathala - Vertical Multiplayer Stack',
    description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
    images: ['/og-image.png'],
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <StructuredData />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <div id="main-content">
          {children}
        </div>
      </body>
    </html>
  );
}
