import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/latin-ext-400.css";
import "@fontsource/ibm-plex-mono/latin-ext-500.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RevealObserver } from "@/components/RevealObserver";

const description =
  "Industrial designer working across marine design, product design, parametric modeling, production and 3D visualization.";

export const metadata: Metadata = {
  metadataBase: new URL("https://burakyuzguc.vercel.app"),
  title: {
    default: "Burak Yüzgüç — Industrial Designer",
    template: "%s — Burak Yüzgüç",
  },
  description,
  openGraph: {
    title: "Burak Yüzgüç — Industrial Designer",
    description,
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ránova vessel render with Burak Yüzgüç portfolio title." }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Lets the hero hide its photo before hydration so the render effect can play without a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rm');",
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
