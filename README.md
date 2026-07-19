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

In the log dialog, the quality scale takes `1`–`9` directly and `0` for 10 —
the rating convention that keeps every score one keystroke away with no wait to
disambiguate `1` from `10`. `Backspace` reaches 0, arrows step by one, and
`Enter` saves.

## Layout

- `src/lib/` — pure helpers: duration formatting, quality color scale, types.
- `src/lib/storage/` — the `LogStore` interface and its implementations.
  `createDefaultStore()` is the single seam for swapping backends; today it
  resolves to `localStorage` in the browser and an in-memory store on the
  server.
- `src/hooks/` — `useTimer`, `useLogs`, `useHotkeys`.
- `src/components/` — presentational pieces, composed by `ClockIn`.

Every color is a token in the `:root` block of `globals.css`, so an alternate
scheme is a matter of restating that block. `quality.ts` derives the 0–10 scale
procedurally rather than listing swatches, so it travels with the theme.
