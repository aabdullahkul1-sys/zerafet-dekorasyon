import { workMeta } from "@/lib/work-meta";

export function WorkImage({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const meta = workMeta[src];
  const stem = src.replace(/^\/works\//, "").replace(/\.(jpe?g|png)$/i, "");
  const set = (ext: string) => `/works/opt/${stem}-800.${ext} 800w, /works/opt/${stem}-1600.${ext} 1600w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        className={className}
        width={meta?.w}
        height={meta?.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
