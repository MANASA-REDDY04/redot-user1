import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WhatsAppFAB, MobileStickyBar, BackToTop } from '@/components/FloatingActions';
import CookieBanner from '@/components/CookieBanner';
export const metadata: Metadata = {
  title: {
    default: 'RedDot Auto Care | Complete Care for Your Car — Blacktown, NSW',
    template: '%s | RedDot Auto Care',
  },
  description: 'Premium automotive workshop in Blacktown, NSW. Log book servicing, engine diagnostics, mechanical repairs, tyre supply & fitment, ceramic coating and detailing. Book online 24/7.',
  keywords: ['auto repair Blacktown', 'car service Western Sydney', 'log book service', 'ceramic coating', 'tyre fitting', 'engine diagnostics'],
  openGraph: {
    title: 'RedDot Auto Care — Complete Care for Your Car',
    description: 'Premium automotive workshop in Western Sydney.',
    type: 'website',
    locale: 'en_AU',
    siteName: 'RedDot Auto Care',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Anton&family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />

        {/* Global floating UI */}
        <WhatsAppFAB />
        <MobileStickyBar />
        <BackToTop />

        {/* Cookie Banner */}
        <CookieBanner />
      </body>
    </html>
  );
}

