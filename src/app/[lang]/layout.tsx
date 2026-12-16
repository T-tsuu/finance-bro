import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeScript } from "@/components/ThemeScript";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { AppHeader } from "@/components/AppHeader";
import { DictionaryProvider } from "@/lib/i18n/DictionaryProvider";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale, localeDir, locales } from "@/lib/i18n/types";
import { GlossaryWidget } from "@/features/glossary/components/GlossaryWidget";
import "./../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Finance Bro — Corporate finance toolkit",
  description:
    "Interactive finance calculators, trilingual lessons and a floating glossary for corporate finance students.",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = await getDictionary();

  return (
    <html
      lang={lang}
      dir={localeDir[lang]}
      className={`${inter.variable} ${jetbrains.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <DictionaryProvider dict={dict} locale={lang}>
          <PreferencesProvider>
            <AppHeader />
            <div className="flex-1">{children}</div>
            <GlossaryWidget />
            <SiteFooter />
          </PreferencesProvider>
        </DictionaryProvider>
      </body>
    </html>
  );
}

function SiteFooter() {
  return (
    <footer className="no-print border-t border-line py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <span>Finance Bro — corporate finance toolkit</span>
        <span>Built from CH01 &amp; CH02 course material</span>
      </div>
    </footer>
  );
}
