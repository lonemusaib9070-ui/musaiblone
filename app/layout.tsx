import type { Metadata } from "next";
import { Fira_Code, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/tmk/SiteShell";

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700"],
});

const code = Fira_Code({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default:
      "Musaib Lone | Web Developer & Designer in Kashmir | Next.js, WordPress, SEO Expert",
    template: "%s | Musaib Lone",
  },
  description:
    "Musaib Lone is a professional web developer and designer based in Sopore, Kashmir. Building fast, secure, SEO-optimized websites with Next.js, WordPress & Laravel. 100+ projects. Hire now.",
  keywords: [
    "web developer in Kashmir",
    "web designer Sopore",
    "website design Baramulla",
    "SEO services Kashmir",
    "WordPress developer Kashmir",
    "Google Ads Kashmir",
    "Next.js developer Kashmir",
    "hire web developer Jammu Kashmir",
    "Musaib Lone",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Musaib Lone | Web Developer & Designer in Kashmir | Next.js, WordPress, SEO Expert",
    description:
      "Musaib Lone is a professional web developer and designer based in Sopore, Kashmir. Fast, secure, SEO-first websites for clients worldwide.",
    url: "/",
    siteName: "Musaib Lone",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
      className={[body.variable, display.variable, code.variable].join(" ")}
    >
      <body className="font-body antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
