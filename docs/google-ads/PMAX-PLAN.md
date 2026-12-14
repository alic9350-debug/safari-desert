# Maverick Safari UAE: Performance Max lead playbook (US and Europe)

*Prepared 14 Dec 2026 · Landing page: https://book.mavericksafariuae.com/*

---

## 1. Why your Search campaign brings the wrong audience

Your live Search campaign targets **Dubai only, with the "Presence" setting**. That's correct, but it means the ads reach *everyone physically in Dubai*. Most of Dubai's population is South Asian expat residents, and India and Pakistan are also among Dubai's biggest visitor markets. Location settings alone can't separate a Western tourist from a resident or a regional visitor standing in the same city.

(Note: the Search plan in the repo, `docs/google-ads/CAMPAIGN-PLAN.md`, describes a second "Pre-Trip" campaign targeting India and other countries. Your live account doesn't run it, so it isn't the cause.)

The levers that do work, and are policy-safe:

| Lever | How |
|---|---|
| **Where** | Radius pins on the high-end hotel zones (Palm, Marina/JBR, Downtown, Jumeirah Beach Road) instead of the whole city, plus a separate campaign for travellers still at home in the US and Europe (section 3) |
| **What you offer** | Lead with Private, VIP and Overnight, and keep "cheapest / AED 45 / bus" out of ads aimed at this audience. The page's `&m=intl` mode does the same on the landing page. |
| **How you bid** | Value-based bidding on the lead value (the estimated package price), then on real *Booking Confirmed* revenue, so Google chases high-value bookings rather than cheap leads (section 5) |
| **Who Google looks for** | Audience signals built on Western travel behaviour: GetYourGuide/Viator/TripAdvisor browsers, luxury and adventure travellers, honeymooners (section 3) |

> ⚠️ **Policy note:** Google can't target by nationality; ethnic origin is a restricted category. Don't write ad text that says who is or isn't welcome; that breaches Google policy and UAE anti-discrimination law. Steer through **geography, offer, creative and value-based bidding**, as above.

---

## 2. Landing-page audit (from the code)

**Already done well** (better than most advertisers):
- **Click IDs are saved.** `gclid`, `gbraid` and `wbraid` and the UTMs are stored in a 90-day cookie and sent to GoHighLevel with every lead (`lib/tracking.ts`, `functions/api/lead.ts`).
- **The lead conversion carries a value.** It fires on `/thank-you` with the server-calculated price, `transaction_id = lead_id` and enhanced-conversion email and phone (`components/ThankYou.tsx`).
- **Offline conversion feeds are live.** `/api/qualified.csv` and `/api/booked.csv` are password-protected and respond (I checked: HTTP 401 without the password). They turn GHL pipeline stages into "Safari – Qualified Lead" and "Safari – Booking Confirmed" (with the AED value) for Google Ads Data Manager.
- **Message match.** `?pkg=<id>` swaps the H1 and preselects the package (`components/HeroHeadline.tsx`). The PMax final URLs below use it.
- **Fast page.** About 1.2 s LCP on mobile in my test.

**What to fix** (status: code fixes are live since 14 Dec 2026):

