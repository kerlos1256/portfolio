import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Chat widget served by the chatbot-builder app (getwren-one.vercel.app).
// Bot ID from its dashboard; the widget stays off while this is empty.
const CHAT_WIDGET_BOT_ID = "cmxo82odm000008jzzaehyoc8";
const CHAT_WIDGET_ORIGIN = "https://getwren-one.vercel.app";
const CHAT_WIDGET_COLOR = "#161616";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Marks JavaScript as running before first paint, so scroll reveals can start hidden.
const JS_FLAG = `document.documentElement.classList.add("js")`;

export const metadata: Metadata = {
  title: "Kerlos G. — Senior Full-Stack Engineer · Next.js · SaaS · AI",
  description:
    "I build fast, scalable web apps — from FinTech APIs to AI-integrated SaaS platforms. Top Rated Plus on Upwork · 100% Job Success · 5.0★",
};

export const viewport: Viewport = {
  themeColor: "#030303",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        {children}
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
