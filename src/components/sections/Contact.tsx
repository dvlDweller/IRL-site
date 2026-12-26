import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid gap-8 rounded-[3px] border border-line-strong bg-panel p-6 sm:p-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:p-12">
          <div className="lg:col-span-8">
            <h2
              id="contact-heading"
              className="text-balance text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05]"
            >
              Let’s talk backend.
            </h2>
            <p className="mt-5 max-w-[60ch] text-pretty text-base leading-[1.7] text-muted sm:text-lg">
              Have a role, a project, or a question about the work? GitHub is the verified place to
              find me. Email and social profiles aren’t published here yet — they’ll be added only
              once confirmed.
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <a
              href={site.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.github.label} (opens in new tab)`}
              className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-signal px-5 text-sm font-semibold text-canvas transition-colors hover:bg-signal-strong active:bg-ink focus-visible:outline-ink"
            >
              {site.github.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <p className="mt-3 font-mono text-xs text-muted">github.com/{site.github.handle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
