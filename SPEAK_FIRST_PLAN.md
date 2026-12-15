# Speak First — the plan for lessons 16–30 (written 15 Dec 2026)

Read this before adding a lesson. Content lives in `tools/build_speak_first.py` (LESSONS list); lessons 1–15 are already live and are patched in place (see "How lessons 1–15 are linked to grammar" below), never regenerated blindly.

## The idea
Lessons 1–15 = Leo's first year of English: his kitchen → London → the contract → Leo as host. That is A1.
Lessons 16–30 = **the year after the contract.** Same people, same warm adult tone, but the English steps up from A1 to A2: more past, more time, more phone, more writing, and bigger stories (a late container, a new colleague, a trade fair, an angry customer, a family birthday, a partnership). Each lesson = one chapter + one grammar point that the chapter *needs*, tied to the existing grammar library so the student can go deeper.

Same five tabs as before (Key Words · The Conversation · Grammar · Role Play · Speak). New in 16+: **a storyboard of three pictures per lesson** (one at the start of each of the three parts), so every part has its own picture to look at and talk about before reading.

## Cast
Leo (48, owner), Carla (wife), Marco (teen son), Sofia (daughter), Anna (colleague, Brazil), Mr Hill (London customer). **New:** Ivan (port manager, 50, big moustache, hi-vis jacket), Priya (the new colleague, 31, from Manchester, neat, quick smile).

## The 15 lessons
| # | Chapter | What the student can do | Grammar (and the library lessons it links to) |
|---|---|---|---|
| **Arc 4 · After the contract** | | | |
| 16 | A Problem at the Port | say what happened, when and why; apologise to a customer | past simple (regular, irregular, didn't, Did…?) |
| 17 | The New Colleague | job interview: skills, experience, how long | can / can't · good at -ing · for + time |
| 18 | A Busy Day at the Office | say what is happening now; answer the phone, take a message | present continuous vs present simple |
| 19 | Going to Hamburg | plan a trade-fair trip; book, arrange, explain | going to (plans) · present continuous for fixed plans |
| 20 | Three Offers | compare three offices / three trucks and choose | comparatives and superlatives |
| **Arc 5 · A bigger company** | | | |
| 21 | The Stock Check | ask and say how much / how many; order supplies | some, any, much, many, a lot of |
| 22 | Safety at the Port | rules and advice at work | must / mustn't / have to / should |
| 23 | The Email | write a short polite email and a reply | Could you…? I'm writing to… · because / so |
| 24 | Have You Ever…? | talk about experiences: the first-year party | present perfect first steps · ever / never |
| 25 | The Complaint | an angry customer: apologise, check, promise | I'm sorry to hear… · I'll check · past + will |
| **Arc 6 · Home and heart** | | | |
| 26 | Sofia's Birthday | invite, plan a party, shop and cook | would like · shall we · going to |
| 27 | Marco's Match | tell a story of something that was happening | past continuous · when / while |
| 28 | A Day Off | weekend plans, weather, comparing cities | going to · adjectives · weather |
| 29 | Carla's Idea | a big family decision, what might happen | first conditional: if + will |
| 30 | The Christmas Partnership | Mr Hill proposes a partnership; look back at the whole story | will / going to · reviewing all tenses |

## How each lesson is built (so they stay one family)
- Five tabs as in 1–15. Warm-up = five words from the last 3 lessons (with links back). Eight new words matched to meanings with a scrambled key.
- Conversation in 3 parts, each: **picture → look-and-say question → text → quick check from memory → "And you?"**.
- Grammar tab: 4 plain notes (a real situation first), 3 exercises that test (one right answer each, examples in the notes differ from the exercise sentences), and a **"Go further" box** linking to the grammar library.
- Role Play: 6 rounds + swap roles + 10 quick-fire questions. Speak: Task A tell the story, Task B about you (timer), Task C role-reversal.
- Generic: never the student, never his job in the text; Leo is fictional. No teacher notes (4th Wall Rule).
- Recall: the warm-up words come from lessons 13–15 first, then from the lessons just before.

## Pictures (storybook / storyboard style)
Lessons 1–15 have one ChatGPT picture each. Lessons 16+ use hand-drawn inline Storybook SVG pictures instead: a 3-panel scene strip at the top of the Conversation tab and one idea diagram in the Grammar tab (code: `tools/sf_svg.py` for the characters and shapes, `tools/sf_scenes_2.py` for each lesson's scenes). Each picture comes with look-and-say questions. ChatGPT photo-style pictures can be added later if wanted.

## How lessons 1–15 are linked to grammar
Each of the 15 gets a **"Go further" box at the bottom of its Grammar tab** and **grammar chips on its dashboard card**, linking to the existing grammar library (`grammar_a1_*`, `grammar_a2_*`, `a1_*_interactive`, `a1p_*`). The mapping is in `tools/sf_grammar_links.py` — edit there and re-run (it is safe to re-run).

## Status
- 2026-12-15: lessons 16, 17, 18 built (generator: `python3 tools/build_speak_first.py` only writes lessons 16+; `--all` would overwrite the live 1–15, don't). Lessons 1–15 patched with Go-further boxes by `tools/sf_grammar_links.py`; dashboard has Part 2 cards, a grammar map and a Coming-next line. Registered in My Words (words in wordbank/extra_words.json) and the lesson index. NOT yet pushed. Next: 19–21 (Going to Hamburg, Three Offers, The Stock Check).
- Plan written, 1–15 linked: 15 Dec 2026.
- 16, 17, 18 built (local, with pictures pending): 15 Dec 2026. Next: pictures, then 19–21.
