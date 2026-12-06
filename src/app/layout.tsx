
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "XXX Viral Videos 2027 | Streaming",
  description: "Discover and browse videos on XXX Viral Videos 2027.",
  verification: {
    other: {
      "6a97888e-site-verification":
        "9479cd4381b0029ac40cad557f36c337",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-R11YZP9QHS"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-R11YZP9QHS');
          `}
        </Script>
      </body>
    </html>
  );
}
