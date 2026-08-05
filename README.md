# AI Executive CookBook

This is the source repo for [the AI Executive CookBook](https://why57.com/ai-execution-cookbook.html), a set of AI skills I actually use for real work.

I run 57, a custom software company in Rohnert Park. Every skill here started as something I built for my own business or a client's, then got cleaned up enough to hand to someone else.

## Where to start

If you just want to try a skill, go straight to [why57.com/ai-execution-cookbook.html](https://why57.com/ai-execution-cookbook.html). Pick a skill marked "Available now." Copy the install instructions right off the page and paste them into your AI. You don't need this repo, git, or any setup for that.

This repo is for people who want the source directly: fork it, read the full method, or watch it change over time. The portable Skill files here are canonical; the website explains and links to the tested release.

## Naming convention

Every skill here is named `executive-cookbook-<name>`, so it won't collide with a plain "voice-kit" or "proof-library" you might already have from somewhere else. Only skills that are actually part of this CookBook belong in this repo.

## Status

| Skill | Version | Status | Folder |
|---|---|---|---|
| Relationship Map | 1.0.0 | Available now | [`skills/executive-cookbook-relationship-map`](skills/executive-cookbook-relationship-map) |
| Voice Kit | 2.1.0 | Available now | [`skills/executive-cookbook-voice-kit`](skills/executive-cookbook-voice-kit) |

This table should always match the website. If a skill says "Available now" on why57.com, it's ready here too. If it's not ready on the site, the code might exist in this repo, but treat it as unfinished until the site says otherwise.

The version number and one-line summary for each skill also live in [`version.json`](version.json) at the repo root, machine-readable, so the website (or anything else) can display "current version" and "what changed" without anyone copying text by hand. See `SYNC.md` for how that's meant to be consumed.

## How to install a skill yourself

1. Fork or clone this repo.
2. Copy the folder for the skill you want, `skills/executive-cookbook-voice-kit`, into wherever your AI environment loads skills from.
3. Point it at your own data. Voice Kit can work from one sample in the current conversation. For repeat work, it asks before creating or updating a private Corpus file in your own project folder. Your samples never go inside the shared skill folder.
4. Run it. Read the skill's own review gates first, every skill here stops and asks before it sends, publishes, or spends anything on your behalf.

## Where this works

Every skill here is one plain `SKILL.md` file, no extra dependencies. That format works in Claude and Claude Code, OpenAI Codex, Gemini CLI, Google Antigravity, and GitHub Copilot. The [platform compatibility section](https://why57.com/ai-execution-cookbook.html#platforms) on the site links the exact docs for each one.

## What never goes in this repo

- A skill loaded with someone's private data, samples, or corrections. That stays in the owner's own project folder, not in a skill file.
- Credentials, API keys, `.env` files.
- Anything specific to one client or company.

## Contributing back

This repo tracks my own working skills right now. If you fork it, improve one, and want to send the change back, open a pull request against the specific `skills/<name>/SKILL.md` you touched. Keep it mechanism-only: no personal data, no hardcoded org names, no credentials.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for what changed and when.
