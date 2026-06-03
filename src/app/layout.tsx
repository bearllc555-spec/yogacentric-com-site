import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { templateModule } from "@/templates/yogacentric";
import { ThemeStyle } from "@/lib/theme-style";
import { YogaCentricHeader } from "@/templates/yogacentric/blocks/floating-header";
import { YogaCentricMain } from "@/templates/yogacentric/blocks/main-shell";
import { YogaCentricFooter } from "@/templates/yogacentric/blocks/footer";
import { MapBlock } from "@/templates/yogacentric/blocks/map";
import { VersionLabel } from "@/templates/yogacentric/blocks/version-label";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const { theme } = templateModule;

export const metadata: Metadata = {
  title: {
    default: `${theme.meta.name} | ${theme.meta.industry}`,
    template: `%s | ${theme.meta.name}`,
  },
  description: theme.meta.tagline,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://yogadesign.pages.dev",
  ),
  openGraph: {
    title: theme.meta.name,
    description: theme.meta.tagline,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <div
          data-template={theme.meta.slug}
          style={{
            background: "var(--tpl-bg)",
            color: "var(--tpl-ink)",
            fontFamily: "var(--tpl-font-body)",
            fontWeight: theme.type.bodyWeight,
          }}
        >
          <ThemeStyle theme={theme} />
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <VersionLabel />
          <YogaCentricHeader />
          <YogaCentricMain>{children}</YogaCentricMain>
          <MapBlock />
          <YogaCentricFooter />
        </div>
      </body>
    </html>
  );
}
