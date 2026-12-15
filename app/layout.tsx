import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

// Chat widget served by the chatbot-builder app (getwren-one.vercel.app).
// Bot ID from its dashboard; the widget stays off while this is empty.
const CHAT_WIDGET_BOT_ID = "cmxo82odm000008jzzaehyoc8";
const CHAT_WIDGET_ORIGIN = "https://getwren-one.vercel.app";
const CHAT_WIDGET_COLOR = "#6B7C5C";

const syne = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kerlos G. — Senior Full Stack Architect · Next.js · SaaS · AI",
  description:
    "I build high-performance, scalable applications — from FinTech APIs to AI-integrated SaaS platforms. Top Rated Plus on Upwork · 100% Job Success · 5.0★",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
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
