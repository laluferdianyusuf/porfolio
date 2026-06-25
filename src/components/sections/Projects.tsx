"use client";

import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/AnimatedCounter";
import { GlassCard } from "@/components/ui/GlassCard";
import { ButtonLink } from "@/components/ui/Button";
import {
  Github,
  ExternalLink,
  Smartphone,
  MessageSquare,
  Zap,
  BarChart3,
  Globe,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  smartphone: Smartphone,
  "message-square": MessageSquare,
  zap: Zap,
  "bar-chart": BarChart3,
  globe: Globe,
};

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Featured Projects" subtitle="Portfolio" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = iconMap[project.icon] || Globe;
            return (
              <ScrollReveal key={project.id} delay={index * 0.1}>
                <GlassCard className="overflow-hidden h-full flex flex-col group">
                  <div
                    className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30">
                        <Icon className="h-10 w-10 text-white" />
                      </div>
                    </motion.div>
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-card/80 to-transparent" />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md bg-muted/50 px-2 py-0.5 text-xs font-medium text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <ButtonLink
                        href={project.github}
                        external
                        variant="secondary"
                        size="sm"
                        className="flex-1 w-full"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </ButtonLink>
                      <ButtonLink
                        href={project.demo}
                        external
                        size="sm"
                        className="flex-1 w-full"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </ButtonLink>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
