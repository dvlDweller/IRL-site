import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="max-w-[34ch] text-balance font-mono text-xs leading-relaxed text-muted sm:max-w-none">
          © 2026 {site.name} — {site.owner}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a
            href={site.github.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.github.label} (opens in new tab)`}
            className="inline-flex min-h-11 items-center gap-1.5 text-xs text-muted transition-colors hover:text-signal"
          >
            {site.github.label}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
