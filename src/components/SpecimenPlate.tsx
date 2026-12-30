import type { PhotoPlate } from "@/data/portfolio";

interface SpecimenPlateProps {
  plate: PhotoPlate;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
  priority?: boolean;
}

export function SpecimenPlate({
  plate,
  className = "",
  aspectClass,
  showCaption = true,
  priority = false,
}: SpecimenPlateProps) {
  const aspect = aspectClass ?? plate.aspect ?? "aspect-[16/10]";
  const fitClass = plate.fit === "contain" ? "object-contain p-2 sm:p-3" : "object-cover";
  const frameBg = plate.bgClass ?? (plate.fit === "contain" ? "bg-white" : "bg-moss");

  return (
    <figure className={`border border-rule bg-moss ${className}`}>
      <div
        className={`relative w-full overflow-hidden border-b border-rule ${aspect} ${frameBg}`}
      >
        <img
          src={plate.src}
          alt={plate.alt}
          loading={priority ? "eager" : "lazy"}
          className={`h-full w-full ${fitClass} transition-transform duration-300 ease-out group-hover:scale-[1.015]`}
        />
        {plate.isPlaceholder && (
          <span className="absolute right-2.5 bottom-2.5 border border-copper/50 bg-canvas/95 px-2 py-0.5 font-mono text-[10px] tracking-wider text-copper">
            PHOTO SLOT
          </span>
        )}
      </div>
      {showCaption && (
        <figcaption className="flex items-start justify-between gap-3 px-3 py-2 font-mono text-[11px] leading-snug text-ink-muted">
          <span>
            <strong className="font-semibold text-forest">{plate.figure}</strong>
            {" — "}
            {plate.caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
