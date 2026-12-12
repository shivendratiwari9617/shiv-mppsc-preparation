# MPPSC Prelims Paper-I — 7-Year Question & Topic Repetition Report (2020–2026)

**Generated:** 2026-11-15
**Scope:** All 7 PYQ papers in `previus_year_paper/` + user-supplied 2026 OCR text
**Nature:** Measured analysis. Every number is computed from the actual papers or from a
previously verified in-repo classification. Nothing is estimated from memory.

---

## 1. Headline Answer

| Question asked | Measured answer |
|---|---|
| **% of questions repeated** (verbatim / near-identical) | **0.0 %** — zero pairs across 562 comparable questions |
| **% of questions falling under a repeating topic** | **61.7 %** |
| **Number of topics that repeat** | **42 of 44 observed topics = 95.5 %** appear in 2+ years |
| **Topics appearing in every readable year** | **16 of 44 = 36.4 %** |
| **Units (syllabus heads) that repeat** | **10 of 10 = 100 %** — every unit, every year |
| **Official syllabus bullets never asked** | **0 of 70** — the entire written syllabus gets examined |
| **Question *templates* reused** | **Confirmed** — at least one exact frame reused 2023 → 2026 (§3.2) |

**One-line reading:** MPPSC never repeats a question. It repeats **topics** (95.5 %) and sometimes reuses
**question templates** with the variable swapped. Solving PYQs hoping for repeats is futile; mining them
for *topics and templates* is where the value is.

---

## 2. Source Ledger

| Year | File / source | Text layer | Status | Questions extracted |
|---|---|---|---|---:|
| 2020 | `MPPCS Prelims Paper-2020 ( Paper-1).pdf` | Hindi, Walkman-Chanakya legacy font | **READ** (decoded) | 99 / 100 |
| 2021 | `1. Paper_I_2021.pdf` | English OCR (ASCII) | **READ** | 96 / 100 |
| 2022 | `6. Paper-I 2022.pdf` | **None** (pure scan) | **NOT READABLE** | 0 |
| 2023 | `Paper_I- 2023 with cover.pdf` | English OCR (ASCII) | **READ** | 100 / 100 |
| 2024 | `MPPCS Prelims Exam-2024-I.pdf` | English OCR (ASCII) | **READ** | 96 / 100 |
| 2025 | `MPPSC_Prelims_2025_Paper 1.pdf` | Hindi, Walkman-Chanakya legacy font | **READ** (decoded) | 100 / 100 |
| 2026 | user-supplied OCR text (Set C) | English OCR | **READ** | 88 / 100 |

**Extraction total: 579 questions across 6 of 7 years.**
Only **2022** remains unanalysed at question level — its PDF contains zero extractable characters.

### Technical note — how the Hindi was recovered
2020 and 2025 store Hindi in the **Walkman-Chanakya 902/905** legacy font (ASCII bytes mapped to
Devanagari glyphs, not Unicode). Raw extraction yields `fuEufyf[kr esa ls dkSu&lk`. A Kruti-Dev-family
decoder was written and validated before use:

```
',e-ih-ih-lh-,l- izkjafHkd ijh{kk&2021'  ->  'एम-पी-पी-सी-एस- प्रारंभिक परीक्षा-2021'
'fuEufyf[kr esa ls dkSu&lk'              ->  'निम्नलिखित में से कौन-सा'
"e/; izns'k"                              ->  'मध्य प्रदेश'
```

The 2026 OCR text uses a two-column layout in which question numbers are detached from their stems, so
it was segmented on option-markers instead (96 D-markers detected → 88 clean segments). **2026 question
numbers in this report are sequential segment indices, not official paper numbers.**

---

## 3. Question Repetition

### 3.1 Verbatim repetition — **0 %**

**Method:** token-set Jaccard similarity on every cross-year pair *within the same language group*
(Hindi: 2020↔2025; English: 2021↔2023↔2024↔2026). Stop-words and option markers stripped.
562 of 579 questions had enough content tokens to compare.

| Similarity band | Pairs |
|---|---:|
| Near-identical (Jaccard ≥ 0.60) | **0** |
| Strong overlap (0.40–0.60) | 3 — two are candidate-instruction boilerplate; one is a real template reuse |