| Priority | Issue | Where in code | Fix |
|---|---|---|---|
| ✅ **Fixed in code** (was the blocker for Europe) | Consent Mode defaults to **denied** for EEA/UK/CH, but **there's no cookie banner** in the code or the GTM container, so consent never becomes *granted*. Every UK and EU visitor sends only cookieless pings, and enhanced conversions are blocked. PMax can't learn from your target markets. | `app/layout.tsx:22` | Add a **Google-certified CMP** (CookieYes, Cookiebot or Usercentrics) in GTM with Consent Mode v2 *advanced*. It must call `gtag('consent','update',…)` when the visitor accepts. Google's EU user consent policy requires this when you advertise to the EEA and UK. **Done:** a built-in banner (`components/ConsentBanner.tsx`) shows only to EEA/UK/CH visitors, detected with `/api/geo`. It calls the consent update, and the saved choice is re-applied on every page. |
| ✅ Partly fixed | WhatsApp and phone taps fire an AED 10 conversion, and the thank-you page has a WhatsApp button, so one lead can fire two conversions. The README already says the click action should be *Secondary*. | `components/Tracking.tsx:19-20` | **Check in the account** (Goals → Conversions) that "WhatsApp click" is Secondary. Use a **campaign-specific goal** in PMax with only *Safari LP – Lead Form* as Primary. **Done in code:** the thank-you WhatsApp button no longer fires the click conversion. The account setting is still yours to check. |
| ✅ Fixed in code | The country code defaults to **+971**, and the list starts +971, +91, +92 before +44 and +1. The field is labelled "WhatsApp number", which puts off many Americans. | `components/LeadForm.tsx:8-14, 166-168` | Pre-select the code from `navigator.language` or the time zone. Move UK, US, DE, FR, IT, ES and NL to the top. Rename the field "Phone (WhatsApp or SMS)" and add a "Reply by email" option. **Done:** the default is guessed from time zone and language, and the list is reordered. A "Reply to me by: WhatsApp / Email / Call" choice is added, with GHL tags `reply-*`. |
| ✅ Fixed in code | Budget packages (**Self-Drive AED 45 "Lowest price"**, **Basic Bus AED 55**) and a "Budget with pickup" chooser card show to every visitor, even on `?pkg=private`. Prices are AED only. | `lib/site.ts` (PACKAGES, CHOOSER) | Add a `?m=intl` mode that hides Bus and Self-Drive, sorts Private → VIP → Overnight first, and shows "≈ US$ / £ / €" next to AED. Use it for PMax final URLs (`?pkg=private&m=intl`). **Done:** `lib/market.ts`. Leads tagged `market-intl` in GHL. |
| 🟠 Partly fixed | Reviews: only 4, and one praises "economical prices". There's **no star rating or review count**, just "Loved by guests on Google". | `lib/site.ts:121` (REVIEWS) | Show the real Google rating and count (and TripAdvisor if you have it). Add real reviews from UK, US and EU guests that talk about the experience, safety and the driver, not price. **Done:** the "economical prices" review was swapped for another real 5-star Google review from your main site, and the Spanish reviews now show English translations. **Still yours:** I found no public overall rating, so put your real score and count from your Google Business Profile into `SITE.googleRating` in `lib/site.ts`. Ask happy UK, US and EU guests for Google reviews. |
| ✅ Fixed in code | No cancellation policy anywhere on the page or in the FAQ. | `lib/site.ts` (FAQ) | If it's true, add "Free cancellation up to 24 h before pickup" as a FAQ and a trust badge. Western travellers expect it after GetYourGuide and Viator. **Done:** I used your main site's policy (message on WhatsApp at least 24 h before pickup to change or cancel). It's in a new FAQ and, in `&m=intl` mode, a trust-bar badge. It doesn't say "free" or "refund", because your site doesn't. |
| ✅ Fixed in code | The FAQ answer "100% halal" is fine, but for Western travellers lead with *vegetarian options* and *allergies handled*. | `lib/site.ts` FAQ | **Done:** the FAQ now leads with vegetarian options and allergies, with halal still stated. In `&m=intl` mode, the halal trust badge gives way to the cancellation badge. |
| ✅ Fixed in code | Image alt text is mostly empty. | `app/page.tsx` gallery | Add descriptive alt text. Google's image extraction for PMax reads your page images. |

---

## 3. Campaign structure

### Launch now: one campaign, Dubai only, $20/day

**"PMax | Dubai Hotel Zones"**

| Setting | Value |
|---|---|
| Locations | Radius pins, *not* all of Dubai: Palm Jumeirah (4 km), Dubai Marina / JBR / Bluewaters (3 km), Downtown Dubai / Business Bay (3 km), Jumeirah Beach Road / Umm Suqeim / Burj Al Arab (3 km), City Walk / La Mer (2 km). These are the high-end hotel clusters. They still include some residents, but far fewer budget travellers than the whole city. |
| Location option | **Presence** (people in or regularly in your targeted locations) |
| Languages | English, German, French, Italian, Spanish, Dutch. This still applies to YouTube, Display and Discover/Gmail; ads stay in English. |
| Budget | **$20/day** |
| Asset groups | **Two only:** *AG1 Private & VIP* and *AG2 Sunset Evening* (section 8). Keep *AG3 Overnight & Morning* for later. On a small budget, fewer asset groups means each one gets enough data to learn. |
| Final URLs | Already set to `?pkg=…&m=intl`, which hides the budget packages and shows US$ prices |

