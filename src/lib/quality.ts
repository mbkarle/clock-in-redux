/**
 * Maps a 0-10 quality score onto the warm pastel scale: a pale, muted rose at
 * the low end warming into a saturated amber at the high end.
 */
export function qualityColor(quality: number): string {
  const t = Math.min(1, Math.max(0, quality / 10));
  const hue = (340 + 50 * t) % 360; // dusty rose -> amber
  const saturation = 50 + 40 * t;
  const lightness = 76 - 12 * t;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
}