**Not a single genuinely repeated question exists in six years of papers.**

### 3.2 Template repetition — **confirmed, and this is the actionable finding**

The one non-boilerplate overlap (Jaccard 0.53) is a reused *question frame*:

| | Question |
|---|---|
| **2023 Q71** | "Which position did Madhya Pradesh hold in **copper** production in India during the year **2021-22**?" — (A) Fourth (B) Second (C) First (D) Third |
| **2026 Q30** | "What was the position of Madhya Pradesh in the production of **pulses** in the year **2021-22** in India?" — (A) First (B) Second (C) Third (D) Fourth |

Same frame, same reference year, same option set — **only the commodity changed.**

**Implication:** "MP's national rank in X" is a live, reusable template. Do not memorise one commodity —
memorise MP's rank table across *all* major minerals and crops. The same logic applies to other frames
visible in the data: "top three states in Y", "ascending order of states in Z", "according to Census 2011,
which district/state…".

---

## 4. Topic Repetition — the real signal

**Method:** a bilingual taxonomy of 44 syllabus-aligned topics (Hindi + English keywords each), applied
to all 579 questions so Hindi and English papers sit on one comparable axis. Latin keywords use
word-boundary matching; ambiguous short tokens were removed after a false-positive audit.

### 4.1 Tagging coverage

| Year | Questions | Topic-tagged | Coverage |
|---|---:|---:|---:|
| 2020 | 99 | 59 | 60 % |
| 2021 | 96 | 56 | 58 % |
| 2023 | 100 | 59 | 59 % |
| 2024 | 96 | 54 | 56 % |
| 2025 | 100 | 66 | 66 % |
| 2026 | 88 | 65 | 74 % |

The untagged ~35 % are mostly **one-off micro-facts** (a single date, one appointment, one place name)
belonging to no recurring family — itself a finding: roughly **1 in 3 marks sits outside any repeatable
pattern.**

### 4.2 Repetition distribution

| Appeared in | Topics | Share |
|---|---:|---:|
| 6 of 6 years | **16** | 36.4 % |
| 5 of 6 years | 13 | 29.5 % |
| 4 of 6 years | 4 | 9.1 % |
| 3 of 6 years | 7 | 15.9 % |
| 2 of 6 years | 2 | 4.5 % |
| 1 year only | 2 | 4.5 % |
| **Repeating (≥ 2 years)** | **42** | **95.5 %** |

**61.7 % of all extracted questions (357 / 579) belong to a topic that recurs.**

### 4.3 Topics present in **all six** readable years — the highest-confidence core

| Topic | Unit | 2020 | 2021 | 2023 | 2024 | 2025 | 2026 | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mountains / plateaus / forests | 3 | 13 | 3 | 4 | 3 | 18 | 6 | **47** |
| Tribes of MP | 10 | 4 | 3 | 1 | 5 | 11 | 8 | **32** |
| Parliament / President / Governor / Assembly | 4 | 3 | 10 | 6 | 4 | 3 | 5 | **31** |
| Commissions & constitutional bodies | 4 | 7 | 7 | 7 | 3 | 1 | 2 | **27** |
| Articles / Fundamental Rights / DPSP | 4 | 4 | 5 | 6 | 5 | 3 | 4 | **27** |
| Government schemes / missions | 5 | 4 | 1 | 3 | 3 | 9 | 2 | **22** |
| Soils & minerals | 3 | 2 | 1 | 3 | 3 | 5 | 5 | **19** |
| Census / population / literacy | 3 | 2 | 2 | 3 | 2 | 3 | 5 | **17** |
| Rivers & tributaries | 3 | 2 | 3 | 3 | 3 | 2 | 4 | **17** |
| Climate & monsoon | 3 | 2 | 1 | 2 | 4 | 2 | 3 | **14** |
| Agriculture & irrigation | 3 | 5 | 2 | 1 | 2 | 2 | 2 | **14** |
| Judiciary | 4 | 4 | 5 | 1 | 2 | 1 | 1 | **14** |
| Summits / appointments | 8 | 2 | 1 | 1 | 2 | 2 | 2 | **10** |
| MP monuments & art | 1 | 1 | 1 | 1 | 2 | 3 | 2 | **10** |
| MP literature & writers | 1 | 3 | 1 | 2 | 1 | 2 | 1 | **10** |
| Public health & nutrition | 6 | 1 | 1 | 1 | 1 | 4 | 1 | **9** |

