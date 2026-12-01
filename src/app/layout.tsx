
import type { Metadata } from "next";
import type { ReactNode } from "react";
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
      <body>{children}</body>
    </html>
  );
}
