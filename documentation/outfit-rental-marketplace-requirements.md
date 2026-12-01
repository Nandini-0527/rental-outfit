# Outfit Rental Marketplace: Product & Requirements Document

**Version:** 0.1 (draft for dev team discussion)
**Status:** Discovery complete, build planning next

**How to read this document.** Every rule is tagged so the team knows where it came from:

| Tag | Meaning |
|-----|---------|
| **[Decided]** | Decision made by the founder during discussion |
| **[Proposed]** | Suggested during discussion, not yet confirmed by the founder |
| **[Open]** | Needs a decision before or during build |
| **[Research]** | Finding from market research, to be re-verified before relying on it |

---

## 1. Overview

### 1.1 Concept
A website where people rent outfits from each other. A **lender (A)** lists an outfit they own. A **renter (B)** books it for a date range. The platform acts as the **mediator**: it confirms bookings, collects payment and a security deposit, arranges delivery and return through a delivery partner, records the outfit's condition with checklists, and settles disputes.

### 1.2 Key principles
- **[Decided]** The platform owns **no inventory** at launch. All outfits come from lenders.
- **[Decided]** Lenders pay **nothing** to list: no listing fee and no commitment deposit.
- **[Decided]** Users never ship items themselves. A **delivery partner** handles all pickups, drops and returns.
- **[Decided]** Trust and reliability are the core product. Reviews, checklists and rankings are taken seriously.
- **[Decided]** The platform should stay **affordable** for renters.

### 1.3 Target users
- **[Decided]** Girls and boys from about **age 13 upward, with no upper limit**.
- Because users can be under 18, guardian consent and age verification are required (see section 11).
- **[Open]** Positioning: influencer-only, or influencer-first but open to everyone. Recommendation: influencer-first, open to everyone (see section 14).

### 1.4 Goals and non-goals
**Goals (MVP):** reliable bookings, safe deliveries with condition evidence, clear fees, fair dispute handling, one launch city.

**Non-goals (MVP):** own inventory, subscriptions, a native mobile app, multiple cities, resale, AI styling features.

---

## 2. Market Research Summary

> **[Research]** Collected during discovery. Re-verify before using in investor or public material.

### 2.1 Existing players
| Player | Region | Model | Notes |
|--------|--------|-------|-------|
| Flyrobe | India | Hybrid: own stock plus customer-owned (C2C) | Occasion wear; works with hundreds of influencers for marketing; acquired by Rent It Bae in 2019 |
| Rent It Bae | India | Own stock plus subscription | Targets women 20 to 40; built reach with influencers and bloggers |
| Stage3 | India | Designer and celebrity-curated, about 20% C2C inventory | Community of 150+ celebrities, bloggers and influencers |
| Vyshlo | India | P2P rental plus resale, premium occasion wear | Launched May 2026; also added designer partnerships and its own collection |
| By Rotation | UK/US | Pure P2P, no inventory | Suggests about 3 to 5% of retail value per day; lenders set prices |
| Pickle | US | Pure P2P | Lenders keep 80%, platform takes 20%; grew through influencer closets |
| HURR | UK | P2P | Charges a service fee to both lender and renter (about 15% each) |

Indian fashion rental is a crowded space (a Tracxn count listed 44 startups, which is dated), and several platforms mix their own inventory with customer-owned items.

### 2.2 Pain points found in user reviews (By Rotation, used as the closest P2P proxy)
Indian customer review data was thin, so By Rotation is the main source.
1. **Lender no-shows and cancellations:** requests expire unanswered, lenders cancel at the last minute without penalty, and accepted items are never sent.
2. **Weak replacement flow:** after a lender cancels, renters face waiting periods and have little time to find a substitute.
3. **Damage and theft disputes:** lenders feel the burden of proof falls on them, and renters feel the platform sides with lenders. Each side feels the other is favoured.
4. **Review integrity:** reviews blocked after a refund leave misleading ratings.
5. **Fees and fit:** fees feel steep to some; sizing and fit disputes are common.
6. **Privacy:** at least one report of another customer contacting a user directly.