Present in **5 of 6** years: Modern Indian history · Physics/Chemistry basics · Awards & sports ·
Ancient Indian history · Constitutional amendments · Internet & web · Space/ISRO · 1857 & MP freedom
figures · OS & applications · Scientific institutions · Pollution & disaster · Computer fundamentals ·
Biodiversity & parks.

**Rising late (watch for 2027):** MP e-governance systems (0→3 by 2026), SDG/sustainability,
growth-indicator questions, tribal folk culture.

**Seen once only (deprioritise):** Medieval India, MP budget line-items.

---

## 5. Unit-Level Repetition — all 7 years (including 2022)

Source: the verified in-repo classification of all 700 questions
(`reports/pyq_year_wise_unit_wise_summary.md`, 2026-08-30), which read the scanned papers visually.
Each year's counts sum to exactly 100 — re-verified; the ten averages sum to 100.0.

> ⚠️ **Numbering caveat.** The table below uses this **repository's internal folder numbering**, which is
> *not* the official MPPSC unit order. Per `reports/syllabus_master.md`, the official syllabus differs:
> official Unit 1 = भारत का इतिहास (repo Unit 2), official Unit 2 = MP इतिहास (repo Unit 1), official
> Units 3 **and 4** are *separate* India-geography and MP-geography units (repo merges them into Unit 3),
> and official Unit 7 (विज्ञान, पर्यावरण एवं स्वास्थ्य) is a **single** unit that the repo splits into
> Units 6 and 7. §6 below uses the **official** numbering.

| Unit | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 | Avg | Range | Pattern |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1. MP इतिहास, संस्कृति व साहित्य | 10 | 8 | 7 | 8 | 10 | 9 | 6 | 8.3 | 6–10 | stable |
| 2. भारत का इतिहास | 12 | 12 | 10 | 10 | 10 | 12 | 11 | **11.0** | 10–12 | **most stable** |
| 3. भारत व MP का भूगोल | 20 | 15 | 22 | 18 | 16 | 12 | 16 | **17.0** | 12–22 | largest, softening |
| 4. संवैधानिक तंत्र | 18 | 18 | 24 | 16 | 15 | 13 | 10 | 16.3 | 10–24 | **clear decline** |
| 5. अर्थव्यवस्था | 6 | 5 | 4 | 8 | 9 | 14 | 12 | 8.3 | 4–14 | **sharp rise** |
| 6. विज्ञान, टेक्नोलॉजी व स्वास्थ्य | 8 | 9 | 7 | 7 | 8 | 9 | 9 | 8.1 | 7–9 | **flattest** |
| 7. पर्यावरण, जैवविविधता, SDG, आपदा | 3 | 5 | 6 | 5 | 5 | 5 | 3 | 4.6 | 3–6 | stable, small |
| 8. समसामयिकी | 11 | 9 | 9 | 12 | 12 | 9 | 8 | 10.0 | 8–12 | stable |
| 9. ICT | 8 | 8 | 8 | 7 | 7 | 8 | 11 | 8.1 | 7–11 | stable, ticking up |
| 10. जनजातीय विरासत व लोक-संस्कृति | 4 | 11 | 3 | 9 | 8 | 9 | 14 | 8.3 | 3–14 | **most volatile, rising** |

**Unit repetition = 100 %.** All ten units appear every year; none has ever been skipped.

### Movements worth acting on
- **Unit 5 (Economy): 4 → 12.** Biggest upward move; 2026 was heavy on MP Economic Survey data.
- **Unit 10 (Tribal/Folk): 3 → 14.** Joint-largest riser; 2026 was its peak.
- **Unit 4 (Polity): 24 → 10.** More than halved since 2022. Still high-average, but trending down.
- **Unit 3 (Geography)** remains the **largest unit by 7-year average (17.0)** despite its dip.
- **Units 2, 6, 9** are near-constant — reliable, bankable marks.

