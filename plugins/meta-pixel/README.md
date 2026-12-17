# Meta Pixel

Adds the Meta Pixel base code and a PageView event to every public page served by the classic theme.

## Setup

1. Install and enable the plugin.
2. Paste the Pixel ID from Meta Events Manager (Data Sources, your pixel, Settings).
3. Keep the noscript fallback on unless you use a consent tool that requires it off.

## Privacy and consent

The plugin controls only whether the base code is present on public pages. It does not collect or hash customer data. If you use a cookie consent tool, gate Meta tags through your consent flow before enabling this plugin on production sites.

Quillr allows `connect.facebook.net` and `www.facebook.com` in the page CSP while the plugin is enabled and hashes the inline pixel snippet automatically.

For first-party analytics inside Quillr without Meta tags, use the Internal Analytics plugin.
