# Site Sync

Transfers published content between two public Quillr instances. Push sends local content to the remote site; Pull brings remote content into the local site.

## Requirements

- Both sites run Quillr with the Content API. The destination must support `POST /api/v1/content-types` and `POST /api/v1/media`; current Quillr releases include both.
- On the remote site, create an API token under Settings, API tokens with `read` and `write` scopes.
- Public pages on the remote site must be reachable so Pull can download media files from `/media/<id>/file`.

## Setup

1. Install and enable Site Sync on the site where you run the sync actions.
2. Set Remote Quillr URL and paste the remote API token.
3. Optionally list content type UIDs to limit the sync. Related types are added automatically so relations stay valid.
4. Choose a conflict policy.
5. Save and use Test connection, then Push or Pull on the plugin card.

## What is transferred

- Published collection entries for the selected types and locales enabled on the local site.
- Content types: Push creates missing types on the remote site; Pull creates missing types locally. Existing content models are not overwritten.
- Relations: relation fields are remapped from source entry IDs to destination entry IDs in dependency order.
- Media: Push uploads referenced files through the remote Content API and remaps media fields and `/media/<id>/` URLs in rich text. Pull downloads remote files from public media URLs and uploads them locally.

## Conflict policy

- Keep newest: compares `updated_at` and skips entries when the destination is the same age or newer.
- Overwrite target: always updates existing destination entries.
- Skip existing: only creates entries that do not exist on the destination.

## Not transferred

Drafts, revisions, redirects, API tokens, users, settings, theme files and forms are not copied. Only published entries are listed for Pull through the Content API. Sync processes at most 5,000 entries per run and media files up to 25 MB each.

## Reports

Each Push or Pull returns counts for content types created, entries processed, created, updated, skipped, failed and media transferred, plus warnings and errors. Results are stored as the plugin sync status and shown on the plugin card.
