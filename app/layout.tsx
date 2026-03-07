import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlas IA | Desarrollo web, software e inteligencia artificial",
  description:
    "Atlas IA desarrolla páginas web premium, automatizaciones con IA y software personalizado para empresas y emprendedores.",
  applicationName: "Atlas IA",
  icons: {
    icon: "/branding/atlas-ia-icon.png",
    shortcut: "/branding/atlas-ia-icon.png",
    apple: "/branding/atlas-ia-icon.png",
  },
  keywords: [
    "Atlas IA",
    "desarrollo web",
    "inteligencia artificial",
    "software personalizado",
    "automatización",
    "SaaS",
  ],
  openGraph: {
    title: "Atlas IA",
    description:
      "Soluciones premium de desarrollo web, software e inteligencia artificial para empresas y emprendedores.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
