---
id: 4
title: "An unfamiliar or misspelled art-style word gets a question with options before any build"
status: open
type: open-source
skill: [reel-art-styles]
proposes_skill: []
target_file: []
siblings_checked: "no family registry entry; 3d-animator checked: its 'Mistakes already made' already says ask when a word can mean two things (no change needed there)"
area: "style selection, first step"
date: 2026-12-26
session_context: "New Year drone pause-game reel; user asked to 'change art style to intractive'"
parked_until:
resolved:
resolution:
reference:
commands_verified: none
next_actor: review
use_evidence:
escalated:
---

**Issue:** The user wrote "Change art style to intractive". The word is not a known art style. The agent picked one meaning (a mobile-game UI look), built and rendered a full reel, and the user answered "Very bad". A multiple-choice question after the fact showed they meant a 3D/realistic look and also disliked the clutter and the jokes. A whole render cycle was spent on a guess.

**Suggested improvement:** In reel-art-styles, first step: when the named style is not in the style list (or is misspelled or vague), ask one question with 3-4 concrete visual options (each with a one-line description) before building. Only proceed without asking when the word maps to exactly one listed style.

**Principle:** A style word that does not match a known style is a question, not a brief; one quick multiple-choice question costs less than one wrong render.
