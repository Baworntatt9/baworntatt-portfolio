---
title: "Eye-Region Biometric Verification"
summary: "A web app that enrolls and verifies people from their eye region, using an ordinary RGB camera and a deep learning model."
contribution: "Capstone project in collaboration with NECTEC."
label: "Capstone · NECTEC"
categories: ["AI & ML", "Web apps"]
stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "pgvector", "MediaPipe", "ONNX Runtime"]
cover: /projects/biometric-verification/cover.webp
featured: true
order: 1
---

## Overview

People enroll and verify their identity from the eye and eyebrow area alone, with a normal webcam instead of special hardware. A deep learning model turns each capture into an embedding, which is compared with the one stored at enrollment.

## What I built

- The full-stack web app in Next.js, TypeScript and FastAPI, covering enrollment and verification
- A real-time camera capture flow with MediaPipe that picks the best frame automatically
- A PostgreSQL schema that stores the biometric embeddings encrypted

## How a capture works

1. In the browser, MediaPipe checks distance, open eyes, head tilt and lighting on the live video
2. Once every check passes, frames from a one-second window are scored on sharpness, eye openness and stillness, and only the best frame is kept
3. Only a band around the eyes is uploaded
4. The backend crops each eye and runs one model per eye, producing two embeddings
5. Verification compares them with the stored template and accepts when the score is above the threshold

<figure><img src="/projects/biometric-verification/verification.webp" alt="Verification screen with live camera, capture checks and user search" loading="lazy" /><figcaption>Verification screen: the checks at the top must all pass before a frame is captured</figcaption></figure>

## Privacy

No face image is ever stored. The database keeps only the embeddings, encrypted with AES-256-GCM, and the key is kept apart from the database.

<!-- เติมเพิ่ม: ภาพหน้าจอ enrollment/verification, architecture diagram, ผลความแม่นยำ -->
