import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { BellRing } from "lucide-react";

import "./globals.css";
import { PrimaryNavigation } from "@/components/primary-navigation";
import { SearchAutocomplete } from "@/components/search-autocomplete";
import { ToastProvider } from "@/components/toast";
import { getSearchOptions } from "@/lib/gamepulse";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "https://gamepulse.example.com"),
  title: {
    default: "GamePulse",
    template: "%s — GamePulse",
  },
  description: "The pulse of the board game world — aggregated critic scores, community reviews, and taste-matched discovery.",
  applicationName: "GamePulse",
  keywords: ["board games", "review aggregator", "critic scores", "taste matching", "board game reviews"],
  authors: [{ name: "GamePulse Contributors" }],
  openGraph: {
    type: "website",
    siteName: "GamePulse",
    title: "GamePulse — The Pulse of the Board Game World",
    description: "Aggregated critic scores, community reviews, and personalized taste-matched discovery for board games.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GamePulse — Board Game Content Hub",
    description: "Critic consensus, community pulse, and personalized discovery.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const searchOptions = await getSearchOptions();

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-[radial-gradient(circle_at_top,_rgba(244,63,94,0.18),_transparent_40%),linear-gradient(180deg,#fff_0%,#f8fafc_45%,#f1f5f9_100%)] text-slate-900">
        <ToastProvider>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <div className="min-h-screen">
          <header className="sticky top-0 z-40 border-b border-white/20 bg-slate-950/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center justify-between gap-4">
                  <Link href="/" className="flex items-center gap-3 text-white">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-red-500 to-orange-400 text-lg font-semibold shadow-lg shadow-rose-500/30">GP</div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.34em] text-rose-300">GamePulse</p>
                      <p className="text-sm text-slate-300">The pulse of the board game world</p>
                    </div>
                  </Link>
                  <PrimaryNavigation />
                </div>
                <div className="flex items-center gap-3">
                  <SearchAutocomplete options={searchOptions} />
                  <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-300 xl:inline-flex">
                    <BellRing className="h-4 w-4 text-rose-300" aria-hidden="true" /> Weekly pulse
                  </span>
                </div>
              </div>
              <PrimaryNavigation mobile />
            </div>
          </header>
          {children}
          <footer className="border-t border-slate-200/70 bg-white/75 backdrop-blur" role="contentinfo">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <p>GamePulse MVP · Aggregated mock board game data powered by Next.js and SQLite.</p>
              <div className="flex gap-4">
                <Link href="/browse">Discover</Link>
                <Link href="/feed">Feed</Link>
                <Link href="/me">Your Critics</Link>
              </div>
            </div>
          </footer>
        </div>
        </ToastProvider>
      </body>
    </html>
  );
}
