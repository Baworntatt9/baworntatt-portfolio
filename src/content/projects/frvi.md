---
title: "FRVI: Full-Body Motion Games"
summary: "Three games played with your whole body, run on ESP32 sensor nodes, a Raspberry Pi doing pose detection and an MQTT server."
label: "IoT"
course: "IoT Systems and Digital Solutions"
contribution: "Team of 6."
categories: ["Hardware & IoT", "AI & ML"]
stack: ["ESP32-S3", "Raspberry Pi", "MediaPipe Pose", "MQTT (Mosquitto)", "InfluxDB", "Grafana", "SQLite", "Supabase", "Gemini"]
cover: /projects/frvi/cover.webp
links:
  - { label: "Project video", href: "https://www.youtube.com/watch?v=1oX3G54ineo" }
order: 10
---

## Overview

Your body is the controller. One set of hardware runs three games: **Red Light, Green Light** (freeze when the light turns red), **Sniper Duel** (one player aims, the other dodges) and **Just Dance** (hit each circle with the body part shown). Every round is recorded with its sensor data and a replay video.

<div class="gallery three">
  <figure><video src="/projects/frvi/red-light.mp4" poster="/projects/frvi/red-light.jpg" autoplay muted loop playsinline preload="metadata"></video><figcaption>Red Light, Green Light</figcaption></figure>
  <figure><video src="/projects/frvi/sniper.mp4" poster="/projects/frvi/sniper.jpg" autoplay muted loop playsinline preload="metadata"></video><figcaption>Sniper Duel</figcaption></figure>
  <figure><video src="/projects/frvi/just-dance.mp4" poster="/projects/frvi/just-dance.jpg" autoplay muted loop playsinline preload="metadata"></video><figcaption>Just Dance</figcaption></figure>
</div>

## Hardware

- **Wrist node (ESP32-S3):** motion sensor (MPU6050 over I2C) and a pulse sensor
- **Finish-line node (ESP32-S3):** touch sensor, ultrasonic distance, joystick and a servo that aims the camera
- **Raspberry Pi:** camera, pose detection, the MQTT broker and the live stream
- **Server (laptop):** game engine, website, SQLite, InfluxDB and Grafana

## Pose detection on the Pi

MediaPipe Pose runs on the Raspberry Pi at about 30 frames per second (28.6 ms a frame). One model drives all three games:

1. Capture a 640×480 frame and detect 33 body keypoints
2. Reduce them to 17, smooth them and drop low-confidence points
3. Scale by the shoulder-to-hip length, so a player near or far is judged the same
4. Run the game's own logic and send a small JSON result over MQTT

Before playing, each player stands still for 5 seconds to set their own movement threshold.

## Messaging

- One topic per data source (`rlgl/<source>/<data>`) with flat JSON messages
- QoS 0 for fast sensor streams, QoS 1 for events and results that must arrive
- A last-will message on every device, so the website shows offline devices at once
- The game engine reads MQTT directly to decide win or lose; Telegraf copies the same topics into InfluxDB for Grafana history
- Video goes over HTTP, not MQTT

## Results

Over 40 test rounds of Red Light, Green Light, the per-player threshold raised movement detection accuracy from 0.65 to 1.00. A Gemini step turns each player's stats into short coaching tips, with real names replaced by P1 and P2 before anything leaves the server.

<figure><img src="/projects/frvi/dashboard.webp" alt="Game website and Grafana dashboard" loading="lazy" /><figcaption>Game website and Grafana dashboard</figcaption></figure>

<!-- เติมเพิ่ม: ส่วนที่ตัวเองทำในทีม -->
