import Image from "next/image";
import { LeafGlyph } from "./Botanicals";

/**
 * Image slot that looks finished before there are photographs.
 * Pass a path from site.config images{} — if it is empty, a drawn botanical
 * panel is rendered instead, in the same shape and proportion, so layouts
 * never collapse while you are waiting on a photo shoot.
 */
export function ImageFrame({
  src,
  alt,
  className,
  shape = "leaf",
  ratio = "4 / 5",
  caption,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  src?: string;
  alt: string;
  className?: string;
  shape?: "leaf" | "leaf-flip" | "arch" | "square";
  ratio?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const shapeClass =
    shape === "leaf"
      ? "leaf"
      : shape === "leaf-flip"
        ? "leaf-flip"
        : shape === "arch"
          ? "rounded-[12rem_12rem_1rem_1rem]"
          : "rounded-2xl";

  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden border border-tulsi/12 bg-shell ${shapeClass}`}
        style={{ aspectRatio: ratio }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_100%_at_20%_0%,#F3E4BC_0%,#EDE4CE_55%,#E3D8BE_100%)]">
            <LeafGlyph className="h-2/5 w-2/5 animate-sway text-leaf/30" strokeWidth={1} />
            <span className="absolute bottom-4 left-0 right-0 px-5 text-center font-mono text-2xs uppercase tracking-[0.16em] text-leaf/60">
              {alt}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
