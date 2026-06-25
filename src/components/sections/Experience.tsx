"use client";

import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/AnimatedCounter";
import { GlassCard } from "@/components/ui/GlassCard";
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Work Experience" subtitle="Career" />

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent md:-translate-x-px" />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <ScrollReveal
                  key={exp.id}
                  delay={index * 0.1}
                  direction={isEven ? "left" : "right"}
                >
                  <div
                    className={`relative flex flex-col md:flex-row gap-8 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="hidden md:block md:w-1/2" />

                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="absolute left-4 md:left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background z-10"
                    >
                      <Briefcase className="h-3.5 w-3.5 text-primary" />
                    </motion.div>

                    <div className="md:w-1/2 pl-12 md:pl-0">
                      <GlassCard className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-lg font-semibold">{exp.title}</h3>
                            <p className="text-primary font-medium text-sm mt-0.5">
                              {exp.company}
                            </p>
                          </div>
                          <span className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
