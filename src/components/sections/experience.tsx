"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent pointer-events-none" />

      <div className="container-custom px-4 md:px-6 relative">
        <ScrollReveal>
          <SectionHeading
            label="Experience"
            title="Professional Journey"
            description="Hands-on experience in data analytics and AI"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="max-w-3xl mx-auto"
          >
            <div className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden group hover:border-white/15 transition-all duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-start gap-5 mb-8">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
                  <Briefcase size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                    {experience.title}
                  </h3>
                  <p className="text-blue-400 font-medium">{experience.company}</p>
                </div>
              </div>

              <ul className="space-y-4">
                {experience.responsibilities.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 group/item"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-blue-400 mt-0.5 flex-shrink-0 group-hover/item:text-purple-400 transition-colors"
                    />
                    <span className="text-zinc-400 group-hover/item:text-zinc-300 transition-colors">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
