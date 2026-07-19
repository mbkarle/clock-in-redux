import type { SessionLog } from "@/lib/types";
import type { LogStore } from "./types";

const byRecency = (a: SessionLog, b: SessionLog) => b.endedAt - a.endedAt;

/** In-memory store. Used on the server, where no browser storage exists. */
export function createMemoryStore(seed: SessionLog[] = []): LogStore {
  let logs = [...seed];
  return {
    async list() {
      return [...logs].sort(byRecency);
    },
    async save(log) {
      logs = [log, ...logs.filter((l) => l.id !== log.id)];
    },
    async remove(id) {
      logs = logs.filter((l) => l.id !== id);
    },
    async clear() {
      logs = [];
    },
  };
}
