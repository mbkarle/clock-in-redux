"use client";

import { useHotkeys, type HotkeyMap } from "@/hooks/useHotkeys";
import { qualityColor } from "@/lib/quality";

export const MAX_QUALITY = 10;
export const QUALITY_SCALE = Array.from(
  { length: MAX_QUALITY + 1 },
  (_, i) => i,
);

/**
 * Digits 1-9 pick themselves and 0 picks 10, the rating convention that keeps
 * every score one keystroke away with no waiting to disambiguate "1" from
 * "10". Backspace reaches 0, which is otherwise left to the arrows.
 */
function digitHotkeys(onChange: (value: number) => void): HotkeyMap {
  const map: HotkeyMap = {
    "0": () => onChange(MAX_QUALITY),
    backspace: () => onChange(0),
  };
  for (let digit = 1; digit < MAX_QUALITY; digit++) {
    map[String(digit)] = () => onChange(digit);
  }
  return map;
}

export type QualityPickerProps = {
  value: number;
  onChange: (value: number) => void;
  /** Distinguishes the radio group when several are on the page. */
  name?: string;
  /** Whether digit keys select a score. */
  hotkeys?: boolean;
};

/**
 * A 0-10 quality scale. Native radios give arrow-key navigation and screen
 * reader semantics for free; digit keys add a direct jump to any score.
 */
export function QualityPicker({
  value,
  onChange,
  name = "quality",
  hotkeys = true,
}: QualityPickerProps) {
  useHotkeys(digitHotkeys(onChange), hotkeys);

  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="sr-only">Session quality, 0 to 10</legend>

      {/* One column per score so the scale always reads as a single row. */}
      <div className="grid grid-cols-11 gap-1.5">
        {QUALITY_SCALE.map((score) => {
          const selected = score === value;
          return (
            <label
              key={score}
              className={`relative flex aspect-square w-full cursor-pointer items-center justify-center rounded-full border text-xs font-semibold transition-all duration-150 hover:scale-110 ${
                selected
                  ? "scale-110 border-transparent text-on-accent"
                  : "border-border bg-surface-muted text-foreground-muted hover:text-foreground"
              }`}
              style={
                selected
                  ? {
                      background: qualityColor(score),
                      boxShadow: `0 6px 16px -6px ${qualityColor(score)}`,
                    }
                  : undefined
              }
            >
              <input
                type="radio"
                name={name}
                value={score}
                checked={selected}
                onChange={() => onChange(score)}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {score}
            </label>
          );
        })}
      </div>

      {/* A filled track makes the score legible as a magnitude, not just a pip. */}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full transition-all duration-200"
          style={{
            width: `${(value / MAX_QUALITY) * 100}%`,
            background: `linear-gradient(90deg, ${qualityColor(0)}, ${qualityColor(value)})`,
          }}
        />
      </div>

      <div className="flex items-baseline justify-between text-[11px] text-foreground-muted">
        <span>Scattered</span>
        <span className="font-mono opacity-70">Hotkeys: 1–9 · 0 = 10</span>
        <span>Locked in</span>
      </div>
    </fieldset>
  );
}
