import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import './globals.css';
import { LanguageProvider } from '../src/context/LanguageContext';
import LanguageSwitch from '../src/components/LanguageSwitch';

export const metadata: Metadata = {
  title: 'Quadrabang: Behind the Scenes',
  description: 'CentraleSupélec Social Deduction & Bluff Game',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
    lang="fr"
    className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-slate-950 text-white antialiased min-h-full flex flex-col">
        <LanguageProvider>
          {children}
          <LanguageSwitch variant="floating" />
        </LanguageProvider>
      </body>
    </html>
  );
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
