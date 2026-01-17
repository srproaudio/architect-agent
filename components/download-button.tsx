"use client";

import { motion } from "framer-motion";
import { Apple, Monitor, Download } from "lucide-react";
import { cn } from "@/lib/utils";

type Platform = "macos-arm" | "macos-intel" | "windows";

interface DownloadButtonProps {
  platform: Platform;
  className?: string;
}

const platformConfig = {
  "macos-arm": {
    icon: Apple,
    label: "macOS",
    sublabel: "Apple Silicon",
    description: "M1, M2, M3 Macs",
    href: "https://github.com/srproaudio/open-code-ark/actions/runs/21095598993/artifacts/5164219289",
  },
  "macos-intel": {
    icon: Apple,
    label: "macOS",
    sublabel: "Intel",
    description: "Intel-based Macs",
    href: "https://github.com/srproaudio/open-code-ark/actions/runs/21095598993/artifacts/5164223556",
  },
  windows: {
    icon: Monitor,
    label: "Windows",
    sublabel: "x64",
    description: ".exe / .msi installer",
    href: "https://github.com/srproaudio/open-code-ark/actions/runs/21095404415/artifacts/5164202889",
  },
};

export function DownloadButton({ platform, className }: DownloadButtonProps) {
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <motion.a
      href={config.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center gap-4 px-6 py-4 rounded-xl",
        "bg-gradient-to-br from-violet-600/20 to-purple-600/10",
        "border border-violet-500/20 hover:border-violet-500/40",
        "transition-all duration-300 hover-glow",
        "cursor-pointer",
        className
      )}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-violet-500/20">
        <Icon className="w-6 h-6 text-violet-400" />
      </div>
      
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white">{config.label}</span>
          <span className="text-sm text-violet-300">{config.sublabel}</span>
        </div>
        <p className="text-sm text-gray-400">{config.description}</p>
      </div>

      <Download className="w-5 h-5 text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/0 via-violet-600/5 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.a>
  );
}

export function DownloadButtons() {
  return (
    <motion.div
      className="flex flex-col sm:flex-row gap-4 w-full max-w-3xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
    >
      <DownloadButton platform="macos-arm" className="flex-1" />
      <DownloadButton platform="macos-intel" className="flex-1" />
      <DownloadButton platform="windows" className="flex-1" />
    </motion.div>
  );
}
