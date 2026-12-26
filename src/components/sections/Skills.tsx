import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="skills-heading"
            className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:col-span-7 lg:text-[2.75rem] lg:leading-[1.05]"
          >
            Skills
          </h2>
          <p className="max-w-[48ch] text-pretty text-base leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            The tools and practices behind the two projects above, grouped by where they show up.
          </p>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-ink sm:text-base">
                {group.items.map((item) => (
                  <li key={item} className="flex items-baseline gap-3">
                    <span
                      className="h-px w-3 shrink-0 bg-line-strong"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
