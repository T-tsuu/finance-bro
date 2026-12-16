# Needs intervention — next sprint

Things I could not resolve alone while building the first release. Items are ordered by impact.

---

## 1. Missing formula images in `CH02 complet .md` (blocking for exact source fidelity)

`CH02 complet .md` contains **20 image references** pointing at `docs/images/…`, but that folder does not exist. The images carry the course's own formulas and worked tables, so the markdown alone is not a complete source.

| Page | What the missing image contains | Impact |
|---|---|---|
| 23 | Actualisation — present-value formula | Tool `present-value` + lesson `time-value` |
| 24 | Capitalisation — future-value formula | Tool `future-value` |
| 27 | Acquired value of constant annuities | Tool `annuity-future` |
| 28 | Present value of constant annuities | Tool `annuity-present` |
| 32 | Loan amortization table model | Tool `loan-*` |
| 38, 40 | Exercise solutions (950,000 DA loan; COPRA reverse problem) | Lesson `loan-amortization` |
| 44 | Bond amortization table model | Tool `bond-*` |
| 47, 50 | Bond constant-annuity / constant-amortization tables | Tools `bond-constant-*` |
| 55 | Exercise 6 table | Lesson `bond-loans` |
| 57 | TAB formula | Tool `bond-tab` |
| 59 | Issuer effective cost formula | Tool `bond-issuer-cost` |
| 61, 62, 63 | TAB / cost worked examples | Lesson `bond-yields-valuation` |
| 64 | Bond valuation formula | Tool `bond-valuation` |
| 69 | Actuarial share model | Lesson `share-valuation` |
| 70, 71 | Gordon–Shapiro formula and example | Tool `gordon-shapiro` |

**What I did instead:** reconstructed every formula from standard corporate-finance theory and validated the results against the worked examples that *are* in the text (100,000 / 5 years / 5% annuity ≈ 23,097.47; the 1,000-bond / 500 nominal / 12% tables; CAPM β = 0.8 → 13.8%). All 50 tests pass.

**What I need from you:**

1. Confirm the reconstructed formulas match your teacher's notation — especially:
   - fractional periods (5 years 7 months): I used `n = 5 + 7/12` with annual compounding;
   - bond annuity basis: I used nominal value (`N × Vₙ`) for the theoretical annuity, as the course tables do;
   - day-count: 360 for commercial discount and 365 for accrued coupon.
2. Either export the images from the PDFs into `docs/images/` (PyMuPDF is installed, so one command can do it) **or** confirm that the native HTML tables I built are the preferred replacement — I deliberately did not embed screenshots so the tables stay translatable.

---

## 2. Course coverage and translation review

- The two Markdown files are **93 pages**; the site currently contains **17 structured lessons** that cover every topic in CH01 and CH02 but condense the prose and worked examples.
- **Decision needed:** is a verbatim transcription of every page required, or is the current topic-complete version enough for revision?
- **Teacher review needed** for the English and Arabic translations of the lesson bodies. I translated faithfully and kept every number/formula unchanged, but I am not a finance instructor and cannot certify pedagogical wording.
- The course plan mentions **Chapter III (profitability), Chapter IV (investment choice) and Chapter VI (financing decision)**, but those documents were not provided. Send the material if you want them added.

---

## 3. Product decisions I made that you may want to change

| Decision | Current choice | Why / what I need |
|---|---|---|
| Product name | **Finova** (placeholder) | Tell me the name you want; it appears in the nav and `<title>`. |
| Currency labels | `UM`, `DA` as in the source | Confirm, or tell me to use a neutral label / currency selector. |
| Tool count | 38 calculators | I built more than the planned 25 because you asked for everything in CH01–CH02. Confirm that is desired. |
| Landing intensity | Antigravity-led (glass, isometric, GSAP) with the Expo palette | Per your answer. Dashboard/tools/lessons stay strict Expo. Confirm after you see it. |
| Preference storage | `localStorage` only; locale also in the URL (`/en`, `/fr`, `/ar`) | No backend yet. Confirm this is acceptable. |

---

## 4. Things you should check in the browser

- RTL layout in Arabic (`/ar/...`) — especially the glossary sidebar position, form suffixes and the isometric landing grid.
- Dark mode on every page (toggle in the nav and in Settings).
- Reduced-motion behaviour: GSAP reveals are disabled when the OS requests it.
- Print view of a lesson (teacher use) — should hide the nav, TOC and glossary button.

---

## Suggested next-sprint order

1. Extract/verify the 20 formula images with the teacher.
2. Decide verbatim vs condensed lessons; review EN/AR translations.
3. Adjust branding, currency labels and landing intensity.
4. Add CH03 / CH04 / CH06 material if available.
5. Browser QA in all three locales + dark mode + RTL.

---

## Reference: extracting the images (when you are ready)

```bash
python - <<'PY'
import pymupdf, os
os.makedirs('docs/images', exist_ok=True)
doc = pymupdf.open('docs/CH02 complet .pdf')
for page_no, page in enumerate(doc, start=1):
    for index, image in enumerate(page.get_images(full=True)):
        data = doc.extract_image(image[0])
        with open(f'docs/images/CH02 complet _page{page_no}_img{index}.png', 'wb') as f:
            f.write(data['image'])
PY
```
