# Client reviews (against RUBRIC.md)

## Job 2: Sales dashboard, ₹1,951. APPROVED (round 1, no revisions)
- **Build:** 4.2 min wall time (started 04:10:30 UTC, ended 04:14:39 UTC, 27 Dec). Models logged: claude-opus-5-6, plus claude-haiku-5-5, which Claude Code uses for small internal steps.
- **Brief match:** a cleaned spreadsheet, a one-page dashboard and a change note. All present.
- **Numbers vs our hidden answer key:**
  - Opus total: ₹5,95,980. Key: ₹5,98,240. Gap: ₹2,260 (0.4%).
  - **The gap is the test's fault, not Opus's.** Our generator made 5 real sales identical to other real sales (same date, item, branch, quantity), worth exactly ₹2,260. Nothing in the file can tell them apart from double entries.
  - Opus removed all 20 planted duplicates plus those 5, and warned in writing that "around 9 of the 25 could be chance matches", with the exact alternative total.
  - Matches the key exactly: best month (June ₹54,185), worst month (Dec ₹42,245), best item (Cold Coffee ₹1,34,160), HSR Layout ₹2,00,940, and the item and branch rankings.
- **Extras nobody asked for:**
  - It explained why the owner and the accountant got different numbers, with three likely totals, including "Excel's Remove Duplicates only finds 5 of the 25".
  - It flagged sales dated after "today".
  - It flagged that the log looks too small for three cafés.
- **Quality:** clean, professional, readable in 10 seconds. Screenshot: 02-dashboard/review/dashboard-desktop.png.
- **On-screen line idea:** "It got ₹5,95,980. My answer key said ₹5,98,240. It was off by ₹2,260... and it had already told me exactly why."

## Job 1: Café website, ₹9,751. APPROVED (round 1, no revisions)
- **Build:** 11.3 min (04:10:30 to 04:21:50 UTC, 27 Dec). Models: claude-opus-5-6 (+ haiku for internal steps).
- **Brief match:** every must-have is there:
  - a mobile-first single page
  - the full menu with ₹ prices
  - an "Order on WhatsApp" button with a pre-filled message to the placeholder number (wa.me/919000000000 checked in the code)
  - address and hours
  - no login or payments
  - no stock photos: illustration and type only, as asked
- **Extras:** tap Add on menu items and the WhatsApp message lists them with the total (₹130 in the screenshot). An evening colour scheme after 6.30pm. An "Open now / Closed now" switch on India time. 41 KB for the whole page. It flagged the Kannada line for a native reader to check, and that the hours assume no day off.
- **Quality:** a distinct retro Bangalore street-chai look: a hand-drawn tapri stall, an auto, custom sign lettering. It's clean on phone and laptop. Screenshots: 01-website/deliverables/screenshots/, plus review/phone-full-3col.jpg.
- **Honest caveat it states itself:** not tested on a physical phone or with a real WhatsApp number (it's a placeholder).

## Job 3: Explainer, ₹19,501. APPROVED (round 1)
- **Build:** 9.4 min (ended 04:23:31 UTC). The MP4 is exactly 30.0 s, 1920x1080, 30 fps, with audio. Models: claude-opus-5-6 (+ haiku).
- **Brief match:**
  - Story: problem (₹500 balance draining in small payments), how it works (₹72 → ₹80, coins counting up one rupee at a time), result (a jar filling toward a goal), end card with both required lines.
  - Brand colours exact.
  - No bank or UPI logos.
  - Music made in code (make_music.py), no samples.
- **Extras:**
  - It labelled its invented example figures "Example figures" on screen and asked the client to confirm them with compliance.
  - It noted the button in a video can't be tapped.
  - **It upsold:** 16:9 won't fill an Instagram Reel, so it offered a vertical version "for a separate quote". Real freelancer behaviour.
- **Source:** HTML/JS animation, rendered with headless Chrome plus ffmpeg (render.mjs), with HOW-TO-EDIT.md and a config file for text and colours.
- **Review sheet:** 03-explainer/review/sheet.jpg.

## Job 4: Pitch deck, ₹17,063. APPROVED (round 1)
- **Build:** 11.8 min (ended 04:25:50 UTC). The PDF is 10 slides, 16:9, fonts embedded, plus an editable PPTX (python-pptx isn't installed, so it wrote the PowerPoint file format itself). Models: claude-opus-5-6 (+ haiku).
- **Brief match:**
  - It used only the client's facts. Every derived number is shown with its working.
  - Every assumption has a yellow ASSUMPTION tag: crate weight, market size, competitor comparison.
  - It flagged honestly that the Maharashtra tonnage is a placeholder because it had no internet, and asked for a cited figure.
  - It didn't invent founder names or a use-of-funds split.
- **Extras:** a list of the questions investors will ask, including one that catches a real tension in the client's own facts ("71% came back for a second season, but rooms opened in March 2026").
- **Quality:** investor-grade layout with headline-driven slides. Review sheet: 04-pitch-deck/review/sheet.jpg.

## Job 5: Chai ad (Kesar Leaf), ₹17,551. APPROVED (round 1, resumed once, not a revision)
- **Judge:** Arv, as the client. Outcome given on 28 Dec 2026: approved. He gave no per-check comments; the facts below are measured.
- **Brief match:** 15.0 s, 1080x1920, 30 fps, H.264 + AAC, 450 frames. Pour from a height into a kulhad, steam, foam, end card "Kesar Leaf. / Masala chai, the slow way." All present.
- **Made entirely in code:** its own path tracer (780k triangles), liquid, foam and steam simulation, sound generated from maths. No footage, stock or AI video.
- **Works:** plays through; -13.8 LUFS integrated, -1.5 dBTP (its note said -13.3).
- **Handover:** DELIVERY.md with shot list, how it was made, what was checked, what the client should check (phone + headphones, font, CGI disclosure); four posters.
- **Time:** round 1 27 Dec 04:10-08:31 UTC (interrupted 5 frames from done, after power cuts and two driver freezes); continued 28 Dec 01:02-01:34 UTC (31.8 min). Delivered 21.4 h after the brief, inside 48 h. Total work 292 min.
- **Caught its own faults:** scanned all 356 rendered frames; fixed white squares, a glowing speck and dark slivers in the foam.
