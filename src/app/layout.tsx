import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { StoreModalProvider } from "@/components/store-modal";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Lua Cheia Artigos Religiosos | Rio de Janeiro",
  description: siteConfig.description,
  keywords: [
    "artigos religiosos",
    "religiões de matrizes africanas",
    "Rio de Janeiro",
    "Lua Cheia",
    "artigos para orixás",
    "velas",
    "guias",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.name,
    title: "Lua Cheia Artigos Religiosos | Rio de Janeiro",
    description: siteConfig.description,
    images: [
      {
        url: "/assets/images/logo-2.png",
        width: 1254,
        height: 1254,
        alt: "Logotipo da Lua Cheia Artigos Religiosos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lua Cheia Artigos Religiosos | Rio de Janeiro",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#202040",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-navy-950 font-sans text-white antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-navy-900"
        >
          Pular para o conteúdo
        </a>
        <StoreModalProvider>
          <Header />
          {children}
          <Footer />
          <BackToTop />
        </StoreModalProvider>
      </body>
    </html>
  );
}
