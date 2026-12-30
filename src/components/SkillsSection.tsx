import { SKILL_DOMAINS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="border-b border-rule"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionHeader
          index="05"
          eyebrow="Technical Index"
          title="Engineering Skills"
          meta={`0${SKILL_DOMAINS.length} DOMAINS`}
        />

        {/* Hairline-separated Skill Domain Ledger (zero pill clouds per DESIGN.md) */}
        <div className="border border-rule bg-canvas">
          <div className="flex items-center justify-between border-b border-rule bg-moss/60 px-4 py-2.5 sm:px-5">
            <span className="font-mono text-[11px] font-semibold tracking-widest text-forest uppercase">
              Skills by Engineering Domain
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              0{SKILL_DOMAINS.length} GROUPS
            </span>
          </div>

          <dl className="divide-y divide-rule">
            {SKILL_DOMAINS.map((group) => (
              <div
                key={group.domain}
                className="grid grid-cols-1 gap-2 px-4 py-4 sm:px-5 md:grid-cols-12 md:gap-6"
              >
                <dt className="font-mono text-xs font-semibold tracking-wider text-forest uppercase md:col-span-3">
                  {group.domain}
                </dt>
                <dd className="text-sm leading-relaxed text-ink md:col-span-9">
                  {group.items.map((item, idx) => (
                    <span key={item}>
                      <span>{item}</span>
                      {idx < group.items.length - 1 && (
                        <span className="mx-2 text-rule" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
