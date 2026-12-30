"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Download, FileText, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { SpecimenPlate } from "./SpecimenPlate";

interface ProjectModalProps {
  project: ProjectItem | null;
  initialSlide?: number;
  onClose: () => void;
}

export function ProjectModal({ project, initialSlide = 0, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(initialSlide);

  const slideCount = project
    ? project.gallery.length > 0
      ? project.gallery.length
      : 1
    : 1;

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    const safeIdx = Math.min(Math.max(initialSlide, 0), slideCount - 1);
    setActiveSlide(safeIdx);
  }, [project?.id, initialSlide, slideCount]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (slideCount > 1 && e.key === "ArrowLeft") goPrev();
      if (slideCount > 1 && e.key === "ArrowRight") goNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, slideCount, goPrev, goNext]);

  if (!project) return null;

  const slides = project.gallery.length > 0 ? project.gallery : [project.primaryPlate];
  const currentPlate = slides[activeSlide] ?? project.primaryPlate;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-ink bg-canvas">
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-rule bg-moss px-5 py-4 sm:px-7">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-forest uppercase">
              <span className="text-copper">{project.id}</span>
              {" // "}
              {project.year}
              {" // "}
              {project.tags.join(" · ")}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-serif text-2xl font-normal tracking-[-0.02em] text-ink sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close specimen detail view"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-rule bg-canvas text-ink transition-colors hover:border-copper hover:text-copper"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
          {/* Inline TODO Notice if placeholders exist */}
          {project.todoNote && (
            <div className="mb-6 border border-copper/50 bg-copper/8 px-4 py-2.5 font-mono text-[11px] text-copper">
              {project.todoNote}
            </div>
          )}

          {/* Archival Plate Gallery */}
          <div className="mb-8">
            <div className="relative">
              <SpecimenPlate
                plate={currentPlate}
                aspectClass="aspect-[16/10]"
                priority
              />

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo plate"
                    className="absolute top-[42%] left-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-ink/25 bg-canvas/92 text-ink transition-colors hover:border-copper hover:bg-copper hover:text-canvas sm:left-3.5"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo plate"
                    className="absolute top-[42%] right-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-ink/25 bg-canvas/92 text-ink transition-colors hover:border-copper hover:bg-copper hover:text-canvas sm:right-3.5"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip + Counter */}
            {slides.length > 1 && (
              <div className="mt-3">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                  <span>
                    Plate {activeSlide + 1} / {slides.length}
                  </span>
                  <span className="hidden sm:inline">
                    Use ← / → keys or select a thumbnail
                  </span>
                </div>
                <div
                  className={`grid grid-cols-4 gap-2 ${
                    slides.length >= 7 ? "sm:grid-cols-7" : "sm:grid-cols-6"
                  }`}
                >
                  {slides.map((slide, idx) => {
                    const isSelected = idx === activeSlide;
                    return (
                      <button
                        key={slide.figure}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-current={isSelected ? "true" : undefined}
                        className={`group flex flex-col overflow-hidden border text-left transition-colors ${
                          isSelected
                            ? "border-copper bg-copper/10"
                            : "border-rule bg-canvas hover:border-forest"
                        }`}
                      >
                        <div
                          className={`aspect-[16/10] w-full overflow-hidden border-b border-rule ${
                            slide.bgClass ??
                            (slide.fit === "contain" ? "bg-white" : "bg-moss")
                          }`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            loading="lazy"
                            className={`h-full w-full ${
                              slide.fit === "contain"
                                ? "object-contain p-0.5"
                                : "object-cover"
                            }`}
                          />
                        </div>
                        <span
                          className={`px-1.5 py-1 font-mono text-[9px] tracking-wider uppercase ${
                            isSelected ? "font-semibold text-copper" : "text-ink-muted"
                          }`}
                        >
                          {slide.figure}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Key Outcome Metrics Strip */}
          <dl className="mb-8 grid grid-cols-2 border border-rule bg-moss/50 sm:grid-cols-4 sm:divide-x sm:divide-rule">
            {project.metrics.map((m, idx) => (
              <div
                key={m.label}
                className={`px-4 py-3 ${
                  idx >= 2 ? "border-t border-rule sm:border-t-0" : ""
                } ${idx % 2 === 1 ? "border-l border-rule sm:border-l-0" : ""}`}
              >
                <dt className="font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                  {m.label}
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Problem -> Constraints/Architecture -> Implementation -> Outcome */}
          <div className="divide-y divide-rule border-t border-b border-rule">
            {[
              { step: "01", heading: "Problem", body: project.problem },
              {
                step: "02",
                heading: "Constraints & Architecture",
                body: project.architecture,
              },
              { step: "03", heading: "Implementation", body: project.implementation },
              { step: "04", heading: "Outcome & Metrics", body: project.outcome },
            ].map((section) => (
              <div
                key={section.step}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-6"
              >
                <h4 className="font-mono text-xs font-semibold tracking-wider text-forest uppercase md:col-span-3">
                  <span className="mr-1.5 text-copper">{section.step}.</span>
                  {section.heading}
                </h4>
                <p className="max-w-[65ch] text-[15px] leading-[1.82] tracking-[0.008em] text-ink [word-spacing:0.05em] sm:text-base md:col-span-9">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          {/* Project Report PDF View / Download Strip */}
          {project.reportPdf && (
            <div className="mb-8 flex flex-col gap-3 border border-rule bg-moss/50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 shrink-0 text-forest" />
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                    {project.reportPdf.label}
                  </p>
                  <p className="font-mono text-[10px] text-ink-muted">
                    PDF Document · {project.reportPdf.sizeLabel}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={project.reportPdf.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-ink bg-canvas px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-ink uppercase transition-colors hover:border-copper hover:text-copper"
                >
                  View PDF
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={project.reportPdf.href}
                  download={project.reportPdf.downloadName}
                  className="inline-flex items-center gap-1.5 border border-forest bg-forest px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-canvas uppercase transition-colors hover:border-copper hover:bg-copper"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          )}

          {/* Stack & External Links Footer */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="font-mono text-[11px] leading-relaxed text-ink-muted">
              <span className="mr-2 font-semibold text-forest uppercase">Stack:</span>
              {project.stack.join(" · ")}
            </div>

            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-forest bg-forest px-3.5 py-2 font-mono text-xs tracking-wider text-canvas uppercase transition-colors hover:border-copper hover:bg-copper"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
