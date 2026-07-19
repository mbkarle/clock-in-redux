"use client";

import { useState } from "react";
import { LogDialog } from "./LogDialog";
import { LogFeed } from "./LogFeed";
import { TimerCircle } from "./TimerCircle";
import { TimerControls } from "./TimerControls";
import { useHotkeys } from "@/hooks/useHotkeys";
import { useLogs } from "@/hooks/useLogs";
import { useTimer } from "@/hooks/useTimer";

/** Wires the timer, the log dialog, and the feed together. */
export function ClockIn() {
  const timer = useTimer();
  const { logs, loaded, add, remove } = useLogs();
  const [logging, setLogging] = useState(false);

  const hasElapsed = timer.elapsedMs > 0;

  const openLog = () => {
    if (!hasElapsed) return;
    timer.pause();
    setLogging(true);
  };

  const confirmLog = async (quality: number) => {
    if (timer.startedAt === null) return;
    setLogging(false);
    await add({
      id: crypto.randomUUID(),
      startedAt: timer.startedAt,
      endedAt: Date.now(),
      durationMs: timer.elapsedMs,
      quality,
    });
    timer.reset();
  };

  useHotkeys(
    {
      " ": timer.toggle,
      l: openLog,
      r: timer.reset,
    },
    !logging,
  );

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12 px-6 py-12 lg:flex-row lg:items-start lg:justify-center lg:gap-16 lg:py-20">
      <div className="flex flex-col items-center gap-8">
        <h1 className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground-muted">
          Clock-In
        </h1>
        <TimerCircle
          elapsedMs={timer.elapsedMs}
          status={timer.status}
          onToggle={timer.toggle}
        />
        <TimerControls
          status={timer.status}
          hasElapsed={hasElapsed}
          onToggle={timer.toggle}
          onLog={openLog}
          onReset={timer.reset}
        />
      </div>

      <div className="w-full max-w-md lg:pt-16">
        <LogFeed logs={logs} loaded={loaded} onRemove={remove} />
      </div>

      <LogDialog
        open={logging}
        durationMs={timer.elapsedMs}
        onCancel={() => setLogging(false)}
        onConfirm={confirmLog}
      />
    </main>
  );
}
