import type { Metadata } from "next";
import { Syne, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Holdco — Private market funds dashboard",
  description:
    "Compare publicly traded funds that hold private companies: RVI, RVII, DXYZ, VCX, ARKVX, NSLR, BOT, PWRL, IVAI — expense ratios, NAV, prices, sectors, and holdings.",
  applicationName: "Holdco",
  openGraph: {
    title: "Holdco — Private market funds dashboard",
    description:
      "Public wrappers for private companies. Compare listed funds, holdings, NAV, and live prices.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Holdco",
    description: "Public wrappers for private companies.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${sourceSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
