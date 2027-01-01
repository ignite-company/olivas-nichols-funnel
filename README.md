# Olivas-Nichols Inspections | Commercial inspection funnel

Mobile-first static landing page and four-question commercial inspection inquiry, inspired by the Ignite Co Carroll Construction funnel. No framework or build step. Run locally with any static server; deploy to Vercel for the /api/lead endpoint.

## Lead delivery
Set OLIVAS_LEAD_WEBHOOK_URL in Vercel to the client's verified production CRM/n8n/GHL webhook. Do not reuse Carroll's webhook or pixel. The API validates the four answers and contact data, passes optional SMS consent independently, and confirms success only when the webhook responds successfully. When delivery is unavailable, the page offers the commercial GHL booking calendar and phone number. No leads are stored in browser storage. Configure CRM destination and test with an authorized test lead before running traffic.

## Branding and assets
Fjalla One, Cantarell and Libre Baskerville, and original site's #392B94, #7AB4C2, #F4A726, #494454 and white. Client logo, website photography, and the owner-uploaded photos from the provided Google Business Profile. Google rating observed Dec 28, 2026: 5.0 from 137 reviews; review summaries sourced from the home inspection page. Update review count as appropriate.
Sources: https://www.olivasnichols.com/home-inspections/ ; https://www.olivasnichols.com/gallery/ ; https://share.google/YsBRv3N5USs1nNv2D

Before paid launch, verify the client's privacy/SMS policies cover the landing page, configure production webhook, test lead delivery, and add the client's own ad tracking if requested.


## Meta attribution and CRM reporting
Pixel ID: 1435435555120339. PageView runs on page load; Lead runs only after the API confirms successful delivery to GHL. Custom events: InspectionCTAClick, InspectionFormStart, InspectionQuestionAnswered (step number only), InspectionPhoneClick, and InspectionSchedulingClick (outbound click, NOT a confirmed booking). Contact data and questionnaire answers are sent to GHL, not as Meta event parameters.

In Meta Ads Manager, use the following URL parameters on every ad:
```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}&campaign_id={{campaign.id}}&adset_id={{adset.id}}&ad_id={{ad.id}}&placement={{placement}}
```
The API passes flat attribution and answer fields for workflow mapping, plus the original nested contact, answers, consent and tracking objects. Preserve the original ad IDs and lead event_id on the opportunity. Use those IDs to join ad spend to leads and actual booked inspections. A scheduling click is not a booked inspection. Configure a separate GHL workflow for confirmed inspections to record the booked date and send a Schedule conversion through Meta Conversions API if enabled. Do not send Schedule on a quote request. Keep webhook URL exclusively in the deployment's OLIVAS_LEAD_WEBHOOK_URL environment variable. Verify privacy notice and analytics consent requirements before paid traffic.

## Commercial service
This funnel exclusively targets business/commercial property inspections. It keeps the existing dataset; events and webhook payload include service_type=commercial. Commercial answers (inspection_type, property_type, property_size, timeline) and optional company_name are passed to GHL with original ad attribution. The calendar loads after a successful lead delivery: https://api.leadconnectorhq.com/widget/bookings/residential-warranty-inspectiopw37an. CalendarViewed and InspectionSchedulingClick measure intent only; a confirmed appointment is recorded via a separate GHL workflow. No Schedule event fires from viewing the calendar.
