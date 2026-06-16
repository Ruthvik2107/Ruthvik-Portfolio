"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScrollReveal } from "@/components/effects/scroll-reveal";

export function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="container-custom px-4 md:px-6 relative">
        <ScrollReveal>
          <SectionHeading
            label="Education"
            title="Academic Foundation"
            description="Building a strong foundation in Computer Science and Data Science"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="max-w-3xl mx-auto"
          >
            <div className="relative glass rounded-2xl p-8 md:p-10 glow-purple overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-px shimmer-border" />

              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <GraduationCap size={28} className="text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {education.degree}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      In Progress
                    </span>
                  </div>

                  <p className="text-lg text-zinc-300 mb-1">{education.field}</p>
                  <p className="text-zinc-500 mb-6">{education.institution}</p>

                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Calendar size={16} className="text-purple-400" />
                      <span className="text-sm">{education.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award size={16} className="text-blue-400" />
                      <span className="text-sm text-zinc-400">
                        CGPA:{" "}
                        <span className="text-white font-semibold">
                          {education.cgpa}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hidden lg:block shadow-lg shadow-blue-500/50" />
            </div>

            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent -translate-x-1/2" />
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
