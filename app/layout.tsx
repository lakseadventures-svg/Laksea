import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { ViewTransition } from "react";
import { JsonLd } from "@/components/ui/json-ld";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { DepthGaugeLoader } from "@/components/motion/depth-gauge-loader";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Scuba Diving in Lakshadweep`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#061b31",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${bricolage.variable} antialiased`}>
      <GoogleTagManager gtmId={site.gtmId} />
      {/* Browser extensions (e.g. ColorZilla) inject attributes on <body>; don't flag those as hydration errors. */}
      <body className="flex min-h-svh flex-col" suppressHydrationWarning>
        <Header />
        <main id="main" className="flex-1">
          <ViewTransition default="page">{children}</ViewTransition>
        </main>
        <Footer />
        <FloatingContact />
        <DepthGaugeLoader />
        <SmoothScroll />
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
