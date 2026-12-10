# Running logs

## Assumptions log
<!-- Each assumption and why it's reasonable. -->
- Evolve's fonts are Montserrat (body) and Nunito (headings), and colors are as read from evolve.com screenshots. Visual inspection, not confirmed with Evolve.
- Derived tokens (ink-soft #557479, line #d5e3e5, surface #f4f8f9, teal-strong #0e7c8a) are mine, not evolve.com's. Picked to sit in the same hue family and pass contrast.

- Listing photos are free-license Unsplash stock (cabins, lakes, forests), grouped per listing. Not real Evolve properties.
- Search results replicate evolve.com's Boston results page (Dec 9 capture), with our tokens and invented listings. Map is a static placeholder.
- Fee names copy evolve.com's widget (Cleaning, Guest Service Fee, Damage Protection $45 flat). Amounts and one-line explanations are mine.
- Payment split: 30% due at booking, balance charged on the last full-refund day. Observed on one evolve.com listing (Dec 9: $231.95 of $773.16, balance due Dec 11 = refund deadline). Not confirmed as policy.
- Refund tiers: 100% until 14 days before check-in, 50% until 7 days, 3:00 PM listing time. Same evolve.com listing, not confirmed policy.
- "Best rates, flexible cancellations, vetted homes" is evolve.com's own copy (Evolve Difference band), moved up into the reassurance strip.
- Reviews, descriptions, amenities, distances are invented sample content, labeled mock in the UI.

- Best-price copy uses evolve.com's own checkout claims ("Best Rate Guarantee", "24/7 support", seen on step 1 of their checkout, Dec 9); we don't invent a stronger promise. Earlier note: checkout "Booking direct... direct rate" and confirmation "direct rate, no promo code needed": phrased as direct-booking benefits, not a best-price guarantee. The brief only says booking direct "usually" gives the best price.
- Balance reminder email 3 days before the charge (confirmation copy) is a proposed feature, not something evolve.com was seen doing.
- Hidden promo field: a visible promo box sends some guests off hunting for codes mid-checkout. Common e-commerce pattern, not tested here.
- Best Rate Guarantee (8:45 PM, Zach): evolve.com shows "Best Rate Guarantee" at checkout as marketing copy, and Zach found no published terms for it. The prototype only repeats Evolve's own claim to frame booking direct as the advantage, and never states a specific price outcome (e.g. "you got the lowest price").
- Assumption: evolve.com doesn't show how cancellation refunds work for Affirm-financed bookings. The prototype says the same refund policy applies and refunds are handled through Affirm. Why reasonable: the policy is the property's, and Affirm is only the payment method.

## Decision log
<!-- Each decision and the reason, one line. -->
- Red CTA used only twice (go to checkout, complete booking); secondary actions use red outline. Keeps the commit moments unmistakable.
- Ink text on teal fills, not white: white on #1ab2c5 is 2.56:1 and fails AA; ink is 4.5:1.
- CTA buttons use the large size: white on #d24f45 is 4.25:1, which only passes AA at large text.
- 8:35 PM (Zach, bonus beyond the time box): Book now opens a full-screen success interstitial (ring fills clockwise, check draws, "You're booked" + confirmation line), then confirmation fades in after about 2 s. Why: the hard cut from checkout to a dense page felt jarring; one beat confirms the payment worked before the details. CSS/SVG only; reduced motion shows the static check and hands off after 1.2 s. The confirmation heading uses the same BookedCheck drawing, so there's no jump.
- 8:40 PM (Zach, bonus): the interstitial now ends on the listing's "Book direct with Evolve" tile, reworded to "You booked direct with Evolve / You're covered by Evolve's Best Rate Guarantee." (Zach's copy; the title already says direct) It fades in after the text, and the hold is now 4 s (2 s with reduced motion). Why: it reinforces the direct-booking payoff at the moment of success. The claim stays limited to Evolve's own guarantee, with no "best price" claim.
- Text links and small teal text use #0e7c8a (4.9:1); #1ab2c5 is kept for fills and accents because it fails AA as text.
- Radius 16 controls / 12 fields / 24 cards: softer, friendlier feel than evolve.com's current corners.
- Spacing reuses Tailwind's 4px base instead of a custom scale: same values, no config.

