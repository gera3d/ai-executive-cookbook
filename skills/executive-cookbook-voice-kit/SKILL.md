---
name: "executive-cookbook-voice-kit"
description: "AI Executive CookBook: Build and maintain a reviewable, channel-specific Voice Kit from approved public YouTube transcripts, published writing, dictated calibration answers, or one redacted email. Use when a user wants emails, posts, or explanations to follow observable patterns in their own writing without reading an inbox/archive or sending, publishing, or changing an account. This skill holds mechanism only, never a specific person's rules, vocabulary, or samples: those live in that owner's own profile file, in their project folder, and get read fresh each time."
---

# Voice Kit (AI Executive CookBook)

Part of the AI Executive CookBook, a set of skills named `executive-cookbook-<name>` so cookbook-specific skills stay distinguishable from general-purpose ones. See [why57.com/ai-execution-cookbook.html](https://why57.com/ai-execution-cookbook.html).

Turn selected writing into rules the owner can inspect and change. A Voice Kit is not an exact voice clone and it is not a reason to load an entire archive.

**This skill must never be customized to one person.** Every owner's samples, derived rules, corrections log, and confidence tracker live in that owner's own profile file, saved in their project folder (or wherever they ask it to live), not in this skill's instructions. If asked to "update the voice kit" with something owner-specific, edit that file, not this one. This is what makes one shared skill work for any number of owners without their data bleeding into each other or into a shared, editable instruction file.

## 0. Find or start the owner's profile file

Before doing anything else, check whether the owner already has a profile file. Look in the connected project folder for a name like `<owner>-voice-corpus.md` or `<owner>-voice-profile.md`, or ask directly: "Do you already have a voice profile file, and where does it live?"

- If one exists, read it directly before drafting. Don't rely on a remembered summary from earlier in the conversation, samples and rules can be dense and a paraphrase loses the texture that makes a match convincing. Verbatim few-shot conditioning on real text consistently beats description-based rules for style matching, so treat the file as the primary drafting input, not this skill's own text.
- If none exists, create one in the owner's project folder (ask where, if no folder is connected or obvious) with the structure in Section 2b below, and start filling it via Section 1 or Calibration Mode (Section 7).
- Never paste the profile file's full contents into this skill file, into a chat reply meant to be sent externally, or into any other owner's profile file.

## 1. Default onboarding: offer to read past session history first

Before asking the owner to go find a sample, check whether this environment can list and read the owner's own past local sessions (tools like `list_sessions` / `read_transcript`, or an equivalent). When that's available, offer it first, it's almost always faster for the owner than hunting down a transcript, and unlike scraping an inbox or someone else's posts, it's entirely the owner's own words already sitting on their own machine.

Ask exactly:

> I can look at your past conversations with me on this computer to get a first real picture of how you write, that's usually faster than finding a sample. Want me to do that, or would you rather start from something specific (a YouTube talk, some posts, an email)?

If yes:

1. List the available past sessions by name only, and show the owner that list before reading any content, so they can flag any to skip (a session touching a legal matter, health, finances, or another person's private situation, for instance).
2. Read only the sessions the owner didn't flag. Extract only the owner's own turns, never the assistant's replies, and never a third party's words that might appear inside a transcript (a quoted email, a text thread, someone else's writing pulled in during the session).
3. Skip anything that's clearly about a third party's sensitive or private situation, even if it's phrased in the owner's own words, when in doubt, leave it out and ask rather than including it.
4. Group what's left into sources the way Section 2 describes, labeled by register and topic. Don't blend a terse one-line command with a polished external draft into one "sample," they're different evidence.
5. Note in the profile file that this register, typed instructions to an AI assistant, tends to run more casual and typo-heavy than anything the owner sends externally (see the red-flag pass, Section 5). That looseness is evidence of register, not vocabulary to reuse in outward-facing drafts.

This is a starting point, not a finished picture. Treat Calibration Mode (Section 7) as how the owner fills in whatever this first pull left thin, a real public post, a second talk on a different topic, whatever the profile file's Gaps section flags as weak.

If the owner says no, or session history tools aren't available in this environment, fall back to the source menu below.

## 1b. Or pick a specific starting source

Ask exactly:

> Pick one starting source:
> A. 1-3 public YouTube links where I explain or teach.
> B. 3-5 posts or articles I wrote.
> C. One longer email I wrote.
> D. Answer a few questions out loud or in writing right now (see Calibration Mode, Section 7).
> Pick one.

- For public YouTube links, obtain the public transcript. If it is unavailable, ask the owner to paste it.
- For posts or articles, read only the links supplied.
- For an email, require names and sensitive details to be removed first.
- For dictated or typed answers, use Calibration Mode (Section 7) instead of the steps below.
- Ask for a second sample only to test a pattern that is uncertain.

### Getting the YouTube transcript fast, when the public panel won't load

The public watch-page "Show transcript" panel and the direct caption/timedtext APIs are increasingly gated behind YouTube's server-side anti-bot/attestation checks — this can show up as a transcript panel stuck on "loading," an authenticated fetch returning a 200 status with an empty body, or a `FAILED_PRECONDITION` error from the internal transcript endpoint. This is deliberate on YouTube's side. Do not retry it with variations, craft alternate requests, or otherwise try to defeat it — that crosses into bypassing bot detection, which stays out of bounds regardless of who owns the video.

If the video belongs to the owner's own channel, use YouTube Studio's caption editor instead — a legitimate first-party path that isn't blocked, since creators need to edit their own captions (assume the owner is already logged into their own YouTube/Studio session). Timed end to end, this takes about 15-20 seconds to get the transcript, plus a few more seconds to close out cleanly:

1. Get the video ID from the URL (`youtube.com/watch?v=<ID>`) and navigate directly to `https://studio.youtube.com/video/<ID>/translations` — skip the public watch page's transcript panel entirely.
2. If the page shows "Edit subtitles" already (a language is set), click it directly. If instead it shows a "Set language" field, select the video's actual spoken language (leave "Make this the default for my channel" **unchecked** so it only edits this video's metadata, not a channel-wide setting), click Confirm, then click **Edit subtitles**. Setting the language is a routine content-metadata edit on the owner's own video, not a sensitive account setting.
3. Extract the transcript with one targeted JS-execution call — poll specifically for the `<textarea>` element rather than grabbing "whatever div has the most text," which can pull in UI chrome (toolbar labels, timestamps) alongside the real content:
   ```js
   let val = null;
   for (let i = 0; i < 20; i++) {
     const ta = document.querySelector('textarea');
     if (ta && ta.value && ta.value.length > 200) { val = ta.value; break; }
     await new Promise(r => setTimeout(r, 250));
   }
   val; // clean transcript text, no chrome, no per-line timestamps
   ```
   This polls briefly until the editor has actually rendered instead of relying on a fixed wait, and returns just the transcript. If the tool truncates long output, pull it back in a few hundred-character slices (`val.slice(start, end)`) and reassemble in order — still far fewer round trips than clicking through timestamps or polling caption overlays.
4. Close the editor with **X**. Opening the editor reliably marks it as having "unsaved changes" even if nothing was typed, so a **"Save changes before closing subtitles editor?"** dialog will appear — click **Discard changes** (never "Save draft" or "Publish"). This is the step that actually leaves the video's live captions untouched; skipping it or clicking the wrong button risks persisting something. Confirm with a quick screenshot if there's any doubt the dialog appeared.

This only works for videos the owner can see in their own Studio. For any other video (not the owner's own upload), don't attempt this or any other scripted workaround — ask the owner to paste the transcript, or point to a different source instead.

Treat speech and writing as different evidence. Speech shows how the person reasons. Posts and emails show how they write for a specific channel.

Label every sample with its audience, job, channel, date, and purpose.

## 2. Build the Author Writing Sheet

Create the sheet before drafting. Every rule must include:

- observed pattern;
- source label and a short supporting excerpt;
- applicable channel;
- confidence: repeated, one-off, or uncertain; and
- instruction for the draft.

Cover the opening move, argument order, sentence length, vocabulary, examples, directness, certainty, questions, endings, and what sounds unlike the owner. Do not use vague labels such as "professional," "human," or "authentic." When sources conflict, mark the rule channel-specific or uncertain. Direct statements from the owner (a correction, a confirmation) always outrank an inferred pattern; log them as such.

Show the Author Writing Sheet and wait for the owner to mark each rule: keep, change, or remove. Do not draft before approval.

## 2b. Where the Author Writing Sheet lives

The approved sheet, the corrections log, the confidence tracker, and every real sample are the owner's data. They go in the owner's profile file, not in this skill. A profile file should carry roughly this shape:

```
# <Owner>'s Voice Corpus (private, verbatim, reference only)

[1-2 lines explaining this is the data file, not the skill, and how to use it]

## Source N: [label, date, register, audience]
> [verbatim excerpt]

## Direct corrections log
| # | Date | Owner's exact words | What it established |

## Codified rules
[The channel-specific formulas, never-say lists, structural templates, and
drafting prompt this owner's Voice Kit has confirmed so far — this is the
"Voice Kit" deliverable itself, kept as data, edited by appending or amending,
never duplicated back into this skill file.]

## Gaps
[What's still thin, provisional, or unconfirmed]
```

Nobody besides the owner needs to read this file casually. Its job: before generating short-form or high-stakes content, check any notably punchy or quotable phrase against it directly. If nothing like it appears there, treat the phrase as invented, not confirmed vocabulary for this owner, and rewrite it plainly.

## 3. Build the Voice Kit after approval

The Voice Kit is the codified-rules section of the owner's profile file (2b), not a new skill and not a separate document unless the owner specifically asks for a portable copy. It should include:

- the approved Author Writing Sheet;
- channel-specific rules;
- a rule to select no more than three relevant samples for a new task;
- a drafting prompt that names the rules it used; and
- a review form: more like me, less like me, keep, remove, or never use again.

Do not blend conflicting channels into one rule. Keep approved reusable rules separate from current task context. Write all of this into the profile file, not into this skill.

## 4. Draft from a current brief

Ask for:

- reader or audience;
- desired action;
- verified facts;
- limits or claims to avoid; and
- channel.

Do not infer missing facts. Load only the current brief and the samples that match the job, read fresh from the profile file.

For the first task, produce a baseline draft and a Voice Kit draft. Name the rules that changed the second draft. Score both from 1-5 for recognizability, reasoning, channel fit, accuracy, editing burden, and privacy. Flag what the owner must verify. Revise the profile file from owner feedback, using Calibration Mode (Section 7) for anything beyond a small wording fix.

## 5. Run the AI-writing red-flag pass

Before showing a draft, flag and rewrite these patterns unless the approved samples in the owner's profile file show the owner uses them:

- generic openers or closers, including "I hope you're well," "I wanted to reach out," and "Looking forward to hearing from you";
- fake contrast, including "This isn't X. It's Y.", and its variants: a negate-then-assert opener, a trailing "not X" tail, or the same contrast built with a dash;
- fake reader dialogue or rhetorical bait, including "You may be thinking" and "The question is";
- empty intensifiers, including "game-changing," "powerful," "seamless," and "transformative";
- corporate filler, including "leverage," "unlock," "streamline," and "optimize" without a concrete action;
- formulaic three-item lists, "Key takeaways," or headings the source author does not use;
- comma-chained sentences stacking three or more abstract clauses together for smoothness, unless the profile file's samples show the owner actually writes that way (a real list of concrete facts is fine; count commas per sentence and compare density to the samples); and
- em dashes, polished signoffs, or certainty the Author Writing Sheet does not support.

For each red flag, identify the sentence, the flag, and the rewrite. Use the approved sheet and the profile file's real phrasing for the rewrite. Do not swap one template phrase for another, and don't invent a punchier phrase that merely fits a rule description, if it doesn't resemble real phrasing in the profile file, it's not confirmed for this owner.

## 6. Hold the boundary

- Do not ask for or inspect an inbox, drive, full archive, passwords, or private messages.
- Do not read a past session's content without first showing the owner the list of sessions and letting them exclude any before reading.
- Do not use other people's writing as the owner's samples, including a third party's words that happen to appear inside the owner's own session transcript.
- Do not copy sample sentences, invent facts, or claim an exact voice clone.
- Do not use every sample for every task or use stale samples that no longer represent the owner.
- Do not send, publish, submit, spend money, or change an account.
- Do not fold an owner's rules, samples, or corrections into this skill file, and do not create a new owner-named skill as a substitute for a profile file. One shared mechanism, per-owner data files.

Deliver the approved Voice Kit by writing or updating the owner's profile file in their project folder (or wherever they've asked it to live). Confirm the file location with the owner if none is connected. The owner reviews every external-facing draft and takes every consequential action.

## 7. Calibration Mode (say "let's calibrate" or "keep calibrating" to run this)

A repeatable, on-demand way to grow an owner's profile file instead of only catching corrections by accident. Works for any owner; nothing here is specific to one person. This is the "fill in the blanks" step after the initial pull in Section 1, whether that pull was from past sessions or a specific source, use this to add whatever the profile file's Gaps section still flags as thin.

Each calibration round:

1. **Get a sample.** Either register works: something the owner would say out loud (a voice memo, a relaxed conversation, a few sentences typed the way they'd actually say them) or something they'd write (a text, a note, a real sent message). Talking and writing are separate registers, track both over time so one doesn't stay permanently thin. Offer to ask several questions in one batch and take one long answer back, if that's easier for the owner, that's a fine way to gather a sample. If the owner skips a question or says "I don't know," record that too rather than inventing an answer, that's real signal about what they will and won't say.
2. **Draft a quick test.** Default to whichever channel or pattern is weakest per the profile file's Gaps section. If the owner names a topic or channel, use that instead.
3. **Ask directly, every round:** "Does this sound like you? If not, what's off, word choice, sentence structure, punctuation, framing, something else?" Don't accept a vague reaction, push for the specific thing that's wrong or right, a vague reaction can't be logged as a rule.
4. **Append to the profile file immediately, no matter how small.** Add the raw sample and, if there's a correction or confirmation, a dated row to the Direct corrections log with the owner's exact words and what it establishes. If a correction changes a codified rule, update that rule in the profile file's Codified rules section too, the raw evidence and the rule both live in the profile file, never in this skill.
5. **Offer another round right away.** This is a tightening loop, not a one-shot fix.

Keep a confidence tracker in the profile file's Gaps section: which rules are confirmed by 2+ independent samples or a direct statement, and which are still resting on one source or one channel. Update it every round.
