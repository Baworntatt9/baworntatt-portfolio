---
title: "Traffy Fondue Complaint Analysis"
summary: "An end-to-end data pipeline that cleans 300,000+ Bangkok complaints and predicts how long each one takes to resolve."
label: "Data pipeline"
course: "Introduction to Data Science and Data Engineering"
categories: ["Data", "AI & ML"]
stack: ["Python", "PySpark", "Selenium", "Beautiful Soup", "Machine learning", "Streamlit"]
cover: /projects/traffy-fondue/cover.webp
links:
  - { label: "Source code", href: "https://drive.google.com/drive/u/1/folders/1dYJtFrNa6CoPeVUqLjUiP5ddg2WxO7Ra" }
order: 13
---

## Overview

Traffy Fondue is where people in Bangkok report city problems, from broken footpaths to flooding. We used more than 300,000 of these reports to predict how long a complaint takes to be resolved.

## The pipeline

1. **Collect:** extra data scraped from the web with Selenium and Beautiful Soup
2. **Clean:** data cleansing and transformation with PySpark
3. **Predict:** a machine learning model that estimates resolution time
4. **Show:** an interactive Streamlit dashboard with maps of issue density, population and how efficiently each district resolves complaints

<!-- เติมเพิ่ม: โมเดลที่ใช้และผลลัพธ์ (MAE/accuracy), insight ที่เจอ -->
