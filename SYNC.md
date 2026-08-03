# Sync workflow

How a skill moves from "I improved it on this computer" to "it's live on why57.com."

```
local skills (this computer, or any computer)
        │  improve, calibrate, test
        ▼
this repo (GitHub) ── source of truth, forkable
        │  status changes here first
        ▼
why57.com/ai-execution-cookbook.html ── the public breakdown + install path
```

## Step 1: improve locally

Work on a skill wherever it lives day to day. Keep any owner-specific data (a voice corpus, a client list) out of the skill file itself, per the mechanism-only rule in the README.

## Step 2: push to this repo, with a changelog entry

Each time a skill changes enough to be worth syncing:

1. Copy the updated `SKILL.md` (and any supporting files) into `skills/executive-cookbook-<name>/` in this repo. If it's a new skill joining the CookBook, rename it to the `executive-cookbook-` prefix as part of the sync, not before.
2. Add a dated entry to `CHANGELOG.md`: what changed, why, and whether it's a fix, a new capability, or a full rewrite.
3. Commit with a message that matches the changelog entry.
4. Push.

A reasonable commit message shape: `executive-cookbook-voice-kit: generalize Calibration Mode, split owner data out of the skill file`.

## Step 3: update the website's status, only when a skill actually clears the release bar

The website's "Available now / Coming next / In development" status should only change when the skill has: a working method, a human-readable breakdown page, and an install path someone else can actually follow. Don't flip a skill to "Available now" on the site just because it synced to the repo, syncing to the repo and being ready for the public are two different bars. Keep the `Status` table in `README.md` matching the website; when they'd drift, fix the website's status (or hold the repo status at "in development" until the website side is ready), not the reverse.

## What never goes in this repo

- Any file with a real person's name, samples, or corrections in it (that's what `<owner>-voice-corpus.md`-style profile files are for, kept in a private project folder).
- Credentials, API keys, tokens, `.env` files.
- Client-specific or org-specific skills (e.g. an outreach skill hardcoded to one company's buyer list). Those stay private, forked privately if needed.
- A skill that isn't actually part of the CookBook. Keep this repo scoped to `executive-cookbook-*` skills only, not everything on the local machine.

## Setting this up the first time

This repo doesn't have a GitHub remote yet. To create one:

```bash
cd ai-executive-cookbook
git init
git add .
git commit -m "Initial sync: executive-cookbook-voice-kit"
gh repo create ai-executive-cookbook --public --source=. --remote=origin --push
```

(`gh repo create` needs the GitHub CLI authenticated: `gh auth login`, once, on whichever computer does the first push. After that, `git push` from any computer with commit access works the same way.)

If you'd rather not use the `gh` CLI: create an empty repo on github.com first, then

```bash
git remote add origin https://github.com/<your-username>/ai-executive-cookbook.git
git branch -M main
git push -u origin main
```
