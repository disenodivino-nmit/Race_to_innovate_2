import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Race to Innovate 2.0 — Design. Brand. Present.',
  description: 'Race to Innovate 2.0 is a hands-on brandkit design competition organized by Diseño Divino — UI/UX Design Club, NMIT Bengaluru.',
  icons: {
    icon: '/Di-Rounded.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("antialiased")}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
