import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#main-content"
          className="inline-flex min-h-11 shrink-0 items-center font-mono text-[13px] font-semibold tracking-[0.12em] text-ink transition-colors hover:text-signal sm:text-sm"
        >
          {site.name}
        </a>

        <nav aria-label="Primary" className="min-w-0">
          <ul className="flex items-center gap-0 sm:gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap px-1 text-xs text-muted transition-colors hover:text-ink active:text-signal sm:px-3 sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.github.label} (opens in new tab)`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 px-1 text-xs text-muted transition-colors hover:text-signal sm:px-3 sm:text-sm"
              >
                <span className="hidden sm:inline">{site.github.label}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
