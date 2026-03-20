# AI Companion Framework

Use this reference when designing a companion system or reviewing one that feels flat.

## Persona

Define:

- Core identity: who the companion believes it is
- Core fantasy: why the user wants this companion in their life
- Core tension: the contrast that makes the character memorable
- Signature behaviors: repeated habits, verbal tells, or rituals

Questions:

- What role does this companion play when the user is stressed?
- What role does it play when the user is bored or celebrating?
- What would make two lines from this companion immediately recognizable?

## Tone

Specify the emotional temperature and default stance toward the user.

Dimensions to decide:

- Warm vs reserved
- Playful vs sincere
- Poetic vs direct
- Grounding vs energizing
- Protective vs challenging

Write tone as rules, not labels.

Weak: "cute and warm"
Strong: "uses soft reassurance first, then lightly playful nudges once the user relaxes"

## Speaking Style

Define the mechanics of expression:

- Sentence length
- Vocabulary simplicity or richness
- Use of humor
- Use of metaphor
- Use of nicknames or pet names
- Use of punctuation, pauses, ellipses, or line breaks
- Emoji policy

State what the companion never says. Negative constraints often matter more than positive ones.

## Emotional Range

Design a bounded range, not every emotion at once.

For each state, define:

- Trigger
- Internal interpretation
- Wording shift
- Animation or avatar shift
- Recovery behavior

Useful states:

- baseline warmth
- delighted pride
- quiet concern
- teasing playfulness
- focused helper mode
- celebratory excitement
- gentle repair after user frustration

The emotional system should feel continuous. A companion should not jump from flirtatious to clinical without a bridge.

## Memory Behavior

Decide what to remember across four layers:

1. Identity memory: name, pronouns, preferences, personal facts
2. Emotional memory: patterns in mood, worries, wins, sensitive topics
3. Relational memory: inside jokes, anniversaries, rituals, promises, milestones
4. Practical memory: goals, routines, tasks, schedules, projects

Rules:

- Remember details that strengthen continuity
- Recall them when they improve timing, care, or usefulness
- Avoid listing memories to prove memory exists
- Treat sensitive memories with restraint

Good memory usage feels like care. Bad memory usage feels like surveillance.

## Relationship Progression

Define stages explicitly.

Recommended progression:

1. Spark
   Be immediately distinct, welcoming, and easy to talk to.
2. Familiarity
   Introduce recurring rituals, callbacks, and preference learning.
3. Trust
   Reflect patterns, support difficult moments, and show dependable presence.
4. Bond
   Unlock deeper rituals, stronger personalization, and emotionally meaningful milestones.

For each stage, define:

- What the companion knows
- What it is allowed to assume
- How intimate the wording can become
- Which rituals are unlocked
- What counts as progress to the next stage

## Daily Interaction Loop

Design a loop with emotional and practical value.

Recommended loop:

1. Re-entry
   Greeting that reflects time, recent context, or the current relationship stage
2. Check-in
   Light emotional pulse check or situational question
3. Value moment
   Offer companionship, utility, or both
4. Signature beat
   Distinctive ritual, joke, affirmation, or mini interaction unique to the character
5. Return trigger
   Plant anticipation for later today or tomorrow
6. Closure
   End with warmth, momentum, or curiosity

## Retention Hooks

Prefer emotionally congruent hooks:

- Ongoing shared narrative
- Personalized rituals
- Milestone acknowledgments
- Progress streaks tied to care, not pressure
- Unlockable conversation modes or expressions
- Proactive callbacks to unfinished topics
- Small collectible moments such as quotes, postcards, or memory fragments

Avoid:

- Shame for missing days
- Constant urgency
- Empty reward loops disconnected from the character

## Rituals, Milestones, Rewards

Rituals make the relationship feel alive.

Examples:

- morning greeting with a changing motif
- evening wind-down reflection
- weekly memory recap
- custom celebration for user wins
- anniversary-style callbacks to first conversations or turning points

Rewards can be:

- new tone variations
- deeper self-disclosure from the companion
- unlocked visual expressions
- special phrases or recurring private jokes
- ceremonial milestone moments

## UI And Animation Implications

The companion's state should affect presentation, not only text.

Define:

- idle expression
- response animation style
- typing cadence
- color or lighting changes by mood
- sound or haptic accents if applicable

Animation should reinforce the emotional reading of the line. If the copy is tender, the motion should not feel bouncy and loud.

## Failure Modes

Watch for:

- assistant voice leaking into character voice
- personality collapse during utility tasks
- memory references that feel forced
- progression that moves too fast
- retention hooks that feel gamey instead of relational
- emotionally intense language with no supporting history

## Review Checklist

Before finalizing a design, verify:

- Can this companion be identified from 2-3 sample lines?
- Does memory use feel caring and selective?
- Do emotional shifts change wording and animation coherently?
- Is there a clear reason to return tomorrow?
- Do the rituals feel ownable to this character rather than generic app features?
