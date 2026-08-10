import { SectionLabel } from "../components/SectionLabel";
import { ProjectCard } from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

export function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36" aria-label="Projects">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionLabel index="03" label="PROJECTS" />
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Selected <span className="text-gradient">work</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/50">
            A collection of academy platforms, enterprise systems, and mobile apps —
            structured so each can be swapped with live case studies as they ship.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
