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
- GSTR-9 for FY 2025-26 due 31 Dec 2026 for turnover above Rs 2 crore; late fee Rs 200 a day:
  https://www.caclubindia.com/articles/gstr9-due-date-for-fy-202526-latest-update-56584.asp ,
  https://www.cleartax.com/in/gstr-9-annual-return

## 31dec-bold.html: same facts, bold-type look

- Look: white page, heavy black type, one red word with red sparks, after a reference post the user shared.
- Font: Rubik (SIL Open Font License), in `carousels/fonts/`.
- Character: the user's own portfolio character (7 expressions), copied from images/face/ in the user's repo kulshresthchaurasia-afk/kulshresthchaurasia-afk.github.io into `carousels/char/`.
- Render: `node carousels/render.js <outdir> 31dec-bold.html` (run from a folder that has Playwright).
