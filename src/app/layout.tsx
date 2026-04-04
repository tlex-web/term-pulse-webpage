import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL("https://term-pulse.web.app"),
  title: "TermPulse \u2014 Learn to Estimate Time Accurately",
  description:
    "A weekly planner that teaches university students to estimate time accurately. Track how long tasks actually take, see where your estimates were off, and improve week by week.",
  openGraph: {
    title: "TermPulse \u2014 Learn to Estimate Time Accurately",
    description:
      "Track how long tasks actually take. See where your estimates were off. Improve week by week.",
    siteName: "TermPulse",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TermPulse \u2014 Learn to Estimate Time Accurately",
    description:
      "A weekly planner that teaches students to estimate time accurately.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
