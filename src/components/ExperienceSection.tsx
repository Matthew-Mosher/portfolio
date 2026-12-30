import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Work Experience"
      className="border-b border-rule bg-moss/45"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionHeader
          index="04"
          eyebrow="Field Work & Roles"
          title="Experience Timeline"
          meta="2021 — 2026"
        />

        {/* Hairline vertical stem timeline with copper/pine nodes */}
        <ol className="relative space-y-10 border-l border-rule pl-6 sm:pl-10">
          {EXPERIENCE.map((item, idx) => {
            const isPrimary = idx === 0;
            return (
              <li
                key={item.id}
                className="relative border-b border-rule pb-10 last:border-b-0 last:pb-0"
              >
                {/* Node marker aligned on the 1px vertical stem */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[30px] h-2.5 w-2.5 border sm:-left-[46px] ${
                    isPrimary
                      ? "border-copper bg-copper"
                      : "border-forest bg-canvas"
                  }`}
                />

                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <div>
                    <p className="font-mono text-[11px] tracking-widest text-forest uppercase">
                      {item.id} · {item.location}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-ink">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-forest">
                      {item.organizationUrl ? (
                        <a
                          href={item.organizationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline decoration-rule underline-offset-4 transition-colors hover:text-copper hover:decoration-copper"
                        >
                          {item.organization}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        item.organization
                      )}
                      {item.subOrgParts ? (
                        <span className="font-normal text-ink-muted">
                          {" — "}
                          {item.subOrgParts.map((part, pIdx) =>
                            part.href ? (
                              <a
                                key={`${part.label}-${pIdx}`}
                                href={part.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-rule underline-offset-4 transition-colors hover:text-copper hover:decoration-copper"
                              >
                                {part.label}
                              </a>
                            ) : (
                              <span key={`${part.label}-${pIdx}`}>{part.label}</span>
                            )
                          )}
                        </span>
                      ) : (
                        item.subOrg && (
                          <span className="font-normal text-ink-muted">
                            {" "}
                            — {item.subOrg}
                          </span>
                        )
                      )}
                    </p>
                  </div>

                  <p className="font-mono text-xs tracking-wider text-ink-muted md:shrink-0 md:text-right">
                    {item.period}
                  </p>
                </div>

                <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.72] text-ink-muted">
                  {item.summary}
                </p>

                <ul className="mt-4 max-w-[74ch] space-y-2 text-[15px] leading-[1.68] text-ink">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-[1px] w-3 shrink-0 bg-copper"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-[11px] text-ink-muted">
                  <span className="text-forest uppercase">Keywords: </span>
                  {item.skills.join(" · ")}
                </p>

                {item.todoNote && (
                  <p className="mt-2 font-mono text-[11px] text-copper">
                    {item.todoNote}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
