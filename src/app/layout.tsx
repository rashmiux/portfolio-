import type { Metadata } from "next";
import { Delicious_Handrawn, Fraunces, Inter } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import "./globals.css";

// Cooper Lt BT (licensed) for headings; Fraunces is the fallback while it loads.
const cooper = localFont({
  src: "../../public/fonts/CooperLtBT-Regular.woff2",
  variable: "--font-cooper",
  weight: "400",
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const handwritten = Delicious_Handrawn({
  variable: "--font-handwritten",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Vercel sets this on deploys; used to build absolute social-share URLs.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: `${site.name} — Product Designer`,
  description: site.tagline,
  openGraph: {
    title: `${site.name} — Product Designer`,
    description: site.tagline,
    images: ["/images/rashmi-devfest.jpg"],
    type: "website",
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
      className={`${cooper.variable} ${fraunces.variable} ${handwritten.variable} ${inter.variable}`}
    >
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
