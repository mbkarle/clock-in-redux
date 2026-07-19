import type { SessionLog } from "@/lib/types";

/**
 * Backend-agnostic persistence for logs. Methods are async so that a remote
 * backend (postgres, an API route) can replace the browser implementation
 * without touching callers.
 */
export type LogStore = {
  /** All logs, most recent first. */
  list(): Promise<SessionLog[]>;
  save(log: SessionLog): Promise<void>;
  remove(id: string): Promise<void>;
  clear(): Promise<void>;
};
