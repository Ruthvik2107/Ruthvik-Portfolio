"use client";

import { motion } from "framer-motion";
import {
  Award,
  BarChart2,
  Database,
  Building2,
  Code,
} from "lucide-react";
import { certifications } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/effects/scroll-reveal";

const iconMap: Record<string, React.ElementType> = {
  oracle: Award,
  powerbi: BarChart2,
  analytics: Database,
  tata: Building2,
  python: Code,
};

export function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="container-custom px-4 md:px-6">
        <ScrollReveal>
          <SectionHeading
            label="Certifications"
            title="Credentials & Certifications"
            description="Validated expertise in AI, data analytics, and cloud technologies"
          />
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || Award;

            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="glass rounded-2xl p-6 h-full group hover:border-white/15 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-600/5 to-transparent rounded-full pointer-events-none" />

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} className="text-blue-400" />
                  </div>

                  <h3 className="text-base font-semibold text-white mb-2 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-zinc-500">{cert.issuer}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
