import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Architect Agent - AI Coding Agent for Developers",
  description: "The AI coding agent built for developers. Supports 75+ LLM providers, native TUI, multi-session, and more. Download for macOS and Windows.",
  keywords: ["AI", "coding", "agent", "developer", "LLM", "Claude", "GPT", "terminal"],
  openGraph: {
    title: "Architect Agent",
    description: "The AI coding agent built for developers",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
