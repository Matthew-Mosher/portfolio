import { NavRail } from "@/components/NavRail";
import { HomeSection } from "@/components/HomeSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
// TODO: Uncomment InterestsSection import & JSX below when ready to publish.
// import { InterestsSection } from "@/components/InterestsSection";
import { ContactSection } from "@/components/ContactSection";
import { SITE_PROFILE } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-ink focus:bg-canvas focus:px-3 focus:py-2 focus:font-mono focus:text-xs"
      >
        Skip to main content
      </a>

      <NavRail />

      <main id="main-content">
        <HomeSection />
        <ResumeSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        {/* <InterestsSection /> */}
        <ContactSection />
      </main>

      <footer className="bg-moss/60">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-6 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>
            © {new Date().getFullYear()} {SITE_PROFILE.name} — {SITE_PROFILE.location}
          </p>
          <p>matthewmosher.dev</p>
        </div>
      </footer>
    </div>
  );
}
