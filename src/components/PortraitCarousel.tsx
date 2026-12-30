"use client";

import { useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PhotoPlate } from "@/data/portfolio";

interface PortraitCarouselProps {
  plates: PhotoPlate[];
}

export function PortraitCarousel({ plates }: PortraitCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = plates.length;
  const current = plates[index] ?? plates[0];

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  if (!current) return null;

  return (
    <figure
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Portrait photo carousel"
      className="border border-rule bg-moss focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-rule bg-moss">
        <img
          src={current.src}
          alt={current.alt}
          loading={index === 0 ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-opacity duration-250 ease-out"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous portrait photo"
              className="absolute top-1/2 left-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-ink/20 bg-canvas/88 text-ink transition-colors hover:border-copper hover:bg-copper hover:text-canvas"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next portrait photo"
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-ink/20 bg-canvas/88 text-ink transition-colors hover:border-copper hover:bg-copper hover:text-canvas"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="absolute right-2 bottom-2 border border-ink/20 bg-canvas/90 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-ink">
              {index + 1} / {total}
            </span>
          </>
        )}
      </div>

      {/* Archival caption + segment indicator */}
      <figcaption className="px-3 py-2">
        <div className="flex items-start justify-between gap-2 font-mono text-[11px] leading-snug text-ink-muted">
          <span>
            <strong className="font-semibold text-forest">{current.figure}</strong>
            {" — "}
            {current.caption}
          </span>
        </div>

        {total > 1 && (
          <div
            className="mt-2 flex items-center gap-1"
            role="tablist"
            aria-label="Select portrait photo"
          >
            {plates.map((plate, i) => {
              const active = i === index;
              return (
                <button
                  key={plate.figure}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Photo ${i + 1}: ${plate.caption}`}
                  onClick={() => setIndex(i)}
                  className={`h-[3px] flex-1 transition-colors duration-200 ${
                    active ? "bg-copper" : "bg-rule hover:bg-forest"
                  }`}
                />
              );
            })}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
