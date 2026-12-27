import images from "@/data/images.json";

type Props = { name: string; alt: string; sizes: string; priority?: boolean };
const manifest = images as Record<string, { width: number; height: number; widths: number[] }>;

export function Photo({ name, alt, sizes, priority = false }: Props) {
  const image = manifest[name];
  if (!image) return null;
  return (
    <img
      src={`/images/${name}-${image.width}.webp`}
      srcSet={image.widths.map((width) => `/images/${name}-${width}.webp ${width}w`).join(", ")}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
