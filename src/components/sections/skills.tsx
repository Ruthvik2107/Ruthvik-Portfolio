"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BarChart3,
  Brain,
  Sparkles,
  Wrench,
  Users,
} from "lucide-react";
import { skillCategories } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/effects/scroll-reveal";

const iconMap: Record<string, React.ElementType> = {
  code: Code2,
  chart: BarChart3,
  brain: Brain,
  sparkles: Sparkles,
  tools: Wrench,
  users: Users,
};

const colorMap: Record<string, string> = {
  code: "from-blue-500/20 to-blue-600/10 text-blue-400",
  chart: "from-cyan-500/20 to-cyan-600/10 text-cyan-400",
  brain: "from-purple-500/20 to-purple-600/10 text-purple-400",
  sparkles: "from-violet-500/20 to-violet-600/10 text-violet-400",
  tools: "from-emerald-500/20 to-emerald-600/10 text-emerald-400",
  users: "from-amber-500/20 to-amber-600/10 text-amber-400",
};

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="container-custom px-4 md:px-6">
        <ScrollReveal>
          <SectionHeading
            label="Skills"
            title="Technical Expertise"
            description="A diverse toolkit spanning AI, data science, and software development"
          />
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            const colors = colorMap[category.icon] || colorMap.code;

            return (
              <StaggerItem key={category.title}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="glass rounded-2xl p-6 h-full group hover:border-white/15 transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-4">
                    {category.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/5 text-zinc-300 border border-white/5 hover:border-white/10 hover:bg-white/8 transition-all duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
