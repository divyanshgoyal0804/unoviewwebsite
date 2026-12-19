import type { Metadata, Viewport } from "next";
import { archivo } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";
import { indexingAllowed } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  verification: indexingAllowed() ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  title: {
    default: `${site.defaultMeta.title} | ${site.name}`,
    template: "%s | UNOview",
  },
  description: site.defaultMeta.description,
};

export const viewport: Viewport = {
  themeColor: "#080D19",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