- Imagery: hotlinked Unsplash via the photo download endpoint, 5 to 6 per listing, set in listing.ts. With more time: self-host optimized images.
- Search cards copy evolve.com's current price format (avg/night + total before taxes), both from quote(). Gives a clean before for the price-trust story; the all-in total comes in the redesign.
- Listing names drop the MOCK suffix (Zach). Mock status stays in code comments and the header badge.
- Added a rating token (sun #f9a11e) for star icons only.
- Search UI tweaks (Zach): filter bar is white with the header's bottom border, cards get a faint 1px outline (new hairline token, ink at 8%), and the map is a stylized zoomed-out terrain and road SVG. Still no map SDK.
- Listing page follows evolve.com's section order (gallery, title, description, sleeping, amenities, map, location, cancellation, reviews, questions). Change the order only where it serves the checkout story.
- Widget leads with the all-in total; fees sit behind "Price details" with one-line explanations. evolve.com already shows the total first, so the listing's job is to set numbers checkout repeats exactly.
- Full-refund date repeated in the widget, mobile bar and reassurance strip (evolve.com buries the timeline about three screens down).
- One red Reserve per breakpoint: desktop widget, or the phone bottom bar (the inline phone widget has no CTA).
- Gallery opens a full-screen photo grid, like evolve.com. No popularity signal (Zach: skip for now).

- Checkout is one scrolling page, not Airbnb-style steps: everything stays visible on a phone, and it was faster to build.
- Checkout order: total first, then refund date, then when you pay, then details and card. Answers "what, can I back out, when am I charged" before asking for a card.
- Balance charge date framed as the full-refund deadline ("cancel before then and you get everything back"). evolve.com shows both dates but never connects them.
- No forced account; Apple/Google Pay shown first; promo code behind a link.
- Leave-tab popup replaced: evolve.com says "This property is popular!" (unverified scarcity). Ours restates the exact total and refund date and offers share with group, copy link, or email me this quote.
- Confirmation kept light (Zach): proves the price held (same total on listing, checkout, booked), shows the balance date lightly, repeats the refund timeline, and offers to share with the group. Red outline for share; red fill stays at two uses.
- evolve.com checkout is 2 steps (guest info, then payment + full billing address + required agreement checkbox) and opts guests into marketing by submitting step 1. Ours: one page, ZIP only, agreement as a line under Book now, marketing an unchecked opt-in.
- Inputs hand-written from the shadcn source instead of a Remote Control install (saves a round trip).
- Core framing (Zach, 7:51 PM): Evolve's terms are already guest-friendly (all-in price, 30% down, free cancellation), but checkout never connects them, so they don't build trust. The design connects them: 30% today is tied to the free-cancellation date, one shared cancellation component appears on every screen, and the guarantees sit next to the price. Price shock was demoted as a cause after research showed evolve.com already shows the all-in total.
- 10:50 PM (Zach): there is no pay-in-full option. evolve.com offers only "Pay deposit today" and "Pay over time with Affirm" (seen in Evolve's checkout). The second plan card is now Affirm: it shows the same all-in total, says the guest finances the full total subject to approval over 3 to 12 months and repays Affirm rather than Evolve, and that they'll be redirected to Affirm. With Affirm, the payment step collapses to "Handled by Affirm", the CTA reads "Continue with Affirm" (still red), the summary shows "Financed through Affirm" instead of the due-today split, and confirmation shows the total financed through Affirm with no balance, reminder or Pay balance. The listing widget keeps the deposit as default and adds "Or pay over time with Affirm at checkout." Affirm is plain text in our tokens (no logo or brand color). Why: the prototype has to match Evolve's real payment options.

## AI workflow log
<!-- Where AI helped, where it slowed things down or got it wrong, and what was overridden. Feeds video section (e). -->
- Tokens: Zach pulled the palette, fonts and usage rules from evolve.com by eye; Claude turned them into Tailwind v4/shadcn tokens, ran the contrast math and flagged that teal fails AA for text and the red CTA passes only at large sizes.
- Slowdown: Claude couldn't run the build from its sandbox (node_modules hold Mac-only binaries), so verification happens on Zach's machine.
- Search page: Claude read the live evolve.com page in a browser and cross-checked Zach's screenshots, then built the replica in one pass. Type check can't run from the device VM (TypeScript native binary is Mac-only).
- Listing page: Claude read the live evolve.com listing in the in-app browser; the booking widget's prices didn't render as text, so Zach's five full-page screenshots filled the gap (gallery, refund timeline, payment split). Spotting that evolve.com already shows the total first reframed the listing page's role.
- Slowdown: about 30 min went to search page and map polish that the brief doesn't grade. Fast AI polish made it tempting to keep going on screens outside the drop-off.

## Time log
<!-- Rough time per phase against the 2 to 3 hour box. -->
- Exploration: about 35 min (4:24 to 5:00 PM ET).
- Scaffold: about 14 min (to 5:32 PM).
- Design tokens: about 10 min (5:46 to 5:56 PM).
- Dummy imagery: about 8 min (5:54 to 6:02 PM).
- Search page replica: about 15 min (5:57 to 6:12 PM).
- Search tweaks (map, filter bar, card outline): about 8 min (6:04 to 6:12 PM).
- Listing page layout + dummy data: started 6:07 PM, first build about 6:27 PM (about 20 min).
- Checkout planning: 6:21 to 6:25 PM. Build: checkout, confirmation, and leave-tab sheet started 6:26 PM.
- (old) Checkout planning: started 6:21 PM (during break prep; reviewed evolve/airbnb/vrbo checkout screenshots and drafted layout).
- 6:46 PM: Dates and guests are now edited inside checkout (Zach), not by sending the guest back to the listing. The trip moved into shared state (trip-context.tsx), and quote() now takes the trip and returns the refund tiers, so total, split and refund dates update on every screen. The editor previews "New total $X (was $Y)" and the new refund date before applying. That keeps a price change visible and in the guest's control, same rule as "no surprises." Availability is mocked as always open.
- 6:55 PM (Zach): trip editing reworked to one interaction, with no Update step. It uses the same combined date field and guests field as the listing widget. Dates open a two-click range picker (check-in, then a later check-out; no same-day bookings). Guests open a stepper panel below the field. Both apply at once. A date change that moves the price shows an inline note: savings get a branded "Nice pick! These dates save you $X a night", and increases get a plain "raise your nightly rate by $X". Both show the new all-in total.
- Assumption (MOCK pricing): Fri and Sat nights cost 20% more, so changing dates moves the nightly rate. evolve.com's breakdown shows per-night rates varying by date; the 20% is invented. Default-trip totals on search and listing shift slightly as a result.
- 7:07 PM (Zach): price-increase copy is now "These dates increase the nightly rate". "Your" read as blaming the guest. The cancellation message moved to a full-width "Book with confidence" banner above the checkout (circle graphic on the left, borrowed from evolve.com's sidebar card), linking to the refund timeline. It was removed from the sidebar list to avoid saying it twice.
- 7:10 PM (Zach): banner title is now 'Free cancellation until <date>'. The second line speaks to the group-decision cause: book now and check with the group after, with a full refund before the date.
- 7:10 PM (Zach): the banner's second line is "Plans change, and that's okay. If yours do before then, you'll get every dollar back."
- 7:11 PM (Zach): step markers changed from filled teal circles to small outlined 'Step N' tags above each heading, so they read lighter. Then moved inline, before each heading, showing just the number.
- 7:16 PM (Zach): steps 2 (details) and 3 (payment) are an accordion. Each has a secondary red-outline confirm button ('Continue to payment', 'Use this card'; Apple Pay or Google Pay complete in one tap). A done step collapses to a one-line summary with a link-style 'Change'. Step 1 (when to pay) and the refund timeline stay visible. Pressing Book now with a step unfinished opens that step instead of erroring. Empty fields fall back to a labeled mock guest so the demo can be clicked through.
- 7:18 PM (Zach): step 1 (when to pay) is also collapsible and collapses to the chosen plan. The two plan cards sit side by side from the sm breakpoint up and stack on narrow phones. Step confirm buttons use the teal outline (secondary in primary color), not red.
- 7:20 PM (Zach): payment methods are three tiles: Credit/debit card, Bank, Google Pay (Apple Pay dropped, matching evolve.com's options). Bank and Google Pay show a mock secure-window note. All step confirm buttons are full width. Step tags are a fixed 24px circle, so collapsed summaries line up with the step titles.
- 7:25 PM (Zach): the payment split moved out of the bottom commit area into the right-column summary, right under the total, so all prices live in one place. Under Book now: 'The remaining $X is due by <date>.' (split plan only). The repeated due-today and trip-total lines at the bottom were removed.
- 7:26 PM (Zach): restored the required agreement checkbox above Book now, using evolve.com's wording. It replaces the passive 'By booking you agree' line.
- 7:30 PM (Zach): cancellation is no longer a form step. A new shared CancellationPolicy component sits in a pale container in the form column, just above the agreement checkbox and Book now (Zach moved it from the right rail). It has the banner's icon and title, then each refund tier as a plain dated sentence (structure from evolve.com's policy modal). The banner's 'See details' points to it. Copy is still to be revised.
- 7:37 PM (Zach): refund timeline simplified (shared component, so listing and confirmation change too). No check-in end node, no tinted text boxes. Lines: ink for 100%, teal for 50%, faded for none. Dots: filled for today, then a 2px ring, then a 1px ring. Tier copy now lives on the segments ('100% refund when you cancel before February 26th', and so on), and the separate text column is gone.
- 7:40 PM (Zach): the cancellation banner and the price section of the trip summary now use the same pale surface (bg-muted) as the cancellation card and reassurance box, replacing the teal tint. White inner boxes sit on top for contrast.
- 7:52 to 7:58 PM: listing and confirmation now use the shared CancellationPolicy (old inline tier list and bare RefundTimeline removed). On the listing, the policy moved up from near the bottom to right after Description, and the reassurance strip's free-cancellation tile links to it. Check-in/checkout times sit under the policy.
- 8:01 PM (Zach): the listing widget's free-cancellation box now matches the checkout banner (pale bg-muted surface, cash icon in a teal circle) instead of the lime tint with a shield.
- 8:03 PM (Zach): the listing widget's dates and guests are now live, reusing checkout's DateRangeField and GuestsField with shared trip state, so a change there carries into checkout with the same total.
- 8:06 PM (Zach): in the listing widget, the 'Total, incl. taxes and fees' row (amount + chevron) is the Price details toggle, then Reserve, then due today and due later below the CTA. Cleaner than a separate toggle after the due lines.
- 8:10 PM (Zach): listing order is now Description, reassurance strip (cancellation, fees, book direct), Sleeping, Amenities, Map, then the cancellation policy back in its evolve.com spot. Prominence comes from the widget banner and the strip tile, both linking to the policy, rather than from moving the section up.
- 8:11 PM (Zach): 'See policy' repeated on the strip tile and the widget banner on purpose. We don't know where on the page the guest is when they meet either one, so each entry point has to stand alone. Redundancy is fine as long as the date and copy are identical (both come from quote()).
- 8:14 PM (Zach): demo footer copied from evolve.com's layout (ink background, four link columns, legal links; placeholder links) on search, listing and confirmation. Checkout has none, to keep the guest focused.
- Listing update phase: 7:52 to 8:13 PM (about 21 min). Zach signed off at 8:13 PM. About 3h02m counted.
- Time box extended to 3.5 hours max (Zach, 7:51 PM), about 30 min over the 3-hour cap, and he'll say so openly. Delivery and bundling are weighted less than solutioning.
- Bonus, beyond the 3.5h box: booking success interstitial, about 15 min (8:32 to 8:47 PM). Not counted toward the time box.
- 10:50 PM: pay-in-full replaced with Affirm across checkout, summary, confirmation and listing widget, about 5 min. Post-recording fix, not counted in the time box.

## With more time
- Availability doubt: nothing at checkout says the dates are held while the guest books. Next step: show held dates with a real hold window, which needs Evolve ops support.
- 7:55 PM (Zach): small availability banner above the date field (teal tint, clock icon). Shipped as 'Your dates are available. Book now to lock them in.' instead of 'Time is running out': without a real hold or inventory signal, a countdown claim would be the invented urgency the guardrails rule out. Zach chose: 'Good news, these dates are open · book to claim them'.
- Checkout iteration closed at 7:58 PM (about 1h37m from planning at 6:21 PM, including Zach's UX review rounds). Availability box sits below the price box in the right rail.

- 8:17 PM (Zach): confirmation's "Your payments" block replaced by a "What happens next" timeline: Today (amount charged), reminder email 3 days before the balance (labeled "Proposed feature", an assumption), balance date at 3 PM (balance charged automatically and free cancellation closes, with a visual-only "Pay balance now" link), then check-in. All dates and amounts come from quote() and the trip. It reuses the refund timeline's language (ink line while the full refund applies, faded after; filled and ring dots). Balance and reminder rows hide when the guest finances with Affirm (was "paid in full" before the 10:50 PM fix). Why: it shows in one place that the balance charge and the refund deadline are the same moment, which is the connection the whole design is about.
- Time: confirmation timeline about 5 min (8:15 to 8:20 PM).
- 8:20 PM (Zach): removed the scattered in-UI mock labels (header "Mock data" badge, "Mock policy, modeled on evolve.com", map placeholder chips, "Sample reviews (mock)", "(mock)" names, "Mock:" notes in checkout and the save-trip sheet, EV-MOCK confirmation number). One subtle footer line remains ("Prototype · sample data"), plus the "Proposed feature" pill on the reminder email. Assumptions stay labeled here in the logs and as MOCK in code comments. The footer isn't on checkout. (About 4 min.)
- 8:22 PM (Zach): confirmation right rail gets a manage-booking group under the price box: Pay balance (shows the amount, hidden when financed with Affirm), Cancel booking, Need support. Teal outline buttons, visual only. "Back to search" removed. The share button is now the teal outline (secondary) instead of red outline; rail labels centered, so red stays on Reserve and Book now only. (About 3 min.)
- 9:00 PM (Zach), post-recording polish: date field gets a right-aligned teal "Change" link and both date and guests fields get a pointer cursor, so they read as interactive (checkout and listing widget, shared TripFields). Guests keeps its chevron instead of "Change". (About 3 min.)
