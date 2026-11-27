import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Echoes of Bathala - Vertical Multiplayer Stack',
  description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
  keywords: ['multiplayer', 'game development', 'C#', 'Unity', 'open-source', 'Philippines'],
  icons: {
    icon: '/favicon.svg',
  },
  metadataBase: new URL('https://project-echoes.vercel.app'),
  openGraph: {
    title: 'Echoes of Bathala - Vertical Multiplayer Stack',
    description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
    type: 'website',
    locale: 'en_US',
    siteName: 'Echoes of Bathala',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Echoes of Bathala - Vertical Multiplayer Stack',
    description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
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
      </head>
      <body>{children}</body>
    </html>
  );
}
