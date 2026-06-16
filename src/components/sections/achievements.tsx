"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import { AnimatedCounter } from "@/components/effects/animated-counter";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

export function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent pointer-events-none" />

      <div className="container-custom px-4 md:px-6 relative">
        <ScrollReveal>
          <div className="glass rounded-2xl p-8 md:p-12 glow-blue relative overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

            <div className="relative grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
              {achievements.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-2">
                    {item.text ? (
                      <AnimatedCounter
                        value={0}
                        text={item.text}
                      />
                    ) : (
                      <AnimatedCounter
                        value={item.value}
                        suffix={item.suffix}
                      />
                    )}
                  </div>
                  <p className="text-sm text-zinc-400">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
