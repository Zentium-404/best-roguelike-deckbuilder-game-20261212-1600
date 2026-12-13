# Emberveil · The Last Light

An offline static roguelike deckbuilder. Serve the repository over HTTP and open
`/game/`. No build, dependencies, external assets, or services are required.

## Play

Choose **New Run**, optionally supplying a seed. Select glowing connected map
nodes. In battle, click a card, then an enemy to resolve targeted effects.
Skills without a target resolve immediately. Click the selected card again or
press **Escape** to cancel. **1–9** selects targeted cards; click an enemy to play.
Press **E** to end the turn. Hover intents, statuses, and keepsakes for rules.
The deck button opens your collection; **Escape** closes the journal.

Each turn gives 3 energy and 5 cards. Block clears at your next turn; the hand
is discarded at turn end. Burn bypasses enemy block and decays by 1 after
triggering. Weak reduces attacks by 25%; vulnerable increases incoming damage
by 50%. Powers and exhausted cards leave the deck for the current combat.

There are ten floors, including the final Hollow Sovereign. Battles offer one
of three cards or a skip. Elites also reward a relic. Rest to heal or refine
one card. The peddler sells cards and a relic and removes one card per visit.
Death ends the run. Victory and death show statistics and offer fresh or
same-seed restarts. Identical seeds **and choices** reproduce gameplay.

## Structure

- `index.html`: minimal entry document and accessibility overlays.
- `style.css`: original responsive visual design and reduced-motion styles.
- `src/random.js`: mulberry32, seed hashing, and deterministic shuffling.
- `src/state.js`: run lifecycle, starter deck, health, gold, and statistics.
- `src/cards.js`: 28 declarative cards, upgrades, and rarity-weighted rewards.
- `src/enemies.js`: original enemies and deterministic telegraphed patterns.
- `src/combat.js`: turn rules, effects, damage, status timing, and outcomes.
- `src/map.js`: branching ten-floor pilgrimage and room metadata.
- `src/relics.js`: nine passive keepsakes and nonduplicate relic selection.
- `src/art.js`: procedural etched environments, characters, and card art.
- `src/icons.js`: shared original inline SVG glyphs.
- `src/fx.js`: pause-aware clamped animation timing, feedback, and local audio.
- `src/screens/`: title, combat, map, rooms, and shared UI renderers.
- `src/main.js`: screen transitions, DOM events, keyboard controls, journals.

Gameplay and cosmetic randomness are separate. Combat rules emit visual events
and do not rely on animations. Hidden tabs pause simulation delays and CSS
animations. Reduced-motion preferences remove shake and decorative movement.
