# Brevo Connector

Creates or updates a Brevo contact for each new Quillr form submission with an email address.

## Setup

1. Create an API key in Brevo under SMTP and API, API keys.
2. Paste the key into the plugin settings.
3. Optionally set a List ID to subscribe contacts to that list.
4. Use Test connection to verify the key against the Brevo account endpoint.

## Behavior

- First name, last name and phone map to `FIRSTNAME`, `LASTNAME` and `SMS` attributes.
- Existing contacts are updated instead of failing with a duplicate error.
- Submissions without an email address are skipped.
- The API key is stored encrypted and never returned to the browser.
