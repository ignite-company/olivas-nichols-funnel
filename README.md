# Olivas-Nichols Inspections | Residential inspection funnel

Mobile-first static landing page and four-question inspection inquiry, inspired by the Ignite Co Carroll Construction funnel. No framework or build step. Run locally with any static server; deploy to Vercel for the /api/lead endpoint.

## Lead delivery
Set OLIVAS_LEAD_WEBHOOK_URL in Vercel to the client's verified production CRM/n8n/GHL webhook. Do not reuse Carroll's webhook or pixel. The API validates the four answers and contact data, passes optional SMS consent independently, and confirms success only when the webhook responds successfully. When delivery is unavailable, the page offers the official scheduling page and phone number. No leads are stored in browser storage. Configure CRM destination and test with an authorized test lead before running traffic.

## Branding and assets
Fjalla One, Cantarell and Libre Baskerville, and original site's #392B94, #7AB4C2, #F4A726, #494454 and white. Client logo, website photography, and the owner-uploaded photos from the provided Google Business Profile. Google rating observed Dec 28, 2026: 5.0 from 137 reviews; review summaries sourced from the home inspection page. Update review count as appropriate.
Sources: https://www.olivasnichols.com/home-inspections/ ; https://www.olivasnichols.com/gallery/ ; https://share.google/YsBRv3N5USs1nNv2D

Before paid launch, verify the client's privacy/SMS policies cover the landing page, configure production webhook, test lead delivery, and add the client's own ad tracking if requested.
