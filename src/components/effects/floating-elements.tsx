"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Database,
  Sparkles,
  BarChart3,
  Code2,
  Cpu,
  Network,
} from "lucide-react";

const floatingIcons = [
  { Icon: Brain, x: "10%", y: "20%", delay: 0, size: 28 },
  { Icon: Database, x: "85%", y: "15%", delay: 1, size: 24 },
  { Icon: Sparkles, x: "75%", y: "70%", delay: 2, size: 26 },
  { Icon: BarChart3, x: "15%", y: "75%", delay: 0.5, size: 22 },
  { Icon: Code2, x: "90%", y: "45%", delay: 1.5, size: 20 },
  { Icon: Cpu, x: "5%", y: "50%", delay: 2.5, size: 24 },
  { Icon: Network, x: "50%", y: "10%", delay: 3, size: 18 },
];

export function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingIcons.map(({ Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute text-blue-500/20"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            scale: 1,
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, delay },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
            rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay },
            scale: { duration: 0.5, delay: delay * 0.5 },
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-600/10 blur-[100px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

export function BackgroundGrid() {
  return (
    <div className="fixed inset-0 grid-pattern pointer-events-none opacity-50" />
  );
}

export function GradientBeam() {
  return (
    <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-purple-600/10 to-transparent blur-3xl" />
    </div>
  );
}
