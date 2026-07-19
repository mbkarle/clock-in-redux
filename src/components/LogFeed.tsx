"use client";

import { LogRow } from "./LogRow";
import { formatDurationShort } from "@/lib/time";
import { adjustedDurationMs, type SessionLog } from "@/lib/types";

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

export type LogFeedProps = {
  logs: SessionLog[];
  loaded: boolean;
  onRemove?: (id: string) => void;
};

/** The session history, newest first, with totals across all logs. */
export function LogFeed({ logs, loaded, onRemove }: LogFeedProps) {
  const total = sum(logs.map((l) => l.durationMs));
  const adjusted = sum(logs.map(adjustedDurationMs));

  return (
    <section className="flex w-full flex-col gap-4" aria-label="Session log">
      <header className="flex items-baseline justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground-muted">
          Log
        </h2>
        {logs.length > 0 ? (
          <p className="font-mono text-xs tabular-nums text-foreground-muted">
            {formatDurationShort(total)} · {formatDurationShort(adjusted)}{" "}
            adjusted
          </p>
        ) : null}
      </header>

      {!loaded ? (
        <p className="text-sm text-foreground-muted">Loading…</p>
      ) : logs.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-foreground-muted">
          No sessions yet. Start the timer, then log it when you&apos;re done.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {logs.map((log) => (
            <LogRow key={log.id} log={log} onRemove={onRemove} />
          ))}
        </ul>
      )}
    </section>
  );
}
