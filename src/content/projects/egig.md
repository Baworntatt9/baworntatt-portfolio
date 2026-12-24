---
title: "Entity-Grounded Image Generation"
summary: "A multi-agent system that looks up what things really look like before generating an image, then checks the result and fixes it."
label: "Multi-agent AI"
course: "AI Frontier (elective by NECTEC)"
categories: ["AI & ML"]
stack: ["Python", "CrewAI", "Claude Haiku 5.5", "Gemini 2.5 Flash Image", "Wikidata", "Wikipedia"]
cover: /projects/egig/cover.webp
coverFit: contain
links:
  - { label: "Colab notebook", href: "https://colab.research.google.com/drive/1VXg6tTS32wRCOif3X2YtvAr5cFbpTZZR?usp=sharing" }
order: 11
---

## The problem

Image models draw nice pictures but don't notice when they get things wrong. Ask for a Shiba Inu and you may get a generic dog. Ask for one animal and you may get two, or it ends up in the wrong place. Ask for an emerald-green bridge and only part of it turns green.

## How it works

Four agents and one piece of plain code pass the request along:

1. **Query Analyzer** pulls out every entity with its count and position, and keeps the user's own instructions (a pink tower stays pink, even if the real one isn't)
2. **Grounding** looks up what each entity really looks like with Wikidata and Wikipedia tools, and decides for itself when it has enough
3. **Spec Builder** (code) turns this into a checklist of hard rules, which must hold, and soft ones, which help pick the best image
4. **Generator** writes the image prompt and later chooses whether to edit the image or regenerate it
5. **Verifier** checks the prompt before any image is made, then checks the image rule by rule and compares it with a reference photo when unsure

If a hard rule fails, the image goes back for repair, at most twice. The user always gets the best image along with a report of every check.

## Results

Tested on 12 prompts in 6 categories, with every image judged blind by a person:

| | All hard rules met |
| --- | --- |
| Gemini on its own | 6 of 12 |
| EGIG | 11 of 12 |

The Verifier agreed with the human judge on 92% of the checks and never passed a check the human marked as wrong. The cost is about 11 extra seconds per prompt.

## Limits

The test set is small and judged by one person. The reference data comes only from Wikipedia and Wikidata, with one reference image per entity.

<!-- เติมเพิ่ม: ส่วนที่ตัวเองทำ, ภาพตัวอย่างก่อน/หลังแก้ -->
