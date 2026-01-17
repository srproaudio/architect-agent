"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProviderBadgeProps {
  name: string;
  color: string;
}

function ProviderBadge({ name, color }: ProviderBadgeProps) {
  return (
    <div
      className={cn(
        "flex-shrink-0 px-8 py-4 rounded-full",
        "bg-white/5 border border-white/10",
        "text-base font-medium text-gray-300",
        "hover:bg-white/10 hover:border-white/20 transition-colors",
        "cursor-default"
      )}
    >
      <span className={cn("mr-3", color)}>●</span>
      {name}
    </div>
  );
}

const providersRow1 = [
  { name: "Anthropic Claude", color: "text-orange-400" },
  { name: "OpenAI GPT", color: "text-emerald-400" },
  { name: "Google Gemini", color: "text-blue-400" },
  { name: "DeepSeek", color: "text-violet-400" },
  { name: "Groq", color: "text-amber-400" },
  { name: "Mistral", color: "text-cyan-400" },
  { name: "Cohere", color: "text-rose-400" },
  { name: "xAI Grok", color: "text-gray-400" },
  { name: "GitHub Copilot", color: "text-purple-400" },
  { name: "Amazon Bedrock", color: "text-yellow-400" },
];

const providersRow2 = [
  { name: "Azure OpenAI", color: "text-blue-500" },
  { name: "Google Vertex", color: "text-red-400" },
  { name: "Ollama", color: "text-white" },
  { name: "LM Studio", color: "text-lime-400" },
  { name: "Together AI", color: "text-indigo-400" },
  { name: "OpenRouter", color: "text-pink-400" },
  { name: "Fireworks", color: "text-orange-500" },
  { name: "Hugging Face", color: "text-yellow-300" },
  { name: "Replicate", color: "text-teal-400" },
  { name: "Cerebras", color: "text-fuchsia-400" },
];

function TickerRow({ providers, direction = "left" }: { providers: ProviderBadgeProps[]; direction?: "left" | "right" }) {
  // Triple the providers for seamless loop on wide screens
  const duplicatedProviders = [...providers, ...providers, ...providers];
  
  return (
    <div className="relative overflow-hidden py-6">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-[hsl(0,0%,3%)] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-[hsl(0,0%,3%)] to-transparent z-10 pointer-events-none" />
      
      <motion.div
        className="flex gap-8 w-max"
        initial={{ x: direction === "left" ? "0%" : "-33.33%" }}
        animate={{
          x: direction === "left" ? "-33.33%" : "0%",
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {duplicatedProviders.map((provider, index) => (
          <ProviderBadge key={`${provider.name}-${index}`} {...provider} />
        ))}
      </motion.div>
    </div>
  );
}

export function ProvidersShowcase() {
  return (
    <section className="relative py-32 overflow-hidden" id="providers">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />

      {/* Section header - contained */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            <span className="gradient-text">75+ AI Providers</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed text-center">
            Access the widest range of AI models. Connect to cloud APIs or run locally with ease.
          </p>
        </motion.div>
      </div>

      {/* Ticker rows - full width with spacing */}
      <div className="flex flex-col gap-12 w-full mb-12">
        <TickerRow providers={providersRow1} direction="left" />
        <TickerRow providers={providersRow2} direction="right" />
      </div>
    </section>
  );
}
