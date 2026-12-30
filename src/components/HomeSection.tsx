import { ArrowDownRight, ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { PortraitCarousel } from "./PortraitCarousel";

export function HomeSection() {
  return (
    <section
      id="home"
      aria-label="Home and Field Log"
      className="border-b border-rule"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Hero Column + Field Log */}
        <div className="flex flex-col justify-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:col-span-6 lg:border-r lg:border-rule lg:px-10 lg:py-16">
          <div>
            <p className="mb-4 font-mono text-xs tracking-widest text-forest uppercase">
              <span className="text-copper">01.</span> FIELD STATION {"//"} COMPUTER ENGINEERING
            </p>

            <h1 className="font-serif text-5xl leading-[1.03] font-normal tracking-[-0.025em] text-ink sm:text-6xl xl:text-7xl">
              {SITE_PROFILE.name}
            </h1>

            <p className="mt-3.5 font-serif text-xl italic text-forest sm:text-2xl">
              {SITE_PROFILE.focusLine}
            </p>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.7] text-ink-muted sm:text-[17px]">
              {SITE_PROFILE.bio}
            </p>

            {/* Two Quiet Actions per DESIGN.md */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-2.5 font-mono text-xs tracking-wider text-canvas uppercase transition-colors duration-200 hover:border-copper hover:bg-copper"
              >
                <FileText className="h-3.5 w-3.5" />
                View Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-ink px-5 py-2.5 font-mono text-xs tracking-wider text-ink uppercase transition-colors duration-200 hover:border-copper hover:text-copper"
              >
                Selected Work
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Field Log Ledger — Contact Info prominently at the top */}
          <div className="border border-rule bg-moss/40">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2">
              <span className="font-mono text-[11px] font-semibold tracking-widest text-forest uppercase">
                Field Log
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-copper uppercase">
                <span className="status-blink h-1.5 w-1.5 bg-copper" />
                Active
              </span>
            </div>

            {/* Contact Links Strip at Top of Log */}
            <div className="grid grid-cols-1 divide-y divide-rule border-b border-rule bg-canvas/70 font-mono text-[11px] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="divide-y divide-rule">
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="flex items-center justify-between px-4 py-2.5 text-ink transition-colors hover:bg-canvas hover:text-copper"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="h-3 w-3 shrink-0 text-forest" />
                    <span className="truncate">{SITE_PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
                <a
                  href={SITE_PROFILE.phoneHref}
                  className="flex items-center justify-between px-4 py-2.5 text-ink transition-colors hover:bg-canvas hover:text-copper"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="h-3 w-3 shrink-0 text-forest" />
                    {SITE_PROFILE.phoneDisplay}
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
              </div>
              <div className="divide-y divide-rule border-t border-rule sm:border-t-0">
                <a
                  href={SITE_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 text-ink transition-colors hover:bg-canvas hover:text-copper"
                >
                  <span>GitHub · {SITE_PROFILE.githubHandle}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
                <a
                  href={SITE_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 text-ink transition-colors hover:bg-canvas hover:text-copper"
                >
                  <span>LinkedIn · {SITE_PROFILE.linkedinHandle}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>

            {/* Metadata Details */}
            <dl className="grid grid-cols-1 divide-y divide-rule font-mono text-[11px] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="space-y-3 p-4">
                <div>
                  <dt className="text-[10px] tracking-widest text-ink-muted uppercase">
                    Location
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-ink">
                    <MapPin className="h-3 w-3 shrink-0 text-forest" />
                    {SITE_PROFILE.location}
                  </dd>
                  <dd className="mt-0.5 text-[10px] text-ink-muted">
                    {SITE_PROFILE.coordinates}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] tracking-widest text-ink-muted uppercase">
                    Status
                  </dt>
                  <dd className="mt-0.5 leading-snug text-ink">
                    {SITE_PROFILE.status}
                  </dd>
                </div>
              </div>

              <div className="p-4">
                <dt className="text-[10px] tracking-widest text-ink-muted uppercase">
                  Focus Areas
                </dt>
                <dd className="mt-1 space-y-1 text-ink">
                  {SITE_PROFILE.focusAreas.map((area) => (
                    <div key={area} className="flex items-center gap-1.5">
                      <span className="text-copper">—</span>
                      <span>{area}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column: Prominent Full-Height Portrait Carousel (stacks below text on mobile) */}
        <div className="flex items-center justify-center border-t border-rule bg-moss/45 px-4 py-10 sm:px-6 lg:col-span-6 lg:border-t-0 lg:px-10 lg:py-12">
          <div className="w-full max-w-[380px] sm:max-w-[440px] xl:max-w-[480px]">
            <PortraitCarousel plates={SITE_PROFILE.portraitGallery} />
          </div>
        </div>
      </div>
    </section>
  );
}
