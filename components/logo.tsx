"use client";

import { motion, Variants } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
}

const sizeMap = {
  sm: { width: 120, height: 40 },
  md: { width: 200, height: 60 },
  lg: { width: 300, height: 90 },
  xl: { width: 400, height: 120 },
};

export function Logo({ size = "lg", animate = true }: LogoProps) {
  const { width, height } = sizeMap[size];
  
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const blockVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    },
  };

  if (!animate) {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 400 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* A - Architect */}
        <rect x="0" y="40" width="20" height="60" fill="#8b5cf6" />
        <rect x="20" y="20" width="20" height="20" fill="#a78bfa" />
        <rect x="40" y="0" width="20" height="20" fill="#c4b5fd" />
        <rect x="60" y="20" width="20" height="20" fill="#a78bfa" />
        <rect x="80" y="40" width="20" height="60" fill="#8b5cf6" />
        <rect x="20" y="60" width="60" height="20" fill="#7c3aed" />

        {/* R */}
        <rect x="110" y="20" width="20" height="80" fill="#8b5cf6" />
        <rect x="130" y="20" width="30" height="20" fill="#a78bfa" />
        <rect x="160" y="40" width="20" height="20" fill="#8b5cf6" />
        <rect x="130" y="60" width="30" height="20" fill="#7c3aed" />
        <rect x="150" y="80" width="30" height="20" fill="#8b5cf6" />

        {/* C */}
        <rect x="190" y="20" width="20" height="80" fill="#8b5cf6" />
        <rect x="210" y="20" width="40" height="20" fill="#a78bfa" />
        <rect x="210" y="80" width="40" height="20" fill="#a78bfa" />

        {/* H */}
        <rect x="260" y="20" width="20" height="80" fill="#8b5cf6" />
        <rect x="280" y="50" width="30" height="20" fill="#7c3aed" />
        <rect x="310" y="20" width="20" height="80" fill="#8b5cf6" />

        {/* Decorative element - building blocks */}
        <rect x="350" y="60" width="15" height="40" fill="#8b5cf6" />
        <rect x="365" y="40" width="15" height="60" fill="#a78bfa" />
        <rect x="380" y="20" width="15" height="80" fill="#c4b5fd" />
      </svg>
    );
  }

  return (
    <motion.svg
      width={width}
      height={height}
      viewBox="0 0 400 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* A - Architect */}
      <motion.rect variants={blockVariants} x="0" y="40" width="20" height="60" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="20" y="20" width="20" height="20" fill="#a78bfa" />
      <motion.rect variants={blockVariants} x="40" y="0" width="20" height="20" fill="#c4b5fd" />
      <motion.rect variants={blockVariants} x="60" y="20" width="20" height="20" fill="#a78bfa" />
      <motion.rect variants={blockVariants} x="80" y="40" width="20" height="60" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="20" y="60" width="60" height="20" fill="#7c3aed" />

      {/* R */}
      <motion.rect variants={blockVariants} x="110" y="20" width="20" height="80" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="130" y="20" width="30" height="20" fill="#a78bfa" />
      <motion.rect variants={blockVariants} x="160" y="40" width="20" height="20" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="130" y="60" width="30" height="20" fill="#7c3aed" />
      <motion.rect variants={blockVariants} x="150" y="80" width="30" height="20" fill="#8b5cf6" />

      {/* C */}
      <motion.rect variants={blockVariants} x="190" y="20" width="20" height="80" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="210" y="20" width="40" height="20" fill="#a78bfa" />
      <motion.rect variants={blockVariants} x="210" y="80" width="40" height="20" fill="#a78bfa" />

      {/* H */}
      <motion.rect variants={blockVariants} x="260" y="20" width="20" height="80" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="280" y="50" width="30" height="20" fill="#7c3aed" />
      <motion.rect variants={blockVariants} x="310" y="20" width="20" height="80" fill="#8b5cf6" />

      {/* Decorative element - building blocks */}
      <motion.rect variants={blockVariants} x="350" y="60" width="15" height="40" fill="#8b5cf6" />
      <motion.rect variants={blockVariants} x="365" y="40" width="15" height="60" fill="#a78bfa" />
      <motion.rect variants={blockVariants} x="380" y="20" width="15" height="80" fill="#c4b5fd" />
    </motion.svg>
  );
}

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stylized A made of blocks */}
      <rect x="2" y="16" width="8" height="22" fill="#8b5cf6" />
      <rect x="10" y="8" width="8" height="8" fill="#a78bfa" />
      <rect x="18" y="2" width="4" height="6" fill="#c4b5fd" />
      <rect x="22" y="8" width="8" height="8" fill="#a78bfa" />
      <rect x="30" y="16" width="8" height="22" fill="#8b5cf6" />
      <rect x="10" y="24" width="20" height="6" fill="#7c3aed" />
    </svg>
  );
}
