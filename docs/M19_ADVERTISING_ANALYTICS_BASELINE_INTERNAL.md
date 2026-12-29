# M19 — WFM Advertising Analytics Baseline (Internal)

**Snapshot date:** 2026-12-29  
**Environment:** Supabase Production, read-only aggregate query  
**Purpose:** Decide what WFM can responsibly say to prospective advertisers.  
**External use:** Not approved for media-kit claims or advertising guarantees.

## Measurement implementation reviewed

The current WFM visitor tracker:
- Records activity only after a visitor accepts WFM analytics consent.
- Uses a session identifier stored in browser session storage.
- Records page views, one-minute heartbeats, and selected internal navigation/search interactions.
- Stores page path, page title, referrer, locale, viewport dimensions, and optional interaction metadata.
- Does not intentionally record IP addresses in the first-party activity table.
- Links a signed-in user ID where available; anonymous sessions remain pseudonymous.

Google Analytics is separately gated by the same consent preference. This baseline query uses only the first-party `public.wfm_visitor_activity` table and excludes personal identifiers from the result.

## Read-only aggregate results

### Last 30 days (2026-11-29 through 2026-12-29 snapshot)
- Recorded events: 83
- Page views: 26
- Distinct session IDs: 9
- Active UTC calendar days: 9
- Locale recorded: English only in this sample
- Most-viewed paths in the sample: homepage (8), player index (6), transfers (4), contracts (2), salaries (2), clubs (2), scouting (1), one player detail page (1).

### Last 90 days (2026-09-30 through 2026-12-29 snapshot)
- Recorded events: 3,021
- Page views: 182
- Distinct session IDs: 32
- Active UTC calendar days: 26
- Monthly page views: October 66, November 90, December 26 (through Dec 29).
- Monthly distinct sessions: October 10, November 14, December 9.

The 90-day table data begins on 2026-10-07. Month counts are based on the activity timestamps and UTC month boundaries.

## Interpretation and limitations

1. **This is a very small sample.** Thirty-two sessions and 182 page views over the observed 90-day period are not a basis for a meaningful advertising reach claim, CPM rate, conversion promise, or audience demographic statement.
2. **Consent-limited measurement.** The tracker records visitors who accepted analytics only. These numbers are not total site traffic and must not be presented as total traffic.
3. **Heartbeat events are not page views.** The 3,021 total events include many one-minute heartbeat records. Do not use that figure as visits, page views, impressions, or engagement.
4. **Sessions are browser-session identifiers.** They are not deduplicated people or verified unique users.
5. **No demographic claims.** Locale and page paths do not establish age, gender, location, job role, club affiliation, or buying intent.
6. **No campaign performance baseline.** There are no validated sponsor impressions, outbound sponsor clicks, conversions, or paid campaign reports yet.

## Sales recommendation

- Keep the public media kit wording: **“Audience metrics pending verification; no traffic or impression guarantees.”**
- Do not publish the 30-/90-day numbers in an advertiser pitch as reach statistics.
- Continue direct outreach using contextual product fit, not claimed audience size.
- Before a priced pilot, implement and QA actual ad placements, add first-party sponsor impression and outbound-click events, document consent behavior, and collect a more stable baseline.
- Revisit pricing only after at least 30 days of reliable measurement following launch; preferably 60–90 days to observe variability.
- If reporting consented analytics only, clearly label it as consented/observed analytics and disclose that it excludes visitors who declined tracking.

## Query methodology

The analysis used read-only aggregate SQL over `public.wfm_visitor_activity`:
- Filter by `occurred_at >= now() - interval '30 days'` and separately 90 days.
- Count `page_view` events independently from all event types.
- Count distinct `session_id` values, not distinct people.
- Group popular paths by page-view count.
- Group monthly counts by UTC month.
- Exclude `user_id`, email, name, and all other personal identifiers from output.

No production data was changed.
