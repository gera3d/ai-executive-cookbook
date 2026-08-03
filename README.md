# AI Executive CookBook

Source repo for the skills behind [The AI Executive CookBook](https://why57.com/ai-execution-cookbook.html) — a growing set of methods for getting useful work done with an AI you direct, one `SKILL.md` at a time.

This repo is the source. The website is the human-readable breakdown, install path, and release list. Fork this repo to run any of these skills yourself; watch the website for which ones are actually ready to use.

## Naming convention

Every skill in this repo is named `executive-cookbook-<name>` (e.g. `executive-cookbook-voice-kit`), so a cookbook skill stays distinguishable from an unrelated skill someone might already have installed under a shorter name. Only skills specific to this CookBook belong here.

## The release rule

A skill earns a place in this repo only once you can understand the job, inspect how it turns a source into an output, see the research behind the method, and judge the result.

Every skill in this repo follows the same shape:

- **Mechanism only.** No skill in this repo should contain any one person's private data, rules, or samples. If a skill needs owner-specific customization (a voice profile, a client list, calibration history), that data lives outside the repo, in the owner's own project folder, and gets read fresh each run. `skills/executive-cookbook-voice-kit/SKILL.md` is the reference example of this split.
- **Review gates, not autonomy.** These skills organize material, find patterns, and draft. They don't send, publish, spend, or change account state without the owner's say-so.
- **`SKILL.md` format**, compatible with Claude, Claude Code, OpenAI Codex, Gemini CLI, Google Antigravity, and GitHub Copilot. See the [platform compatibility note](https://why57.com/ai-execution-cookbook.html#where-to-use-them) on the website for how each one loads a skill folder.

## Status

| Skill | Status | Folder |
|---|---|---|
| Voice Kit | Available now | [`skills/executive-cookbook-voice-kit`](skills/executive-cookbook-voice-kit) |

Status here should always match the website. If they drift, the website is what gets corrected, not the other way around, this repo is upstream of it.

More skills (Proof Library, Secure Setup, and the ones "in development" on the site) will be added here, renamed to the `executive-cookbook-` prefix, as they're ready to publish as part of the CookBook rather than kept as general-purpose skills.

## Using a skill

1. Fork or clone this repo.
2. Copy the folder for the skill you want, e.g. `skills/executive-cookbook-voice-kit`, into wherever your AI environment loads skills from.
3. Point it at your own data. Skills that need owner-specific input (samples, corrections, a relationship list) will tell you where to put that file, usually in your own project folder, never inside the skill folder itself.
4. Run it. Every skill's `SKILL.md` includes its own review gates and boundaries, read those before giving it real work.

## Contributing back

This repo currently tracks one person's working skills. If you fork it, improve a skill, and want to propose the change upstream, open a pull request against the specific `skills/<name>/SKILL.md` you changed. Keep it mechanism-only, no personal data, no hardcoded org names or credentials.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for what changed and when.
