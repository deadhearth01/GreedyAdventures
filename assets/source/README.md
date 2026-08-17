# Source assets

Originals, kept out of `public/` so they are not served.

Everything in `public/` is shipped to the browser, so a 4 MB master PNG sitting
there was 4 MB added to every deploy for a file nobody requests — the site uses
the optimised exports instead.

| Source | Exports | Built by |
|---|---|---|
| `shiva-footer-banner.png` (6336×2624, 4 MB) | `public/img/footer/shiva-banner{,-sm}.{webp,jpg}` — 41 KB at 1920px | `scripts/media/build-footer-banner.sh` |

Re-export after replacing a source; do not hand-edit the files in `public/img`.
