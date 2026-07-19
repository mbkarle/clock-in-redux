const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

/** Formats a duration as HH:MM:SS. */
export function formatDuration(ms: number): string {
  const safe = Math.max(0, ms);
  return [safe / HOUR, (safe % HOUR) / MINUTE, (safe % MINUTE) / SECOND]
    .map(pad)
    .join(":");
}

/** Formats a duration compactly for dense contexts, e.g. "1h 04m" or "38s". */
export function formatDurationShort(ms: number): string {
  const safe = Math.max(0, ms);
  if (safe >= HOUR) {
    return `${Math.floor(safe / HOUR)}h ${pad((safe % HOUR) / MINUTE)}m`;
  }
  if (safe >= MINUTE) {
    return `${Math.floor(safe / MINUTE)}m ${pad((safe % MINUTE) / SECOND)}s`;
  }
  return `${Math.floor(safe / SECOND)}s`;
}

/** Formats an epoch timestamp as a local clock time, e.g. "2:05 PM". */
export function formatClockTime(epochMs: number): string {
  return new Date(epochMs).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Formats an epoch timestamp as a local day, e.g. "Jul 18". */
export function formatDay(epochMs: number): string {
  return new Date(epochMs).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}
