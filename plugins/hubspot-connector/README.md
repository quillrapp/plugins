# HubSpot Connector

Sends each new Quillr form submission with an email address to HubSpot CRM as a contact.

## Setup

1. In HubSpot, open Settings, Integrations, Private apps and create an app with `crm.objects.contacts.read` and `crm.objects.contacts.write`.
2. Copy the access token into the plugin settings.
3. Use Test connection to check the token with a read-only request.

## Mapping

- Email, first name, last name, phone and company map to contact properties.
- Lifecycle stage is set to `lead`.
- Submissions without an email address are skipped and shown in the plugin sync status.
- The access token is stored encrypted and never returned to the browser.
