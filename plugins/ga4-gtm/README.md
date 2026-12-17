# GA4 and GTM

Adds Google Analytics 4 and Google Tag Manager tags to the head and body of public pages.

## Settings

- GA4 measurement ID (`G-XXXXXXXXXX`): loads the gtag.js script and configures the property.
- GTM container ID (`GTM-XXXXXXX`): loads the Tag Manager container and its noscript fallback.

Set one or both IDs. If both fields are empty, no tags are printed.

## Content Security Policy

Quillr adds the Google Tag Manager and Analytics origins to the page CSP while the plugin is enabled. Tags can be blocked by browser extensions or consent tools as usual.

For first-party charts inside Quillr with no Google dependency, use the Internal Analytics plugin.
