# Contributing a plugin

1. Create `plugins/<slug>/` with `plugin.json` and a `README.md`.
2. Add the plugin to `catalog.json`. Keep `slug` and `version` identical in both files.
3. Add `head.html`, `body.html` or `demo.json` when the manifest references them.
4. Bump the version in `plugin.json` and `catalog.json` on every change that should reach installed sites. Use semantic versioning.
5. Run `node scripts/validate.mjs` before opening a pull request.

## Checklist

- Settings have clear labels, help text and Italian translations (`label_it`, `help_it`).
- Secrets use `type: "password"` and are never printed into snippets or demo files.
- Outbound requests go to documented origins listed in `csp`.
- Required settings block enabling until configured.
- Snippets do not break pages when a setting is empty.
- No em dashes, en dashes, arrows or emojis in manifests, snippets, README files or demo copy.
- No credentials, tokens, customer data or internal URLs anywhere in the package.

## Versioning and rollback

When a new version is installed, Quillr keeps the previous package on disk as a rollback target. Deleting a plugin removes its folder, settings and stored secrets from that site.
