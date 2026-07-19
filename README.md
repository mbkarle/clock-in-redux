# Clock-In

A stylized timer for tracking time spent on the things you care about. Start
the clock, log the session with a 0–10 quality score, and watch the feed build
up alongside it.

See [SKETCH.md](./SKETCH.md) for the roadmap.

## Running

```bash
npm install
npm run dev
```

## Keyboard

| Key     | Action             |
| ------- | ------------------ |
| `Space` | Start / pause      |
| `L`     | Log the session    |
| `R`     | Reset the timer    |
| `Esc`   | Dismiss the dialog |

Within the log dialog, arrow keys move across the quality scale and `Enter`
saves.

## Layout

- `src/lib/` — pure helpers: duration formatting, quality color scale, types.
- `src/lib/storage/` — the `LogStore` interface and its implementations.
  `createDefaultStore()` is the single seam for swapping backends; today it
  resolves to `localStorage` in the browser and an in-memory store on the
  server.
- `src/hooks/` — `useTimer`, `useLogs`, `useHotkeys`.
- `src/components/` — presentational pieces, composed by `ClockIn`.
