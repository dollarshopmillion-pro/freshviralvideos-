import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fresh Viral Videos",
  description: "Age-restricted video website.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="6a9788e-site-verification"
          content="9479cd4381b0029ac40cad557f36c337"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