**Is $20/day enough?** It's on the low side for PMax but workable. Plan around:
- **Target cost per lead:** a common rule of thumb is a daily budget of at least 3 × your target cost per lead, so $20/day suits a target of about $7 or less. That fits the ~$10 guardrail in your Search plan.
- **Learning:** expect slower learning. Reaching ~30 leads can take 3–6 weeks.
- **Edits:** don't change anything for the first 14 days, and judge results after 4–6 weeks, not days.
- **Spread:** PMax will spend part of the budget on YouTube, Display and Maps, not just Search. Check the **channel performance report** every two weeks. Uploading your own videos (section 4) stops Google from making low-quality auto-generated ones.

**Your existing Search campaign:** it keeps running on its own budget. When a search exactly matches one of your Search exact-match keywords, Search wins, so PMax mostly adds new reach rather than stealing your best traffic. The $20/day here is separate from the Search campaign's budget.

### Later (when budget allows): "PMax | Trip Planners | US-EU"
A second campaign for travellers still at home:
- **Locations:** United States, United Kingdom, Ireland, Germany, France, Netherlands, Belgium, Luxembourg, Switzerland, Austria, Italy, Spain, Portugal, Denmark, Sweden, Norway, Finland and Poland.
- **Location option:** Presence.
- **Assets:** the same three asset groups.

Add it only once the Dubai campaign is profitable, with its own budget of at least $15–20/day.

### Campaign settings
| Setting | Value | Why |
|---|---|---|
| Goal | Leads, using a **campaign-specific goal** with only *Safari LP – Lead Form* as Primary. WhatsApp click, Qualified Lead and Booking Confirmed stay Secondary at first. | Stops optimisation towards cheap WhatsApp taps |
| Bidding | **Maximise conversion value** with no target until you have ~30 leads (about 4–6 weeks at $20/day), then add **tROAS** at 80–90% of observed ROAS | Leads already carry the estimated price, so value bidding favours Private (AED 500+) and VIP leads over AED 45 self-drive leads |
| Daily budget | At least **3 × your target cost per lead** per campaign | A common rule of thumb so PMax can exit learning |
| Final URL expansion | **Off** | It's on by default and could send traffic to main-site pages such as `/basic-bus-package-safari-dubai/` that have no lead form tracking |
| Automatically created assets | **Text: off** at launch. Use **Text guidelines** instead (below). | Protects premium positioning |
| Brand exclusions | Add a "Maverick Safari" brand list | Brand searches stay in your Search campaign, so you don't pay PMax prices for them |
| Customer acquisition | Not needed | Almost every customer is new |
| Ad schedule | All hours | Overseas users are in different time zones |
| EU political ads | No | Required declaration |

### Text guidelines (in PMax asset optimisation settings)
- **Term exclusions:** cheap, cheapest, budget, lowest price, bus, self-drive, discount, deal
- **Messaging restrictions:** "Don't mention prices below AED 75." "Don't claim a star rating, review count or ranking." "Don't promise free pickup for self-drive."

### Negative keywords (campaign level; PMax allows up to 10,000)
`jobs, job, vacancy, vacancies, hiring, salary, career, driver job, visa, cheap, cheapest, budget, lowest price, free, self drive, bus, dubai safari park, safari park, safari zoo, abu dhabi, ras al khaimah, wallpaper, png, drawing, song, tiktok, 35 aed, 40 aed, 45 aed, 50 aed`

Note: "Dubai Safari Park" is a zoo and a large source of wasted clicks. Check the PMax **Search terms report** weekly and add new negatives from it.

