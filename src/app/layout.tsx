import type { Metadata, Viewport } from "next";
import { Lexend, Nunito } from "next/font/google";
import { appConfig } from "@/config/app";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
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
  themeColor: "#fff8f0",
};

// Runs before the first paint, so the chosen reading font never "flashes".
const applyReadingFont = `try{if(localStorage.getItem("cc_font")==="lexend")document.documentElement.dataset.font="lexend"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-SG" className={`${nunito.variable} ${lexend.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyReadingFont }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
