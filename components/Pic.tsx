/* Native <img> with two hand-compressed WebP widths per photo.
   next.config sets images.unoptimized, so nothing goes through the
   Vercel optimizer; the browser picks the smaller file when it is enough.
   width/height are the large file's intrinsic size (reserves the aspect ratio). */

// name: [small width, large width, large height]
const W: Record<string, [number, number, number]> = {
  reach: [760, 1500, 2250], straps: [760, 1500, 2250], "lunge-smile": [760, 1500, 2250], ball: [760, 1500, 2250],
  "lunge-weights": [760, 1500, 2000], "kneel-reach": [760, 1500, 2000], "glute-lunge": [760, 1500, 2000],
  "group-neon": [760, 1500, 2250], "ring-man": [760, 1500, 2000], "press-overhead": [760, 1500, 1875],
  stretch: [760, 1500, 2666], row: [760, 1500, 2250], prenatal: [760, 1500, 2666], "group-lunge": [760, 1500, 2000],
  "team-portrait": [760, 1500, 2250], "class-lunge": [760, 1500, 2000], coach: [760, 1500, 2250],
  adjust: [760, 1500, 2250], "studio-wide": [760, 1500, 2000], "ring-lunge": [760, 1500, 2000],
  team: [1000, 2000, 1222], "blackcard-dark": [1000, 2000, 1335],
};

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  pos?: string;
  className?: string;
};

export default function Pic({ name, alt, sizes = "50vw", priority = false, pos, className }: Props) {
  const [sm, lg, h] = W[name] ?? [760, 1500, 2000];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-sm.webp ${sm}w, /images/${name}.webp ${lg}w`}
      sizes={sizes}
      alt={alt}
      width={lg}
      height={h}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className ? `pic ${className}` : "pic"}
      style={pos ? { objectPosition: pos } : undefined}
    />
  );
}
