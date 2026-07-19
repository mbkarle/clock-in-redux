"use client";

import { qualityColor } from "@/lib/quality";
import { formatClockTime, formatDay, formatDurationShort } from "@/lib/time";
import { adjustedDurationMs, type SessionLog } from "@/lib/types";

export type LogRowProps = {
  log: SessionLog;
  onRemove?: (id: string) => void;
};

/** One session in the feed: when it ran, how long, and how well it went. */
export function LogRow({ log, onRemove }: LogRowProps) {
  const color = qualityColor(log.quality);

  return (
    <li className="group flex items-center gap-3 rounded-3xl border border-border bg-surface/80 px-4 py-3 transition-colors hover:border-accent">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-on-accent"
        style={{ background: color, boxShadow: `0 4px 14px -6px ${color}` }}
        title={`Quality ${log.quality} of 10`}
      >
        {log.quality}
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-base tabular-nums">
          {formatDurationShort(log.durationMs)}
          <span className="ml-2 text-xs text-foreground-muted">
            → {formatDurationShort(adjustedDurationMs(log))} adjusted
          </span>
        </p>
        <p className="truncate text-xs text-foreground-muted">
          {formatDay(log.startedAt)} · {formatClockTime(log.startedAt)} –{" "}
          {formatClockTime(log.endedAt)}
        </p>
      </div>

      {onRemove ? (
        <button
          type="button"
          onClick={() => onRemove(log.id)}
          aria-label="Delete log"
          className="rounded-full px-2 py-1 text-lg leading-none text-foreground-muted opacity-0 transition-opacity hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
        >
          ×
        </button>
      ) : null}
    </li>
  );
}
