"use client";

import { motion } from "framer-motion";
import { DownloadButtons } from "./download-button";
import { StarBackground } from "./star-background";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-12 lg:px-16 py-20 overflow-hidden">
      {/* Background with space theme */}
      <StarBackground />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
        {/* Title - Primary hero element */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
        >
          <span className="gradient-text">Architect Agent</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed font-medium"
        >
          The AI Coding Agent Built for Developers
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed"
        >
          Terminal-native, multi-model, and blazingly fast. 
          Code with Claude, GPT, Gemini, and 75+ more providers.
        </motion.p>

        {/* Download buttons */}
        <DownloadButtons />
      </div>
    </section>
  );
}
