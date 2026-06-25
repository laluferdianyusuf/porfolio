"use client";

import { aboutParagraphs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/AnimatedCounter";
import { GlassCard } from "@/components/ui/GlassCard";
import { User, Briefcase, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "3+ Years",
    description: "Professional Experience",
  },
  {
    icon: Rocket,
    title: "Production Apps",
    description: "Published on Play Store",
  },
  {
    icon: Users,
    title: "Cross-functional",
    description: "Team Collaboration",
  },
  {
    icon: User,
    title: "Full Stack",
    description: "End-to-End Development",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="Introduction" />

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3 space-y-6">
            {aboutParagraphs.map((paragraph, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1} direction="right">
                <GlassCard className="p-5 h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
