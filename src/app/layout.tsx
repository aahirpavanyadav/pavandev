import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pavandev.in"),
  title: "Aahir Pavan Yadav — pavandev.in",
  description:
    "Personal portfolio of Aahir Pavan Yadav — 1st Year Engineering Student, HWI Tech Lead, and React.js developer from Hyderabad, India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aahir Pavan Yadav — pavandev.in",
    description:
      "Personal portfolio of Aahir Pavan Yadav — 1st Year Engineering Student, HWI Tech Lead, and React.js developer from Hyderabad, India.",
    url: "https://www.pavandev.in",
    siteName: "pavandev.in",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aahir Pavan Yadav — pavandev.in",
    description:
      "Personal portfolio of Aahir Pavan Yadav — 1st Year Engineering Student, HWI Tech Lead, and React.js developer from Hyderabad, India.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0e" },
  ],
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('pavandev-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || ((!stored || stored === 'system') && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
