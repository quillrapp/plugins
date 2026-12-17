# Internal Analytics

First-party, privacy-friendly analytics stored in your own Quillr database. No Google tag, no third-party script and no cookies.

## How it works

- When enabled, Quillr counts successful HTML page views served by the classic theme on the server.
- Views are aggregated per day, path, locale and external referrer host.
- Bots, preview tokens and admin pages are excluded.
- The Analytics page in the admin shows pageviews over time, change against the previous period, leads, top pages, top referrers, locales, recent leads and content counts.

## Settings

- Respect Do Not Track and Global Privacy Control: skip counting requests that send `DNT: 1` or `Sec-GPC: 1`.
- Excluded path prefixes: one prefix per line, for example `/search`.

## Limits

Views are aggregated counts, not individual visitor profiles. There is no cross-site tracking and no visitor identifier stored.
