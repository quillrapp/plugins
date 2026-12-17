# AI Assistant

AI writing assistance for Quillr editors, powered by OpenAI, Groq, DeepSeek or Anthropic Claude.

## Setup

1. Install and enable the plugin under Tools, Plugins.
2. Pick a provider and paste an API key.
3. Optionally set a model and a custom API base URL.
4. Save settings. The key is encrypted at rest and never returned to the browser.

Default models when the model field is empty:

- OpenAI: `gpt-4o-mini`
- Groq: `llama-3.3-70b-versatile`
- DeepSeek: `deepseek-chat`
- Anthropic: `claude-sonnet-4-5`

## Where AI appears

- Rich text editors: an AI button in the toolbar opens an inline panel below the toolbar. With a selection, actions apply to the selected text. Without a selection, Continue inserts at the cursor and other actions offer to replace the document after you accept.
- Textareas: focusing any admin textarea shows a small AI button in its top-right corner. The panel shows options and a suggestion preview; Accept applies it only when you confirm. Continue appends at the cursor, other actions replace the selection or the whole value.

## Actions and options

Actions: Improve, Shorten, Expand, Fix grammar, Continue writing, Translate and Custom instruction. The panel also offers a tone selector (plugin default, neutral, professional, friendly, persuasive), a target language for Translate and a free-form instruction for Custom or additional guidance.

## Server-side proxy

All requests go through the Quillr server at `POST /api/admin/ai/assist`. The API key never reaches the browser. Provider URLs are fixed per provider unless `API base URL` is set for a proxy or compatible endpoint.

## Limits

Text up to 20,000 characters per request, instruction up to 600 characters. Suggestions are editor assistance, not automatic publishing: nothing changes until you accept.
