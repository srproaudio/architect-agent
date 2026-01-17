"use client";

import { motion } from "framer-motion";
import { Lightbulb, Hammer, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModeCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  color: string;
  index: number;
}

function ModeCard({ title, description, icon, features, color, index }: ModeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={cn(
        "relative p-8 rounded-2xl glass-card flex flex-col h-full",
        "border border-white/5 hover:border-white/10 transition-colors"
      )}
    >
      {/* Icon */}
      <div className={cn(
        "mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl",
        color
      )}>
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      
      {/* Description */}
      <p className="text-gray-400 mb-8 text-lg leading-relaxed flex-grow">{description}</p>

      {/* Features list */}
      <ul className="space-y-3 mt-auto">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-3 text-gray-300">
            <div className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", color.replace("/20", ""))} />
            <span className="text-sm md:text-base">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

const modes = [
  {
    title: "Plan Mode",
    description: "Strategize before you build. Get the AI to think through the implementation without making any changes.",
    icon: <Lightbulb className="w-8 h-8 text-amber-400" />,
    features: [
      "Read-only exploration",
      "Detailed implementation plans",
      "Architecture discussions",
      "Review before executing",
    ],
    color: "bg-amber-500/20",
  },
  {
    title: "Build Mode",
    description: "Execute changes with confidence. The agent writes code, runs commands, and modifies files.",
    icon: <Hammer className="w-8 h-8 text-emerald-400" />,
    features: [
      "File modifications",
      "Shell command execution",
      "Automatic error recovery",
      "Progress tracking",
    ],
    color: "bg-emerald-500/20",
  },
  {
    title: "Undo / Redo",
    description: "Made a mistake? Roll back instantly. Every change is tracked and reversible.",
    icon: <RotateCcw className="w-8 h-8 text-blue-400" />,
    features: [
      "Instant rollbacks",
      "Change history",
      "Granular control",
      "Safe experimentation",
    ],
    color: "bg-blue-500/20",
  },
];

export function StickyScroll() {
  return (
    <section className="relative py-24 px-4 md:px-12 lg:px-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Work your way</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Switch between modes to control how the agent interacts with your code.
          </p>
        </motion.div>

        {/* Mode cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {modes.map((mode, index) => (
            <ModeCard key={mode.title} {...mode} index={index} />
          ))}
        </div>

        {/* Keyboard shortcut hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm md:text-base">
            Press <kbd className="px-2 py-1 rounded bg-gray-800 text-gray-300 font-mono text-xs md:text-sm mx-1 border border-gray-700">Tab</kbd> 
            to switch between Plan and Build modes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
