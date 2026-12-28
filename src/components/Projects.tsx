import { projects, type Project, type ProjectStatus } from "@/data/site";
import { Container } from "./Container";
import { ExternalLink } from "./ExternalLink";
import { SectionHeading } from "./SectionHeading";

const statusLabel: Record<ProjectStatus, string> = {
  "in-progress": "In progress",
  "coming-soon": "Coming soon",
};

const statusStyle: Record<ProjectStatus, string> = {
  "in-progress": "bg-amber-100 text-amber-800",
  "coming-soon": "bg-slate-200 text-slate-700",
};

function ProjectCard({ project }: { project: Project }) {
  const isComingSoon = project.status === "coming-soon";

  return (
    <article
      className={`flex min-w-0 flex-[1_1_300px] flex-col gap-4 rounded-2xl border bg-slate-50 p-7 ${
        isComingSoon ? "border-dashed border-slate-400" : "border-slate-200"
      }`}
    >
      <span
        className={`self-start rounded-full px-3 py-[5px] text-[13px] font-semibold ${statusStyle[project.status]}`}
      >
        {statusLabel[project.status]}
      </span>
      <h3 className="font-display text-2xl font-semibold leading-[1.2]">
        {project.title}
      </h3>
      <p className="leading-[1.6] text-slate-700">{project.summary}</p>
      {project.detail && (
        <p className="text-[15px] leading-[1.6] text-slate-600">
          {project.detail}
        </p>
      )}

      {project.tags.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-[5px] text-[13px] font-medium text-slate-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      {project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-2">
          {project.links.map((link) => (
            <ExternalLink
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center text-[15px] font-semibold text-blue-900 underline underline-offset-2 hover:text-slate-900"
            >
              {link.label}
            </ExternalLink>
          ))}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-y border-slate-200 bg-white">
      <Container className="flex flex-col gap-10 py-[88px]">
        <SectionHeading eyebrow="Projects" title="Selected work" />
        <div className="flex flex-wrap items-stretch gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
