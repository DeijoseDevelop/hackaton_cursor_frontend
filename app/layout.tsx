import type { Metadata, Viewport } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/components/AppContext';
import { BottomNav } from '@/components/BottomNav';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Cartagena Joven - Descubre tu oportunidad',
  description:
    'La plataforma que conecta a los jóvenes de Cartagena con empleos, formación, convocatorias y espacios de participación.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0A0A0F',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-base text-text-primary antialiased font-body">
        <AppProvider>
          <main className="pb-28 md:pb-8 md:pt-20">{children}</main>
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
