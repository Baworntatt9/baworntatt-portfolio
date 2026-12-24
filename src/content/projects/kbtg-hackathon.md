---
title: "Check Before You Spend"
summary: "A banking app feature that shows first jobbers how a purchase hits their budget, and checks a recipient against other users' scam reports before money leaves."
contribution: "Team NGT, 3 people. I built the web prototype and its tests."
label: "KBTG Kampus Hackathon 2026"
categories: ["Hackathon", "Web apps"]
year: "2026"
stack: ["Next.js", "React", "TypeScript", "Jest", "Playwright", "GitHub Actions", "Vercel"]
cover: /projects/kbtg-hackathon/cover.webp
order: 40
---

## The challenge

KBTG Kampus Hackathon 2026 (Intern Edition), Software Engineering & Quality track. The brief: a new feature, function or solution for K PLUS that helps first jobbers manage and save money better, and lowers their risk of falling for scams and fraud.

## What we found

We surveyed 35 first jobbers. 85.7% had bought something and found out later that it hurt their monthly budget more than they thought. 45.7% had been scammed or nearly scammed, and 68.6% worried when sending money to an account they had never paid before. Both problems had the same cause: nothing made people stop and think before the money left.

## The feature

**Check 1, before buying.** Pick a category and type a price. The app shows the category budget and the whole month before and after, plus how much is left per day. If the category is short, move budget from other categories for this month only, by hand or automatically. The move can be undone.

**Check 2, before transferring.** When the user confirms a transfer, the recipient is checked in two layers: the bank check (does the account exist and match the name) and reports from other users in the last 14 days. One or two reporters means caution; three or more means high risk. The user can still go ahead. The warning informs, it does not block.

**Community reports.** Any account or phone number can be reported from the transfer screens or from past transactions. The next person who sends money to that account is warned.

<div class="gallery">
  <figure><img src="/projects/kbtg-hackathon/c1-verdict.webp" alt="Check before buying: the category budget is not enough" loading="lazy" /><figcaption>Check 1: the price is over the category budget</figcaption></figure>
  <figure><img src="/projects/kbtg-hackathon/c1-borrow.webp" alt="Moving budget from other categories" loading="lazy" /><figcaption>Move budget from other categories</figcaption></figure>
  <figure><img src="/projects/kbtg-hackathon/c2-warning.webp" alt="Warning before transferring to a reported account" loading="lazy" /><figcaption>Check 2: bank check passes, but 8 users reported the account</figcaption></figure>
  <figure><img src="/projects/kbtg-hackathon/c2-report.webp" alt="Reporting a suspicious account" loading="lazy" /><figcaption>Reporting an account</figcaption></figure>
</div>

## Quality

The track was about quality, and the feature handles money, so the rules live in pure functions apart from the screens.

- **53 Jest unit tests** on the budget maths, budget moves, the auto split, report lookup and the bank check
- **12 Playwright end-to-end tests** that walk through Check 1 and Check 2 in a real browser
- **GitHub Actions** runs lint, type check, unit tests and end-to-end tests on every push and pull request

## Limits

The prototype runs in the browser only. The bank check is simulated and reports are stored in `localStorage`, so they do not reach other devices. All names and accounts are made up.
