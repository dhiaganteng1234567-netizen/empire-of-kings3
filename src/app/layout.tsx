import type {
  Metadata,
  Viewport
} from "next";

import "./globals.css";

import ServiceWorkerRegister
  from "@/components/ServiceWorkerRegister";

export const metadata: Metadata = {
  title: {
    default: "EMPIRE OF KINGS",
    template: "%s | EMPIRE OF KINGS"
  },

  description:
    "Rewrite the Course of History. An offline-first historical grand strategy project.",

  applicationName: "EMPIRE OF KINGS",

  manifest: "/manifest.webmanifest",

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  },

  appleWebApp: {
    capable: true,
    title: "EMPIRE OF KINGS",
    statusBarStyle: "black-translucent"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101B2B"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ServiceWorkerRegister />

        {children}
      </body>
    </html>
  );
}
