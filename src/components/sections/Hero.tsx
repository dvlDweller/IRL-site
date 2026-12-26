import { ArrowDown, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { site } from "@/data/site";

const coreStack = ["PHP 8.5", "Laravel 13", "Express 5", "PostgreSQL", "SQLite"];

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7">
          <h1
            id="main-content"
            tabIndex={-1}
            className="max-w-[12ch] text-balance text-[clamp(2.75rem,7.4vw,5.25rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-ink"
          >
            Karl Abraham M. Saboco
          </h1>
          <p className="mt-6 font-mono text-sm font-medium uppercase tracking-[0.18em] text-signal sm:text-base">
            {site.role}
          </p>
          <p className="mt-7 max-w-[62ch] text-pretty text-lg leading-[1.65] text-muted sm:text-xl">
            I build the server side of real products — documented REST APIs with authentication,
            relational data models, and tests. I built the backend for Craigslist Upgrade and the
            Bomb Pass API.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-signal px-5 text-sm font-semibold text-canvas transition-colors hover:bg-signal-strong active:bg-ink focus-visible:outline-ink"
            >
              See featured work
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.github.label} (opens in new tab)`}
              className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-line-strong px-5 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal active:border-ink active:text-ink"
            >
              <span>{site.github.label}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Core stack
            </p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-ink sm:text-[13px]">
              {coreStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[3px] border border-line bg-panel">
            <div className="border-b border-line px-5 py-4 sm:px-6">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">
                Featured work
              </h2>
            </div>
            <ol className="divide-y divide-line">
              {featuredProjects.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#project-${project.slug}`}
                    className="group flex min-h-11 items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-panel-strong sm:px-6"
                  >
                    <span>
                      <span className="block text-base font-medium text-ink transition-colors group-hover:text-signal sm:text-lg">
                        {project.name}
                      </span>
                      <span className="mt-1.5 block font-mono text-xs text-muted">
                        {project.stack.slice(0, 2).join(" · ")}
                      </span>
                    </span>
                    <ArrowDown
                      className="size-4 shrink-0 text-muted transition-colors group-hover:text-signal"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
