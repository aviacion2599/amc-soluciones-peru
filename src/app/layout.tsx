import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ReadingProgress } from "@/components/shared/ReadingProgress";
import { SiteShell } from "@/components/layout/SiteShell";
import { Preloader } from "@/components/layout/Preloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amcsolucionesperu.com"),
  title: {
    default: "Contadoras de Billetes y Monedas | AMC Soluciones Perú",
    template: "%s | AMC Soluciones Perú",
  },
  description:
  "Venta de contadoras y clasificadoras profesionales de billetes y monedas. Garantía de 18 meses, servicio técnico especializado y cobertura nacional.",
  keywords: [
    "precisión",
    "seguridad",
    "control",
    "confianza",
    "respaldo técnico",
    "contadoras de billetes",
    "contadoras de monedas",
    "clasificadoras de billetes",
    "detectores de billetes falsos",
    "servicio técnico GLORY",
    "calibración contadoras",
    "mantenimiento contadoras Perú",
    "AMC Soluciones Perú",
    "venta contadoras billetes Perú",
    "reparación contadoras GLORY",
  ],
  authors: [{ name: "AMC Soluciones Perú" }],
  creator: "AMC Soluciones Perú",
  publisher: "AMC Soluciones Perú",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://amcsolucionesperu.com",
  },
  openGraph: {
    title: "AMC Soluciones Perú | Contadoras de Billetes y Servicio Técnico",
    description:
      "Soluciones profesionales para manejo de efectivo — Contadoras de billetes y monedas con detección avanzada, venta y servicio técnico en Perú.",
    url: "https://amcsolucionesperu.com",
    siteName: "AMC Soluciones Perú",
    locale: "es_PE",
    type: "website",
    images: [
  {
    url: "/amc-9100.webp",
    alt: "Contadora profesional AMC-9100",
  },
],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contadoras de Billetes y Monedas | AMC Soluciones Perú",
    description:
      "Soluciones profesionales para manejo de efectivo — Contadoras de billetes y monedas con detección avanzada, venta y servicio técnico en Perú.",
 images: ["/amc-9100.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon-192x192.webp", sizes: "192x192", type: "image/webp" },
      { url: "/favicon-16x16.webp", sizes: "16x16", type: "image/webp" },
    ],
    apple: "/apple-touch-icon.webp",
  },
};

import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled } = await draftMode();

  return (
    <html lang="es-PE" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground font-sans overflow-x-hidden`}
 >
      <Script
 src="https://www.googletagmanager.com/gtag/js?id=AW-18408509397"
strategy="afterInteractive"
/>
<Script id="google-ads-tag" strategy="afterInteractive">
  {`
 window.dataLayer = window.dataLayer || [];
 function gtag(){dataLayer.push(arguments);}
   gtag('js', new Date());
   gtag('config', 'AW-18408509397');
  `}
</Script>
        <Preloader />
        <ReadingProgress />
        <SiteShell>{children}</SiteShell>
        <Toaster />
        {isEnabled && <VisualEditing />}
      </body>
    </html>
  );
}
