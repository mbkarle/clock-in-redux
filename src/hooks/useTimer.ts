"use client";

import { useCallback, useEffect, useState } from "react";

export type TimerStatus = "idle" | "running" | "paused";

type TimerState = {
  status: TimerStatus;
  /** Epoch ms of the first start since the last reset. */
  startedAt: number | null;
  /** Running time banked before the current run segment. */
  accumulatedMs: number;
  /** Epoch ms the current run segment began, or null when not running. */
  resumedAt: number | null;
};

const IDLE: TimerState = {
  status: "idle",
  startedAt: null,
  accumulatedMs: 0,
  resumedAt: null,
};

const TICK_MS = 100;

const elapsedAt = (state: TimerState, now: number) =>
  state.accumulatedMs + (state.resumedAt === null ? 0 : now - state.resumedAt);

/**
 * A start/pause/reset stopwatch. Elapsed time is derived from wall-clock
 * timestamps, so it stays accurate when the tab is throttled or backgrounded.
 */
export function useTimer() {
  const [state, setState] = useState<TimerState>(IDLE);
  // Only advances while running; when paused, elapsed no longer depends on it.
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (state.status !== "running") return;
    const id = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(id);
  }, [state.status]);

  const start = useCallback(() => {
    const startedNow = Date.now();
    setNow(startedNow);
    setState((prev) =>
      prev.status === "running"
        ? prev
        : {
            status: "running",
            startedAt: prev.startedAt ?? startedNow,
            accumulatedMs: prev.accumulatedMs,
            resumedAt: startedNow,
          },
    );
  }, []);

  const pause = useCallback(() => {
    setState((prev) =>
      prev.status !== "running"
        ? prev
        : {
            ...prev,
            status: "paused",
            accumulatedMs: elapsedAt(prev, Date.now()),
            resumedAt: null,
          },
    );
  }, []);

  const toggle = useCallback(() => {
    if (state.status === "running") pause();
    else start();
  }, [state.status, pause, start]);

  const reset = useCallback(() => setState(IDLE), []);

  return {
    status: state.status,
    startedAt: state.startedAt,
    elapsedMs: elapsedAt(state, now),
    start,
    pause,
    toggle,
    reset,
  };
}
