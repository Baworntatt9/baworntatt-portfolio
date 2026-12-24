---
title: "Online Job Fair Database"
summary: "A database for an online job fair, taken from requirements to an ER diagram, a relational schema and PostgreSQL."
label: "Database design"
course: "Database Systems"
categories: ["Database"]
stack: ["PostgreSQL", "SQL", "ER modeling", "Draw.io"]
cover: /projects/job-fair-database/cover.webp
coverFit: contain
links:
  - { label: "Documentation", href: "https://drive.google.com/drive/u/1/folders/1_b4yuC3wlk6w0NOE-KCrahdABwgr2Nz4" }
order: 17
---

## Overview

We took the requirements of an online job fair registration system and designed the database behind it. Job seekers book interview sessions with companies at job fair events, and administrators manage the data.

## How we designed it

1. **ER diagram** in Chen notation, covering registered users, administrators, companies, job fair events and interview sessions
2. **Relational schema** with referential integrity between every table
3. **SQL in PostgreSQL** for the tables, the constraints and the queries the system needs

## Two parts worth noting

- **Interview booking:** each interview session has a time slot, a status and a link to one company, one event and the user who booked it
- **Audit log:** every change an administrator makes is recorded with the old data, the new data, the action and a timestamp

<figure><img src="/projects/job-fair-database/schema.webp" alt="Relational schema with referential integrity" loading="lazy" /><figcaption>Relational schema</figcaption></figure>

<!-- เติมเพิ่ม: ตัวอย่าง SQL (trigger ของ audit log, query จองสัมภาษณ์) -->
