import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { dict } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Backdrop } from "@/components/Backdrop";
import { CursorRing } from "@/components/CursorRing";
import { LangProvider } from "@/components/LangProvider";
import { SkipLink } from "@/components/SkipLink";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const data = Geist_Mono({
  variable: "--font-data",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: dict.es.meta.title,
  description: dict.es.meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Miquel Navarrete",
    description:
      "Visión por computador, automatización con IA y aplicaciones a medida.",
    type: "website",
    locale: "es_ES",
    alternateLocale: ["en_GB", "ca_ES"],
    url: site.url,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceff4" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1d" },
  ],
};

// Aplica el tema guardado antes de pintar para evitar el parpadeo.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  url: site.url,
  email: site.email,
  jobTitle: "Computer Engineering student",
  alumniOf: "Universitat Politècnica de València",
  sameAs: [site.github, site.linkedin],
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${body.variable} ${data.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LangProvider>
          <SkipLink />
          <Backdrop />
          <CursorRing />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
