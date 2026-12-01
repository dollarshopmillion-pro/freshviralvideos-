import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "xxxviralvideos2027 | Streaming UI Prototype",
  description: "A streaming website.",
  verification: {
     other: {
       "6a97888e-site-verification": 
   "9479cd4381b0029ac40cad557f36c337",
  },
},
    },
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
