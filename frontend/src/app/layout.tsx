import type { Metadata } from 'next';
import '@/styles/globals.css';
import Layout from '@/components/layout/Layout';

export const metadata: Metadata = {
  metadataBase: new URL('https://heliolabs.com'),
  title: 'HelioLabs | Science • Sun • Skin - Premium Skincare',
  description: 'Premium skincare products for sun protection and skin health. Shop HelioLabs for sunscreen, moisturizer, face wash and more.',
  keywords: 'skincare, sunscreen, moisturizer, face wash, premium skincare, sun care',
  openGraph: {
    title: 'HelioLabs | Science • Sun • Skin',
    description: 'Premium skincare products for sun protection and skin health',
    url: 'https://heliolabs.com',
    siteName: 'HelioLabs',
    type: 'website',
    images: ['/heliolabs.png'],
  },
  icons: {
    icon: '/heliolabs.png',
    apple: '/heliolabs.png',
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
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://heliolabs.com" />
        <link rel="icon" href="/heliolabs.png" />
      </head>
      <body className="bg-white">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