### Audience signals (one set per asset group; these are hints to Google, not hard targeting)
- **Custom segment: search terms:** things to do in dubai, dubai itinerary, dubai holiday package, dubai desert safari, private desert safari dubai, dubai honeymoon, flights to dubai, dubai hotels, atlantis the palm, burj khalifa tickets, dubai with kids
- **Custom segment: people who browse similar sites:** getyourguide.com, viator.com, tripadvisor.com, klook.com, booking.com, emirates.com, visitdubai.com
- **Google segments:** In-market › Trips to Dubai / Middle East; Hotels & accommodation; Affinity › Luxury travellers, Travel buffs, Adventure travel. For AG1, add Life events › Recently married / Anniversary.
- **Your data:** website visitors (last 30 days) and a customer list of past guests, if your account is eligible for Customer Match

### Search themes (up to 50 per asset group)
- **AG1:** private desert safari dubai, vip desert safari dubai, luxury desert safari dubai, private dune bashing dubai, desert safari for couples dubai, family desert safari dubai, romantic desert dinner dubai, private 4x4 safari dubai
- **AG2:** desert safari dubai, evening desert safari dubai, sunset desert safari, dune bashing dubai, dubai desert safari with hotel pickup, camel ride dubai desert, desert safari bbq dinner, sandboarding dubai, best desert safari dubai
- **AG3:** overnight desert safari dubai, camping in dubai desert, desert camp overnight dubai, sunrise desert safari dubai, morning desert safari dubai, quad bike dubai desert, dune buggy dubai, red dunes dubai

---

## 4. Images, logos and video (needed for "Excellent")

**Specs:** landscape 1.91:1 (1200×628), square 1:1 (1200×1200), portrait 4:5 (960×1200), maximum 5 MB each. Logo 1:1 (1200×1200) and 4:1 (1200×300). Google requires at least 4 landscape and 4 square images and recommends 2+ portrait; you can upload up to 20 of each. **Aim for 15–20 images per asset group.**

**Rules:** use real photos, not stock. Keep overlaid text, borders and burnt-in logos to a minimum, and keep the subject centred so Google can crop safely. Show the experience and the guests you want to attract (couples, families, small groups) in premium settings.

| Asset group | Shots to use or commission |
|---|---|
| AG1 Private/VIP | A couple silhouetted on a dune at sunset · your Land Cruiser alone on the dunes · a family next to the private 4x4 · VIP seating with table service · a candle-lit dinner table at camp · the driver opening the door at a hotel entrance · a close-up of food being served |
| AG2 Evening | A 4x4 throwing sand mid-bash · a camel caravan at golden hour · sandboarding action · the fire show or Tanoura dancer · the BBQ buffet · camp lights at dusk · a group laughing on a dune |
| AG3 Overnight/Morning | A tent at sunrise · breakfast in the desert · a starry sky over the camp · a quad bike mid-jump · a dune buggy · a morning dune-bashing action shot |

**Videos: upload your own in all 3 orientations** (Google lists this as a requirement for Excellent):
- **16:9** (1920×1080), **1:1** (1080×1080), **9:16** (1080×1920). Make each 15–30 s, add them to YouTube as Unlisted and link them. Google now adds an AI voice-over to silent PMax videos, so **record your own audio or music**.
- **Script, about 20 s:**
  - 0–3 s: hook. A 4x4 cresting a red dune, sand spraying, with the text "Dubai Desert Safari".
  - 3–8 s: "Hotel pickup in a private 4x4."
  - 8–13 s: sunset over the dunes, a camel ride, sandboarding.
  - 13–17 s: dinner and the fire show at a boutique camp: "Not a 1,000-person crowd."
  - 17–20 s: logo + "Book direct · Get your price in minutes."

---

## 5. Bidding and measurement roadmap

Your repo already has the plumbing for the strongest setup Google offers: real booking values fed back. Use it.

1. **Week 0:**
   - Install the CMP (section 2).
   - In Google Ads → **Data manager**, confirm that the two HTTPS connections (`/api/qualified.csv` → *Safari – Qualified Lead*, `/api/booked.csv` → *Safari – Booking Confirmed*) are **scheduled daily** and show successful imports.
   - Confirm **Enhanced conversions for leads** is on.
