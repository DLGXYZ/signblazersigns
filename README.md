# signblazersigns.com

The Sign Blazer website (Lakeville, NY, est. 1999). Plain HTML and CSS with no build step, hosted free on GitHub Pages.

## Where things are

| What | File |
| --- | --- |
| All page text, the job board, handouts list | `index.html` |
| Colors, fonts, layout | `assets/css/site.css` (colors are at the top) |
| Gallery filter, photo viewer, shop status, quote form | `assets/js/site.js` |
| Job photos | `assets/img/work/` (large) and `assets/img/thumb/` (small, same file name) |
| Customer handouts | `handouts/` |
| Old Squarespace addresses | `contact/`, `work/…` (they forward to the right spot) |

## Common edits

- **Add a job photo:** add a ~1400px photo to `assets/img/work/` and a ~640px copy with the same name to `assets/img/thumb/`. In `index.html`, copy one `<li data-tag="…">` block in the Job board section and change the file names, caption and tag (`signs`, `decals`, `artwork` or `3d`; for vehicle lettering photos, use `graphics` and add a Graphics filter button next to the others).
- **Change the workload chart:** in `index.html`, each month's bar has a `--v` number (1 to 5) and a color class (`slow`, `steady`, `jamn`, `crazy`). The "Shop status" in the hero reads the current month from this chart automatically.
- **Phone, email, hours:** search `index.html` for the old value and replace it everywhere.

Edits made on github.com go live within a minute or two.
