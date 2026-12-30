"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp, Download, Link2 } from "lucide-react";
import { COURSEWORK_INDEX, EDUCATION } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ResumeSection() {
  const [copiedLink, setCopiedLink] = useState(false);
  const [showFullIndex, setShowFullIndex] = useState(false);

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}/#resume`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <section
      id="resume"
      aria-label="Resume and Education"
      className="border-b border-rule bg-moss/50"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionHeader
          index="02"
          eyebrow="Curriculum Vitae & Academics"
          title="Resume & Education"
          meta="UNIVERSITY OF CALIFORNIA, SANTA CRUZ"
        />

        {/* Resume Action Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-rule bg-canvas px-4 py-3.5 sm:px-5">
          <div className="font-mono text-xs text-ink-muted">
            <span className="font-semibold text-ink">Matthew Mosher</span>
            <span className="mx-2 text-rule">|</span>
            <span>M.S. CSE &amp; B.S. CE · UC Santa Cruz</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/resume.pdf"
              download="Matthew_Mosher_Resume.pdf"
              className="inline-flex items-center gap-2 border border-forest bg-forest px-4 py-2 font-mono text-xs tracking-wider text-canvas uppercase transition-colors duration-200 hover:border-copper hover:bg-copper"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 border border-rule bg-canvas px-3.5 py-2 font-mono text-xs tracking-wider text-ink-muted uppercase transition-colors duration-200 hover:border-copper hover:text-copper"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-forest" />
                  <span className="text-forest">Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Editorial Degree Blocks */}
        <div className="divide-y divide-rule border border-rule bg-canvas">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="grid grid-cols-1 gap-4 px-5 py-6 sm:px-6 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs tracking-wider text-copper">
                  {edu.period}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  GPA: <strong className="text-ink">{edu.gpa}</strong> / 4.00
                </p>
                <p className="mt-2 text-sm text-forest">{edu.institution}</p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-ink">
                  {edu.degree}
                </h3>

                <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
                  <span className="mr-2 font-semibold text-forest uppercase">
                    Selected Coursework:
                  </span>
                  {edu.coreCoursework.join("  |  ")}
                </p>

                {edu.note && (
                  <p className="mt-2.5 text-xs italic text-ink-muted">
                    {edu.note}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Honors & Leadership Row */}
          <div className="grid grid-cols-1 gap-4 bg-moss/45 px-5 py-5 sm:px-6 md:grid-cols-12 md:gap-8">
            <p className="font-mono text-xs font-semibold tracking-wider text-forest uppercase md:col-span-4">
              Honors &amp; Campus Groups
            </p>
            <div className="grid grid-cols-1 gap-3 text-sm text-ink sm:grid-cols-2 md:col-span-8">
              <div>
                <p className="font-medium">Tau Beta Pi Engineering Honor Society</p>
                <p className="font-mono text-[11px] text-ink-muted">
                  Chapter Treasurer · 2024 – 2026
                </p>
              </div>
              <div>
                <p className="font-medium">UCSC Backpacking Club</p>
                <p className="font-mono text-[11px] text-ink-muted">
                  Trip Officer · 2024 – 2026
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Full Coursework Index */}
        <div className="mt-6 border border-rule bg-canvas">
          <button
            type="button"
            onClick={() => setShowFullIndex((prev) => !prev)}
            aria-expanded={showFullIndex}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left font-mono text-xs tracking-wider text-ink uppercase transition-colors hover:bg-moss/50 hover:text-copper"
          >
            <span>
              {showFullIndex ? "Hide" : "Browse"} Complete Coursework Index (
              {COURSEWORK_INDEX.reduce((sum, g) => sum + g.courses.length, 0)} entries)
            </span>
            {showFullIndex ? (
              <ChevronUp className="h-4 w-4 text-copper" />
            ) : (
              <ChevronDown className="h-4 w-4 text-forest" />
            )}
          </button>

          {showFullIndex && (
            <div className="divide-y divide-rule border-t border-rule px-5 py-2 sm:px-6">
              {COURSEWORK_INDEX.map((group) => (
                <div key={group.group} className="py-5">
                  <h4 className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-forest uppercase">
                    {group.group}
                  </h4>
                  <ul className="divide-y divide-rule/60">
                    {group.courses.map((course) => (
                      <li
                        key={course.code}
                        className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-12 sm:gap-4"
                      >
                        <span className="font-mono text-xs font-medium text-copper sm:col-span-2">
                          {course.code}
                        </span>
                        <span className="text-sm font-medium text-ink sm:col-span-4">
                          {course.title}
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted sm:col-span-6">
                          {course.focus}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
