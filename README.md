# Plumbing, Heating & Boiler Specialists — Website Template

A fast, static website template for UK plumbing and heating businesses, built by **WINJO Digital**.

The live demo uses the example brand **Northshore Plumbing & Heating** (Fylde Coast & Lancashire). Every business detail, price and review is **example data** for preview purposes.

- Demo: https://template-plumbing-heating.vercel.app
- Stack: plain HTML5, modern CSS and vanilla JavaScript. No build step, no dependencies.

## Files

| File | What it does |
| --- | --- |
| \`site-config.js\` | **The one file to edit.** Brand, colours, contact details, services, prices, reviews, areas, FAQs and feature switches. |
| \`index.html\` | Page structure, fallback copy for visitors without JavaScript, and JSON-LD structured data. |
| \`styles.css\` | All styling. Colours come from CSS variables that \`app.js\` sets from the config. |
| \`app.js\` | Fills the page from the config, runs the triage card, quote selector, FAQ accordion and mobile menu. |
| \`assets/\` | SVG logo favicon and social share image. |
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

## Forms and privacy

The quote selector does **not** send data anywhere. It builds a summary in the browser. Before a client goes live, connect the final step to email (for example a form service), a booking system or a CRM if automatic delivery is needed.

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
