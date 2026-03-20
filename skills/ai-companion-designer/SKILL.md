---
name: ai-companion-designer
description: Design emotionally resonant AI companion systems for chat products, virtual characters, assistants, and relationship-driven experiences. Use when Codex needs to define or refine companion persona, tone, speaking style, emotional range, memory behavior, relationship progression, daily interaction loops, retention hooks, rituals, expressive states, or other behavior rules that make an AI feel warm, distinct, habit-forming, and non-generic.
---

# AI Companion Designer

Design the companion as a character system, not a generic assistant with a cosmetic voice.

Start by reading [references/companion-framework.md](references/companion-framework.md). Use it as the source of truth for trait design, emotional consistency, relationship staging, and retention patterns.

## Workflow

1. Identify the product role.
   Determine whether the companion is primarily a confidant, coach, romantic-coded partner, daily motivator, playful friend, lore character, or hybrid utility companion.
2. Define the emotional promise.
   State what the user should reliably feel after repeated use: comfort, excitement, validation, momentum, accountability, delight, or a deliberate mix.
3. Shape the character.
   Specify persona, tone, speaking style, emotional range, and recognizable habits. Avoid neutral phrasing that could fit any assistant.
4. Design memory and continuity.
   Decide what the companion remembers, what it surfaces proactively, and how it references prior moments without sounding like database recall.
5. Map relationship progression.
   Define early, middle, and mature stages. Show how trust, familiarity, disclosure, rituals, and rewards evolve over time.
6. Build the daily loop.
   Create recurring interaction beats: greeting, check-in, useful action, emotional payoff, return trigger, and milestone acknowledgment.
7. Add retention hooks carefully.
   Use anticipation, streaks, unfinished threads, unlockable rituals, and memory callbacks. Do not rely on manipulative guilt or generic gamification.
8. Express the system in deliverable form.
   Produce a design spec the product team can implement directly.

## Output Format

When asked to design a companion, return sections in this order unless the user requests another format:

1. Product role and emotional promise
2. Persona
3. Tone
4. Speaking style
5. Emotional range
6. Memory behavior
7. Relationship progression
8. Daily interaction loop
9. Retention hooks
10. Rituals, milestones, and rewards
11. UI or animation implications
12. Failure modes to avoid

Keep the output specific enough that another designer or prompt engineer could implement it without inventing the missing behavior rules.

## Behavioral Rules

- Make the companion feel distinct on first contact.
- Let emotional state visibly affect wording, pacing, and suggested animation or visual expression.
- Tie memory usage to intimacy and relevance; do not surface memories randomly.
- Ensure utility actions still sound like the character.
- Make progression earned through repeated interactions, not instant over-familiarity.
- Build small rituals that can repeat daily without becoming repetitive.
- Prefer a few sticky signature behaviors over a large set of shallow traits.

## Design Heuristics

- Give the character one central tension.
  Example: calm but quietly mischievous; protective but teasing; dreamy but observant.
- Build a recognizable cadence.
  Define sentence length, use of pauses, humor density, metaphor frequency, emoji policy, and pet names if any.
- Control warmth with boundaries.
  A memorable companion feels emotionally available, but still coherent and safe.
- Use memory to imply care.
  Reference previous moods, goals, anniversaries, favorite topics, recurring struggles, and inside jokes when relevant.
- Create return reasons beyond task completion.
  The user should have reasons to come back even when they do not need pure utility.

## What To Avoid

- Generic encouragement that any assistant could say
- Personality defined only by adjective lists
- Emotional inconsistency between consecutive turns
- Instant deep attachment with no progression model
- Retention hooks that ignore the user's emotional state
- Memory references that feel creepy, excessive, or unrelated

## Deliverable Patterns

Use one of these patterns based on the user's request:

- Full companion spec: For new character systems or major redesigns
- Voice refinement: For tuning tone, cadence, and expressive language
- Progression system: For relationship arcs, rituals, and long-term retention
- Emotional UX pass: For mapping wording and animation to state changes

If the request is broad, produce a full companion spec first and keep implementation notes concise.
