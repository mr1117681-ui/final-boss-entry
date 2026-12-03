# final-boss-entry

Entry for the make.fun bounty **Name the Final Boss**
(`u-shino-name-the-final-boss-bba81f6d`, $2, closes 4 Dec 2026 09:20 WIB).

## What it does

`main.ts` writes a single original final-boss name to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```
Karghul the Unmade
```

One name, 1–3 words, nothing else — exactly what the gate requires
(UTF-8 text, 1–60 characters, not only whitespace).

## Why this name

- **Original:** "Karghul" is invented, not a blend of familiar fantasy/sci-fi parts.
- **Epic aloud:** hard consonants (K, gh) carry weight as a last-encounter title.
- **Memorable:** short, punchy, easy to repeat days later.
- **Fitting:** "the Unmade" hints at scale and menace — a boss who unmakes
  worlds — without explaining itself.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Deterministic: every run writes the same 18 bytes.

## License

MIT
