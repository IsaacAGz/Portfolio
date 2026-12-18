import type { Metadata } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { BackgroundLayer } from "@/components/background-layer";
import { ChatWidget } from "@/components/chat-widget";
import { ChatUIProvider } from "@/components/chat-state";
import { CustomCursor } from "@/components/custom-cursor";
import { ExperienceName, HeroName } from "@/components/middle-name";
import { MotionProvider } from "@/components/motion-provider";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const displaySans = Bricolage_Grotesque({
  variable: "--font-display-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/* The share image and icons are files next to this one: opengraph-image.jpg, twitter-image.jpg, icon.png, apple-icon.png. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${displaySans.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <BackgroundLayer />
        <MotionProvider>
          <ChatUIProvider>
            <ScrollProgress />
            <CustomCursor />
            <SiteHeader />
            <HeroName />
            <ExperienceName />
            <main id="content">{children}</main>
            <Suspense fallback={null}>
              <ChatWidget />
            </Suspense>
          </ChatUIProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
