# Changelog

All notable changes to the skills in this repo. One entry per sync from the local working copy.

Format: date, which skill(s), what changed, why.

## 2026-08-04 (3)

**`executive-cookbook-relationship-map` v1.0.0: added the first canonical release.** This Skill turns a deliberately small set of relationship threads, one named Follow Up label, or a short relationship list into an evidence-backed review map.

It starts by recommending the scan that fits the job: a deliberate Follow Up label capped at 25 threads by default, a 10-12-thread project reconnect set when there is a concrete update, or a smaller named-account set when the goal is an introduction. It ranks only evidence-supported candidates and stops at owner review before any draft.

**`executive-cookbook-voice-kit` v2.1.0: restored proactive default onboarding.** Found by testing a fresh install on a second computer: pointing an AI at the raw SKILL.md and asking it to install and read the file produced a summary of what the skill would do, not an actual onboarding start. The v2.0.0 "Starting a new Voice Kit" section had flattened the three intake paths into a neutral three-way question the skill only asked once someone requested a draft, losing the "just start automatically" behavior from an earlier version.

Fixed: "Starting a new Voice Kit" now runs once per environment, before any draft is requested, and defaults to offering past-conversation history first (the path that needs nothing from the owner but a yes) instead of posing an open-ended menu. The sample-and-named-page paths are still there as explicit alternatives. Calibration Mode is now framed as the explicit next step right after the first draft, closing the loop the user asked for: onboard from history first, then offer to add more sources.

## 2026-08-04

**`executive-cookbook-voice-kit` v2.0.0: reconciled two versions that had diverged, then optimized.** Two different sessions ended up editing this repo the same evening, one on this computer (staging), one that pushed straight to GitHub. Rather than pick a winner, merged the good parts of both and cut what neither actually needed:

Kept:
- Calibration Mode, unchanged in spirit: ask for a sample, draft a test against the weakest spot, ask directly if it landed, log the correction, offer another round.
- The owner's-own-Corpus separation: this file is mechanism only, samples and corrections live in the owner's own file, never here.
- The "just go look" option (read a page the owner names as their own, if a connected browser is already available) and the "starting source, not training data" framing for past-conversation intake, both real improvements from the GitHub-side edit.
- The draft-first philosophy: one sample is enough, don't run an intake interview, draft immediately.

Cut:
- The YouTube Studio transcript-recovery walkthrough (the JS polling snippet, the "Discard changes" dialog steps). Real, tested procedure, but overkill for what this skill needs to say, an AI running this skill can figure out a stuck transcript panel without a scripted playbook baked into every install.
- The itemized privacy/session-history steps (show the list first, exclude flagged sessions, redact third-party names, never open an inbox). Replaced with one line: what's appropriate to read or repeat is a judgment call for the harness this skill runs in, not something this file needs to re-litigate. The harness-level protections (consent flows, tool permissions) were already doing this work; spelling it out again here just added length without adding safety.
- The formal Author Writing Sheet approval step and the baseline-vs-Kit scoring exercise. Useful once, as a one-time evaluation; not something every draft needs to reenact.

**Versioning established.** Added `version.json` at the repo root and a `version` field in each skill's frontmatter. This is what a site or any other consumer should read to show "current version" and "what changed," instead of copying skill text by hand. See the Publishing section in `SYNC.md`.

## 2026-08-03

**`executive-cookbook-voice-kit`: restored an owner-approved past-conversation intake.** The first Voice Kit run now offers selected prior conversations when the environment actually exposes session history. It shows the owner the titles first, reads only messages the owner wrote from the conversations they select, and treats them as a private source—not model training. This restores the useful onboarding path without opening an inbox, archive, or unselected private material.

## 2026-08-03

**`executive-cookbook-voice-kit`: released the current fast-first-draft method as the canonical source.** Replaced the older profile-first workflow with the version currently explained on the CookBook site: one real sample plus the current job produces a draft and visible pattern notes before any setup work.

- Kept the mechanism portable: the shared Skill never contains an owner's samples or corrections.
- Made persistence explicit: the Skill offers a private Corpus for repeat work and writes to it only after owner approval.
- Kept the public-page intake path narrow: pasted or linked samples, or a named public owner page when a connected browser is already available.
- Removed the old mandatory Author Writing Sheet, full profile setup, session-history intake, and automatic profile-file writes from the canonical source.
- Established this repository as the one-way source for the website's public Voice Kit install link.

## 2026-08-03

**Repo created, scoped to one skill for now.** Started with just `executive-cookbook-voice-kit`, kept the repo narrow rather than syncing every skill on the local machine. More cookbook skills join here, renamed to the `executive-cookbook-` prefix, when they're specifically meant to be part of this CookBook.

- Added: `executive-cookbook-voice-kit`

**`executive-cookbook-voice-kit` reconciled from a personal fork back into a generic skill, then renamed.** Previously there were two versions: a generic `voice-kit` and a personal `my-voice-kit` that had accumulated one person's actual rules (em-dash ban, short-form formula, never-say list) directly inside the skill file. That blocked reuse, nobody else could install `my-voice-kit` without inheriting someone else's voice rules.

Fixed by:
- Merging `my-voice-kit`'s generally-useful mechanism (Calibration Mode: a repeatable Q&A loop for growing a voice profile) into the generic `voice-kit`, generalized so it names no one.
- Moving every owner-specific rule, sample, and correction out of the skill and into a profile-file convention (`<owner>-voice-corpus.md`), documented in the skill's Section 2b.
- Retiring `my-voice-kit` and its earlier duplicate `my-writing-style` to stubs that point to the shared skill.
- Renaming `voice-kit` to `executive-cookbook-voice-kit` to adopt the CookBook naming convention (see README). `voice-kit` is now itself a redirect stub.

This is the pattern every skill in this repo should follow: mechanism here, personal data in the owner's own project folder, never mixed.

**README rewritten so it actually explains itself.** Added a direct opener stating what the repo is, a "Where to start" section pointing to the website for anyone who just wants to install a skill without touching git, and a "Where this works" section naming every supported platform (Claude/Claude Code, Codex, Gemini CLI, Antigravity, Copilot). Cleaned up a couple of decorative em dashes in SYNC.md's diagram along the way.

**`executive-cookbook-voice-kit`: default onboarding now offers to read past session history first.** New Section 1 ("Default onboarding") checks whether the environment can list/read the owner's own past local sessions and, if so, offers that as the fastest starting point instead of asking the owner to go find a sample elsewhere. The old source menu (YouTube link, posts, email, dictated Q&A) still exists as Section 1b, used when the owner declines or the tooling isn't available.

Safeguards added alongside it, in Section 6 (Hold the boundary):
- Show the owner the list of past session names before reading any content, so they can exclude any (a session touching a legal matter, health, finances, or another person's private situation).
- Extract only the owner's own turns, never the assistant's, never a third party's words that happen to appear inside a transcript.
- Flag that this register (typed instructions to an AI) tends to run more casual and typo-heavy than external writing, so it doesn't get mistaken for outward-facing vocabulary.

Calibration Mode's role is now explicit: it's the "fill in the blanks" step that runs after this initial pull, not a separate starting point.
