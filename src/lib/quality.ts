/**
 * Maps a 0-10 quality score onto the pastel scale: cool and dim at the low
 * end, warm and saturated at the high end.
 */
export function qualityColor(quality: number): string {
  const t = Math.min(1, Math.max(0, quality / 10));
  const hue = 205 + 60 * t; // sky blue -> violet
  const saturation = 45 + 35 * t;
  const lightness = 72 - 10 * t;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
}
