---
name: executive-cookbook-voice-kit
description: "Draft writing that sounds like the owner from real writing or speech they share, link, authorize from a named public page, or select from past conversations when session history is available. Use when an owner wants an email, post, or explanation to start from their actual words, with visible pattern notes and owner feedback. On first use, offer a guarded choice between selected past messages, a current sample, or drafting now; never read a full inbox or archive, send, publish, or change an account."
---

# Voice Kit

Part of the [AI Executive CookBook](https://why57.com/ai-execution-cookbook.html). This is shared logic for a repeatable writing job. It never contains one person's private samples or corrections.

Make the model write like a specific person, not like generic AI. Give it real samples of that person's actual writing or speech, and check anything punchy or quotable against those real words before using it, so nothing gets invented that merely sounds plausible.

**The one idea that matters:** abstract rules such as “be direct” produce AI-sounding output because the model invents phrasing that satisfies the rule. Keep the real sample text on hand and check any notably punchy line against it. Everything below applies that one mechanism.

## Start a new Voice Kit with the source the owner prefers

Before the first personal draft, when this environment can list and read the owner’s past conversations, offer this exact choice unless the owner has said to draft immediately:

> I can start from one sample you give me, or build a better baseline from selected past conversations. I’ll show you the conversation list first, read only messages you wrote from the ones you choose, and keep the source private. Which do you want?

If the owner chooses past conversations:

1. List only the available conversation titles and dates. Do not read content until the owner selects the conversations to use.
2. Read only the owner’s own messages from the selected conversations. Ignore assistant replies, pasted third-party writing, and material about someone else’s sensitive situation. If a conversation is ambiguous, leave it out.
3. Treat those messages as a starting source, not model training: identify a few observable patterns and state what register they represent. The owner can correct or remove any pattern.
4. Draft the current job, then offer an owner-approved private Corpus for the selected source and later corrections.

If session history is unavailable, say so plainly. Do not imply that it was searched. Offer the current-sample path instead.

## Draft first from one real sample

1. **Take what the owner gives you immediately.** After the first-use source choice, one sample is enough to start: a link, a doc, a pasted email, a transcript, or a paragraph. Do not ask for more sources before drafting. If more would sharpen the result, mention that once after the first draft.
2. **Draft from the current request.** Most requests already state the audience, channel, and topic. Do not run a separate intake interview. Ask one direct question only when a fact needed for the draft is genuinely missing.
3. **Show pattern notes beside the draft.** Pull out a few real, observable patterns from the sample: a verbal tic, intensifier, or structural move. Make them visible so the owner can correct what is off.
4. **State confidence in one line.** If the call rests on one sample, say so plainly and treat word-choice judgments as provisional.

## Use a shared sample or a named public page

- **The owner pastes or links the sample.** Read the supplied YouTube URL, blog post, pasted email, transcript, or document directly.
- **The owner says “just go look.”** If a connected browser is already available, visit only a public page the owner names as their own, such as their blog, YouTube channel, or LinkedIn posts. Do not wander to unrelated pages, follow outbound links, or sign into anything new.
- **Keep private areas out of scope.** Never open an inbox, DMs, drafts, or account settings while looking for a voice sample.

## Pull patterns from the source, then check the draft

State patterns as something countable and real: a repeated phrase, sentence-length habit, opening move, real intensifier, or structural move. Give a short source example for each. When there is no evidence, say so instead of using vague labels such as “professional” or “authentic.”

Before showing a draft, scan for anything notably punchy, clever, or quotable. If it does not resemble real phrasing in the sample, cut it and use the plain version. Also cut unless the owner’s source actually supports them:

- generic openers or closers;
- fake contrasts;
- empty intensifiers;
- corporate filler;
- em dashes; and
- formulaic three-item lists.

## Use a different shape for short-form writing

- Keep each block or slide to two short sentences and one idea.
- When the owner’s own product or work is part of the story, use a real detail, the evidence, what was learned, what now works, then a confident low-pressure ask.
- Match an accompanying carousel or visual to the caption’s beats in the same order.

## Keep private context in an owner-approved Corpus

This Skill is the logic: how to pull patterns, draft, and check a draft. It is not the data. Real samples and any dated log of direct corrections belong in a separate private file the owner controls, for example `voice-corpus.md` in their own project folder.

- Do not put large samples or a corrections log in this `SKILL.md`.
- If no Corpus exists, offer to create one after delivering the first draft. Explain what it stores. Create it only when the owner approves that write. If they decline, use the current conversation without implying persistence.
- Before a short-form or high-stakes draft, read the approved Corpus directly. Without one, use only the sample supplied for this run and say that the voice call is provisional.
- Offer to append each correction or confirmation, dated and in the owner’s own words, to the Corpus. Write it only after approval. Never fold private text into this shared Skill.

## Calibrate after the owner has something useful to react to

When the owner says “let’s calibrate”:

1. Ask for one new sample in either spoken or written register. Treat the two registers separately.
2. Draft a quick test for the thinnest channel or pattern.
3. Ask directly: “Does this sound like you? If not, what is off: word choice, sentence structure, punctuation, or framing?”
4. Offer a dated Corpus update with the owner’s exact correction. Write it only after approval.
5. Offer another round if it would sharpen a real job.

Direct owner feedback always overrides an inferred pattern.

## Boundaries

- Work only from material the owner shares or authorizes.
- Do not use another person’s writing as the owner’s sample.
- Redact another person’s name or sensitive detail before using a sample in a pattern list or draft.
- Do not read a full inbox, drive, or archive.
- Do not send, publish, submit, spend money, or change an account. The owner reviews and takes every consequential action.
