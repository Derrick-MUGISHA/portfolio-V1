import { site } from '@/lib/seo';
import type { Metadata, Viewport } from 'next/types';
import { Caveat, Inter, Syne } from 'next/font/google';
import '@/app/globals.css';
import { ThemeProvider } from '@/app/(visitors)/components/theme-provider';
import { QueryProvider } from '@/app/(visitors)/components/query-provider';
import SiteHeader from '@/app/(visitors)/components/shared/site-header';
import LoadingScreen from '@/app/(visitors)/components/loading-screen';
import SmoothScroll from '@/app/(visitors)/components/art/SmoothScroll';
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

// Second voice for sentences, project titles and captions.
const syne = Syne({ subsets: ['latin'], display: 'swap', variable: '--font-art', weight: ['500', '600', '700', '800'] });
// Handwriting for the doodled annotations.
const caveat = Caveat({ subsets: ['latin'], display: 'swap', variable: '--font-hand', weight: ['500', '700'] });


export const metadata: Metadata = {
  metadataBase: site,
  title: 'Derrick Mugisha',
  verification: {
    google: 'dIz5T8N4WLx8VeWF01M2IA1-MU3QmOrj0WWqAX5hcXE',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/logo-icon.png',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f4f6' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c12' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.className} ${syne.variable} ${caveat.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          themes={['dark']}
        >
          <QueryProvider>
            <SmoothScroll />
            <LoadingScreen />
            <SiteHeader />
            {children}
          </QueryProvider>
        </ThemeProvider>

        {/* Google Analytics - single instance */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0Z7K6WH4RH"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0Z7K6WH4RH');
          `}
        </Script>
      </body>
    </html>
  );
}
