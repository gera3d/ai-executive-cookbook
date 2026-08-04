# Sync workflow

How a skill moves from "I improved it on this computer" to "it's live on why57.com."

```
local skills (this computer, or any computer)
        │  improve the SKILL.md mechanism
        │  (calibrating your own data stops here, see Step 1)
        ▼
this repo (GitHub): canonical, forkable source
        │  release link changes after a tested source commit
        ▼
why57.com/ai-execution-cookbook.html: public recipe + install path
```

## Step 1: improve locally, and know which kind of change you're making

Two different things can happen while you're using a skill day to day, and only one of them syncs here:

- **Calibrating your own voice, data, or preferences** (Calibration Mode, correcting a draft, growing your profile file) improves *your instance* of the skill. It writes to your own file, like `gera-voice-corpus.md`, and stops there. It never touches the skill's `SKILL.md` and never syncs to this repo, that data is yours, not the CookBook's.
- **Improving the skill itself** means editing the mechanism in `SKILL.md`: a clearer instruction, a new section, a fixed bug, a step that would help anyone who forks this repo, not just you. This is the only kind of change that belongs in this repo.

Before syncing anything, check which one actually happened. If the only thing that changed is your own profile file, there's nothing to push.

## Step 2: push to this repo, with a changelog entry

Each time a skill changes enough to be worth syncing:

1. Copy the updated `SKILL.md` (and any supporting files) into `skills/executive-cookbook-<name>/` in this repo. If it's a new skill joining the CookBook, rename it to the `executive-cookbook-` prefix as part of the sync, not before.
2. Add a dated entry to `CHANGELOG.md`: what changed, why, and whether it's a fix, a new capability, or a full rewrite.
3. Commit with a message that matches the changelog entry and push this repository.
4. Update the WHY57 recipe page to use this repository's raw `SKILL.md` URL. Do not independently edit a second public source copy there.

A reasonable commit message shape: `executive-cookbook-voice-kit: generalize Calibration Mode, split owner data out of the skill file`.

## Step 3: update the website's status, only when a skill actually clears the release bar

The website's "Available now / Coming next / In development" status should only change when the skill has: a working method, a human-readable breakdown page, and an install path someone else can actually follow. Don't flip a skill to "Available now" on the site just because it synced to the repo, syncing to the repo and being ready for the public are two different bars. Keep the `Status` table in `README.md` matching the website; when they'd drift, fix the website's status (or hold the repo status at "in development" until the website side is ready), not the reverse.

## What never goes in this repo

- Any file with a real person's name, samples, or corrections in it (that's what `<owner>-voice-corpus.md`-style profile files are for, kept in a private project folder).
- Credentials, API keys, tokens, `.env` files.
- Client-specific or org-specific skills (e.g. an outreach skill hardcoded to one company's buyer list). Those stay private, forked privately if needed.
- A skill that isn't actually part of the CookBook. Keep this repo scoped to `executive-cookbook-*` skills only, not everything on the local machine.

## Repository connection

The canonical repository is [gera3d/ai-executive-cookbook](https://github.com/gera3d/ai-executive-cookbook), with `origin/master` tracking the published source. The public Voice Kit install path is:

```text
https://raw.githubusercontent.com/gera3d/ai-executive-cookbook/master/skills/executive-cookbook-voice-kit/SKILL.md
```

Use this repository for portable Skill changes. Use the WHY57 repository for the recipe, signup, and website presentation.
