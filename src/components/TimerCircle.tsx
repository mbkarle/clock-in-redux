"use client";

import { formatDuration } from "@/lib/time";
import type { TimerStatus } from "@/hooks/useTimer";
import styles from "./TimerCircle.module.css";

const RADIUS = 48;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const MINUTE = 60_000;

const LABELS: Record<TimerStatus, string> = {
  idle: "Ready",
  running: "Clocked in",
  paused: "Paused",
};

export type TimerCircleProps = {
  elapsedMs: number;
  status: TimerStatus;
  /** Fired on click, Enter, or Space while focused. */
  onToggle: () => void;
};

/** The timer readout: a glowing dial that starts and pauses on activation. */
export function TimerCircle({ elapsedMs, status, onToggle }: TimerCircleProps) {
  const minuteProgress = (elapsedMs % MINUTE) / MINUTE;
  const statusClass = status === "idle" ? "" : styles[status];

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        status === "running" ? "Pause timer" : "Start timer"
      }
      className={`${styles.circle} ${statusClass}`}
    >
      <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
        <circle className={styles.ringTrack} cx="50" cy="50" r={RADIUS} />
        <circle
          className={styles.ringProgress}
          cx="50"
          cy="50"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - minuteProgress)}
          opacity={status === "idle" ? 0 : 1}
        />
      </svg>

      <div className="flex flex-col items-center gap-3">
        <time className={styles.readout} dateTime={`PT${Math.round(elapsedMs / 1000)}S`}>
          {formatDuration(elapsedMs)}
        </time>
        <span className={`${styles.label} text-foreground-muted`}>
          {LABELS[status]}
        </span>
      </div>
    </button>
  );
}
