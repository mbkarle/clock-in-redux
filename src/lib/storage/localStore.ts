import type { SessionLog } from "@/lib/types";
import type { LogStore } from "./types";

const KEY = "clock-in:logs:v1";

const isLog = (value: unknown): value is SessionLog => {
  if (typeof value !== "object" || value === null) return false;
  const log = value as Record<string, unknown>;
  return (
    typeof log.id === "string" &&
    typeof log.startedAt === "number" &&
    typeof log.endedAt === "number" &&
    typeof log.durationMs === "number" &&
    typeof log.quality === "number"
  );
};

function read(): SessionLog[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isLog) : [];
  } catch {
    // Corrupt or unavailable storage: start clean rather than crashing the app.
    return [];
  }
}

function write(logs: SessionLog[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(logs));
  } catch {
    // Quota or private-mode failures shouldn't break logging in the UI.
  }
}

/** Browser-backed store. Only construct where `window` is available. */
export function createLocalStore(): LogStore {
  const sorted = () => read().sort((a, b) => b.endedAt - a.endedAt);
  return {
    async list() {
      return sorted();
    },
    async save(log) {
      write([log, ...read().filter((l) => l.id !== log.id)]);
    },
    async remove(id) {
      write(read().filter((l) => l.id !== id));
    },
    async clear() {
      write([]);
    },
  };
}