2. **Weeks 1–4:** **Maximise conversion value** with no target, optimising to *Safari LP – Lead Form*. That conversion carries the package estimate, so Private and VIP leads count more. **Don't edit anything for 14 days.**
3. **At ~30 leads in 30 days** (at $20/day this may take 4–6 weeks; until then, stay on Maximise conversion value with no target): add **tROAS** at 80–90% of actual ROAS. Change it by 15–20% at a time at most, with 2+ weeks between changes.
4. **When *Booking Confirmed* reaches ~15–30 a month across campaigns:**
   - Make **Booking Confirmed** the Primary goal for PMax and set the form lead to Secondary.
   - Google then bids for people who actually book and pay, with real AED values. This is the real long-term fix for lead quality.
   - The feed's README notes a 40-opportunity cap per fetch (Workers free plan). Check that this doesn't drop bookings in peak season.
5. **Optional:** **conversion value rules**, e.g. +X% value for users located in the UK, US or EU, if GHL data shows they book bigger packages. This also lifts their bids in Search.
6. **Judge after 4–6 weeks** on Google Ads cost ÷ GHL *Booking Confirmed* count, not on cost per form.

---

## 6. How the auction and ranking work (2026)

- **Ad Rank** is recalculated in every auction from six inputs: your bid; auction-time ad quality (expected CTR, ad relevance, **landing-page experience**); Ad Rank thresholds; how competitive the auction is; the search context (device, location, time, query); and the expected impact of your assets. **Quality Score is a diagnostic, not an auction input.**
- **Ad Strength does not enter the auction.** Google says changes in the score won't change campaign results. It measures asset breadth and depth, and Google reports that advertisers who reach Excellent see about **6% more conversions** on average, mostly because more assets make you eligible for more placements and formats. Aim for Excellent, but never at the cost of relevance.
- **PMax vs. your Search campaign:**
  - If a query **exactly matches** (or spell-corrects to) an exact-match keyword in Search, **Search wins**.
  - If it matches a phrase or broad keyword *or* a PMax search theme, the higher Ad Rank serves.
  - PMax can take exact-match queries when the Search campaign is **budget-limited**, so keep your best Search campaign funded.
- **Recent changes that matter to you:**
  - **Language targeting was removed from Search** in late September 2026; Google now infers the user's language. PMax uses AI to pick the most relevant ad language.
  - **Campaign-level negatives** (up to 10,000), a **Search terms report** and **brand exclusions** are available in PMax.
  - **Channel performance reporting** shows spend and conversions by Search, YouTube, Display, Discover, Gmail and Maps. Check it every two weeks.
  - **Text guidelines** let you exclude terms and restrict messaging in AI-generated copy.
  - **Asset experiments** let you A/B-test asset sets within PMax.
  - **Final URL expansion is on by default.** Reports say **image extraction** from your landing page will be on by default for new PMax campaigns from 4 Dec 2026, so check the images Google pulls in.
  - **AI voice-over** is added to silent videos.
  - Some of these dates come from third-party blogs, so check them in your account before relying on them.

---

## 7. Ad Strength "Excellent" checklist (per asset group)

- [ ] 15 headlines, at least one of 15 characters or fewer ✔ (provided)
- [ ] 5 long headlines ✔ (provided)
- [ ] 5 descriptions, at least one of 60 characters or fewer ✔ (provided)
- [ ] Business name, CTA, final URL and display paths ✔ (provided)
- [ ] 15–20 images across landscape, square and portrait (you supply them; brief in section 4)
- [ ] Square and landscape logos
- [ ] Your own videos in 16:9, 1:1 and 9:16
- [ ] 6+ sitelinks ✔ (8 provided, at campaign level)
- [ ] Call asset and lead form asset ✔ (provided)
- [ ] Callouts, structured snippets and price asset ✔ (provided). Add a promotion asset only for a real offer.

---

## 8. Ready-to-paste assets

Every line below has been checked against Google's character limits. A CSV version is in `maverick-pmax-assets.csv`.

> Final URLs and package sitelinks use your page's existing `?pkg=` parameter, which swaps the headline and preselects the package for message match. The non-package sitelinks use `?sl=…#section` so each has a unique URL; Google can disapprove sitelinks that differ only by `#anchor`. Every URL includes `&m=intl` (international mode).

### AG1 – Private & VIP Safari (highest value)

**Final URL:** `https://book.mavericksafariuae.com/?pkg=private&m=intl`  
**Display paths:** `Desert-Safari` / `Private-4x4`  
**Business name:** Maverick Safari UAE · **CTA:** Get quote

