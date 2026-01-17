"use client";

import { motion } from "framer-motion";
import { 
  Brain, 
  Terminal, 
  Layers, 
  Share2, 
  Code2, 
  Wrench,
  Zap,
  Globe,
  Lock
} from "lucide-react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  gradient?: string;
  index: number;
}

function BentoCard({ title, description, icon, className, gradient, index }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className={cn(
        "group relative p-8 rounded-2xl glass-card hover-glow overflow-hidden flex flex-col h-full",
        "transition-all duration-300",
        className
      )}
    >
      {/* Gradient background */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        gradient || "bg-gradient-to-br from-violet-600/10 to-transparent"
      )} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col flex-grow">
        <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{title}</h3>
        <p className="text-gray-400 leading-relaxed text-base">{description}</p>
      </div>

      {/* Decorative corner */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/10 transition-colors" />
    </motion.div>
  );
}

const features = [
  {
    title: "75+ LLM Providers",
    description: "Use Claude, GPT, Gemini, DeepSeek, Groq, and dozens more. Run local models with Ollama or LM Studio.",
    icon: <Brain className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-violet-600/20 via-purple-600/10 to-transparent",
  },
  {
    title: "Native Terminal UI",
    description: "A responsive, themeable TUI that feels right at home in your terminal. Beautiful by default, customizable.",
    icon: <Terminal className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-emerald-600/10 to-transparent",
  },
  {
    title: "Multi-Session",
    description: "Run multiple agents in parallel on the same project. Context isolation keeps each session focused.",
    icon: <Layers className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-blue-600/10 to-transparent",
  },
  {
    title: "Shareable Links",
    description: "Share any conversation with a single link. Perfect for debugging, code reviews, or showing off.",
    icon: <Share2 className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-amber-600/10 to-transparent",
  },
  {
    title: "LSP Integration",
    description: "Automatic LSP loading gives the model real-time code intelligence. Go-to-definition and diagnostics.",
    icon: <Code2 className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-rose-600/10 to-transparent",
  },
  {
    title: "Built-in Tools",
    description: "Bash, file editing, grep, glob, web fetch, and more. Everything needed to work on your codebase.",
    icon: <Wrench className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-cyan-600/10 to-transparent",
  },
  {
    title: "Blazing Fast",
    description: "Built with performance in mind. Instant startup, responsive UI, and optimized token usage.",
    icon: <Zap className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-yellow-600/10 to-transparent",
  },
  {
    title: "MCP Servers",
    description: "Extend capabilities with Model Context Protocol. Connect to databases, APIs, and custom services.",
    icon: <Globe className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-indigo-600/10 to-transparent",
  },
  {
    title: "Secure & Private",
    description: "Your code stays on your machine. We never train on your data or store your API keys.",
    icon: <Lock className="w-7 h-7" />,
    gradient: "bg-gradient-to-br from-green-600/10 to-transparent",
  }
];

export function BentoGrid() {
  return (
    <section className="relative py-24 px-4 md:px-12 lg:px-16" id="features">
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
            <span className="gradient-text">Everything you need</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A complete AI coding environment that works the way you think.
          </p>
        </motion.div>

        {/* Grid - 3 columns, clean layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <BentoCard
              key={feature.title}
              {...feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
