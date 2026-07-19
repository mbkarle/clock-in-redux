"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createDefaultStore, type LogStore } from "@/lib/storage";
import type { SessionLog } from "@/lib/types";

/**
 * Reads and writes logs through a {@link LogStore}, keeping a local copy for
 * rendering. Defaults to the app's configured store.
 */
export function useLogs(store?: LogStore) {
  const resolved = useMemo(() => store ?? createDefaultStore(), [store]);
  const [logs, setLogs] = useState<SessionLog[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    resolved.list().then((initial) => {
      if (!active) return;
      setLogs(initial);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [resolved]);

  const add = useCallback(
    async (log: SessionLog) => {
      setLogs((prev) => [log, ...prev]);
      await resolved.save(log);
    },
    [resolved],
  );

  const remove = useCallback(
    async (id: string) => {
      setLogs((prev) => prev.filter((l) => l.id !== id));
      await resolved.remove(id);
    },
    [resolved],
  );

  return { logs, loaded, add, remove };
}