**Headlines (15 × ≤30 chars)**

| # | Text | Chars |
|---|---|---|
| 1 | Private Desert Safari Dubai | 27 |
| 2 | VIP Desert Safari | 17 |
| 3 | Your Own Private 4x4 | 20 |
| 4 | Sunset Over the Red Dunes | 25 |
| 5 | Hotel Pickup Included | 21 |
| 6 | Small Boutique Desert Camp | 26 |
| 7 | Book Direct, No Middlemen | 25 |
| 8 | Private 4x4 From AED 500 | 24 |
| 9 | VIP Table Service at Camp | 25 |
| 10 | Perfect for Couples | 19 |
| 11 | Family-Friendly Soft Drive | 26 |
| 12 | Insured, Roll-Caged 4x4s | 24 |
| 13 | DTCM-Certified Drivers | 22 |
| 14 | Get Your Price in Minutes | 25 |
| 15 | Check Dates | 11 |

**Long headlines (5 × ≤90 chars)**

| # | Text | Chars |
|---|---|---|
| 1 | Private Dubai Desert Safari: your own 4x4, red dunes at sunset and dinner under the stars | 89 |
| 2 | VIP Desert Safari with hotel pickup, camel ride, BBQ dinner and table service at camp | 85 |
| 3 | Skip the crowded mega-camps. Enjoy a boutique desert camp with VIP seating in Dubai | 83 |
| 4 | Book direct with a licensed Dubai safari operator. No middlemen and no hidden fees | 82 |
| 5 | Couples and families: a private 4x4 for up to 6 guests, with a soft-drive option | 80 |

**Descriptions (5 × ≤90 chars, one ≤60)**

| # | Text | Chars |
|---|---|---|
| 1 | Private 4x4, sunset dune drive, camel ride and BBQ dinner. Reply on WhatsApp in minutes. | 88 |
| 2 | Boutique camp, not a 1,000-person crowd. VIP seating, live shows and table service. | 83 |
| 3 | Door-to-door pickup from your Dubai hotel. Insured 4x4s and DTCM-certified drivers. | 83 |
| 4 | Up to 6 guests per private car. Choose thrilling dune bashing or a gentle soft drive. | 85 |
| 5 | Check dates and get your price. No payment now. | 47 |

### AG2 – Sunset Evening Safari (volume)

**Final URL:** `https://book.mavericksafariuae.com/?pkg=evening-standard&m=intl`  
**Display paths:** `Desert-Safari` / `Sunset`  
**Business name:** Maverick Safari UAE · **CTA:** Get quote

**Headlines (15 × ≤30 chars)**

| # | Text | Chars |
|---|---|---|
| 1 | Dubai Desert Safari | 19 |
| 2 | Evening Desert Safari Dubai | 27 |
| 3 | Sunset Dune Bashing | 19 |
| 4 | Camel Ride & BBQ Dinner | 23 |
| 5 | Live Shows Under the Stars | 26 |
| 6 | Sandboarding on Red Dunes | 25 |
| 7 | Hotel Pickup & Drop-Off | 23 |
| 8 | Book Direct With Operator | 25 |
| 9 | No Hidden Fees | 14 |
| 10 | Boutique Camp, Not a Crowd | 26 |
| 11 | Loved by Guests on Google | 25 |
| 12 | Evening Safari From AED 75 | 26 |
| 13 | Reply on WhatsApp in Minutes | 28 |
| 14 | Insured, Roll-Caged 4x4s | 24 |
| 15 | Check Availability | 18 |

**Long headlines (5 × ≤90 chars)**

| # | Text | Chars |
|---|---|---|
| 1 | Dubai Desert Safari: red dune bashing at sunset, camel ride, BBQ dinner and live shows | 86 |
| 2 | The classic Dubai evening: hotel pickup, sandboarding, henna, Arabic coffee and BBQ | 83 |
| 3 | A boutique desert camp instead of a 1,000-person crowd. Book direct, no hidden fees | 83 |
| 4 | Watch the sun set over the red dunes, then enjoy dinner and live shows at our camp | 82 |
| 5 | Winter sunset dates fill up fast. Check availability and get your price in minutes | 82 |

