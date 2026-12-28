# Clone and Translate

Clones any entry into another locale and translates it, linking the new entry as a translation of the source. Also links two existing entries as translations of each other.

## Where it appears

When the plugin is enabled, every entry editor shows a Clone and Translate block in the Locale panel. It works with any content type, collection or single, built in or custom. The Locale panel also lists the entry's linked translations.

## Workflow

1. Open any entry and click Clone and translate in the Locale panel.
2. Choose the target locale. Only other locales enabled on the site are listed.
3. Pick options:
   - Translate title: translates the title and derives the slug from the translated title.
   - Translate content fields: translates rich text text nodes, text fields and tags. Repeater rows are handled recursively. A field picker lets you limit translation to specific fields.
   - Publish immediately: publishes the new translation right away. Leave off to review it as a draft first.
   - Translation instructions: optional tone, glossary or names to keep unchanged.
4. Submit. Quillr creates the translation in the same translation group and opens it in the editor.

The clone is built from the last saved version of the entry; unsaved changes are not included.

## Link existing entries

The second mode in the Clone and Translate modal links two entries that already exist as translations of each other. Pick the target locale, choose an existing entry of the same type in that locale, and confirm. Both entries join the same translation group; no content is copied.

The plugin's admin panel (Plugins, Clone and Translate, Configure) offers the same link action with content type, source and target pickers.

## Changing the locale of an entry

The locale of an entry is an editable field: switch the locale tab in the editor and save, and the same entry becomes that language version. Changing the locale of a linked entry unties it from its translation group; re-link it from the clone modal if needed.

## Bulk clone and translate

In any content type list, select entries with the row checkboxes and click Clone and Translate in the black bulk action bar. Choose the target language and the same title and content translation options.

- Every selected entry is copied as a draft in the target language inside its own translation group. Nothing is published automatically.
- Entries already in the target language are skipped.
- Entries that already have a translation in the target language are skipped, so repeating the same batch does not create duplicates.
- A result banner shows created, skipped and failed counts with reasons for failures.
- Up to 200 entries can be processed in one bulk run. Translation requests run with a small worker pool.

## What is translated

- Entry title when Translate title is on.
- Text fields such as excerpt, SEO title and SEO description.
- Rich text text nodes, preserving headings, marks, links, lists, images, embeds and structure. Image alt text and captions are translated too.
- Tags (translated label strings).
- Repeater text and rich text sub-fields.

Copied unchanged: select values, numbers, dates, booleans, JSON fields, media references, relations and the featured image. Empty values are left empty.

If both Translate title and Translate content fields are off, the plugin clones the entry into the target locale without calling any translation provider, so no API key is needed.

## Provider settings

- Provider: use AI Assistant plugin settings when the AI Assistant plugin is enabled, or choose OpenAI, Groq, DeepSeek or Anthropic Claude and enter an API key here.
- API key: encrypted at rest and never returned to the browser. Optional when using AI Assistant settings or clone-only mode.
- Model: optional. Defaults: `gpt-4o-mini`, `llama-3.3-70b-versatile`, `deepseek-chat`, `claude-sonnet-4-5`.
- API base URL: optional proxy or compatible endpoint.

Translations are requested in batches as JSON arrays. The model is instructed to preserve placeholders, URLs, emails, brand names and numbers and to return the same number of strings in order. A mismatched or unreadable response fails the operation without creating a partial clone.

## Permissions and limits

- Creating a translation respects the current user's permission to create entries of that content type.
- Publishing immediately requires publish permission for that content type.
- Instructions are limited to 600 characters.
- The target locale must be enabled on the site and differ from the source locale.
