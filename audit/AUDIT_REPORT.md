# Website quality audit: preply-lessons

Automated audit of the `preply-lessons` repository as deployed at
https://malcolmhyndman.com/preply-lessons/ (and the github.io mirror).
Run on 6 December 2026 against `origin/main` at commit `df85a9c`.

This is Tier 1 of the three-tier plan (automated, free). Tier 2 (a 40-lesson
human review) has its sample sheet ready in `data/human_review_sample_40.csv`.
Tier 3 (outside reviewers) comes after the fixes below.

Every number here can be reproduced by running the two scripts in this folder:

```
python3 audit/static_audit.py  .  audit/out                  # static checks, about 40 s
python3 audit/dynamic_audit.py .  audit/out/dynamic.jsonl    # headless Chromium, every page
```

## 1. Headline

The library is in better technical shape than its size would suggest.
Across 4,101 HTML pages there are no encoding faults, no broken-character
text, no local-machine paths leaking into links, no images without alt text,
and only two pages with a real JavaScript error. The defects that exist are
concentrated and mechanical. Most can be fixed in bulk in an afternoon.

The bigger risk for a sale is not quality but definition. The repo mixes the
product (lessons) with internal tooling (trackers, debug pages, template
shells, build scaffolding) and two files named after a student. A buyer's
first question will be "what exactly am I buying", and the repo does not
answer it yet. Section 6 covers that.

## 2. Inventory

| Measure | Value |
|---|---|
| HTML pages (all folders) | 4,101 |
| HTML pages in the root (what the index scans) | 4,002 |
| Total HTML size | 142 MB |
| Repo size including images | 410 MB |
| Images (webp / jpg) | 250 / 82 |
| Root pages referenced by the search index | 3,987 of 4,002 |
| Distinct series (by filename prefix) | about 120 |
| Dashboards and course indexes | 97 dashboards, about 100 index or pathway pages |

Level labels detected from title or filename (a page can carry two):

| A1 | A2 | B1 | B2 | C1 | C2 | No level in title or filename |
|---|---|---|---|---|---|---|
| 126 | 674 | 597 | 1,044 | 1,097 | 114 | 1,449 |

The 1,449 unlabelled pages are a catalogue problem, not a content problem. A
buyer, or a student browsing, cannot tell the level of a third of the library
from its name. Many of these do carry a level inside the page. Pulling it into
the title would fix this at almost no cost.

Largest series by page count: `short` (239), `bc` (237), `rs` (186),
`techniques` (181), `sp` (171), `qf` (154), `world` (139), `ww` (125),
`gr` (119), `ielts` (118). Full list in `data/series_counts.csv`.

## 3. Defects found, ranked by what a buyer would notice first

### 3.1 Dead internal links: 46 instances in 30 pages

`data/dead_links.csv`. Almost all are "next lesson" or "previous lesson"
links pointing at a filename that was later renamed. The `wp` (Western
philosophy) series accounts for 20 of them, `sp_b1` for 6, and the IELTS
reading course for 3. Two pages link to `index.html`, which does not exist in
this repo. These are the most visible defect: a student clicks "Next" and gets
a GitHub 404 page.

Fix: rename the targets or rewrite the links. Each one is a one-line edit.

### 3.2 Missing local files: 8 pages

`data/dead_assets.csv` and the `missing_local_files` column in
`data/browser_pass.csv`.

- `general_listening_b2_pitch_drop_interactive.html` references an mp3 that is not in the repo. The listening lesson is silent.
- `memory_arts_p1_03.html` references five region images that do not exist.
- `library/index.html` loads `curated_000.js`, which does not exist.
- `speaking_naturally_dashboard.html` links two `.md` files that do not exist.
- `tools/countdownart.html` uses site-root-absolute paths (`/manifest.json`, `/icon-192.png`) that resolve to the wrong place under `/preply-lessons/`.
- `pathway_builder.html` references `../malcolm-photo.jpg`, which lives in the other repo. It works on the live site but breaks the moment the lessons are hosted anywhere else. The same applies to `journey/index.html`, which fetches data from `../major-system-palace/`.
- `index_debug_v3.html` references two images that do not exist. This page should probably not be in the repo at all.

### 3.3 JavaScript errors: 2 real, 3 environmental

Every page was loaded in headless Chromium at phone width (390 px) with
network access cut, and uncaught errors were recorded.

Real errors:
- `reading_a2_the_writers_magic_tricks.html` and `reading_c1_the_writers_magic_tricks.html` call `STAGE.reset()`, which does not exist. Some part of the interaction is dead.

Environmental (the page needs a CDN that was blocked in the test):
- `ielts_task_1_lesson_2_line_graphs.html` and `ielts_task_1_lesson_3_bar_pie.html` need Chart.js from a CDN.
- `library/fly.html` needs three.js from a CDN.