**Descriptions (5 × ≤90 chars, one ≤60)**

| # | Text | Chars |
|---|---|---|
| 1 | 30–40 min of red-dune bashing at sunset, camel ride, sandboarding and a BBQ dinner. | 83 |
| 2 | Pickup from your hotel in Dubai, Sharjah or Ajman. Water, henna and coffee included. | 84 |
| 3 | Book direct with the operator: no middlemen, no hidden fees, a real person on WhatsApp. | 87 |
| 4 | Insured, roll-caged 4x4s and DTCM-certified drivers. Safety first, fun all evening. | 83 |
| 5 | Pick a date and get your price in minutes. | 42 |

### AG3 – Overnight & Morning Adventure (add later)

**Final URL:** `https://book.mavericksafariuae.com/?pkg=overnight&m=intl`  
**Display paths:** `Desert-Safari` / `Overnight`  
**Business name:** Maverick Safari UAE · **CTA:** Get quote

**Headlines (15 × ≤30 chars)**

| # | Text | Chars |
|---|---|---|
| 1 | Overnight Desert Safari | 23 |
| 2 | Sleep Under Desert Stars | 24 |
| 3 | Sunrise Over the Dunes | 22 |
| 4 | Morning Desert Safari Dubai | 27 |
| 5 | Extreme Dune Bashing | 20 |
| 6 | 40–45 Min of Dune Bashing | 25 |
| 7 | Tent, Bedding & Breakfast | 25 |
| 8 | Quad Bike & Buggy Add-Ons | 25 |
| 9 | Overnight From AED 185 | 22 |
| 10 | 4-Hour Morning Adventure | 24 |
| 11 | Sandboarding & Camel Ride | 25 |
| 12 | Hotel Pickup Included | 21 |
| 13 | Book Direct, No Middlemen | 25 |
| 14 | DTCM-Certified Drivers | 22 |
| 15 | Check Dates | 11 |

**Long headlines (5 × ≤90 chars)**

| # | Text | Chars |
|---|---|---|
| 1 | Overnight Desert Safari: sunset dunes, BBQ dinner, a night under the stars and breakfast | 88 |
| 2 | Morning Desert Safari: 40–45 min of extreme dune bashing, sandboarding and a camel ride | 87 |
| 3 | Add a quad bike or dune buggy and make your Dubai desert adventure even wilder | 78 |
| 4 | Wake up to sunrise over the red dunes. Tent, bedding, pillows and breakfast included | 84 |
| 5 | Book direct with a licensed Dubai operator and get your price on WhatsApp in minutes | 84 |

**Descriptions (5 × ≤90 chars, one ≤60)**

| # | Text | Chars |
|---|---|---|
| 1 | Full evening safari, then sleep in a desert tent. Sunrise breakfast and next-day drop-off. | 90 |
| 2 | Morning pickup, extreme dune bashing, sandboarding and a camel ride. 4 hours in total. | 86 |
| 3 | Add a quad bike from AED 150, a dune buggy or a long camel ride to your desert trip. | 84 |
| 4 | Insured, roll-caged 4x4s and DTCM-certified drivers. Book direct, no hidden fees. | 81 |
| 5 | Check dates and get your price. No payment now. | 47 |

### Sitelinks (campaign level: 8, Excellent needs 6+)

| Text (≤25) | Line 1 (≤35) | Line 2 (≤35) | Final URL |
|---|---|---|---|
| Private Desert Safari | Your own 4x4 for up to 6 guests | Dune drive or gentle soft drive | `https://book.mavericksafariuae.com/?pkg=private&m=intl` |
| VIP Desert Safari | VIP seating and table service | Hotel pickup, BBQ and live shows | `https://book.mavericksafariuae.com/?pkg=vip&m=intl` |
| Overnight Desert Camp | Sleep under the desert stars | Tent, bedding, sunrise breakfast | `https://book.mavericksafariuae.com/?pkg=overnight&m=intl` |
| Morning Dune Bashing | 40–45 min of extreme dune driving | Sandboarding and a camel ride | `https://book.mavericksafariuae.com/?pkg=morning&m=intl` |
| Guest Reviews | Read what our guests say | Real reviews from Google | `https://book.mavericksafariuae.com/?sl=reviews&m=intl#reviews` |
| Your Evening Step by Step | From hotel pickup to drop-off | See the full safari itinerary | `https://book.mavericksafariuae.com/?sl=itinerary&m=intl#experience` |
| FAQs & Good to Know | What to wear and who can join | Pickup times and safety info | `https://book.mavericksafariuae.com/?sl=faq&m=intl#faq` |
| Check Availability | Pick your date in 30 seconds | No payment needed now | `https://book.mavericksafariuae.com/?sl=book&m=intl#book` |

