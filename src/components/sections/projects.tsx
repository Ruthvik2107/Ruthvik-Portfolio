"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Scale,
  Map,
  Eye,
  Home,
  Flower2,
  Github,
  ExternalLink,
  Star,
  ArrowRight,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/effects/scroll-reveal";

const iconMap: Record<string, React.ElementType> = {
  bot: Bot,
  scale: Scale,
  map: Map,
  eye: Eye,
  home: Home,
  flower: Flower2,
};

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const Icon = iconMap[project.icon] || Bot;
  const isFeatured = project.featured;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`group relative rounded-2xl overflow-hidden h-full ${
        isFeatured ? "lg:col-span-2" : ""
      }`}
    >
      {isFeatured && (
        <>
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-violet-500/20 via-purple-500/20 to-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </>
      )}

      <div
        className={`relative glass rounded-2xl h-full flex flex-col overflow-hidden ${
          isFeatured ? "border-violet-500/30" : ""
        } group-hover:border-white/15 transition-all duration-300`}
      >
        {/* Image placeholder */}
        <div
          className={`relative h-48 md:h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}
        >
          <div className="absolute inset-0 grid-pattern opacity-40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`w-20 h-20 rounded-2xl flex items-center justify-center ${
                isFeatured
                  ? "bg-gradient-to-br from-violet-600 to-purple-600 shadow-lg shadow-purple-500/30"
                  : "bg-white/10 backdrop-blur-sm"
              }`}
            >
              <Icon size={36} className="text-white" />
            </motion.div>
          </div>

          {project.badge && (
            <div className="absolute top-4 left-4">
              <Badge variant="featured" className="flex items-center gap-1.5">
                <Star size={12} className="fill-violet-300" />
                {project.badge}
              </Badge>
            </div>
          )}

          {isFeatured && (
            <div className="absolute top-4 right-4">
              <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-violet-500/20 text-violet-300 border border-violet-500/30">
                Flagship
              </span>
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
          <h3
            className={`font-bold text-white mb-2 ${
              isFeatured ? "text-2xl" : "text-xl"
            }`}
          >
            {project.title}
          </h3>
          <p className="text-sm text-zinc-400 mb-4 line-clamp-2 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.slice(0, isFeatured ? 6 : 4).map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > (isFeatured ? 6 : 4) && (
              <Badge variant="outline">
                +{project.techStack.length - (isFeatured ? 6 : 4)}
              </Badge>
            )}
          </div>

          <Button
            variant={isFeatured ? "default" : "outline"}
            className="w-full group/btn"
            onClick={() => onOpen(project)}
          >
            View Details
            <ArrowRight
              size={16}
              className="group-hover/btn:translate-x-1 transition-transform"
            />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  open,
  onClose,
}: {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!project) return null;
  const Icon = iconMap[project.icon] || Bot;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
            >
              <Icon size={24} className="text-white" />
            </div>
            <div>
              <DialogTitle>{project.title}</DialogTitle>
              {project.badge && (
                <Badge variant="featured" className="mt-1">
                  {project.badge}
                </Badge>
              )}
            </div>
          </div>
          <DialogDescription className="text-base leading-relaxed">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">
              Key Features
            </h4>
            <ul className="grid sm:grid-cols-2 gap-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-zinc-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button variant="outline" className="flex-1" asChild>
              <a
                href={project.githubUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                GitHub
              </a>
            </Button>
            <Button className="flex-1" asChild>
              <a
                href={project.liveUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="container-custom px-4 md:px-6 relative">
        <ScrollReveal>
          <SectionHeading
            label="Projects"
            title="Featured Work"
            description="AI-powered solutions and data-driven projects that solve real-world problems"
          />
        </ScrollReveal>

        {/* Flagship project highlight */}
        {featuredProject && (
          <ScrollReveal delay={0.1} className="mb-8">
            <ProjectCard
              project={featuredProject}
              onOpen={setSelectedProject}
            />
          </ScrollReveal>
        )}

        {/* Other projects bento grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherProjects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} onOpen={setSelectedProject} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <ProjectModal
        project={selectedProject}
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
