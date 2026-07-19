"use client";

import { qualityColor } from "@/lib/quality";

export const QUALITY_SCALE = Array.from({ length: 11 }, (_, i) => i);

export type QualityPickerProps = {
  value: number;
  onChange: (value: number) => void;
  /** Distinguishes the radio group when several are on the page. */
  name?: string;
};

/**
 * A 0-10 quality scale. Native radios give arrow-key navigation and screen
 * reader semantics for free.
 */
export function QualityPicker({
  value,
  onChange,
  name = "quality",
}: QualityPickerProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="sr-only">Session quality, 0 to 10</legend>
      {/* One column per score so the scale always reads as a single row. */}
      <div className="grid grid-cols-11 gap-1.5">
        {QUALITY_SCALE.map((score) => {
          const selected = score === value;
          return (
            <label
              key={score}
              className={`relative flex aspect-square w-full cursor-pointer items-center justify-center rounded-full border text-xs font-medium transition-all duration-150 hover:scale-105 ${
                selected
                  ? "border-transparent text-white"
                  : "border-border text-foreground-muted hover:text-foreground"
              }`}
              style={
                selected
                  ? {
                      background: qualityColor(score),
                      boxShadow: `0 6px 18px -8px ${qualityColor(score)}`,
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
      <div className="flex justify-between px-1 text-[11px] text-foreground-muted">
        <span>Scattered</span>
        <span>Locked in</span>
      </div>
    </fieldset>
  );
}
