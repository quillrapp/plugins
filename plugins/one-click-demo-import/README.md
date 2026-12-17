# One Click Demo Import

Creates a complete demo dataset inside your site:

- 6 published articles with sections, tags, featured images and rich text bodies.
- 3 published pages: About, Contact and Privacy Policy.
- 1 author profile linked to every article.
- 7 local demo images uploaded to the media library.

## Running the import

Install and enable the plugin, then choose Run demo import on the plugin card. The import is safe to run more than once: entries whose type and slug already exist are skipped, and existing content is never overwritten or deleted.

## Where the content lives

The dataset ships in `demo.json` inside the plugin package. Demo copy and images can be replaced by editing that file and updating the plugin version in `plugin.json` and `catalog.json`.
