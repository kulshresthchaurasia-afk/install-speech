# Carousel sources

## 31dec.html: "31 Dec se pehle ye 5 kaam kar lo" (checked 25 Dec 2026)

Facts for FY 2025-26 / AY 2026-27. These are tax-guide sites, not the Income Tax Department or CBIC, so the last slide tells readers to check incometax.gov.in or their CA.

- Belated ITR last date 31 Dec 2026; Section 234F fee Rs 1,000 (income up to Rs 5 lakh) or Rs 5,000:
  https://www.simpletaxindia.net/2026/12/missed-itr-deadline-or-made-mistake.html ,
  https://taxsocial.pro/article/belated-revised-updated-return-ay-2026-27-deadline-late-fee-234f ,
  https://www.incorpx.io/blog/belated-itr-last-date-31-december-2026
- Revised return: no fee up to 31 Dec 2026, a fee from 1 Jan to 31 Mar 2027 (amount varies between sources, so the slide says only "fee lagegi"):
  https://www.casansaar.com/articles-itr-filing/belated-and-revised-itr-for-ay-2026-27-know-the-deadlines-late-fees-and-new-tax-rules/4567.html
- After 31 Dec only ITR-U is left; it carries extra tax from 25% and cannot claim a refund:
  https://taxgarden.in/blog/belated-revised-updated-itr-return-guide-india-ay-2026-27
- GSTR-9 for FY 2025-26 due 31 Dec 2026 for turnover above Rs 2 crore; late fee Rs 50 to Rs 200 a day by turnover slab, with caps (corrected 25 Dec after a cross-check; an earlier draft said a flat Rs 200):
  https://www.taxmann.com/post/blog/gstr-9-late-fee ,
  https://www.caclubindia.com/articles/gstr9-due-date-for-fy-202526-latest-update-56584.asp ,
  https://www.cleartax.com/in/gstr-9-annual-return

## 31dec-bold.html: same facts, bold-type look

- Look: white page, heavy black type, one red word with red sparks, after a reference post the user shared.
- Font: Rubik (SIL Open Font License), in `carousels/fonts/`.
- Character: the user's own portfolio character (7 expressions), copied from images/face/ in the user's repo kulshresthchaurasia-afk/kulshresthchaurasia-afk.github.io into `carousels/char/`.
- Render: `node carousels/render.js <outdir> 31dec-bold.html` (run from a folder that has Playwright).

## Cross-check, 25 Dec 2026
- ITR-U cannot claim or raise a refund, and carries extra tax: confirmed on the Income Tax Department's own page,
  https://www.incometaxindia.gov.in/w/updated-return-of-income (rates there: 25% or 50%; newer sources list up to 70%, so the slide says "kam se kam 25%").
- Belated ITR 31 Dec 2026 and the 234F fee of Rs 1,000 / Rs 5,000: matched by
  https://taxguru.in/income-tax/missed-31-december-deadlines-belated-revised-updated-return-ay-2026-27.html
- Revised return till 31 Mar 2027 with a fee after 31 Dec: matched by
  https://taxgst.in/missed-itr-deadline-belated-revised-return-2026/ (fee amount differs between sources, so the slide gives none).
- GSTR-9 due 31 Dec 2026: matched by https://www.taxmann.com/post/blog/gstr-9-due-date

## 31dec-grid.html: same cross-checked facts, grid look

- Look: off-white paper with a warped grid, black condensed heading, one huge green condensed word, the portfolio character rising from the bottom (after a second reference carousel the user shared).
- Font: Anton (SIL Open Font License), `carousels/fonts/anton-latin.woff2`.

## 31dec-note.html: same cross-checked facts, notepad look

- Look: blue denim background, numbered white box, two-line title with the second line on an orange bar, the point on a spiral notepad page, the portfolio character on the right and the Kulmation play-button mascot on the left (after a third reference carousel the user shared).
- Font: Itim (SIL Open Font License), `carousels/fonts/itim.ttf`; Rubik covers the rupee sign.

