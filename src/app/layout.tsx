import type { Metadata, Viewport } from "next";
import { DM_Sans, Fredoka, Lexend } from "next/font/google";
import { appConfig } from "@/config/app";
import "./globals.css";

// Fredoka: logo, headings and buttons. DM Sans: body text.
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600", "700"] });
const dmSans = DM_Sans({ variable: "--font-dmsans", subsets: ["latin"] });
// Dyslexia-friendly reading option (switched on per device in Settings).
const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"] });

export const metadata: Metadata = {
  title: appConfig.name,
  description: appConfig.tagline,
  applicationName: appConfig.name,
  appleWebApp: { capable: true, title: appConfig.name, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff4e6",
};

// Runs before the first paint, so the chosen reading font never "flashes".
const applyReadingFont = `try{if(localStorage.getItem("cc_font")==="lexend")document.documentElement.dataset.font="lexend"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-SG"
      className={`${fredoka.variable} ${dmSans.variable} ${lexend.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyReadingFont }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
