import { Inter } from "next/font/google";

import type { Metadata } from "next";

import Providers from "@/components/providers/ReactQueryProvider";
import { templateConfig } from "@/lib/config/template.config";
import "./globals.css";
import "@/public/icons.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: templateConfig.appName,
  description: templateConfig.appDescription,
  icons: {
    icon: templateConfig.logos.tabIcon,
    shortcut: templateConfig.logos.tabIcon,
    apple: templateConfig.logos.tabIcon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
