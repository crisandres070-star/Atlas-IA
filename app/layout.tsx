import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atlas IA | Agencia de desarrollo web, software e IA en Chile",
    template: "%s | Atlas IA",
  },
  description:
    "Atlas IA es una agencia tech en Chile especializada en desarrollo web, software a medida y automatizaciones con inteligencia artificial.",
  applicationName: "Atlas IA",
  metadataBase: new URL("https://atlas-ia.vercel.app"),
  icons: {
    icon: "/branding/atlas-ia-icon.png",
    shortcut: "/branding/atlas-ia-icon.png",
    apple: "/branding/atlas-ia-icon.png",
  },
  keywords: [
    "desarrollo web Chile",
    "agencia IA Chile",
    "software a medida Chile",
    "automatizacion con IA Chile",
    "agencia desarrollo software Chile",
  ],
  openGraph: {
    title: "Atlas IA | Desarrollo web, software e IA",
    description:
      "Creamos páginas web profesionales, automatizaciones con IA y software a medida para empresas en Chile.",
    images: [
      {
        url: "/branding/atlas-ia-logo-horizontal.png",
        alt: "Atlas IA - Desarrollo web, software e IA",
      },
    ],
    locale: "es_CL",
    type: "website",
    url: "https://atlas-ia.vercel.app",
    siteName: "Atlas IA",
  },
  alternates: {
    canonical: "https://atlas-ia.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas IA | Desarrollo web, software e IA",
    description:
      "Creamos páginas web profesionales, automatizaciones con IA y software a medida para empresas en Chile.",
    images: ["/branding/atlas-ia-logo-horizontal.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Atlas IA",
  url: "https://atlas-ia.vercel.app",
  email: "contacto@atlasia.cl",
  telephone: "+56 9 5530 7960",
  areaServed: ["Chile", "Latinoamérica"],
  address: {
    "@type": "PostalAddress",
    addressCountry: "CL",
  },
  sameAs: [
    "https://www.linkedin.com",
    "https://www.instagram.com",
    "https://github.com",
  ],
  description:
    "Agencia chilena de desarrollo web, software a medida y automatización con inteligencia artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${syne.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
