import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CursorFollower } from "@/components/cursor-follower";
import { CustomLenis } from "@/components/custom-lenis";
import { Toaster } from "@/components/ui/sonner";
import { CurveLoader } from "@/components/curve-loader";
import { PORTFOLIO_DATA, SITE_URL } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;
const BING_VERIFICATION = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#0b1120",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PORTFOLIO_DATA.name} | Full-Stack Developer & Computer Science Student`,
    template: `%s | ${PORTFOLIO_DATA.name}`,
  },
  description:
    "Portfolio of Viraj Jain, a Computer Science Engineering student and Full-Stack Developer in Karnataka, India building scalable web and ML apps with Python, Java, React, Next.js, and FastAPI.",
  applicationName: `${PORTFOLIO_DATA.name} Portfolio`,
  keywords: [
    "Viraj Jain",
    "Viraj Jain Portfolio",
    "Viraj Jain Developer",
    "Full-Stack Developer Karnataka",
    "Computer Science Engineering Student India",
    "Python Developer",
    "Java Developer",
    "React Next.js Developer",
    "FastAPI Developer",
    "Alva's Institute of Engineering and Technology",
  ],
  authors: [{ name: PORTFOLIO_DATA.name, url: SITE_URL }],
  creator: PORTFOLIO_DATA.name,
  publisher: PORTFOLIO_DATA.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${PORTFOLIO_DATA.name} | Full-Stack Developer & Computer Science Student`,
    description:
      "Building data-driven, scalable applications with Python, Java, React, Next.js, FastAPI, and applied machine learning.",
    url: SITE_URL,
    siteName: `${PORTFOLIO_DATA.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO_DATA.name} | Full-Stack Developer & Computer Science Student`,
    description:
      "Computer Science Engineering student & Full-Stack Developer building scalable applications with Python, Java, React, Next.js, and FastAPI.",
  },
  verification: {
    google: "WsyCp8HLphRFGiA_jc0j-Ofki8B3t1srYfa1eneVM70",
    ...(BING_VERIFICATION ? { other: { "msvalidate.01": BING_VERIFICATION } } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <CustomLenis>
            <CurveLoader />
            <CursorFollower />
            {children}
            <Toaster />
          </CustomLenis>
        </ThemeProvider>
      </body>
    </html>
  );
}
