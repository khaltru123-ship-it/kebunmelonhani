import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import CmsBridge from '@/components/CmsBridge';
import './globals.css';
import './garden.css';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500'], style: ['normal', 'italic'], variable: '--serif' });
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--sans' });
const title = 'Kebun Melon Hani — Pilihan Melon Premium';
const description = 'Kenali koleksi melon Dalmantian, Sweet Lavender, dan Hokkaido Jepang dari Kebun Melon Hani. Lihat pilihan melon dan pesan langsung melalui WhatsApp.';

export const metadata: Metadata = { title, description, openGraph: { title, description, type: 'website', locale: 'id_ID' } };
export const viewport: Viewport = { themeColor: '#243B28', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CmsBridge />
        {children}
      </body>
    </html>
  );
}