These three work online but are the only pages in the library that stop
working offline or if the CDN changes. Worth knowing for a buyer who wants to
host the files on an intranet or LMS.

### 3.4 Phone layout: 60 pages overflow a 390 px screen

`data/mobile_overflow_390px.csv`. Fifteen are `story_arc_diagram_*` pages
whose SVG is deliberately wide. The other 45 are ordinary lessons where a
table, a code block, or a fixed-width container forces horizontal scrolling.
Most students open lessons on phones between sessions, so this is worth a
pass. Fifteen further pages have no viewport meta tag at all, which makes
phones render them as a shrunken desktop page; list in `data/per_file.csv`
(column `viewport` = 0).

### 3.5 Duplicate and versioned pages: 60 title groups, 10 byte-identical groups

`data/duplicate_titles.csv` and `data/identical_files.csv`.

Ten groups of files are byte-for-byte identical (for example
`lesson_36_technology_society.html`, `lesson_36_technology_society_interactive.html`
and `general_lesson_36_technology_society_interactive.html`). A further 50
title groups are different files with the same title: `_v2`, `_v3`, `_FIXED`,
`_EXPANDED`, `_1`, ` (2)` variants of the same lesson, or a lesson that was
rebuilt under a new filename while the old one stayed.

A buyer doing due diligence will count these against the headline number. It
is better to delete them yourself and quote a smaller, honest figure. Where a
lesson is linked from student trackers, keep the old filename as a redirect
stub (there are already 10 such stubs, which is the right pattern).

### 3.6 Modules advertised but not built

Seven dashboards contain "Coming soon" entries. `writing_course_dashboard.html`
has 49 of them and `speaking_naturally_advanced_dashboard.html` has 12. A
buyer will read a dashboard as a table of contents. Either build those
modules, hide the entries, or label the dashboard as a roadmap.

### 3.7 Minor markup faults

| Fault | Pages |
|---|---|
| No `<title>` | 3 (two template shells, one empty placeholder file) |
| No doctype | 13 |
| No charset declaration | 11 |
| No `lang` attribute | 13 |
| No `<h1>` | 47 |
| Unbalanced `<div>` tags | 37 (mostly the `acad_c2`, `cae_essay_practice` and `essay_practice` series) |
| Fixed pixel widths over 800 px in CSS | 18 |
| Placeholder text | 1 ("XXX" in `wp_30_the_razor.html`; the other matches are legitimate) |

None of these break a page in a modern browser, but validators and LMS
importers flag them, and the unbalanced divs usually mean a section is
rendering inside the wrong container.

### 3.8 What came back clean

- Encoding: all 4,101 files are valid UTF-8 with no mojibake.
- Images: 1,424 `<img>` tags, every one with an alt attribute.
- No page took longer than 10 s to load from disk; only 8 took over 3 s.
- No local filesystem paths leaked into any link.
- No page failed to load.
- The search index (`lesson_search.js`) references 4,010 files and only 2 are missing, both template shells.

## 4. External dependencies

`data/external_hosts.csv` and `data/external_urls.txt`. 948 distinct external
URLs across 30 hosts.

| Host | References | What it is |
|---|---|---|
| www.google.com | 360 | News-search links in discussion lessons |
| fonts.googleapis.com | 290 | Web fonts |
| open.spotify.com | 275 | Embedded podcast players (65 distinct episodes) |
| commons.wikimedia.org | 253 | Images |
| malcolmhyndman.com (non-lesson paths) | 380 | Mostly the Major System palace, 179 links |
| www.noiser.com | 47 | Podcast pages |
| en.wikipedia.org, upload.wikimedia.org | 46 | Images and articles |
| images.pexels.com | 10 | Hotlinked photos |
| archive.org, britishcouncil, cambridge.org | 31 | Reading and listening sources |

This audit could not check whether these URLs still resolve: the session's
network policy blocks all of those hosts except Google Fonts. Run the check
from your own machine with the list in `data/external_urls.txt`:

```
cd audit && while read -r u; do printf '%s %s\n' "$(curl -s -o /dev/null -m 15 -w '%{http_code}' -A Mozilla "$u")" "$u"; done < data/external_urls.txt | grep -v '^2' > external_broken.txt
```

Two things to say to a buyer regardless of the result. First, Spotify embeds
and Pexels hotlinks are outside your control and will rot. Second, the 179
links into the Major System palace and the fetch from `../major-system-palace/`
tie the lesson library to the personal site. If the lessons are sold without
the personal site, those links must be rewritten or the palace must come with
them.

## 5. Consistency of the design system

