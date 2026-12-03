
import type { Metadata } from "next";
import { Suspense } from "react";
import Script from "next/script";
import {
  Bebas_Neue,
  DM_Sans,
  Geist,
  Geist_Mono,
  Inter,
} from "next/font/google";

import "./globals.css";

import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/footer/Footer";
import { Toaster } from "sonner";
import { QueryProvider } from "@/components/QueryProvider";
import Navbar from "@/components/Navbar/Navbar";

// Fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

// SEO Metadata
export const metadata: Metadata = {
  title: {
    default: "Fezex Studio | Game Development Software",
    template: "%s | Fezex Studio",
  },
  description:
    "Fezex Studio builds game kits, developer tools, and reusable software systems that help developers build better games.",
  applicationName: "Fezex Studio",
  manifest: "/manifest.json",

  openGraph: {
    title: "Fezex Studio | Game Development Software",
    description:
      "Game kits, developer tools, and reusable software systems built to simplify game development.",
    siteName: "Fezex Studio",
    images: [
      {
        url: "/fezex-social-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Fezex Studio - Game Development Software",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Fezex Studio | Game Development Software",
    description:
      "Game kits, developer tools, and reusable software systems for game developers.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        bebasNeue.variable,
        dmSans.variable,
        "font-sans"
      )}
    >


      <body className="flex min-h-full flex-col">
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>

            <main className="flex flex-1 flex-col">
              {children}
            </main>

            <Footer />

            <Toaster />
          </ThemeProvider>
        </QueryProvider>
        <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
