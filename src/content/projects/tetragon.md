---
title: "Tetragon"
description: "Full-stack tournament logistics platform for real-time operations."
date: "2026-05"
dateLabel: "Spring 2026"
tags:
    - "PostgreSQL"
    - "Next.js"
    - "authentication"
links:
    - label: "github"
      url: "https://github.com/smst/tetragon"
note: "Built for the Sharon Math and Science Tournament."
---

## Motivation

For years, the Sharon Math and Science Tournament has been run off of Google Sheets. Everything from attendance to scoreboards were placed in one (or more) massive spreadsheets with the barest of bare-bones access controls.

Taking inspiration from the many in-house competition platforms used by similar competitions, I decided to create Tetragon: a unified platform for check-in, attendance, grading, proctor guides, scoreboards, and analytics.

---

## Architecture

I designed Tetragon from the ground up to support dozens of concurrent users with robust role-based access control. The core tech stack was Next.js and PostgreSQL (via Supabase), and I used Supabase Auth for secure user authentication. I deployed Tetragon with a build-on-commit Vercel pipeline, ensuring continuous uptime for development and testing.

Prior to the tournament, I ran extensive manual end-to-end testing with other tournament staff, helping us patch security vulnerabilities.

---

## Outcome

Tetragon was rolled out for the first time at the 2026 Sharon Math and Science Tournament, which saw nearly 200 competitors and over 80 volunteers. Despite minor technical issues (which we patched on the fly), Tetragon proved immensely successful and will continue to be used going forward.

If you're running an event and want to adapt Tetragon, feel free to check it out [on GitHub](https://github.com/smst/tetragon). It's licensed under the MIT license, so it's free to use.
