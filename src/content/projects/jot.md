---
title: "jot."
description: "Lightweight, local-first student planner."
date: "2026-09"
dateLabel: "Fall 2026"
tags:
    - "Vite"
    - "Tauri"
links:
    - label: "github"
      url: "https://github.com/thomasha1310/jot-app"
    - label: "try it"
      url: "https://jot.thomasha.me"
---

## Motivation

In high school, I relied on a Notion dashboard to keep track of all my work: courses, assignments, exams, and a to-do list. Over time, however, I began to feel that Notion was too bloated to do what I needed it to do. I didn't need all those fancy features to keep track of my schoolwork.

I also discovered (from Reddit, of course) that Notion seemed to have rather poor standards for handling customer data. People reported losing years of work with no explanation or recourse. Notion also announced ever-more-restrictive limits on the free plan. Thus, **jot.** was born.

---

## Architecture

My philosophy behind **jot.** revolved around three key ideas:

- It must be as lightweight as possible;
- It must be usable offline;
- It must be cloud-compatible (since I dual-boot my laptop).

I wanted **jot.** to be opinionated (that is, hyper-optimized to what I need it for) but also accessible to anyone else who wants to use it.

The app itself is built using Vite. On the browser, data is stored in Local Storage. On the desktop app (built using Tauri), data is stored locally in a file named `jot.json`, which can be synced using any file-sync tool you want.

I also added native Git compatibility, so if you store `jot.json` in a Git repository, **jot.** will automatically sync your changes with the remote. It can even reconcile conflicts if you ever make conflicting edits on two different devices.

There's also a Logbook to keep track of every completed assignment and exam.

---

## Outcome

Right now, I use **jot.** every single day, and my Logbook shows 66 completed items so far. It's been incredibly seamless, especially compared with my Notion dashboard from before.

Feel free to try it out: there are pre-built Windows and Linux binaries [on GitHub](https://github.com/thomasha1310/jot-app/releases), and you can built it yourself on macOS. There's also a [browser version](https://jot.thomasha.me).
