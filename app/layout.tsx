import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Anton,
  Inter_Tight,
  IBM_Plex_Mono,
  Space_Grotesk,
  JetBrains_Mono,
  Inter,
  Instrument_Serif,
} from "next/font/google";
import { ThemeSwitcher } from "@/components/theme-switcher";
import "./globals.css";
import "./themes.css";

// Chat widget served by the chatbot-builder app (getwren-one.vercel.app).
// Bot ID from its dashboard; the widget stays off while this is empty.
const CHAT_WIDGET_BOT_ID = "cmxo82odm000008jzzaehyoc8";
const CHAT_WIDGET_ORIGIN = "https://getwren-one.vercel.app";
const CHAT_WIDGET_COLOR = "#161616";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Direction previews (app/themes.css). Not preloaded: only fetched when a theme uses them.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
});

// Applies a previewed direction before first paint: ?theme= wins, then the last pick.
const THEME_BOOT = `(function(){var d=document.documentElement;d.classList.add("js");try{var q=new URLSearchParams(location.search).get("theme");if(q)localStorage.setItem("theme",q);var t=q||localStorage.getItem("theme");if(t&&t!=="afterglow")d.dataset.theme=t}catch(e){}})()`;

export const metadata: Metadata = {
  title: "Kerlos G. — Senior Full-Stack Engineer · Next.js · SaaS · AI",
  description:
    "I build fast, scalable web apps — from FinTech APIs to AI-integrated SaaS platforms. Top Rated Plus on Upwork · 100% Job Success · 5.0★",
};

export const viewport: Viewport = {
  themeColor: "#8a8b8f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} ${plexMono.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JavaScript as running (for scroll reveals) and applies a previewed theme. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>
        {children}
        <ThemeSwitcher />
        {CHAT_WIDGET_BOT_ID && (
          <Script
            src={`${CHAT_WIDGET_ORIGIN}/widget/loader.js`}
            data-bot-id={CHAT_WIDGET_BOT_ID}
            data-color={CHAT_WIDGET_COLOR}
            data-title="Ask AI"
            data-subtitle="about Kerlos"
            data-placeholder="Ask AI about Kerlos…"
            data-welcome="Ask me anything about Kerlos — his skills, experience, availability, or rates."
            data-teaser="Curious about Kerlos? Ask his AI."
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