### Callouts (≤25)

- Book Direct, No Middlemen
- No Hidden Fees
- Hotel Pickup Included
- Boutique Desert Camp
- DTCM-Certified Drivers
- Insured Roll-Caged 4x4s
- Real Person on WhatsApp
- Soft-Drive Option
- Water & Henna Included
- No Payment to Enquire

### Structured snippets

- **Tours:** Private Safari, VIP Safari, Evening Safari, Overnight Safari, Morning Safari
- **Amenities:** Camel Ride, Sandboarding, BBQ Dinner, Live Shows, Henna Painting, Arabic Coffee

### Price asset (Type: Tours · Qualifier: From · Currency: AED)

| Header (≤25) | Description (≤25) | Price |
|---|---|---|
| Private Desert Safari | Private 4x4, 6 guests max | AED 500 |
| VIP Desert Safari | VIP seats, table service | AED 110 |
| Overnight Safari | Tent, dinner, breakfast | AED 185 |
| Morning Safari | Extreme dune bashing | AED 160 |
| Evening Desert Safari | Dunes, camel ride, BBQ | AED 75 |

### Lead form asset

- **Headline:** Get Your Safari Price
- **Business name:** Maverick Safari UAE
- **Description:** Tell us your date and group size. A real person from our team replies with your price and pickup time, usually within minutes. No payment needed now.
- **Questions:** Full name · Phone number · Email · *Which safari?* (Private / VIP / Evening / Overnight / Morning) · *Travel date* (short answer) · *Hotel or area* (short answer)
- **Lead type:** More qualified (adds a review step before submitting)
- **Privacy policy:** `https://mavericksafariuae.com/privacy-policy/`
- **Submission headline:** Thanks! We're on it · **Submission description:** We'll message you on WhatsApp or email shortly with your price and pickup time.
- **CTA:** Get quote

### Call asset

- +971 55 252 5075 · show only during the hours someone actually answers · count calls of 60s+ as a *secondary* conversion

---

## Sources
- Google Ads Help: [About Performance Max Ad Strength](https://support.google.com/google-ads/answer/14143250?hl=en) · [PMax specs](https://support.google.com/google-ads/answer/17091269?hl=en) · [Advanced location options](https://support.google.com/google-ads/answer/1722038) · [Restricted targeting in personalised ads](https://support.google.com/adspolicy/answer/143465?hl=en)
- Google Ads Developer Blog: [Language targeting changes, September 2026](https://developers.google.com/ads/blog/posts/2026/08/google-ads-language-targeting-changes)
- Google: [Answering your top questions about Performance Max](https://business.google.com/en-all/accelerate/resources/articles/answering-your-top-questions-about-performance-max/) · [SA360: PMax optimisation tips](https://support.google.com/sa360/answer/12368425?hl=en)
- Dubai DET 2025 visitor data: [Khaleej Times](https://www.khaleejtimes.com/business/dubai-tourism-hits-record-1959m-visitors-in-2025-marking-third-year-of-growth)
- Third-party (check before relying on them): [Search Engine Land on language targeting](https://searchengineland.com/google-ads-is-removing-language-targeting-from-search-campaigns-484831) · [StrikeSocial PMax updates](https://strikesocial.com/blog/performance-max-updates-and-news/) · [Optmyzr PMax vs Search study](https://www.optmyzr.com/blog/is-pmax-cannibalizing-search/) · [Digital Marketing Dan on Ad Rank](https://digitalmarketingdan.com/google-ads-ad-rank-explained-understand-how-ads-cycle-through-the-results-pages/)
