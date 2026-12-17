# Plumbing, Heating & Boiler Specialists — Website Template

A fast, static website template for UK plumbing and heating businesses, built by **WINJO Digital**.

The live demo uses the example brand **Northshore Plumbing & Heating** (Fylde Coast & Lancashire). Every business detail, price and review is **example data** for preview purposes.

- Demo: https://template-plumbing-heating.vercel.app
- Stack: plain HTML5, modern CSS and vanilla JavaScript, plus one zero-dependency serverless function for enquiries. No build step.

## Files

| File | What it does |
| --- | --- |
| \`site-config.js\` | **The one file to edit.** Brand, colours, contact details, services, prices, reviews, areas, FAQs and feature switches. |
| \`index.html\` | Page structure, fallback copy for visitors without JavaScript, and JSON-LD structured data. |
| \`styles.css\` | All styling. Colours come from CSS variables that \`app.js\` sets from the config. |
| \`app.js\` | Fills the page from the config, runs the triage card, quote selector, FAQ accordion and mobile menu. |
| \`assets/\` | SVG logo favicon. |
| \`assets/images/\` | Local royalty-free photos used in the gallery (paths set in \`site-config.js\` → \`images\`). |
| \`og-image.png\` | 1200×630 social share image. |
| \`api/enquiry.js\` | Serverless function that emails quote requests through Resend. |
| \`vercel.json\` | Static hosting settings and basic security headers. |
| \`robots.txt\`, \`sitemap.xml\`, \`llms.txt\` | Search engine and AI search files. |

## Customising for a new client

1. Open \`site-config.js\`.
2. Update \`brand\` (name, region, site URL) and \`contact\` (phone, WhatsApp, email, hours, base town).
3. Update \`theme\` colours if the client has brand colours.
4. Edit \`services\`, \`pricing\`, \`reviews\`, \`areas\`, \`faqs\`, \`trust\` and \`process\`.
5. Use \`features\` to switch sections on or off:
   - \`emergencyStrip\` — 24/7 emergency callout strip at the top
   - \`whatsapp\` — WhatsApp buttons and the WhatsApp summary option
   - \`stickyMobileBar\` — bottom bar on phones (Emergency Call / WhatsApp / Book Engineer)
   - \`pricing\`, \`reviews\`, \`areas\`, \`faq\`
6. Set \`templatePreview.enabled\` to \`false\` to hide the "WINJO Digital Template Preview" bar on a live client site.
7. Update the \`<title>\`, meta description, canonical URL, \`robots.txt\`, \`sitemap.xml\` and \`llms.txt\` with the client's real domain.

The page title, meta description and the fallback text in \`index.html\` are static, so update them too when rebranding. Search engines that run JavaScript will also see the lists rendered from the config.

## Features

- 24/7 emergency callout strip with a one-tap phone link (configurable)
- Split hero with an **Emergency vs Planned triage card** (Burst Pipe / No Hot Water / Boiler Install / Annual Service) that jumps straight into the quote selector with the right service and urgency pre-selected
- **Quote selector**: service, bedrooms and bathrooms, current boiler type, urgency, then contact details last. It ends with a summary the visitor can send on WhatsApp, by email, or copy.
- Trust and safety bar (Gas Safe placeholder, no call-out charge option, warranties, fixed quotes)
- Balanced six-card services grid
- Transparent pricing guide with "What's included" lists
- Reviews, areas covered, FAQ accordion, and a sticky mobile bar

## Enquiries by email (Resend)

When a visitor finishes the quote selector, `app.js` sends their details to `/api/enquiry`, which emails them to the business through [Resend](https://resend.com). WhatsApp, email-app and call options stay available on the summary screen.

Set these in **Vercel → Project → Settings → Environment Variables** (Production, and Preview if needed), then redeploy:

| Variable | Required | What it is |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send | Your Resend API key. Keep it secret; never put it in the website code. |
| `ENQUIRY_TO_EMAIL` | Yes, to send | The inbox that receives enquiries. Separate several addresses with commas. |
| `ENQUIRY_FROM_EMAIL` | No | A sender on a domain verified in Resend, e.g. `Website <enquiries@yourdomain>`. Defaults to `Website Enquiries <onboarding@resend.dev>`, which Resend only delivers to the Resend account owner's own address. |

If `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is not set, the endpoint runs in **demo mode**: it checks the details and returns HTTP 200 `{ "ok": true, "mode": "demo" }` without sending anything, and the page tells the visitor it is a preview.

Other behaviour:
- Only `POST` is accepted (`GET` returns 405).
- Name, phone and a valid UK postcode are required; email is optional and must be valid if given. Invalid requests get HTTP 400.
- A hidden honeypot field `_hp` catches bots; filled honeypots get a fake success and nothing is sent.
- If the visitor gave an email, it is set as the reply-to address.

Test locally with `vercel dev`, or check the live demo:

```bash
curl -X POST https://template-plumbing-heating.vercel.app/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Person","phone":"07700 900111","postcode":"FY8 1AA"}'
```

## Photos

The gallery uses four royalty-free photos from Pexels (Pexels licence: free to use), stored in `assets/images/`. Replace them with the client's own photos of their team, vans and jobs, and update the paths, alt text and captions under `images` in `site-config.js`. Switch the section off with `features.gallery: false`.

## Before going live for a client

- Replace the placeholder Gas Safe registration number (\`000000\`).
- Replace example prices and example reviews with real ones, and link reviews to their source.
- Replace demo phone numbers (01253 496xxx and 07700 900xxx are reserved for fiction).
- Add real photos of the team and vans if available.

## Local preview

\`\`\`bash
python3 -m http.server 8080
# then open http://localhost:8080
\`\`\`

## Deploy

Import the repository into Vercel as a static project (no framework, no build command). The output is the repository root.
