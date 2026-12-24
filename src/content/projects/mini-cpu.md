---
title: "Mini CPU Design"
summary: "A small CPU built from logic gates and simulated end to end: control unit, registers, RAM and a 7-segment output."
label: "Digital logic"
course: "Digital Computer Logic"
categories: ["Hardware & IoT"]
stack: ["Digital (circuit simulator)", "Logic gates"]
cover: /projects/mini-cpu/cover.webp
coverFit: contain
links:
  - { label: "Documentation", href: "https://drive.google.com/drive/u/1/folders/1lp2_q1rDZrv5vA4X1X_d32wEOYJFqCJZ" }
order: 19
---

## Overview

To see how a processor works underneath, we built a small one. Every part of the CPU was designed from basic logic gates and run in the Digital circuit simulator.

## What's inside

- **Control unit** that decodes each instruction and drives the control signals for the other parts
- **Registers and data RAM (rRAM)** for values the program works on
- **Program memory (pRAM)** that holds the instructions
- **Output stage** that shows the result on a two-digit 7-segment display

<div class="gallery">
  <figure><img src="/projects/mini-cpu/control-unit.webp" alt="Control unit schematic" loading="lazy" /><figcaption>Control unit</figcaption></figure>
  <figure><img src="/projects/mini-cpu/pram.webp" alt="Program memory schematic" loading="lazy" /><figcaption>Program memory (pRAM)</figcaption></figure>
</div>

<!-- เติมเพิ่ม: instruction set ที่รองรับ, ส่วนที่ตัวเองออกแบบ, ตัวอย่างโปรแกรมที่รันได้ -->
