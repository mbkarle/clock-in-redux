/** A completed work session, recorded when the user logs the timer. */
export type SessionLog = {
  id: string;
  /** Epoch ms when the timer first started. */
  startedAt: number;
  /** Epoch ms when the session was logged. */
  endedAt: number;
  /** Accumulated running time in ms, excluding paused stretches. */
  durationMs: number;
  /** Self-reported focus quality, 0-10. */
  quality: number;
};

/** Duration weighted by the quality score: 10 counts fully, 0 not at all. */
export function adjustedDurationMs(log: SessionLog): number {
  return log.durationMs * (log.quality / 10);
}
