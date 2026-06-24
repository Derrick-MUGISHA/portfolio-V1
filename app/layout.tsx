import type { Metadata } from "next/types";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { ThemeProvider } from "@/app/(visitors)/components/theme-provider";
import { QueryProvider } from "@/app/(visitors)/components/query-provider";
import ResponsiveNavigation from "@/app/(visitors)/components/shared/responsive-navigation";
import LoadingScreen from "@/app/(visitors)/components/loading-screen";
import WhatsAppContact from "@/app/(visitors)/components/whatsapp-contact";
import "remixicon/fonts/remixicon.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });


export const metadata: Metadata = {
  title: "DERRICK MUGISHA - Software Developer",
  description:
    "Derrick Mugisha, a Software Developer specializing in creating exceptional digital experiences.",

  keywords:
    "Derrick-MUGISHA, DERRICK,derrick mugisha, mugisha, mugisha derrick, MUGISHA-DERRICK",

  metadataBase: new URL("https://derr1ck.vercel.app"),
  verification: {
    google: "dIz5T8N4WLx8VeWF01M2IA1-MU3QmOrj0WWqAX5hcXE",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "DERRICK MUGISHA - Software Developer",
    description:
      "Explore the portfolio of Derrick Mugisha – Developer, Designer, and Tech Visionary.",
    url: "https://derr1ck.vercel.app",
    siteName: "Derrick Mugisha Portfolio",
    images: [
      {
        url: "/images/188050182.png",
        width: 1200,
        height: 630,
        alt: "Derrick Mugisha Portfolio Preview",
      },
    ],

    locale: "Kigali, Rwanda",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DERRICK MUGISHA - Full Stack Software Developer",
    description:
      "Explore the portfolio of Derrick Mugisha – Developer, Designer, and Tech Visionary.",
    images: ["/icons/derrick-icon.png"],
    creator: "https://x.com/__derr1ck__?t=IwhvURRPQKJQTS4HEbCsHQ&s=09",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <meta
        name="google-site-verification"
        content="dIz5T8N4WLx8VeWF01M2IA1-MU3QmOrj0WWqAX5hcXE"
      />
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          themes={["light", "dark"]}
        >
          <QueryProvider>
            <LoadingScreen />
            <ResponsiveNavigation />
            {children}
            {/* <SpeedInsights /> */}
            <WhatsAppContact />
            {/* <ContentPress /> */}
          </QueryProvider>
        </ThemeProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0Z7K6WH4RH"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-0Z7K6WH4RH');
  `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0Z7K6WH4RH"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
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
