"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function PhotoSection() {
  return (
    <section className="relative py-24 px-4 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#050505] backdrop-blur-sm"
        >
          {/* Natural aspect ratio container */}
          <div className="w-full relative group">
            <Image
              src="/images/app-screenshot.png"
              alt="App Screenshot"
              width={3418}
              height={2150}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              priority
            />
            
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            
            {/* Border glow */}
            <div className="absolute inset-0 border border-white/5 rounded-2xl pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
