"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_PROFILE } from "@/data/portfolio";

export function NavRail() {
  const [activeId, setActiveId] = useState<string>("home");
  const [progress, setProgress] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(Math.max(scrollTop / maxScroll, 0), 1));

      // Determine active section based on viewport anchor offset
      const triggerY = scrollTop + 140;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const elevationFeet = Math.round(progress * 4280);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-canvas/95">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Monospace Station Identifier */}
        <a
          href="#home"
          className="group flex items-center gap-3 font-mono text-xs tracking-wider text-ink transition-colors hover:text-forest"
        >
          <span className="inline-block h-2 w-2 bg-copper transition-transform duration-200 group-hover:scale-125" />
          <span className="font-semibold uppercase">M. Mosher</span>
          <span className="hidden text-ink-muted sm:inline">{"// FIELD INDEX"}</span>
        </a>

        {/* Desktop Index Links */}
        <nav aria-label="Primary sections" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-2.5 py-1.5 font-mono text-[11px] tracking-wider transition-colors duration-200 ${
                  isActive
                    ? "text-ink font-semibold"
                    : "text-ink-muted hover:text-forest"
                }`}
              >
                <span className={`mr-1 ${isActive ? "text-copper" : "text-ink-muted/70"}`}>
                  {item.num}.
                </span>
                {item.label}
                <span
                  className={`absolute right-2.5 bottom-0 left-2.5 h-[2px] bg-copper transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Tablet/Desktop Elevation Readout + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1 font-mono text-[10px] tracking-widest text-ink-muted xl:inline-flex">
            <span>ELV {String(elevationFeet).padStart(4, "0")} FT</span>
            {elevationFeet === 67 && (
              <svg
                viewBox="0 0 20 14"
                width="16"
                height="11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-label="6-7"
                className="inline-block opacity-85"
              >
                {/* Minimal monochrome hands-alternating 6-7 glyph blended in ink-muted */}
                <path d="M2.5 9.5V5.5C2.5 4.8 3.5 4.8 3.5 5.5V7.5M3.5 5.2C3.5 4.4 4.7 4.4 4.7 5.2V7.5M4.7 5.6C4.7 4.9 5.9 4.9 5.9 5.6V7.8M5.9 6.8C6.6 6.8 7 7.3 7 8V9.5C7 11 5.8 12 4.3 12C3.2 12 2.5 11.1 2.5 9.5Z" />
                <path d="M2 3.2L3.8 1.6L5.6 3.2" />
                <path d="M13 8.5V4.5C13 3.8 14 3.8 14 4.5V6.5M14 4.2C14 3.4 15.2 3.4 15.2 4.2V6.5M15.2 4.6C15.2 3.9 16.4 3.9 16.4 4.6V6.8M16.4 5.8C17.1 5.8 17.5 6.3 17.5 7V8.5C17.5 10 16.3 11 14.8 11C13.7 11 13 10.1 13 8.5Z" />
                <path d="M13.5 12.2L15.3 13.6L17.1 12.2" />
              </svg>
            )}
          </span>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden border border-forest bg-forest px-3 py-1 font-mono text-[11px] tracking-wider text-canvas transition-colors duration-200 hover:border-copper hover:bg-copper md:inline-flex"
          >
            PDF CV
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center border border-rule text-ink transition-colors hover:border-copper hover:text-copper lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked Topographic Elevation Tick Bar */}
      <div
        aria-hidden="true"
        className="relative h-[3px] w-full overflow-hidden bg-moss"
      >
        {/* Subtle repeating elevation ruler ticks */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, #CBC6B8 0px, #CBC6B8 1px, transparent 1px, transparent 24px)",
          }}
        />
        <div
          className="h-full origin-left bg-copper transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile sections"
          className="border-t border-rule bg-canvas lg:hidden"
        >
          <div className="divide-y divide-rule px-4 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3 font-mono text-xs tracking-wider ${
                    isActive ? "font-semibold text-copper" : "text-ink"
                  }`}
                >
                  <span>
                    <span className="mr-2 text-ink-muted">{item.num}.</span>
                    {item.label}
                  </span>
                  {isActive && <span className="h-1.5 w-1.5 bg-copper" />}
                </a>
              );
            })}
            <div className="flex items-center justify-between py-3">
              <span className="font-mono text-[11px] text-ink-muted">
                {SITE_PROFILE.location}
              </span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="border border-forest bg-forest px-3 py-1.5 font-mono text-[11px] tracking-wider text-canvas"
              >
                Download PDF
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
