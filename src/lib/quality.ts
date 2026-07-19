/**
 * Maps a 0-10 quality score onto the pastel scale: a cool, quiet sky blue at
 * the low end warming through mint into a sunny yellow at the high end.
 */
export function qualityColor(quality: number): string {
  const t = Math.min(1, Math.max(0, quality / 10));
  const hue = 202 - 154 * t; // sky blue -> mint -> yellow
  const saturation = 58 + 32 * t;
  const lightness = 74 - 8 * t;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
}
