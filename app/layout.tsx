import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  icons: { icon: "/favicon.png" },
  title: "lameOS | lame.rip",
  description: "lameOS desktop demo for lame.rip"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
