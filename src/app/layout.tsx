import type { Metadata } from 'next';
import { Montserrat, Poppins } from 'next/font/google';

import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { PopupProvider } from '@/components/popup/PopupProvider';
import Preloader from '@/components/preloader/Preloader';
import { SITE_URL } from '@/lib/seo';
import './globals.scss';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

// Footer column titles
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600'], variable: '--font-montserrat', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'CPA Stars Top Affiliate Network', template: '%s - cpa-stars.com' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable}`}>
      <body>
        <Preloader />
        <PopupProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </PopupProvider>
      </body>
    </html>
  );
}
