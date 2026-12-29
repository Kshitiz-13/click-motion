export const between = (min: number, max: number) => min + Math.random() * (max - min);

export const pick = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

export const repeat = <T>(count: number, make: (index: number) => T) =>
  Array.from({ length: count }, (_, i) => make(i));

export const polar = (angle: number, radius: number) => [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;

/** Angles spread evenly round a circle, each nudged so it never looks stamped. */
export function spread(count: number, jitter = 0.35) {
  const start = Math.random() * Math.PI * 2;
  const step = (Math.PI * 2) / count;
  return repeat(count, (i) => start + step * (i + between(-jitter, jitter)));
}
