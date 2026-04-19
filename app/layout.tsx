import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title:
    "Redact AI — FERPA-Safe AI for Special Education Professionals | The Learning Index",
  description:
    "Redact AI strips student names, IDs, and sensitive details from evaluation drafts in seconds. Use AI tools like Claude and ChatGPT without FERPA risk. Try free for 7 days — no credit card required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
