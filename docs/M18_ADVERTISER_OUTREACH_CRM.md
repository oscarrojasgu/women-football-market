# M18 — WFM Advertiser Outreach CRM

Prepared: 2026-12-22
Status: Research tracker only. No messages sent; no prospect has expressed interest. Public advertising inquiry page is implemented on the working branch at /advertise and routes submissions into the existing WFM commercial contact inbox.

## Operating rules
- Use company-published business contact channels only. Do not infer or guess employee email addresses.
- Treat a general contact inbox as a routing request, not proof that the recipient handles advertising.
- Do not promise traffic, impressions, clicks, conversions, audience demographics, or category exclusivity until WFM has reliable analytics and a signed agreement.
- The current media kit is a draft. Do not send externally until WFM's advertising contact email, legal/business identity, and verified audience metrics (or an explicit no-metrics launch positioning) are approved.
- Keep outreach respectful, individualized, and limited to relevant business contacts. Log responses and honor opt-outs.

## Pipeline

| Priority | Prospect | Lead type | Verified public route | Pitch angle | Status | Next action |
|---:|---|---|---|---|---|---|
| 1 | Spiideo | Advertiser / technology partner | info@spiideo.com — official general partnership, media, and sponsor inbox. https://www.spiideo.com/contact/ ; Todd Patton, VP of Product Marketing, is named as Spiideo's media contact at todd.patton@spiideo.com in its IWSOC partnership release; use only to request routing to partnerships, not assume he owns ad sales. https://www.spiideo.com/news/iwsoc-spiideo-partnership/ | Women's football video, analysis, and scouting technology sponsorship; propose a modest pilot. | Not contacted | Prepare tailored email; ask for partnerships/marketing lead. |
| 2 | LeagueApps | Advertiser / ecosystem partner | hello@leagueapps.com — official contact page identifies this for administrative inquiries including partnership and media. https://leagueapps.com/contact/ | Club operations, registration, and women's football ecosystem sponsorship. | Not contacted | Prepare tailored email; request partnership/media routing. |
| 3 | All Ball Pro | Advertiser / equipment brand | info@allballpro.com; 855-287-1745. https://allballpro.com/pages/contact-us | Player development and training equipment feature or sponsored equipment guide. | Not contacted | Ask whether marketing/affiliate partnerships are handled by this inbox. |
| 4 | Veo | Advertiser / technology partner | Official partner application: https://www.veo.com/en-us/become-a-partner | Women's football scouting/video section sponsorship or editorially separated product campaign. | Not contacted | Submit a partnership inquiry only after WFM contact identity and media kit are ready. |
| 5 | Lou Fusz Athletic / Lou Fusz Automotive Network | Local advertiser / community partner | Lou Fusz Athletic public contact form: https://www.loufuszathletic.com/inside-lfa/contact/ ; marketing staff directory: https://www.loufuszathletic.com/inside-lfa/staff/ | St. Louis founding-partner pilot, with women's soccer and regional community positioning. | Not contacted | Route through marketing; request correct contact for automotive network sponsorships. |
| 6 | 314 Soccer Club | Community / cross-promotion partner (not assumed advertiser) | 314soccerclub@gmail.com — published on official sponsorship page: https://314soccerclub.com/sponsors | Explore reciprocal visibility or a local women's-soccer community collaboration; do not lead with a paid ad sale. | Not contacted | Send a partnership introduction only if WFM wants a local community collaboration. |
| 7 | Hudl | Advertiser / technology partner | Official sales route: https://public.hudl.com/contact | Scouting, analysis, and player development technology sponsorship. | Not contacted | Use Talk to Sales and ask for marketing/partnership routing. |
| 8 | Soccer Master | Local advertiser / retailer | Official website: https://www.soccermaster.com/ | Local founding partner, equipment guide, or women's football retail campaign. | Contact route not yet verified | Verify official business contact route before outreach; do not use unverified email. |
| 9 | WeGotSoccer | Advertiser / retailer | Official website: https://www.wegotoccer.com/ | Women's football boots, kits, and equipment campaign. | Contact route not yet verified | Verify current official contact/marketing route before outreach. |
| 10 | Young Athlete Center | Advertiser / health/performance provider | Partner context: https://www.loufuszathletic.com/inside-lfa/partners/ | Carefully reviewed athlete performance / injury-prevention sponsorship. No medical claims without substantiation. | Contact route not yet verified | Verify official marketing/sponsorship route; ensure healthcare ad claims and disclosures are reviewed. |

## Research notes
- Spiideo's NWSL partnership makes its women's-football relevance particularly strong: https://www.nwslsoccer.com/news/national-women-s-soccer-league-nwsl-extends-partnership-with-spiideo
- Spiideo's 2026 IWSOC partnership further supports collegiate women's soccer relevance: https://www.spiideo.com/news/iwsoc-spiideo-partnership/
- Lou Fusz Athletic's partner page lists Lou Fusz Automotive Network, Young Athlete Center, Soccer Master, All Ball Pro, and LeagueApps among its partners: https://www.loufuszathletic.com/inside-lfa/partners/
- 314 Soccer Club explicitly invites sponsorship inquiries, but that is evidence of its sponsor-seeking activity, not evidence that it is a prospective advertiser for WFM: https://314soccerclub.com/sponsors
- Veo's partner page is a partnership route; its standard sales-call form is for prospective product customers and should not be mistaken for a sponsorship application.

## Message tracking fields
For every outreach, record:
- Date sent
- Recipient / team (only if confirmed)
- Channel used
- Subject line
- Version of pitch and media kit sent
- Response date and summary
- Follow-up date
- Outcome (interested / not now / declined / no response / referral)
- Opt-out or do-not-contact flag
- Proposed placement, term, deliverables, price, and approval status

## WFM advertiser inquiry route\n- Public landing page: https://www.womenfootballmarket.com/advertise (working-branch implementation; not public production until merged/deployed).\n- CTA submits through /contact?topic=advertising and uses the existing commercial request type; admin contact inbox already supports commercial requests.\n- No new database table, external email address, or email automation is required for the initial inquiry flow.\n\n## Suggested first wave
Start with Spiideo, LeagueApps, All Ball Pro, and Veo. These have the clearest soccer-technology/equipment fit and verified official contact routes. Approach Lou Fusz separately as a local relationship. Keep 314 Soccer Club in the community-partner lane rather than treating it as a paying advertiser by default.

## Launch gate before sending
1. Confirm WFM's official advertising/sponsorship email.
2. Approve the public-facing media kit and business identity.
3. Decide whether the initial offer is a no-metrics founding-partner pilot or wait until analytics baseline is verified.
4. Approve actual ad inventory and placements; do not sell placements that are not implemented.
5. Ensure a sponsorship inquiry route, privacy notice, and ad labeling/editorial separation are in place.
