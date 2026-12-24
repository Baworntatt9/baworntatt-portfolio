---
title: "Smart Security Door"
summary: "An ESP32 door that detects people with YOLO, streams its sensors to a live dashboard and sends an email alert."
label: "Embedded + AI"
course: "Embedded System"
categories: ["Hardware & IoT", "AI & ML"]
stack: ["ESP32", "ESP32-CAM", "C++ (Arduino)", "Python", "YOLO", "Firebase", "ThingSpeak", "Next.js"]
cover: /projects/smart-security-door/cover.webp
links:
  - { label: "Documentation", href: "https://drive.google.com/drive/u/1/folders/1qolBR8AtxaxBa3wEjxOtMz7e_K4dIu3W" }
order: 14
---

## Overview

A door prototype that watches who comes near it. An ESP32 reads the sensors, an ESP32-CAM takes pictures, and a YOLO model checks those pictures for people. Everything shows up on a web dashboard in real time, and the owner gets an email when something looks wrong.

## How it works

1. **Sensors on the ESP32:** temperature, humidity, light and door status, plus a lock the dashboard can control
2. **Camera and AI:** the ESP32-CAM captures images and a Python service runs YOLO people detection on them
3. **Data:** readings and detections go to Firebase and ThingSpeak
4. **Dashboard:** a Next.js web app shows the live readings, motion alerts with snapshots and the camera feed
5. **Alerts:** an email goes out when the system detects something unusual

<div class="gallery">
  <figure><img src="/projects/smart-security-door/device.webp" alt="The door prototype with ESP32-CAM" loading="lazy" /><figcaption>The prototype</figcaption></figure>
  <figure><img src="/projects/smart-security-door/dashboard.webp" alt="Mobile web dashboard" loading="lazy" /><figcaption>Dashboard and motion alerts</figcaption></figure>
</div>

<!-- เติมเพิ่ม: ส่วนที่ตัวเองทำ (firmware / AI / dashboard), วิดีโอ demo -->
