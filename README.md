# Quillr Plugins

Official plugin repository for Quillr. Quillr reads `catalog.json` from this repository and lists the packages under `plugins/` in the admin under Tools, Plugins.

## Included plugins

| Plugin | Slug | What it does |
| --- | --- | --- |
| 11metrics | `11metrics` | Adds the 11metrics pixel to public pages. |
| One Click Demo Import | `one-click-demo-import` | Creates demo articles, pages, an author and images inside the site. |
| HubSpot Connector | `hubspot-connector` | Sends form leads to HubSpot CRM contacts. |
| Brevo Connector | `brevo-connector` | Creates or updates Brevo contacts from form leads. |
| GA4 and GTM | `ga4-gtm` | Adds Google Analytics 4 and Google Tag Manager tags. |
| Internal Analytics | `internal-analytics` | First-party pageview and lead analytics inside the admin. |
| AI Assistant | `ai-assistant` | AI writing actions and inline suggestions in rich text editors and textareas. |
| Meta Pixel | `meta-pixel` | Adds the Meta Pixel base code and PageView event to public pages. |
| Site Sync | `site-sync` | Push or pull entries, content types, relations and media between Quillr instances. |
| Clone and Translate | `clone-translate` | Clone any entry into another locale and translate its title, text, rich text and tags, or link two existing entries as translations of each other. |

## Repository layout

```
catalog.json                 marketplace index read by Quillr
plugins/<slug>/plugin.json   plugin manifest
plugins/<slug>/head.html     optional snippet inserted before </head>
plugins/<slug>/body.html     optional snippet inserted before </body>
plugins/<slug>/admin.html    optional per-plugin admin panel, loaded in a sandboxed iframe on the plugin's settings screen
plugins/<slug>/demo.json     optional demo dataset for demo-import plugins
plugins/<slug>/README.md     setup and behavior notes
scripts/validate.mjs         local and CI validator
```

## Catalog entry

Each entry in `catalog.json` declares `slug`, `name`, `version`, `description`, `author`, `license`, `icon`, `path`, `categories`, `tags`, `capabilities` and `featured`. `path` must be `plugins/<slug>`. The `slug` and `version` must match `plugins/<slug>/plugin.json`.

## Manifest fields

- `slug`, `name`, `version`, `description`, `author`, `license`, `icon`: identity and display.
- `capabilities`: list of `embed`, `tracking`, `connector`, `crm`, `email`, `analytics`, `demo-import`, `ai`, `sync`, `clone`.
- `min_core_version`: optional semver floor (for example `0.6.0`). Install and enable are refused when the running core is older, and the plugin's admin panel is skipped at page load with a notice.
- `admin`: optional relative path to the plugin's admin panel HTML (usually `admin.html`). The panel runs in a sandboxed iframe on the plugin's settings screen and talks to the admin API through the `window.Quillr` bridge: `Quillr.settings.values` and `Quillr.settings.secrets_set` (refreshed on every save via a postMessage handshake), `Quillr.api.get/post/put/del`, `Quillr.toast.success/error` and `Quillr.onReady`.
- `server`: optional slug of the plugin's server-side Go package compiled into the core binary under `productplugins/`. Manifest-only plugins omit it.
- `connector`: `hubspot` or `brevo`. Quillr queues a connector job on each new public form submission.
- `head` and `body`: relative `.html` templates rendered with Go `html/template` using non-secret settings as values.
- `demo`: relative `.json` dataset with `assets`, `content_types` and `entries`.
- `settings`: list of fields. Types are `text`, `textarea`, `url`, `password`, `boolean`, `number` and `select`. Fields with `secret: true` or type `password` are encrypted at rest, never returned to the browser and not exposed to templates. Mark a field `required: true` to block enabling until it is configured.
- `csp`: optional `script`, `connect` and `frame` origin lists. Origins must be scheme and host only, without paths or trailing slashes. Quillr also reads external `script` and `iframe` URLs from the rendered snippets and adds their origins to the page CSP. Inline scripts are allowed through per-page SHA-256 hashes.

## Demo dataset format

```json
{
  "assets": [
    { "key": "hero", "file": "assets/hero.jpg", "alt": "Hero image", "caption": "", "credit": "" }
  ],
  "content_types": [
    { "uid": "guides", "name": "Guides", "singular_name": "Guide", "url_pattern": "/guides/{slug}", "template": "article", "fields": [] }
  ],
  "entries": [
    {
      "type": "articles",
      "title": "Hello",
      "slug": "hello",
      "excerpt": "Summary",
      "publish": true,
      "data": { "body": { "type": "doc", "content": [] }, "featured_image": "{{asset:hero}}" }
    }
  ]
}
```

Placeholders `{{asset:<key>}}` and `{{entry:<type>/<slug>}}` are replaced with created media and entry IDs. Existing entries with the same type and slug are skipped.

## Validate locally

```sh
node scripts/validate.mjs
```

The same check runs in GitHub Actions on every push and pull request.

## Security rules

- Never commit tokens, API keys, customer data or private URLs.
- Only declare CSP origins you actually load.
- Snippets are trusted code from this repository. Review changes to `head.html` and `body.html` carefully, especially inline scripts and data sent to third parties.
- Demo imports must use built-in content types or declare their own types, and must not overwrite existing entries.
