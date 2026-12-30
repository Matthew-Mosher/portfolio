import { INTERESTS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SpecimenPlate } from "./SpecimenPlate";

export function InterestsSection() {
  return (
    <section
      id="interests"
      aria-label="Interests Off the Bench"
      className="border-b border-rule bg-moss/45"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionHeader
          index="06"
          eyebrow="Off the Bench"
          title="Field Notes & Interests"
          meta="04 ARCHIVAL NOTES"
        />

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {INTERESTS.map((interest) => (
            <article key={interest.id} className="group flex flex-col">
              <SpecimenPlate
                plate={interest.plate}
                aspectClass="aspect-[4/3]"
              />
              <div className="mt-4 border-t border-rule pt-3">
                <p className="font-mono text-[11px] tracking-wider text-forest uppercase">
                  <span className="text-copper">{interest.id}</span>
                  {" // "}
                  {interest.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-ink">
                  {interest.title}
                </h3>
                <p className="mt-2 max-w-[58ch] text-sm leading-[1.68] text-ink-muted">
                  {interest.note}
                </p>
                {interest.todoNote && (
                  <p className="mt-2 font-mono text-[11px] text-copper">
                    {interest.todoNote}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
