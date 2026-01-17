"use client";

import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <Hero />
    </main>
  );
}