| Pattern | Pages using it | Pages not |
|---|---|---|
| Purple gradient header (`#667eea` to `#764ba2`) | 2,640 | 1,461 |
| Tabbed layout | 3,341 | 760 |
| Inline JavaScript (interactive) | 3,887 | 214 |

The 1,461 pages without the purple header are not stragglers. They are whole
series with their own look: `rs` (186), `ww` (125), `gr` (119), `rp` (70),
`wp` (51), `a1s` (50), `wk` (40), `phil` (38), `thinker` (38), `lit` (35),
`ml` (34), `epicurean` (31), and about a dozen smaller ones. So the library
is really six or seven visual families, not one. That is fine, but say so in
the sales material rather than letting a buyer discover it.

The 214 pages with no JavaScript are mostly the `teacher/` role-play sheets
(70), `memory` (12) and `phil`/`lit` reading pages, which are meant to be
static. The 95 pages the browser pass found with no interactive controls are
the same set plus dashboards. No lesson that claims to be interactive is
actually inert.

## 6. Product boundary: what is in the repo that is not a lesson

A buyer buys a catalogue. The repo currently also contains:

**Student-identifiable files (fix before anything else).**
Two root files with `_STUDENT.html` in the name are a named student's
slam-poetry drafts, publicly hosted. Remove them from the repo (and from git
history if you want to be thorough) and keep them in the student tracker
instead. `Preply-Tracker.html` is a student-tracking tool; it holds no data
itself (it uses browser storage) but it does not belong in a product.

**Internal tooling and scaffolding.** `_shell_ml_head.html`,
`_shell_ml_tail.html`, `_shell_wk_head.html`, `_shell_wk_tail.html`,
`lesson_template.html`, `story_arc_diagram_template.html`,
`index_debug_v3.html`, `library_finder.html` (a 70-byte placeholder),
`mandalart_mock.html`, `kanban-notecard.html`, `QuickNotes_Tintin_Mobile*.html`,
`sf_image_prompts.html`, `mia_image_prompts.html`, `mia_missing_prompts.html`,
and the `tools/` folder. Several of these are already registered in the
student-facing search index because the deploy script picks up every root
`.html` file. Move them to a folder the index does not scan, or out of the
repo.

**Cross-repo dependencies.** Listed in section 4. `wordbank/hook.js` is
injected into 3,951 pages and is a genuine feature, but note that it stores
per-student progress in the browser and nothing else.

**Branding and personalisation.** 182 pages mention the teacher by name and
127 link to malcolmhyndman.com. A buyer who is not you will need these
stripped or made configurable. Worth quoting as a known task rather than
discovering during negotiation.

**Awkward filenames.** Six root files have spaces or parentheses in the name
(`Afraid of Computers.html`, `lesson_09_my_future_life (2).html`, etc.) and
32 begin with a capital letter against a lowercase convention. They work, but
they break naive URL handling and look unfinished.

## 7. Recommended fix order

1. Remove the two `_STUDENT.html` files and `Preply-Tracker.html`. One commit.
2. Fix the 46 dead internal links. Scriptable; most are a filename substitution.
3. Delete or redirect the byte-identical duplicates and `_v2`/`_FIXED` variants. Decide on a canonical filename for each title group.
4. Add the missing mp3 and images, or remove the references.
5. Fix the two `STAGE.reset()` errors.
6. Add viewport tags to the 15 pages without them, then work through the 45 non-diagram overflow pages.
7. Move internal tooling out of the index's reach.
8. Pull the CEFR level into the title of the 1,449 unlabelled pages.
9. Resolve the "Coming soon" entries in the seven dashboards.
10. Run the external link check from your own machine and act on the result.
11. Then do the Tier 2 human review using `data/human_review_sample_40.csv`.

## 8. Files in this folder

| File | Contents |
|---|---|
| `AUDIT_REPORT.md` | This report |
| `static_audit.py` | Static checks; produces everything in `data/` except the browser columns |
| `dynamic_audit.py` | Headless Chromium pass; supports sharding (`shard n_shards`) and resume |
| `data/per_file.csv` | One row per page, 28 columns of measurements |
| `data/browser_pass.csv` | One row per page: load time, rendered title, controls, overflow, JS errors, missing files |
| `data/dead_links.csv` | Every broken internal link with its source page |
| `data/dead_assets.csv` | Every missing local image, script or document |
| `data/duplicate_titles.csv` | Title groups with more than one file |
| `data/identical_files.csv` | Byte-identical file groups |
| `data/mobile_overflow_390px.csv` | Pages wider than a phone screen |
| `data/external_hosts.csv`, `data/external_urls.txt` | External dependencies, for the link check |
| `data/series_counts.csv` | Page count per series prefix |
| `data/root_html_not_in_search_index.txt` | Root pages the search index does not reference |
| `data/human_review_sample_40.csv` | Stratified sample and rubric columns for Tier 2 |