### 2.3 Gaps this product targets
1. Reliability guarantees for lender dispatch, with instant refunds and replacement suggestions.
2. Evidence-based disputes through delivery checklists with photos at every handover.
3. Honest, hard-to-game reviews and rankings.
4. Clear, fixed fee structure with the full price shown before payment.
5. Delivery and handover handled by the platform, not by users.
6. A broader age range and both genders (many competitors focus on adult women's occasion wear).

---

## 3. Roles

| Role | Description |
|------|-------------|
| **Lender (A)** | Lists outfits, confirms bookings, hands over outfits to delivery, cleans after return, receives payouts |
| **Renter (B)** | Browses, books, pays rent, fees and deposit, receives and returns the outfit |
| **Guardian** | Gives consent for and is responsible for an under-18 account holder |
| **Ops / Admin** | Calls lenders for confirmation, collects reviews by phone, handles disputes, manages categories and fees |
| **Delivery person** | Picks up, drops and returns outfits; fills the condition checklist |

---

## 4. Core Business Rules

### 4.1 Listing an outfit
- **[Decided]** Lender provides full details at listing: **brand, original price**, and other attributes to help resolve disputes later.
- **[Decided]** Category is chosen from a **platform-owned outfit-type database** (see 4.8).
- **[Proposed]** Required fields: category, brand, original price (with photo of the tag or bill as proof), size and measurements, fabric, condition, care type, rental price, photos, pickup address, blocked dates.
- **[Proposed]** The declared original price drives deposit size and replacement value, so it must be verified. Compensation for loss is based on **depreciated value**, not the declared price alone.
- **[Decided]** Lenders may list expensive outfits; the platform does not stop them. Typical rental prices are expected to go up to about Rs 3,000 to 4,000 (this is the **rental price**, not the retail price).
- **[Proposed]** Show suggested rental price ranges to new lenders (market benchmarks are roughly 10 to 15% of retail for a multi-day rental).

### 4.2 Booking and lender confirmation
1. Renter selects outfit, dates and size, sees the **total price** (rent, delivery fee, cleaning fee if any, deposit) and submits the booking.
2. **[Decided]** In the initial phase, ops **manually calls the lender** to confirm.
3. **[Decided]** If the lender **confirms**, the booking proceeds.
4. **[Decided]** If the lender **declines**, the renter is **instantly refunded** with a message.
5. **[Proposed]** The decline message includes 2 to 3 similar outfits (same size, city and dates) with one-tap rebooking.
6. **[Proposed]** Confirm within an hour or two of booking, so the renter still has time to find alternatives.
7. **[Proposed]** Authorise payment at booking and capture only after the lender confirms (feasibility depends on Razorpay; see section 10).
8. **[Proposed]** Record the reason for each decline (sold, already booked, damaged, changed mind) to improve calendar accuracy.

### 4.3 Cancellations
**By lender after confirmation**
- **[Decided]** A confirmed order **cannot be cancelled**.
- **[Proposed]** In practice, allow cancellation only with a valid reason (for example, the outfit was damaged), reviewed by ops. Unexplained cancellations count against the lender.
- **[Decided]** Lenders are not charged. Consequences are **reputational**: lower ranking and search position, visible cancellation count, escalating warnings (proposed: warning, then temporary listing hide, then account pause).
- **[Proposed]** If a lender cancels, the renter gets an automatic full refund and replacement suggestions.

**By renter**
- **[Decided]** A **cancellation charge** is deducted from the renter's payment and the rest is refunded.
- **[Decided]** There is **no limit** on how many times a renter can reorder after a cancellation.
- **[Proposed]** Charge scales with time before delivery: free or small fee well before dispatch, partial charge close to the event (part compensates the lender), no refund after dispatch.
- **[Open]** Exact percentages and cut-off times.

### 4.4 Delivery
- **[Decided]** Delivery partner handles: lender to renter (pickup and drop), then renter to lender (return).
- **[Decided]** A **fixed delivery fee for all users, about Rs 300**.
- **[Open]** Does Rs 300 cover the whole booking (pickup, delivery and return) or each direction? Must be checked against real partner quotes.
- **[Proposed]** Launch in **one city zone** so a flat fee works.
- **[Proposed]** Set a **minimum order value**, or allow several outfits per delivery, because Rs 300 is a large share of a low rental price.
- **[Open]** Delivery model: logistics aggregator, hyperlocal couriers, or the founders' own staff for the first weeks. Get quotes first.
- **[Proposed]** A scheduled return pickup is arranged by the platform. If the renter is unavailable, one free reschedule.

### 4.5 Condition checklist
- **[Decided]** A **pre-made checklist** is filled by the delivery person at every handover: pickup at lender, drop at renter, pickup at renter (return), drop at lender.
- **[Decided]** The delivery person fills it **in front of** the person handing over or receiving.
- **[Proposed]** Checklist items: stains, tears, missing buttons or accessories, odour, general condition, plus **timestamped photos** and the other party's sign-off.
- **[Decided]** If the checklist shows a stain or damage caused by the renter, the **renter is charged**.
- **[Decided]** The lender can raise a **dispute within 24 hours** of the checklist.
- **[Open]** How the 24-hour window relates to the 48 to 72 hour post-return window in 4.7. Recommendation: the 24 hours applies to the handover checklist, and the 48 to 72 hours is the final claim window after the lender has had a chance to inspect.

### 4.6 Cleaning
- **[Decided]** **Only the owner (lender) cleans** the outfit after it returns.
- **[Decided]** The renter returns the outfit **as received, unwashed** (no washing or dry cleaning unless agreed).
- **[Decided]** Fixed cleaning fees by outfit category, **set by the platform, not by lenders**, so fees can't be used to inflate prices.
- **[Proposed]** Tiers: Tier 0 (washable, no extra fee, built into rent), Tier 1 (standard dry clean, fixed fee), Tier 2 (heavy or embellished, higher fixed fee).
- **[Proposed]** Outfits below a certain value or of simple care type get **no cleaning fee**.
- **[Decided]** The cleaning fee is shown **clearly at checkout** as part of the total.
- **[Decided]** Fee amounts will be based on **real local dry-cleaning rates**, researched when the table is designed.
- **[Proposed]** Buffer of 2 to 3 days blocked after each return so the lender can clean.

### 4.7 Security deposit and charges
- **[Decided]** A **single deposit policy** covers all charges: damage, late return, cancellation and others.
- **[Decided]** The deposit is sized to **cover as much of a possible loss as practical (not 100%)**.
- **[Proposed]** Deposit is a percentage of the verified original price, with minimum and maximum, and a lower percentage for trusted renters.
- **[Decided]** **New renters are limited to lower-value outfits** until they complete a few clean rentals.
- **[Decided]** On damage, the deposit is used to recover the loss.
- **[Decided]** If the outfit is not returned, the deposit is used.
- **[Proposed]** The rent already paid also counts toward compensation. After a set number of days late (for example 7 to 10, **[Open]**), the outfit is treated as unreturned and the agreed replacement (depreciated) value is charged.
- **[Decided]** A **late fee** applies for late returns.
- **[Decided]** The deposit is **released to the renter when the lender receives the outfit back**.
- **[Open]** Timing conflict: releasing on receipt versus waiting for the dispute window. Recommendation: release when the dispute window ends or the lender confirms no issue, whichever comes first.
- **[Proposed]** Damage classes: normal wear (accepted), minor and repairable (repair cost), major (depreciated value, capped at the agreed value).
- **[Decided]** **A has 48 to 72 hours after the return to raise an issue**, and the platform decides within a set time.
- **[Open]** Platform decision deadline (for example 48 hours).

### 4.8 Outfit category database
- **[Decided]** The platform builds its own database of outfit types.
- **[Proposed]** Start with 20 to 30 categories (for example lehenga, saree, sherwani, kurta set, gown, western dress, suit), each with fabric, embellishment level and care type. Unknown types go to an "other" category for admin review. Grow the list from real listings. The same data drives filters, cleaning tiers and search.

### 4.9 Account blocks
- **[Decided]** A renter's account is **blocked until the unreturned outfit is returned**.
- **[Proposed]** Renters with unpaid charges are blocked from new bookings until settled.

### 4.10 Reviews and rankings
- **[Decided]** Reviews are taken seriously and collected in two ways: ops **calls lenders and renters** and enters feedback, and users can **post and update reviews** on the site.
- **[Proposed]** Reviews collected by phone are labelled as such for transparency.
- **[Proposed]** Reviews are never suppressed after a refund.
- **[Decided]** Rankings are generated on several aspects, including **acceptance rate** and **order success rate**, with **at least 4 metrics in total**.
- **[Open]** Full metric list. Candidates: acceptance rate, order success rate, on-time dispatch, cancellation count, response time, average rating, return condition score.

### 4.11 Trust tiers for renters
- **[Proposed]** New renters (ID verified): value-limited, full deposit. After several clean rentals: higher value limit, lower deposit percentage. Any late return or damage claim moves them back down.

---

## 5. Pricing and Fees

| Item | Who pays | Status |
|------|----------|--------|
| Rental price | Renter (set by lender) | **[Decided]** Lender sets; typical maximum about Rs 3,000 to 4,000, higher allowed |
| Delivery fee | Renter | **[Decided]** Fixed, about Rs 300; **[Open]** one-way or round trip |
| Cleaning fee | Renter, paid out to lender | **[Decided]** Platform-set fixed tiers by category |
| Security deposit | Renter, refundable | **[Decided]** Single policy; sizing formula **[Open]** |
| Late / damage / cancellation charges | Renter, from deposit | **[Decided]** Part of the deposit policy |
| Platform commission | Lender, renter or both | **[Open]** Benchmarks: Pickle takes 20% from lenders; HURR charges about 15% to each side |
| Listing fee | Lender | **[Decided]** None |

Pricing discussion is **deferred** by the founder. Points to settle:
- Commission model and rate, with a low rate at launch to attract lenders and keep renters' prices down.
- **[Proposed]** Check per-order margin with real delivery costs before fixing any numbers. A Rs 300 delivery fee is small against a Rs 3,000 rental but large against a Rs 500 rental, hence the minimum order value.
- **[Proposed]** Show the full price breakdown at checkout.

---

## 6. Booking State Machine

| # | State | Description |
|---|-------|-------------|
| 1 | `REQUESTED` | Renter submitted booking; payment pending or authorised |
| 2 | `LENDER_CONFIRMED` | Confirmed (by call or in app); payment captured |
| 2a | `LENDER_DECLINED` | Refund issued, alternatives sent |
| 3 | `PICKUP_SCHEDULED` | Delivery job created |
| 4 | `PICKED_UP` | Checklist at lender completed |
| 5 | `DELIVERED` | Checklist at renter completed |
| 6 | `RENTAL_ACTIVE` | Within rental period |
| 7 | `RETURN_SCHEDULED` | Return pickup booked |
| 8 | `RETURN_PICKED_UP` | Checklist at renter completed |
| 9 | `RETURNED_TO_LENDER` | Checklist at lender completed; dispute window starts |
| 10 | `DISPUTE_WINDOW` | Lender can raise an issue |
| 11 | `CLOSED` | Deposit released, lender payout released |

**Exception states:** `CANCELLED_BY_RENTER`, `CANCELLED_BY_LENDER` (with reason), `DELIVERY_FAILED`, `LATE_RETURN`, `UNRETURNED`, `DISPUTED`, `REFUNDED`.

Valid transitions must be enforced in the database, not only in the UI.

---

## 7. Functional Requirements

### 7.1 Authentication and profiles
- FR-1: Sign up and log in with phone OTP (email optional).
- FR-2: Age capture. Under 18 requires guardian details and consent before any booking or listing.
- FR-3: Identity verification (ID plus selfie) before the first rental or listing; address verification for delivery.
- FR-4: One account can be both lender and renter.

### 7.2 Lender features
- FR-5: Create, edit, pause and delete listings with required fields from 4.1.
- FR-6: Availability calendar and blocked dates.
- FR-7: Incoming booking notifications and confirmation status.
- FR-8: Reliability stats (acceptance rate, on-time dispatch, cancellations) and earnings view.
- FR-9: Post-return inspection and dispute raising within the window.
- FR-10: Payout details and payout history.

### 7.3 Renter features
- FR-11: Browse and filter by category, size, city, date availability, price, occasion.
- FR-12: Listing page with photos, measurements, reviews, lender reliability.
- FR-13: Booking with price breakdown (rent, delivery, cleaning, deposit, total).
- FR-14: Booking tracking with state timeline.
- FR-15: Cancellation with the charge shown before confirming.
- FR-16: Rebooking suggestions after decline or cancellation.
- FR-17: Review submission and editing.

### 7.4 Admin / ops
- FR-18: Booking dashboard with manual confirmation (call outcome) and decline reasons.
- FR-19: Dispute console with checklist photos side by side across all handovers, and decision with reasons.
- FR-20: Category, cleaning-fee and deposit-policy management.
- FR-21: Review entry for phone-collected feedback, flagged as such.
- FR-22: User verification review, blocks, warnings and pauses.
- FR-23: Refund and manual adjustment tools with audit trail.

### 7.5 Delivery person tooling
- FR-24: Job list with pickup and drop addresses and contact numbers.
- FR-25: Checklist form with photo upload and timestamps, sign-off capture from the other party.
- FR-26: Job status updates feeding the booking state machine.
- **[Open]** Build a small web app (PWA) versus using the delivery partner's own app.

### 7.6 Payments
- FR-27: Collect rent, delivery fee, cleaning fee and deposit at booking, with a clear breakdown.
- FR-28: Refunds on decline, cancellation and deposit release.
- FR-29: Deductions from the deposit for late, damage and cancellation charges, with a ledger entry for each.
- FR-30: Lender payouts after the booking closes.
- FR-31: Razorpay webhook handling that is signature-verified and idempotent.

### 7.7 Notifications
- FR-32: SMS, WhatsApp or email for confirmation, dispatch, delivery, return reminders, late fees, dispute events and refunds. **[Open]** channels.

### 7.8 Reviews and ranking
- FR-33: Reviews from both sides after a booking closes; reviews can be edited by their author.
- FR-34: Ranking and reliability scores computed from the metrics in 4.10.
- FR-35: Reviews are never removed because a refund was issued.

---

## 8. Data Model (high level)

Core entities: `users`, `guardians`, `kyc_documents`, `addresses`, `outfit_categories`, `care_tiers`, `listings`, `listing_photos`, `listing_blocked_dates`, `bookings`, `booking_events` (audit trail), `payments`, `deposits`, `ledger_entries`, `delivery_jobs`, `checklists`, `checklist_items`, `checklist_photos`, `disputes`, `reviews`, `reliability_scores`, `notifications`, `admin_actions`.

Notes:
- **[Proposed]** Use a **ledger table** for every money movement (charge, hold, refund, deduction, payout) so deposit and fee calculations are auditable.
- **[Proposed]** Keep every state change in `booking_events` with who, when and why.
- Prevent double booking with a **Postgres exclusion constraint** on listing date ranges (requires the `btree_gist` extension).

---

## 9. Operations Plan (manual phase)

- **[Decided]** Ops manually calls lenders to confirm each order.
- **[Decided]** Ops manually calls lenders and renters for reviews.
- **[Proposed]** Single city, 30 to 100 hand-recruited lenders before opening to renters.
- **[Proposed]** Reasonable first delivery option: the founders' own staff or one local courier, to learn costs and process before integrating an aggregator.
- Ops script for the confirmation call: availability for the dates, outfit condition, pickup readiness, expected dispatch time.

---

## 10. Technical Architecture

**Stack [Decided]:** Next.js (frontend), Supabase (backend), Razorpay (payments), Vercel (hosting). Use Supabase features as far as they fit: Postgres, Auth, Row Level Security, Storage, Edge Functions, scheduled jobs and embeddings.

### 10.1 Recommended usage
| Area | Approach |
|------|----------|
| Database | Postgres with the booking state machine and constraints enforced in the DB |
| Access control | **Row Level Security** so renters and lenders see only their own data |
| Webhooks | Supabase **Edge Functions** for Razorpay events: verify signature, idempotent processing |
| Deadlines | Scheduled jobs (pg_cron) for the dispute window, deposit release, late fees and reminders |
| Files | Supabase Storage, **private buckets** with signed URLs for checklist photos and ID documents |
| Search | Filters first (city, size, dates, category); **pgvector embeddings** later for "similar outfit" suggestions and replacement offers after a cancellation |
| Frontend | Next.js on Vercel; keep long-running work in Edge Functions rather than serverless routes |

### 10.2 Razorpay: points to verify early
- **[Research / Open]** **Razorpay Route** supports split payments and deferred transfers, which fit paying lenders after the booking closes. Route access is subject to eligibility criteria linked to RBI payment aggregator guidelines (including minimum turnover thresholds and payer-payee requirements). A new business may not qualify. **Confirm eligibility with Razorpay before designing the money flow.**
- **[Open]** If Route isn't available, the fallback of collecting funds in the business's own account and paying lenders later may fall under payment aggregator rules. Get advice from a chartered accountant or lawyer.
- **[Open]** Confirm whether a **deposit hold** (authorise now, capture later) is possible, whether it works for UPI, and how long a hold lasts. The alternative is to charge the deposit and refund it after inspection.
- **[Open]** Check whether gateway fees are returned on refunds, since refunds will be frequent.

### 10.3 Non-functional requirements
- Security: HTTPS everywhere, least-privilege access, audit logs for admin actions and money movements.
- Reliability: webhook retries, idempotency keys, reconciliation job between Razorpay and the ledger.
- Performance: listing search under about 1 to 2 seconds for the launch catalogue.
- Mobile-first responsive design (most users will arrive from phones).
- Accessibility basics and support for Indian languages is **[Open]**.

---

## 11. Legal, Privacy and Safety

> Have a lawyer review all of this before launch.

- **Minors:** users from age 13 means many are under 18. Minors generally can't enter binding contracts or make payments independently. Required: guardian consent, guardian-linked or guardian-verified accounts, and review of India's data-protection law (DPDP Act) requirements on children's data.
- **ID and address data:** store minimally, encrypt, restrict access, define retention periods.
- **Terms and policies:** rental agreement, deposit policy (late, damage, cancellation, unreturned), cleaning policy, dispute process and timelines, protection limits (the platform does not guarantee full compensation in every loss).
- **Influencer promotions:** if influencers are used for marketing, check disclosure rules for endorsements in India.
- **Brand-gifted items:** gifting agreements may restrict renting or reselling; check before relying on influencer inventory.
- **Hygiene:** exclude innerwear and items that can't be cleaned safely.
- **Messaging:** keep communication through the platform and hide personal contact details until needed (a complaint in competitor reviews).

---

## 12. Risks and Mitigations

| Risk | Mitigation |
|------|------------|
| Lender ghosts or cancels | Manual confirmation call, reliability score, ranking penalty, escalating warnings, instant refund plus replacement offer |
| Renter doesn't return | Verified ID and address, deposit, late fee, replacement-value charge, account block, value limits for new renters |
| Damage disputes | Four-point checklist with photos, fixed damage classes, published timelines, consistent decisions |
| Deposit doesn't cover loss | Value limits for new renters, deposit scaled to outfit value, rent paid also counts, stated protection limits |
| Delivery cost eats margin | Single-zone launch, minimum order value, real quotes before pricing, multi-outfit orders |
| Cold start | Hand-recruit lenders, influencer-seeded supply, one city |
| Payments eligibility | Check Razorpay Route criteria first; legal advice on the fallback |
| Minors and data protection | Guardian flow, legal review, minimal data |
| Inflated declared prices | Proof of price, compensation based on depreciated value |
| Low-value outfits not viable | Minimum order value, bundle deliveries |

---

## 13. Phased Roadmap

**Phase 0: Manual MVP (single city)**
- Listing, browsing, booking, payment with deposit, manual lender confirmation, one delivery option, paper or simple form checklist, manual dispute handling, manual review calls.

**Phase 1: Automation**
- Checklist web app with photos, ledger and automated deposit release, scheduled deadlines, notifications, lender reliability dashboard, automated rankings.

**Phase 2: Growth**
- Renter trust tiers, embeddings for similar-outfit suggestions and replacement offers, influencer closet pages and referral features, more cities, delivery partner integration.

---

## 14. Influencer Positioning (discussion item)

**Idea:** influencers receive outfits for promotions and rarely reuse them, so they can rent them out; other influencers can rent outfits for shoots without buying.

**Findings [Research]:**
- No platform found that is built only around influencers. Pickle (US) used influencer closets to start, but says most top lenders aren't influencers and influencer clothes are under 1% of inventory.
- Cloan (UK) stocks influencer wardrobes but is not P2P.
- Indian players (Flyrobe, Stage3, Rent It Bae) use influencers mainly for marketing.

**Recommendation [Proposed]:** launch **influencer-first, open to everyone**. Seed supply with micro-influencers in the launch city (free professional listing photos, reduced commission at launch, a shareable closet page), and use their content as marketing. Possible creator features: "shoot-ready" tag, 1-day rentals, "never posted before" flag.

**Risks:** small market if influencer-only, possible gifting-agreement restrictions, influencer reliability on deadlines, one-size PR samples, under-18 audience.

**[Open]** Final positioning decision.

---

## 15. Open Questions Checklist

1. Positioning: influencer-only or influencer-first and open to everyone?
2. Delivery fee: does Rs 300 cover the whole booking or one direction? What do real partner quotes say?
3. Commission model and rate (lender, renter or both)?
4. Minimum order value for low-priced rentals?
5. Deposit formula (percentage of original price, minimum, cap) and trust-tier rules?
6. Cancellation charge schedule by time before delivery?
7. Late fee amount and the number of days after which an outfit is treated as unreturned?
8. How the 24-hour checklist dispute window and the 48 to 72 hour post-return window fit together, and when exactly the deposit is released?
9. Platform decision deadline for disputes?
10. Ranking metrics (at least four) and their weights?
11. Razorpay: Route eligibility, deposit hold support (including UPI) and fee refund behaviour?
12. Delivery model (aggregator, hyperlocal, own staff) and the checklist tooling?
13. Launch city and delivery zone?
14. Notification channels (SMS, WhatsApp, email)?
15. Guardian-consent flow and legal requirements for users under 18?
16. Cleaning-fee table values (needs local dry-cleaning rates) and the value threshold below which there is no fee?

---

## 16. Glossary

- **Lender (A):** person who lists an outfit.
- **Renter (B):** person who rents an outfit.
- **Checklist:** structured condition record with photos, filled at each handover.
- **Deposit:** refundable amount collected from the renter to cover late, damage, cancellation or unreturned charges.
- **Dispute window:** the period after a handover or return when the lender can raise an issue.
- **Buffer days:** blocked days after a return so the lender can clean the outfit.
