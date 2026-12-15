import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { personal } from "@/data/personal";
import { CursorFx } from "@/components/ui/cursor-fx";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});
const bengali = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const siteTitle = `${personal.name.en} — Computer Science Graduate & Frontend Developer`;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your real domain when you deploy.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: siteTitle, template: `%s | ${personal.name.en}` },
  description: personal.intro.en,
  keywords: [
    "Md. Tashfiq Alam Taif",
    "Frontend Developer",
    "Computer Science",
    "Chattogram",
    "IT Support",
    "Graphic Design",
    "Competitive Programming",
  ],
  authors: [{ name: personal.name.en }],
  openGraph: {
    type: "website",
    title: siteTitle,
    description: personal.intro.en,
    siteName: personal.name.en,
    locale: "en_US",
    alternateLocale: ["bn_BD"],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: personal.intro.en },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060d15" },
    { media: "(prefers-color-scheme: light)", color: "#f2f6f7" },
  ],
};

// Runs before first paint so the saved theme/language never flashes.
const preferenceScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');d.dataset.theme=(t==='light'||t==='dark')?t:'dark';var l=localStorage.getItem('lang');if(l==='bn'||l==='en')d.lang=l;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${bengali.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>
        <div className="ambient" aria-hidden />
        <Providers>
          <CursorFx />
          {children}
        </Providers>
      </body>
    </html>
  );
}