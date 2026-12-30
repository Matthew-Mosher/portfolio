"use client";

import { useState } from "react";
import { ArrowUpRight, FileText, Images } from "lucide-react";
import {
  PROJECT_TAGS,
  PROJECTS,
  type ProjectItem,
  type ProjectTag,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";
import { SectionHeader } from "./SectionHeader";
import { SpecimenPlate } from "./SpecimenPlate";

export function ProjectsSection() {
  const [selectedTag, setSelectedTag] = useState<ProjectTag>("All");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem>(PROJECTS[0]);
  const [hoveredSlideIdx, setHoveredSlideIdx] = useState<number | null>(null);
  const [modalState, setModalState] = useState<{
    project: ProjectItem;
    slide: number;
  } | null>(null);

  const openProjectModal = (project: ProjectItem, slide = 0) => {
    setModalState({ project, slide });
  };

  const handleSelectRow = (project: ProjectItem) => {
    if (project.id !== hoveredProject.id) {
      setHoveredProject(project);
      setHoveredSlideIdx(null);
    }
  };

  const filteredProjects =
    selectedTag === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(selectedTag));

  const previewProject =
    filteredProjects.find((p) => p.id === hoveredProject.id) ??
    filteredProjects[0] ??
    PROJECTS[0];

  const previewPlateCount = Math.max(previewProject.gallery.length, 1);
  const activePreviewIdx =
    hoveredSlideIdx !== null && hoveredSlideIdx < previewProject.gallery.length
      ? hoveredSlideIdx
      : 0;
  const activePreviewPlate =
    previewProject.gallery[activePreviewIdx] ?? previewProject.primaryPlate;

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="border-b border-rule"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionHeader
          index="03"
          eyebrow="Selected Specimens"
          title="Projects & Hardware Archive"
          meta={`SHOWING ${String(filteredProjects.length).padStart(2, "0")} / ${String(
            PROJECTS.length
          ).padStart(2, "0")} ENTRIES`}
        />

        {/* Hairline Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mb-8 flex flex-wrap gap-2 border-b border-rule pb-4"
        >
          {PROJECT_TAGS.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTag(tag)}
                className={`border px-3 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors duration-200 ${
                  isActive
                    ? "border-forest bg-forest text-canvas"
                    : "border-rule bg-transparent text-ink-muted hover:border-copper hover:text-copper"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Split Ledger + Sticky Preview Plate (Zero Card Soup) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Indexed Ledger Rows */}
          <div className="divide-y divide-rule border-t border-b border-rule lg:col-span-7">
            {filteredProjects.map((project) => {
              const isPreviewed = previewProject.id === project.id;
              const plateCount = Math.max(project.gallery.length, 1);
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => handleSelectRow(project)}
                  onFocus={() => handleSelectRow(project)}
                  className="group relative"
                >
                  <div className="py-5 transition-colors duration-200 hover:bg-moss/45 sm:px-3">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 0)}
                      className="block w-full text-left"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-mono text-xs tracking-wider ${
                              isPreviewed ? "font-semibold text-copper" : "text-forest"
                            }`}
                          >
                            {project.id}
                          </span>
                          <h3 className="font-serif text-xl font-normal tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-forest sm:text-2xl">
                            {project.title}
                          </h3>
                        </div>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {project.year}
                        </span>
                      </div>

                      <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.78] tracking-[0.01em] text-ink-muted [word-spacing:0.06em]">
                        {project.summary}
                      </p>
                    </button>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-[11px] text-ink-muted">
                        {project.stack.slice(0, 5).join(" · ")}
                        {project.stack.length > 5 ? " · +" : ""}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-wider uppercase">
                        {project.reportPdf && (
                          <a
                            href={project.reportPdf.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`View ${project.reportPdf.label} (${project.reportPdf.sizeLabel})`}
                            className="inline-flex items-center gap-1 border border-rule bg-canvas px-2 py-0.5 text-[10px] text-forest transition-colors hover:border-copper hover:text-copper"
                          >
                            <FileText className="h-3 w-3" />
                            Report PDF
                          </a>
                        )}
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <Images className="h-3 w-3 text-forest" />
                          {plateCount} {plateCount === 1 ? "Plate" : "Plates"}
                        </span>
                        <button
                          type="button"
                          onClick={() => openProjectModal(project, 0)}
                          className="inline-flex items-center gap-1 text-forest uppercase transition-colors hover:text-copper group-hover:text-copper"
                        >
                          Inspect
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>

                    {/* Copper hairline underline reveal */}
                    <span
                      aria-hidden="true"
                      className={`mt-4 block h-[1px] origin-left bg-copper transition-transform duration-250 ease-out ${
                        isPreviewed ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </div>

                  {/* Mobile / Tablet inline thumbnail */}
                  <div className="pb-5 sm:px-3 lg:hidden">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 0)}
                      className="block w-full text-left"
                    >
                      <SpecimenPlate
                        plate={project.primaryPlate}
                        aspectClass="aspect-[16/10]"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Sticky Specimen Preview Plate */}
          <aside
            aria-label="Preview plate"
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="sticky top-24">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                <span>
                  ACTIVE PREVIEW //{" "}
                  <strong className="text-copper">{previewProject.id}</strong>
                </span>
                <span>
                  {previewPlateCount} {previewPlateCount === 1 ? "PLATE" : "PLATES"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => openProjectModal(previewProject, activePreviewIdx)}
                className="group block w-full text-left"
              >
                <SpecimenPlate
                  plate={activePreviewPlate}
                  aspectClass="aspect-[16/10]"
                />
              </button>

              {/* Compact Multi-Plate Preview Strip — hover previews above, click opens directly to that plate */}
              {previewProject.gallery.length > 1 && (
                <div
                  className={`mt-2.5 grid gap-1.5 ${
                    previewProject.gallery.length >= 7
                      ? "grid-cols-7"
                      : previewProject.gallery.length === 6
                        ? "grid-cols-6"
                        : "grid-cols-5"
                  }`}
                  onMouseLeave={() => setHoveredSlideIdx(null)}
                >
                  {previewProject.gallery.map((plate, idx) => {
                    const isActiveThumb = idx === activePreviewIdx;
                    return (
                      <button
                        key={plate.figure}
                        type="button"
                        onMouseEnter={() => setHoveredSlideIdx(idx)}
                        onFocus={() => setHoveredSlideIdx(idx)}
                        onClick={() => openProjectModal(previewProject, idx)}
                        title={`Open ${plate.figure} — ${plate.caption}`}
                        className={`aspect-[16/10] cursor-pointer overflow-hidden border transition-colors ${
                          isActiveThumb
                            ? "border-copper ring-1 ring-copper/40"
                            : "border-rule hover:border-copper"
                        } ${
                          plate.bgClass ??
                          (plate.fit === "contain" ? "bg-white" : "bg-moss")
                        }`}
                      >
                        <img
                          src={plate.src}
                          alt={plate.alt}
                          loading="lazy"
                          className={`h-full w-full ${
                            plate.fit === "contain"
                              ? "object-contain p-0.5"
                              : "object-cover"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Quick Key Metrics for Hovered Specimen */}
              <dl className="mt-3 grid grid-cols-2 border border-rule bg-moss/45">
                {previewProject.metrics.slice(0, 2).map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`px-3.5 py-2.5 ${idx === 1 ? "border-l border-rule" : ""}`}
                  >
                    <dt className="font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                      {metric.label}
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs font-semibold text-ink">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-2 font-mono text-[10px] text-ink-muted">
                Click any ledger row or thumbnail to inspect the full write-up &amp; browse all plates.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <ProjectModal
        project={modalState?.project ?? null}
        initialSlide={modalState?.slide ?? 0}
        onClose={() => setModalState(null)}
      />
    </section>
  );
}
