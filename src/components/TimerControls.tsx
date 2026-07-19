"use client";

import { Button } from "./Button";
import type { TimerStatus } from "@/hooks/useTimer";

export type TimerControlsProps = {
  status: TimerStatus;
  /** True once any time has accrued since the last reset. */
  hasElapsed: boolean;
  onToggle: () => void;
  onLog: () => void;
  onReset: () => void;
};

export function TimerControls({
  status,
  hasElapsed,
  onToggle,
  onLog,
  onReset,
}: TimerControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="primary" onClick={onToggle} hint="Space">
        {status === "running" ? "Pause" : hasElapsed ? "Resume" : "Start"}
      </Button>
      <Button onClick={onLog} disabled={!hasElapsed} hint="L">
        Log
      </Button>
      <Button variant="ghost" onClick={onReset} disabled={!hasElapsed} hint="R">
        Reset
      </Button>
    </div>
  );
}
