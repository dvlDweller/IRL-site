import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type CompletedProject } from "@/data/projects";

function ProjectCard({ project }: { project: CompletedProject }) {
  const titleId = `${project.slug}-title`;

  return (
    <article
      id={`project-${project.slug}`}
      aria-labelledby={titleId}
      className={`scroll-mt-24 rounded-[3px] border bg-panel p-5 sm:p-8 lg:p-10 ${
        project.lead ? "border-line-strong" : "border-line"
      }`}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h3
              id={titleId}
              className={`text-balance font-semibold leading-[1.02] tracking-[-0.035em] text-ink ${
                project.lead
                  ? "text-[clamp(2rem,4.6vw,3.25rem)]"
                  : "text-[clamp(1.875rem,3.8vw,2.5rem)]"
              }`}
            >
              {project.name}
            </h3>
            {project.lead ? (
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-signal">
                Lead case study
              </span>
            ) : null}
          </div>

          <p className="mt-5 max-w-[52ch] text-pretty text-lg font-medium leading-snug text-ink sm:text-xl">
            {project.tagline}
          </p>
          <p className="mt-4 max-w-[64ch] text-pretty text-[15px] leading-[1.7] text-muted sm:text-base">
            {project.summary}
          </p>

          <h4 className="mt-9 font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {project.scopeHeading}
          </h4>
          <ul className="mt-4 max-w-[64ch] list-disc space-y-2.5 pl-5 text-[15px] leading-[1.65] text-ink marker:text-signal sm:text-base">
            {project.scope.map((item) => (
              <li key={item} className="pl-1 text-pretty">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <dl className="border-t border-line text-sm">
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Role
              </dt>
              <dd className="text-ink">{project.role}</dd>
            </div>

            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Stack
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs leading-relaxed text-ink">
                  {project.stack.map((item, index) => (
                    <li key={item} className="flex items-center gap-2">
                      <span>{item}</span>
                      {index < project.stack.length - 1 ? (
                        <span className="text-line-strong" aria-hidden="true">
                          /
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>

            <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Evidence
              </dt>
              <dd className="space-y-4">
                {project.links.map((link) => (
                  <div key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-line-strong px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal active:border-ink active:text-ink"
                    >
                      {link.label}
                      <span className="sr-only"> for {project.name} (opens in new tab)</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    {link.note ? (
                      <p className="mt-2 max-w-[34ch] text-xs leading-relaxed text-muted">
                        {link.note}
                      </p>
                    ) : null}
                  </div>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="projects-heading"
            className="text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:col-span-7 lg:text-[2.75rem] lg:leading-[1.05]"
          >
            Featured Projects
          </h2>
          <p className="max-w-[48ch] text-pretty text-base leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Two shipped backend APIs. Every claim below is backed by a public repository or live
            documentation.
          </p>
        </div>

        <div className="mt-12 space-y-8 lg:mt-16 lg:space-y-10">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