---

## 6. Official Syllabus-Bullet Coverage — all 70 bullets

Source of truth: `reports/syllabus_master.md` (the canonical official syllabus, extracted from the
`Syllabus/` PDFs). All 579 extracted questions were matched against each of the **70 numbered bullets**
across the **10 official units**, using bilingual keyword patterns.

### 6.1 Headline: there are **no never-asked bullets**

| Status | Bullets | Share |
|---|---:|---:|
| **Never detected in 6 years** | **0** | **0 %** |
| Rare — appeared in only 1–2 years | 24 | 34.3 % |
| Recurring — appeared in 3+ years | 46 | 65.7 % |

**MPPSC examines the entire written syllabus.** No official bullet has gone untouched in six years.
There is therefore **no safe bullet to skip** — only bullets to weight differently.

### 6.2 Highest-volume official bullets (by total questions, 6 years)

| Official bullet | Years | Questions |
|---|---:|---:|
| **8.3** मध्यप्रदेश की समसामयिक घटनाएँ | 4 | **66** |
| **3.3** प्राकृतिक संसाधन — वन, खनिज, जल | 5 | **35** |
| **5.6** राष्ट्रीय एवं प्रादेशिक आयोग एवं संस्थाएँ | 6 | **25** |
| **1.1** प्राचीन ज्ञान परंपरा (वेद/उपनिषद/आश्रम/पुरुषार्थ) | 6 | **23** |
| **10.2** प्रमुख जनजातियाँ, PVTG, घुमन्तू जातियाँ, कल्याण योजनाएँ | 6 | **22** |
| **5.2** संघीय कार्यपालिका, राष्ट्रपति एवं संसद | 6 | **17** |
| **2.7** MP के धार्मिक/सांस्कृतिक/पुरातात्विक पर्यटन स्थल | 6 | **16** |
| **3.7** जनसंख्या वृद्धि, वितरण, घनत्व, प्रवास | 6 | **16** |
| **5.7** MP संवैधानिक व्यवस्था (राज्यपाल, विधानसभा, उच्च न्यायालय) | 5 | **16** |
| **8.2** राष्ट्रीय समसामयिक घटनाएँ | 5 | **15** |
| **1.5** स्वतंत्रता संघर्ष एवं राष्ट्रीय आंदोलन | 5 | **14** |
| **4.1** MP — वन, वनोपज, नदियाँ, पहाड़ियाँ, पठार | 6 | **13** |
| **4.3** MP प्राकृतिक संसाधन — मिट्टियाँ, खनिज | 5 | **13** |

Bullets hit in **all six years** (the unskippable core): 1.1, 2.3, 2.5, 2.7, 3.7, 4.1, 5.2, 5.6, 10.2.

### 6.3 Rare bullets — low volume, but **never zero**

Appeared in only **one** year: 2.8 (MP विश्व धरोहर स्थल) · 4.5 (MP ऊर्जा स्रोत) · 4.6 (MP प्रमुख उद्योग) ·
5.5 (मौलिक अधिकार/कर्तव्य/DPSP) · 5.9 (MP सुशासन) · 6.1 (भारतीय अर्थव्यवस्था में MP की स्थिति) ·
6.6 (MP में IPR) · 10.3 (जनजातीय संस्कृति) · 10.4 (जनजातीय संस्थान/संग्रहालय).

Appeared in **two** years: 1.6 · 2.1 · 2.9 · 4.7 · 6.4 · 6.5 · 6.7 · 6.8 · 6.9 · 7.1 · 7.2 · 7.6 ·
7.8 · 8.1 · 10.5.

**How to read this:** a "rare" bullet is not a safe skip — it is a **1–2 mark lottery ticket with a cheap
syllabus footprint**. Bullets like 6.5 (ODOP), 6.6 (MP IPR) and 2.8 (MP World Heritage Sites) are
extremely small bodies of fact that can be closed in under an hour each, and each has already been asked.

> Methodological note: "never detected" means *no keyword pattern matched*, not a guarantee of absence.
> Because 2022 is excluded and 2026 is 88/100, a bullet asked only in those gaps could be undercounted.
> The headline result (0 never-asked) is robust in the safe direction — adding data can only *increase*
> coverage, never create a never-asked bullet.

