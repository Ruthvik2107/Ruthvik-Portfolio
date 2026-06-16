"use client";

import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { aboutContent, personalInfo } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/effects/scroll-reveal";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom px-4 md:px-6">
        <ScrollReveal>
          <SectionHeading
            label="About Me"
            title="Passionate About AI & Data"
            description="Turning complex data into intelligent, actionable solutions"
          />
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <ScrollReveal className="lg:col-span-2" direction="left">
            <div className="relative">
              <div className="glass rounded-2xl p-8 glow-blue">
                <div className="w-full aspect-square max-w-[280px] mx-auto rounded-2xl bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-500/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 grid-pattern opacity-30" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-dashed border-blue-500/30"
                  />
                  <span className="text-6xl font-bold gradient-text relative z-10">
                    RK
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <h3 className="text-xl font-semibold text-white text-center">
                    {personalInfo.name}
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-sm text-zinc-400">
                    <MapPin size={14} className="text-blue-400" />
                    {personalInfo.location}
                  </div>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 glass rounded-xl px-3 py-2 flex items-center gap-2">
                <Sparkles size={14} className="text-purple-400" />
                <span className="text-xs text-zinc-300">AI Enthusiast</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-3">
            <StaggerContainer className="space-y-6">
              {aboutContent.paragraphs.map((paragraph, i) => (
                <StaggerItem key={i}>
                  <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
                    {paragraph}
                  </p>
                </StaggerItem>
              ))}

              <StaggerItem>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                  {[
                    { label: "Focus", value: "AI & ML" },
                    { label: "Domain", value: "Data Science" },
                    { label: "Passion", value: "Gen AI" },
                    { label: "Goal", value: "Impact" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="glass rounded-xl p-4 text-center hover:bg-white/5 transition-colors"
                    >
                      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
