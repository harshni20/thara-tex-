import type { Metadata } from 'next';
import { Syne, Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'THARA TEX | Premium 100% Cotton T-Shirts',
  description:
    'Discover premium 200 GSM 100% pure cotton T-shirts from THARA TEX. Wholesale supply in assorted colours and sizes.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${cormorant.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-[#FAF7F2] font-sans text-[#17120E] antialiased overflow-x-hidden transition-colors duration-300 dark:bg-luxury-black dark:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
