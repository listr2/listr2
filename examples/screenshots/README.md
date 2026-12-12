# Screenshots

The images in this folder, along with `examples/renderer-default.gif`, `examples/renderer-simple.gif`, and `examples/renderer-verbose.gif`, are captured from a terminal and displayed in the documentation. Every image comes from one case of [`renderer-cases.example.ts`](../renderer-cases.example.ts), named after the image, or from [`renderer-default.example.ts`](../renderer-default.example.ts). They are stored through Git LFS, so run `git lfs install` before you commit new ones.

## Terminal

- [foot](https://codeberg.org/dnkl/foot) on a headless [sway](https://swaywm.org/), 100 columns wide, with as many rows as the final output needs plus one.
- DejaVu Sans Mono at size 11, a scale of 2 for the PNG files and 1 for the GIF files, and the One Dark colors below.
- tmux inside foot with its status line off, a shell with `PS1='$ '`, and a clean environment: no `NO_COLOR`, no `TERM=dumb`, no `CI`.
- The cursor is hidden once the run ends, and the image is cropped to the window.

```ini
# foot.ini
font=DejaVu Sans Mono:size=11
pad=16x16

[cursor]
blink=no

[colors]
background=1e2127
foreground=abb2bf
regular0=1e2127
regular1=e06c75
regular2=98c379
regular3=e5c07b
regular4=61afef
regular5=c678dd
regular6=56b6c2
regular7=abb2bf
bright0=5c6370
bright1=e06c75
bright2=98c379
bright3=e5c07b
bright4=61afef
bright5=c678dd
bright6=56b6c2
bright7=ffffff
```

The images use a cell of 17×34 pixels at a scale of 2. Newer foot versions round the cell up to 18×35 pixels with the same font, so when a capture comes out wider than the other images, add these lines to the top of `foot.ini` to keep it the same size:

```ini
line-height=17px
letter-spacing=-0.4
```

```bash
# start sway without a display, and foot with tmux inside it
WLR_BACKENDS=headless WLR_LIBINPUT_NO_DEVICES=1 WLR_RENDERER=pixman sway &
foot -c foot.ini --app-id listr2-shot --window-size-chars=100x8 tmux new-session -s s
```

## Taking a Screenshot

Run a case in the pane, from the root of the repository:

```bash
tmux send-keys -t s "clear; pnpm run --filter @listr2/examples start examples/renderer-cases.example.ts group; printf '\e[?25l'; read" Enter
```

Grab the window with `grim` while the run is in the state the image shows, such as mid-run for `collapse-running.png` or once it ended for `collapse.png`:

```bash
grim -g "$(swaymsg -t get_tree | jq -r '.. | objects | select(.app_id? == "listr2-shot") | .rect | "\(.x),\(.y) \(.width)x\(.height)"')" collapse.png
```

The files ending in `-running.png` show a case while it runs, and `summary.png`, `show-subtasks.png`, `retry.png`, `output-bar.png`, `command.png`, `process-output.png`, `prompt.png`, `progress.png`, `progress-bottom.png`, `progress-units.png` and `progress-track.png` are taken while it runs as well, the last four once their bars show an estimate. Every other PNG file shows the end of the run. Answer the prompt of the `prompt` case with Enter once it is grabbed.

For `interruption.png`, press `Ctrl+C` while `Switching the release.` runs. Run the case with `examples/node_modules/.bin/tsx --tsconfig examples/tsconfig.json` from the root of the repository instead of `pnpm run`, since pnpm returns on `SIGINT` before the run has printed its end.

## Recording a GIF

Grab the window with `grim -s 1` in a loop for as long as the case runs, keeping the time of each frame. Then drop the frames that repeat the one before, keep each frame on screen for as long as it was, hold the last one for 3 seconds, and encode it with a palette of 64 colors:

```bash
ffmpeg -f concat -safe 0 -i frames.txt -vf "split[a][b];[a]palettegen=max_colors=64:stats_mode=full[p];[b][p]paletteuse=dither=none" -fps_mode vfr group.gif
```

`frames.txt` lists each kept frame with `file` and `duration` lines. `renderer-default.gif` is recorded the same way from `renderer-default.example.ts` (answering its prompt with Enter), and `renderer-simple.gif` / `renderer-verbose.gif` from the `simple` and `verbose` cases of `renderer-cases.example.ts`.

## Headless Fallback (Without `foot` / `sway`)

When `foot` or a headless Wayland compositor is not available, you can still produce matching 1764px PNGs and 882px GIFs using `@xterm/headless` (already in `packages/listr2`'s `devDependencies`), `rsvg-convert` (Pango/Cairo with `DejaVu Sans Mono`), and `ffmpeg`:

- Feed the `Listr` run's `ProcessOutput` into a 100-column `@xterm/headless` terminal (`convertEol: true`, `FORCE_COLOR=1`, `forceTTY: true`, `forceUnicode: true`).
- Render the active buffer to an SVG using the One Dark palette above, 16px padding (`32px` at scale 2), and an 8.5×17px cell grid (`17×34px` at scale 2 = 1764px wide for PNGs, 882px wide for GIFs).
- Position each non-space cell at explicit `x = pad + col * cellW` coordinates so symbol glyphs (`❯`, `✔`, `↑`, `…`) keep exact column alignment, and draw Braille spinner codepoints (`U+2800`–`U+28FF`) as filled circles (`2×4` dot grid) to match `foot`.
- Convert each SVG frame with `rsvg-convert frame.svg -o frame.png`, then encode GIFs with the same `ffmpeg` `concat` command above.
