import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://callkori.vercel.app"),
  title: "Meetora — HD Video Calls for Everyone",
  description: "Meetora is a free HD video calling app for Bangladesh: friend calls, invite links, screen share and in-call chat in Bangla and English. No downloads.",
  openGraph: { title: "Meetora — HD Video Calls for Everyone", description: "Free HD video calls, invite links and in-call chat — in Bangla and English.", url: "https://callkori.vercel.app", siteName: "Meetora", type: "website" },
  twitter: { card: "summary", title: "Meetora — HD Video Calls for Everyone", description: "Free HD video calls for everyone, in Bangla and English." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className="h-full">
      <body className="min-h-full flex flex-col antialiased transition-colors duration-200">
        <ThemeProvider><I18nProvider>{children}</I18nProvider></ThemeProvider>
      </body>
    </html>
  );
}
