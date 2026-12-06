# FromaCRM website entry point

The marketing homepage at https://froma.ir/ (also directly available at /crm/) is static, does not sign users in, and does not collect credentials. Authentication and authorization are handled by each organization's live EspoCRM instance. This repository does not deploy those instances or set DNS/TLS.

## Enable an organization

1. Deploy the organization's isolated CRM instance and configure its stable canonical URL: https://<workspace-id>.crm.froma.ir/. Verify DNS, HTTPS, owner sign-in, least-privilege staff access, password-reset delivery, backups, and denial of access by users from another organization before listing it.
2. Edit portals.json. Add a record with id (ASCII lowercase letters, digits and hyphens, maximum 40 characters), the label users should see, and the exact HTTPS root URL. It must use the workspace ID as its sole subdomain prefix. Use no credentials, paths, query strings, fragments or non-default ports. The list is public with the website; use only a label and address the organization allows to be published. Never put secrets in this file.
3. Verify the real login entry in a preview before deploying the site update. No portal is enabled in the initial list. Organizations that should not be listed can use a direct login link issued by their administrator.

Example only (not a deployed workspace):

    [{ "id": "sample-team", "label": "تیم نمونه", "url": "https://sample-team.crm.froma.ir/" }]

Local website preview: from the repository root run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/crm/.

## Froma and Academy routing

In a Vercel deployment of this static project, / on academy.froma.ir serves the relocated Academy page without changing its URL. / on any other attached host serves FromaCRM. /academy/ is a static continuity path and old explicit /index.html bookmarks still serve the Academy. Legacy /#features, /#syllabus, /#funnel, /#pricing, /#faq and /#home links on the marketing host are forwarded to the corresponding Academy section by the client. Both pages use the existing fonts and CSS, and Academy retains its own script and enrollment URLs. Do not add a static root index.html: Vercel checks files before high-level rewrites. Canonical links target the two intended public hosts; verify both before assigning production domains.

Vercel's host conditions do not run in vercel dev. Locally test /crm/ and /academy/ directly or use a host-aware mock. Before cutover, verify the conditional Academy root on an authorized Vercel preview/alias, the FromaCRM root, the existing Academy registration and webinar links, and query/deep-link behavior. Deployment, domain assignment, DNS and TLS are not part of this patch.
