import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "AI Dashboard", description: "Analytics dashboard with AI insights" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