---

## 7. What This Means for 2027 Preparation

1. **Stop hunting repeated questions.** Measured repeat rate is 0 % over six years.
2. **Hunt repeated topics.** 95.5 % of topics recur; ~62 % of marks sit in recurring families. The 16
   all-year topics in §4.3 are the study core.
3. **Hunt repeated *templates*.** §3.2 proves frames get reused with the variable swapped. Learn
   **tables**, not single facts: MP's rank across all minerals/crops, top-3 state lists, Census
   district orderings.
4. **Budget ~35 % of effort for the unrepeatable tail** of isolated micro-facts — won by breadth and
   current-affairs hygiene, not pattern study.
5. **Rebalance toward Economy (Unit 5) and Tribal/Folk culture (Unit 10).** Both roughly tripled. A plan
   weighted toward Polity is now mis-aimed.
6. **Geography still pays most per hour** on 7-year average.
7. **Do not skip any official syllabus bullet.** §6 shows all 70 have been asked at least once in six
   years. The nine "rare" bullets (2.8, 4.5, 4.6, 5.5, 5.9, 6.1, 6.6, 10.3, 10.4) are tiny fact-bodies —
   each closable in about an hour — and each has already appeared. They are the cheapest marks on the paper.

---

## 8. Limitations — read before quoting these numbers

- **2022 is excluded** from question- and topic-level figures (no text layer). It *is* in the unit table.
  Its absence is very unlikely to change the 0 % repeat result, since no repeats exist among the other six.
- **2026 is 88/100 questions**, parsed from user-supplied OCR by option-marker segmentation; its question
  numbers here are sequential indices, not official paper numbers.
- **Cross-language comparison was not performed.** A Hindi-2020 question was not machine-compared against
  an English-2023 question. Topic analysis is language-neutral and does cover that gap; the 0 % verbatim
  figure strictly covers same-language pairs only.
- **Topic tagging covers 56–74 % of questions.** Topics are keyword-defined; an untagged question means
  "matched no taxonomy keyword", not "has no topic". The 95.5 % figure describes the 44 observed topics,
  not the full syllabus.
- **OCR noise exists** in the 2021/2023/2024/2026 English layers (`(C)` read as `0)`, "Garo Hills" as
  "Naro Hills", "Syndrome" as "S3mdrome"). Counts are not materially affected, but individual extracted
  strings are not quotation-grade.
- **The §5 unit table is inherited, not re-derived here.** Per-year totals were re-checked (all = 100);
  individual question classifications were not re-audited.
- This **measures the past**. Trend direction is descriptive, not a forecast.

---

## 9. Reproducibility

| Step | Script | Output |
|---|---|---|
| Legacy-font decoding | `krutidev.py` | Walkman-Chanakya/Kruti-Dev → Unicode |
| Question extraction (5 PDFs) | `extract_pyq.py` | `pyq_extracted.json` |
| 2026 OCR segmentation | `parse_2026.py` | merged into `pyq_extracted.json` |
| Topic tagging & repetition | `analyze_topics.py` | `pyq_topic_stats.json` |
| Near-duplicate detection | `find_dupes.py` | `pyq_dupes.json` |
| Official syllabus-bullet coverage | `syllabus_bullet_coverage.py` | `syllabus_bullet_coverage.json` |

### In-repo inputs used
- `reports/pyq_year_wise_unit_wise_summary.md` — verified 700-question unit classification (§5)
- `reports/pyq_available_missing_summary.md` — cross-check of the same
- `reports/pyq_coverage_report.md` — 2026 Set C topic-level gap detail
- `reports/syllabus_master.md` — canonical official syllabus, 70 bullets (§6) and the official-vs-repo
  unit mapping used in the §5 caveat
- `gaps/unit*_gaps.md` — Stage-2 PYQ gap notes (2026 Set C only; no per-year data for 2020–2025)

Scripts and intermediate JSON live in the session workspace
(`.copilot/session-state/<session-id>/files/`), kept out of the repo as analysis scratch rather than
study content. Say the word if you want them committed next to this report.
