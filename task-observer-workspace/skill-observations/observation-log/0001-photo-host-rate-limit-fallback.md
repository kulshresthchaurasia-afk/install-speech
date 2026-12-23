---
id: 1
title: "Real-photo sourcing has no fallback when the image host blocks or rate-limits the agent"
status: open
type: open-source
skill: []
proposes_skill: [real-photo-explainer]
target_file: []
siblings_checked: "none — no skill family registry exists yet; code-cartoon and narrated-cartoon-shorts draw in code or via AI prompts and never fetch photos"
area: "asset sourcing step of a photo-based explainer reel"
date: 2026-12-08
session_context: "carrier arrested-landing explainer rebuilt from public-domain US Navy photos on Wikimedia Commons"
parked_until:
resolved:
resolution:
reference:
commands_verified: "run — curl to upload.wikimedia.org returned HTTP 429 with retry-after 600, repeated for about 2 hours"
next_actor: review
use_evidence:
escalated:
---

**Issue:** The user asked for real Navy photos from Wikimedia. The search API worked, but every image download from the cloud session's shared egress got HTTP 429 (retry-after 10, then 600). A background retry loop ran for 2 hours with no file and was killed at the time limit. The user-side fallback (a list of links to download in a browser) was offered only after about an hour of retries.

**Suggested improvement:** A photo-sourcing workflow (a new skill, or a section in the reel skills) should: probe one download before planning around a host; on a 429 with retry-after of 60 s or more, stop retrying at once and give the user the fallbacks together (a link list to download and upload, or AI-image prompts); and save candidate metadata (title, licence, URL) so nothing has to be searched again.

**Principle:** When an external host throttles the agent's egress, a long retry rarely beats handing the user a ready-made manual path: probe early, bound the retry, and surface the fallback in the same turn as the first hard block.
