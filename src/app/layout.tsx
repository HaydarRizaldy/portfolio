import type { Metadata, Viewport } from "next";
import { Fira_Code, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MotionEffects } from "@/components/motion-effects";
import { ScrollProgress } from "@/components/scroll-progress";
import { siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { siteStructuredData } from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// Mono face for the hero typewriter — same family as the GitHub profile banner.
const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

/*
 * Runs before first paint: data-theme comes from localStorage when the user
 * has an explicit choice, otherwise from the OS preference. The media-query
 * listener keeps the site in sync with OS changes when no choice is saved.
 */
const themeScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);var c=localStorage.getItem("accent-colors");if(c){try{var o=JSON.parse(c);d.style.setProperty("--accent-light",o.light);d.style.setProperty("--accent-dark",o.dark);d.style.setProperty("--accent-soft-light",o.softLight);d.style.setProperty("--accent-soft-dark",o.softDark)}catch(x){}}var m=window.matchMedia("(prefers-color-scheme: dark)");m.addEventListener("change",function(e){try{if(!localStorage.getItem("theme")){d.setAttribute("data-theme",e.matches?"dark":"light")}}catch(x){}})}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Haydar Rizaldy — Data & Technology Professional",
  description:
    "Portfolio of Haydar Rizaldy: experience and selected work across data analytics, data engineering, automation, and applied technology.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Haydar Rizaldy",
    title: "Haydar Rizaldy — Data & Technology Professional",
    description:
      "Experience and selected work across data analytics, data engineering, automation, and applied technology.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haydar Rizaldy — Data & Technology Professional",
    description:
      "Experience and selected work across data analytics, data engineering, automation, and applied technology.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1215" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-ink font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={siteStructuredData} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-background"
        >
          Skip to content
        </a>
        <SiteHeader />
        <ScrollProgress />
        {children}
        <SiteFooter />
        <MotionEffects />
      </body>
    </html>
  );
}