## Brand explainer samples (26 Dec 2026), new design kit brandkit.js (skins: poster, shelf, receipt)
- Amul (amul.html): founding 1946, Kaira union, Tribhuvandas Patel, Dr Kurien: amul.com About Us + Wikipedia (Amul, Verghese Kurien).
  GCMMF FY26 Rs 73,450 cr (+11.4%), brand > Rs 1 lakh cr incl. 18 unions, ~36 lakh farmers: Social Samosa + afaqs + bestmediainfo (Apr 2026, from GCMMF's results).
- DMart (dmart.html): EDLC/EDLP: Avenue Supermarts Directors' Report FY26 (official). Owns most stores, pays suppliers in days: Kotak Neo + INDmoney.
  500 stores at 31 Mar 2026, 85 added, FY26 revenue Rs 66,968 cr: Angel One + ScanX (from company Q4 update). Rs 95 example is illustrative, labelled "maan lo".
- Zomato (zomato.html): platform fee Rs 14.9 from 20 Mar 2026: Entrackr + YourStory. Commission 15-30%: industry estimates only (StartupTalky, Menuviel), labelled as estimate; Rs 200 split is an example.
  Ads income: Inc42. No official Zomato rate card exists publicly, so the slide says "har restaurant ka alag".
- Amul v3 (amul-v3.html) photos, Wikimedia Commons: "Gir cow.jpg" by Jayan.thanal, CC BY-SA 4.0; "Amul Plant at Anand.jpg" by Notnarayan, CC BY-SA 3.0. Credited on slide 7. Milk cans and glass are 3D renders (props/props.html).
- Amul v4 (amul-v4.html): AI images (village, strike, collect) made locally with stabilityai/sdxl-turbo on CPU (props/gen_ai.py, 4 steps, 768px; run with HF_HUB_DISABLE_XET=1). Each is captioned "AI image" on the slide so it is never read as a real 1946 photo. Real photo: Amul Plant at Anand by Notnarayan, CC BY-SA 3.0.
- D-Mart final (2026-12-28-dmart.html, Brand Ki Kahani #2): FY26 revenue Rs 66,968 cr, 500 stores at 31 Mar 2026, 85 new: Angel One + ScanX (company Q4 update).
  EDLC/EDLP: Directors' Report FY26 (official) + Kotak Neo/INDmoney. Owns most stores: Kotak Neo, INDmoney, Coresight 2021 (no official passage found, so the slide says "reports ke mutabiq").
  Fast supplier payment: Coresight + Kotak Neo; days payable ~7-12 from Screener.in (calculated from company financials).
  Founder Radhakishan Damani, first store in Powai, Mumbai: Wikipedia + Business Today + IBEF. Year left out: sources split 2002 vs 2003.
  Rs 100 -> Rs 95 receipt is a made-up example, labelled "maan lo". AI images (aisle, street, building, truck, trolley): SDXL-Turbo, seeds 7/19; street is blurred so AI sign text cannot be read.
- Momos (2026-12-30-momos.html, Business Idea #1): FSSAI Basic Registration Rs 100/yr, petty food business incl. street vendors, FoSCoS: FSSAI order Mar 2026 + FoSCoS eligibility doc (official), Tally, CalcGuru.
  PM SVANidhi Rs 15,000 / 25,000 / 50,000 tranches, till 31 Mar 2030: MoHUA guidelines + PIB (official), Business Standard, Business Today. All costs and earnings are made-up examples ("maan lo").
- Zomato (2026-12-31-zomato.html, Paisa Kahan Jaata Hai #1): platform fee Rs 12.50 -> Rs 14.90 + GST, 20 Mar 2026: Entrackr, YourStory, Business Today (Zomato publishes no fee page).
  5% GST on food collected by the app under Sec 9(5): Tally, Inc42, Telangana Today (CBIC clarification cited). 18% GST on delivery fee from the 2025 GST Council decision: YourStory, Outlook Business.
  Commission 15-30%: industry estimates only, labelled "reported range". Rs 200 bill and 25% are examples. AI images: SDXL-Turbo seeds 7/19.
