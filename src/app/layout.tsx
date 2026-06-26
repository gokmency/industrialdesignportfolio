import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-sans/latin-ext-400.css";
import "@fontsource/ibm-plex-sans/latin-ext-500.css";
import "@fontsource/ibm-plex-sans/latin-ext-600.css";
import "@fontsource/ibm-plex-sans/latin-ext-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burak Yüzgüç - Industrial Designer",
  description:
    "Industrial designer specializing in marine design, parametric modeling, advanced production processes, and 3D visualization.",
  metadataBase: new URL("https://burak-yuzguc.local"),
  openGraph: {
    title: "Burak Yüzgüç - Industrial Designer",
    description:
      "Marine design, product design, parametric modeling, advanced production processes, and 3D visualization.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ránova vessel render with Burak Yüzgüç portfolio title.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Burak Yüzgüç - Industrial Designer",
    description:
      "Marine design, product design, parametric modeling, advanced production processes, and 3D visualization.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
