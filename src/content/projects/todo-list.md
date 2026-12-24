---
title: "To-Do List"
summary: "A small to-do app in plain JavaScript: add, finish and delete tasks, with everything saved in the browser."
label: "Personal project"
categories: ["Web apps"]
year: "2024"
stack: ["HTML", "CSS", "JavaScript", "LocalStorage"]
cover: /projects/todo-list/cover.webp
repo: "https://github.com/Baworntatt9/Project/tree/main/Web%20Project/todo-list-project"
order: 30
---

## Overview

One of my first web projects, built to practise the DOM without any framework. You type a task and press Enter or Add Task. Click a task to mark it done, or delete it.

## How it works

- Every change rewrites the list into `localStorage`, so the tasks are still there after a refresh
- On load, the saved list is read back and drawn again, including which tasks are done
- Empty input is rejected before anything is added
