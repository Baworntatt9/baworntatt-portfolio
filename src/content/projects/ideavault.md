---
title: "IdeaVault"
summary: "A place to save project ideas, tag them with categories and filter by tag, running on Node.js, Express and MongoDB on AWS EC2."
label: "Personal project"
categories: ["Web apps", "Backend & APIs", "Cloud"]
year: "2024"
stack: ["HTML", "CSS", "Bootstrap", "JavaScript", "Node.js", "Express", "MongoDB", "AWS EC2"]
cover: /projects/ideavault/cover.webp
repo: "https://github.com/Baworntatt9/Project/tree/main/Web%20Project/IdeaVault%20project"
order: 31
---

## Overview

I kept losing project ideas in notes apps, so I built a small app for them. Each idea has a title, a description and any number of categories. The tags at the top filter the list to one category.

## How it works

- **Frontend:** plain JavaScript with Bootstrap, talking to the API with `fetch`
- **Backend:** an Express REST API to list, filter, add and delete ideas
- **Database:** MongoDB through Mongoose, with a simple idea schema
- **Hosting:** both parts ran on an AWS EC2 instance; the frontend was served with `http-server`

The screenshot uses sample ideas, since the original server is no longer running.
