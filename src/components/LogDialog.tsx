"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Modal } from "./Modal";
import { QualityPicker } from "./QualityPicker";
import { formatDuration } from "@/lib/time";

const DEFAULT_QUALITY = 7;

export type LogDialogProps = {
  open: boolean;
  durationMs: number;
  onCancel: () => void;
  onConfirm: (quality: number) => void;
};

/** Confirms a session: shows the accrued time and collects a quality score. */
export function LogDialog({
  open,
  durationMs,
  onCancel,
  onConfirm,
}: LogDialogProps) {
  return (
    <Modal open={open} onClose={onCancel} title="Log this session">
      <LogForm durationMs={durationMs} onCancel={onCancel} onConfirm={onConfirm} />
    </Modal>
  );
}

/** Mounted only while the dialog is open, so the score resets per session. */
function LogForm({
  durationMs,
  onCancel,
  onConfirm,
}: Omit<LogDialogProps, "open">) {
  const [quality, setQuality] = useState(DEFAULT_QUALITY);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onConfirm(quality);
      }}
      className="flex flex-col gap-6"
    >
      <p className="text-center font-mono text-3xl tabular-nums">
        {formatDuration(durationMs)}
      </p>

      <QualityPicker value={quality} onChange={setQuality} />

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" hint="↵">
          Save log
        </Button>
      </div>
    </form>
  );
}
