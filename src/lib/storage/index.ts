import { createLocalStore } from "./localStore";
import { createMemoryStore } from "./memoryStore";
import type { LogStore } from "./types";

export type { LogStore } from "./types";
export { createLocalStore } from "./localStore";
export { createMemoryStore } from "./memoryStore";

/**
 * The store the app runs against. Swap this single call to move the app onto a
 * different backend.
 */
export function createDefaultStore(): LogStore {
  return typeof window === "undefined" ? createMemoryStore() : createLocalStore();
}
