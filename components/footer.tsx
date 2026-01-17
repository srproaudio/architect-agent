"use client";

import { motion } from "framer-motion";
import { Twitter, Github } from "lucide-react";
import { LogoIcon } from "./logo";

export function Footer() {
  return (
    <footer className="relative py-20 px-4 md:px-12 lg:px-16 border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <LogoIcon />
              <span className="text-xl font-bold text-white tracking-tight">Architect Agent</span>
            </div>
            <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
              The AI coding agent built for developers. Terminal-native, multi-model, 
              and designed to make you more productive.
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-gray-400" />
              </motion.a>
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-gray-400" />
              </motion.a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="space-y-4">
              <li>
                <a href="#providers" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block transform duration-200">
                  Providers
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-gray-500 text-sm">
              © 2025 Architect Agent.
            </p>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 text-sm font-medium border border-violet-500/20">
                v2.0.6
              </span>
            </div>
        </div>
      </div>
    </footer>
  );
}
