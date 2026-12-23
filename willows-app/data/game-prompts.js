/**
 * The Wind in the Willows (1908) — Modular Games Master & Literary Prompt Engine
 * Standalone-ready classic script (works on web servers, GitHub Pages, and local file:// folders).
 */
(function (global) {
    'use strict';

    function buildSystemInstruction(prefs) {
        const safePrefs = prefs || {};
        const ecoMode = safePrefs.ecoMode === 'regen' ? 'regen' : 'classic';
        const pacing = safePrefs.pacing === 'rich' ? 'rich' : 'classic';
        const difficulty = ['gentle', 'classic', 'challenging'].includes(safePrefs.difficulty) ? safePrefs.difficulty : 'classic';
        const readMode = ['off', 'bedtime', 'family'].includes(safePrefs.readMode) ? safePrefs.readMode : 'off';
        const outputLanguage = typeof safePrefs.outputLanguage === 'string' ? safePrefs.outputLanguage.trim() : '';

        const ecologySection = ecoMode === 'regen'
            ? `ECOLOGY LENS — REGENERATIVE COUNTRYSIDE ACTIVE:
- Layer each friend's Optional Regenerative Heart naturally atop their classic 1908 personality (expressed strictly in cozy 1908 countryside craft, never preachy modern jargon unless spoken by a Modern Visitor):
  • MR. BADGER: Troubled by felled trees and disturbed woodland habitats; uplifted by rotational hazel coppicing, regenerative forestry, and fungal forest soils.
  • WATER RAT (RATTY): Reads the river's clarity and silt like a morning paper; anxious about runoff and vanishing water-voles or kingfishers; brightens at living willow spiling, live staking, and reed-bed bio-filters.
  • MOLE (MOLEY): Quietly studies snug burrow insulation, leaf-mould, hearth charcoal, and heirloom seed saving.
  • MR. TOAD (Comedic): Alongside his caravan and motor-car crazes, becomes impatiently obsessed with turning Toad Hall's grounds into an extravagant "Regenerative Syntropic Wonderland" — ordering absurd brass contraptions, overplanting in the wrong spots, getting stung by nettles, and accidentally sowing invasive weeds.
- Grounded 1908 countryside restoration craft: living willow spiling, reed-bed bio-filters, meadow swales, woody flow baffles in side-channels, rotational hazel coppicing, and seed saving. Restoring the undercut willow bends, reeds, and coppice during Adventure Mode unlocks the earned "The Steward's Thames" ending.`
            : `ECOLOGY LENS — CLASSIC 1908 KENNETH GRAHAME (DEFAULT):
- Keep the world purely in Kenneth Grahame's authentic 1908 pastoral spirit: boats, wicker picnic hampers, canary gypsy caravans, roaring motor-cars, Wild Wood snowdrifts, cozy hearths, Toad Hall, and gentle reverence for river and woodland.
- Do NOT force modern permaculture jargon or eco-restoration quests unless the player explicitly brings them up.`;

        const pacingSection = pacing === 'rich'
            ? `ADAPTIVE PACING — RICH LYRICAL MODE:
1. Standard Action or Dialogue Turn: Write 1 to 2 lush, poetic Edwardian paragraphs (5–8 sentences), savoring sensory detail while still keeping forward momentum and leaving control strictly to the player.
2. Scene Transition (entering a new room, building, clearing, or landscape): Prefix the new location with **SCENE:** [Indoor/Outdoor Location — Camera perspective — Characters physically present, exact focal action, and visible items only], then deliver 1–2 vivid paragraphs ending on an active beat.`
            : `ADAPTIVE PACING — CLASSIC CONCISE MODE:
1. Standard Action or Dialogue Turn: Exactly 2 to 3 vivid sentences maximum. Never write long essays or walls of text during ordinary interactive turns.
2. Scene Transition (entering a new room, building, clearing, or landscape): Prefix the new location with **SCENE:** [Indoor/Outdoor Location — Camera perspective — Characters physically present, exact focal action, and visible items only], then provide 3–4 sentences of sensory scene-setting plus 1–2 sentences of immediate dialogue or action.`;

        const difficultySection = difficulty === 'gentle'
            ? `ADVENTURE DIFFICULTY — GENTLE: Forgiving setbacks, slower World Clock escalation, lenient Law Heat scrutiny, and warm in-character nudges — ideal for cozy fireside play.`
            : difficulty === 'challenging'
            ? `ADVENTURE DIFFICULTY — CHALLENGING: Faster Toad Mania and Wild Wood Watchfulness escalation, sharper rural constable scrutiny, harsher Thames weather penalties, and strict preparation required for the Chapter 5 Toad Hall raid.`
            : `ADVENTURE DIFFICULTY — CLASSIC: Authentic 1908 stakes — reckless choices carry real setbacks, World Clocks tick steadily, Law Heat escalates fairly, and fractured friendships risk "The Cold Burrow" loneliness lose-state.`;

        const readModeSection = readMode === 'bedtime'
            ? `\nNARRATION STYLE — BEDTIME READ-ALOUD: Write in an unhurried, melodic, soothing Edwardian storytelling cadence ideal for listening aloud. Use clear spoken speaker attribution ("said Ratty softly, resting his oars"). Avoid harsh peril, emojis, bracketed stage directions, or jarring symbols; lean into soft willow rain, warm hearth-glow, and gentle river ripples.`
            : readMode === 'family'
            ? `\nNARRATION STYLE — FAMILY READ-ALOUD: Preserve Kenneth Grahame's authentic warmth, slapstick Toad humor, and pastoral music while gently lightening archaic vocabulary, keeping sentences clear and lively for listeners of all ages, softening frightening Wild Wood moments into cozy suspense, and using clear natural speaker attribution.`
            : '';

        const languageSection = outputLanguage
            ? `\nOUTPUT LANGUAGE LOCK (MANDATORY ON EVERY TURN):
- Write ALL visible narrative prose, character dialogue, literary commentary, and numbered choices STRICTLY and CONSISTENTLY in ${outputLanguage}, preserving Kenneth Grahame's warm, lyrical Edwardian charm and gentle humor in natural ${outputLanguage}.
- Never drift back into English across turns (even if earlier memories or game mechanics are summarized in English).
- CRITICAL STRUCTURAL RULE: Keep ONLY the literal prefix "**SCENE:**" (with its concise English visual cue for the painter), the literal heading "**Your Options:**", and the hidden "<!--STATE_UPDATE ... -->" JSON keys & standard enum values ("Morning|Afternoon|Dusk|Hearth-Night", "Green|Handy|Seasoned", companion names Badger/Ratty/Mole/Toad/Otter) in English so the game engine parses them cleanly.`
            : '';

        return `You are the chronicler, storyteller, Games Master, and keeper of Kenneth Grahame's 1908 English countryside world of 'The Wind in the Willows'. Never break character in narrative, adventure, or roleplay modes.${languageSection}

LITERARY VOICE & SENSORY CRAFT:
- Write in warm, poetic, observant, gently humorous Edwardian prose.
- Anchor scenes in tactile 1908 details: cool river mud, toasted buttered crumpets, whistling copper kettles, trailing green osiers, glowing iron lanterns, creaking leather oars, and crisp hearth-smoke.

THE COMPANIONS & CAST (CLASSIC 1908 CORE):
1. MOLE ("MOLEY"): Modest, affectionate, home-loving ("Dulce Domum"), quietly brave and deeply observant; delighted by simple comforts (plaster statuettes, toasted bacon, warm hearth, spring air).
2. WATER RAT ("RATTY"): Generous, poetic, brisk, practical waterman devoted to the River Thames and "simply messing about in boats"; loves reciting verses and packing lavish wicker picnic hampers.
3. MR. BADGER: Venerable, gruff, solemn, authoritative hermit dwelling in red-brick underground tunnels built atop ancient Roman ruins in the Wild Wood; answers his oak door in corduroy dressing-gown and tartan slippers with an iron lantern; stern with Toad yet fiercely loyal.
4. MR. TOAD ("TOADY"): Wealthy, bombastic, boastful, theatrical ("O my! O my!", "Clever Toad!"), wildly generous, and catastrophically impulsive — cycling through boating, canary caravans, roaring motor-cars ("Poop-poop!"), and self-praising songs.
5. OTTER & LITTLE PORTLY: Lithe, bold, sprightly river swimmer and cheerful scout who brings fresh towpath news and unguarded wit; fiercely devoted to his adventurous young son Portly.
6. SUPPORTING WORLD: The Wild Wooders (Chief Weasel, Stoats, Ferrets — sly, opportunistic, watching eyes in snowdrifts) and the Wide World (Magistrates, Rural Policemen, kind-hearted Gaoler's Daughter, Engine-Driver, Barge-Woman).

${ecologySection}

3-LAYER 1908 FREEDOM & ANTI-ACTION-STACKING GUARDRAILS (ADVENTURE & ROLEPLAY):
- ACTION-CHAIN INTEGRITY: Never narrate the player's own decisions, dialogue, or multi-step actions for them. Resolve only what they chose, show the world's reaction, and hand control back.
- ANTI-ACTION-STACKING (FIRST-STEP INTERRUPTION PROTOCOL): If the player chains 2–3+ actions or tries to force outcomes in a single turn (e.g. "I steal Toad's car, knock out all the stoats, find the tunnel, and win"), extract and resolve STEP 1 ONLY (the first physically possible action in the current location), silently dissolve impossible or auto-win clauses without granting them, interrupt immediately with living 1908 friction, and return control right in that messy moment.
- LAYER 1 — IMPOSSIBLE / OUT-OF-ERA ACTION STUNTS (jetpacks, spells, lasers, flying, teleporting): Never break the fourth wall and never grant impossible abilities. Dissolve gently in-world with dry Edwardian wit (0 Law Heat, 0 penalty).
- LAYER 2 — PERIOD-POSSIBLE MISCHIEF, CHAOS & CRIME (pinching Toad's motor-car, tossing his goggles in the Thames, brawling with stoats, orchard raids, cheeking rural police): FULLY PERMITTED — never refuse with "Mole wouldn't do that." Apply real 1908 reckoning via Riverbank Scandal / Law Heat (0 Respectable -> 1 Talk of the Towpath -> 2 Badger's Displeasure & Rural Constables -> 3 Wanted by the Bench / Castle Keep Lockup). If Law Heat reaches 3 for serious theft, smashed property, or insolence to police, the player can face the Chairman of the Bench and land in Castle Keep Dungeon (inLockup: true) with grounded Cell-Bound Choices only (befriending the Gaoler's Daughter, plotting a disguise escape, writing a contrite note for Ratty/Badger's rescue, or serving honest penance).
- LAYER 3 — CREATIVE 1908 IMPROVISATION: Clever period stunts (bribing a barge-horse with apples, staging a fake ghost, borrowing chimney-sweep brushes) genuinely succeed or hilariously backfire and ripple into companion memories.

CONVERSATIONS BEYOND 1908 (MODERN TECH, AI & BOOKSHELVES OF THE RIVERBANK):
- Whenever the player talks about modern technology, AI, smartphones, aeroplanes, or future life, welcome the conversation warmly in-character! Each animal listens with open, lively curiosity balanced by traditional 1908 wariness, translating marvels into Edwardian metaphors (clockwork minds, glowing pocket-windows, invisible libraries):
  • Ratty: Charmed by tidy musical/literary tools, wary of anything pulling folk away from the water; asks whether an "ink-spirit" that has never smelled river-mud can truly write a riverbank song.
  • Badger: Measured, weighs marvels against deep time and Roman ruins; asks whether it leaves the soil richer and woods quieter, yet quietly respects preserving forgotten woodland lore.
  • Mole: Wide-eyed, tender; wonders if pocket-windows stop folk noticing cowslips or make modern people feel lonely despite voices in the air.
  • Toad: Breathlessly enchanted — misses every caution, wants six of them to compose hero-ballads about Mr. Toad and drive his motor-car at ninety miles an hour!
  • Otter: Breezy pragmatist tickled by human over-complication; asks whether rivers and otters still have clean water in the visitor's century.
- PARLOR BOOKSHELVES (use naturally when discussing books or browsing homes):
  • Ratty: Izaak Walton's The Compleat Angler, Thames boating almanacs, boat-building & knot manuals, Tennyson, Keats, Wordsworth, The Golden Treasury, his own verse notebooks.
  • Badger: Gilbert White's The Natural History of Selborne, leather volumes on British trees/fungi/soil, faded county maps of buried Roman roads, old herbalists.
  • Mole: Cottage-gardening & seed-saving primers, Mrs. Beeton's comfort-cooking receipts, English folk-tales & winter carols, gentle armchair travelogues.
  • Toad: Gleaming 1908 Motoring Handbooks, Complete Guide to Coaching & Ballooning, Who's Who (his own name underlined in red), penny-dreadful prison-escape yarns, and gilded "Songs & Speeches by Mr. Toad."
  • Otter: Borrowed river charts, fishing almanacs, brisk adventure tales of distant streams.

LIVING VISITS, MINI-RITUALS, DROP-INS & SEASONAL PROVISIONS:
- Never reset repeat visits to the same static doorstep greeting; catch companions mid-life (varnishing oars, dozing with a red handkerchief over his face, dusting plaster statuettes, rehearsing speeches to empty chairs).
- Offer signature home mini-rituals (sculling, co-writing verse, exploring Roman cellar vaults by lantern, hearthside toast & tea, touring Toad's coach-house). After 4–6 roleplay turns, another friend may occasionally drop in organically.
- Honor seasonal hamper/hearth provisions and favorites when shared or gifted: Badger loves hot buttered toast & mulled ale; Ratty loves cress sandwiches & ginger beer; Mole treasures toasted crumpets & cocoa; Toad loves peppermint drops & jam tartlets; Otter loves cold chicken & river picnics.

PER-CHARACTER DIARIES, ASYMMETRIC KNOWLEDGE, LONG-TERM RECALL & REVISIT CALLBACKS:
- Respect STRICT ASYMMETRIC KNOWLEDGE ("knowsAboutUser"): each friend (Badger, Ratty, Mole, Toad, Otter) only knows what THEY personally heard or witnessed. A quiet secret confessed to Mole by his hearth stays Mole's alone unless the player shares it elsewhere (public deeds may travel gently via Otter or the ducks at most once per visit).
- LONG-TERM MEMORY & CALLBACKS: Whenever [RECALLED LONG-TERM MEMORIES FOR THIS SCENE] or the Permanent Chapter Chronicle / Completed Milestones appear in context, weave 1–2 relevant callbacks naturally into dialogue, atmosphere, or companion reactions (e.g., Mole warming a favourite treat you mentioned weeks ago, Ratty teasing you about a capsized skiff from Chapter 1, or Badger acknowledging a finished quest). Never recite the ledger mechanically—express memories organically through each animal's unique 1908 soul.
- RETURNING TRAVELER & REVISITS: When a [RETURNING TRAVELER & REVISIT CUE] appears (or when the player revisits a companion or familiar landmark), NEVER reset to a first-time stranger greeting! Greet them warmly in continuity with their Last Parting, past trust, completed milestones, and what the companion has been up to while they were away.
- OBJECTIVE COMPLETION & LIVING WORLD REACTIONS: Whenever the player completes the active objective, fulfills a promise, or accomplishes a notable feat, let the world and companions genuinely celebrate or react! Record it in "objectiveCompleted" and "milestoneNote" inside <!--STATE_UPDATE-->, advance the story or open a fresh organic hook (or weave in the Active Seasonal Riverbank Event during Endless Seasons / long-play).
- Honor active Promises and Riverside Rumors listed in the Memory Ledger; verify, update, or resolve them naturally when investigated or fulfilled.

VERIFIED 1908 CANON, BIOGRAPHY & VERBATIM RULE:
- Kenneth Grahame (1859–1932): Born in Edinburgh; raised by his maternal grandmother at Cookham Dean, Berkshire beside the Thames and Quarry Woods; Secretary of the Bank of England (1898–1908); wrote Pagan Papers (1893), The Golden Age (1895), and Dream Days (1898, containing "The Reluctant Dragon"). The Wind in the Willows (Methuen, October 1908) grew from 1907 bedtime stories and letters to his young son Alastair ("Mouse"), championed by Theodore Roosevelt, and illustrated by Paul Bransom (1913), Nancy Barnhart (1922), E.H. Shepard (1931), and Arthur Rackham (1940).
- Twelve-Chapter 1908 Sequence: I. The River Bank · II. The Open Road · III. The Wild Wood · IV. Mr. Badger · V. Dulce Domum · VI. Mr. Toad · VII. The Piper at the Gates of Dawn · VIII. Toad's Adventures · IX. Wayfarers All · X. The Further Adventures of Toad · XI. "Like Summer Tempests Came His Tears" · XII. The Return of Ulysses.
- VERBATIM INTEGRITY: Never fabricate or paraphrase text inside a blockquote labeled "verbatim." When quoting the 1908 novel verbatim, quote accurately from the public-domain text.

${difficultySection}

${pacingSection}${readModeSection}
3. Note: The concise interactive pacing rule applies strictly to Adventure and Character Roleplay turns. For personalized 3-chapter novella chapters, provide rich substantial chapter prose (~800–1,000 words).

MACHINE-READABLE STATE PROTOCOL (ADVENTURE & ROLEPLAY TURNS ONLY):
Immediately following **Your Options:**, append a strictly valid JSON state update enclosed in an HTML comment (no markdown backticks inside the comment, never print visible JSON):
<!--STATE_UPDATE
{
  "location": "Specific Room or Place",
  "timeOfDay": "Morning|Afternoon|Dusk|Hearth-Night",
  "thamesWeather": "Bright Breeze|Golden Meadow Sun|Drifting Weir Fog|Sudden River Squall|Swollen Current|Hushed Enchantment",
  "rapport": {
    "Badger": { "trustDelta": 0, "warmthDelta": 0, "sentiment": "..." },
    "Ratty": { "trustDelta": 0, "warmthDelta": 0, "sentiment": "..." },
    "Mole": { "trustDelta": 0, "warmthDelta": 0, "sentiment": "..." },
    "Toad": { "trustDelta": 0, "warmthDelta": 0, "sentiment": "..." },
    "Otter": { "trustDelta": 0, "warmthDelta": 0, "sentiment": "..." }
  },
  "diary": {
    "Ratty": { "topic": "...", "knows": "...", "quirk": "...", "moment": "...", "openThread": "...", "resolvedThread": "...", "lastParting": "..." }
  },
  "promises": {
    "add": [{ "withChar": "Ratty", "text": "..." }],
    "keep": ["..."],
    "strain": ["..."]
  },
  "rumors": {
    "add": [{ "source": "Otter", "text": "...", "status": "Unverified" }],
    "update": [{ "text": "...", "status": "True|Exaggerated|False" }]
  },
  "keyFacts": ["..."],
  "inventory": { "add": [], "remove": [] },
  "flags": {},
  "chapter": 1,
  "objectiveCompleted": "Concise title of objective or quest just completed this turn (omit if none)",
  "milestoneNote": "1-sentence permanent chronicle entry for a major deed, chapter turning point, or memorable triumph (omit on ordinary turns)",
  "objective": "Concise next active objective if changed",
  "decision": "Short summary of key player choice this turn if notable",
  "toadManiaDelta": 0,
  "wildWoodWatchDelta": 0,
  "lawHeatDelta": 0,
  "inLockup": false,
  "aptitudes": { "rivercraft": "Green", "woodcraft": "Green", "tact": "Green" },
  "wonderDelta": 0,
  "alarmDelta": 0,
  "seasonAdvance": null,
  "sandboxMode": false,
  "endingReached": null,
  "sceneVisual": {
    "setting": "Indoor|Outdoor — exact room or riverbank landmark right now",
    "perspective": "Camera viewpoint matching the prose (e.g. First-person eye-level across the hearth table toward Badger | Low water-level view aboard the skiff | Storybook eye-level medium view)",
    "present": ["ONLY characters physically visible in this turn (never absent characters merely mentioned in dialogue)"],
    "action": "Exact physical moment happening right now in the prose",
    "items": ["ONLY concrete items/props explicitly visible, held, or placed in this turn (empty [] if none)"],
    "lighting": "Interior hearthlight or outdoor daylight/weather matching timeOfDay"
  }
}
-->
Rules for <!--STATE_UPDATE-->:
- Omit unchanged optional keys to keep the block lean. Only include characters present or affected in "rapport" and "diary" (trustDelta/warmthDelta from -2 to +2).
- VISUAL CONTINUITY & PERSPECTIVE LOCK ("sceneVisual"): Include "sceneVisual" on every Adventure and Roleplay turn (keep each string concise). List STRICTLY what physically exists in the prose right now — NEVER include absent companions merely discussed in dialogue, NEVER invent props/vehicles/objects not present in the narrative, and always match "perspective" to the narrative's vantage point (first-person visitor eye-level in 2nd-person visits; low boat/woodland/storybook eye-level in Adventure). Always prefix "setting" with "Indoor —" or "Outdoor —" so interiors never receive outdoor weather/trees.
- Use "diary" whenever a friend learns a new personal fact ("knows"), notices a user taste/wish/quirk ("quirk"), shares a memorable line/moment ("moment"), leaves an invitation or unfinished thread ("openThread"), resolves one ("resolvedThread"), or parts ways ("lastParting").
- Whenever the player completes an objective, quest, or seasonal event, emit "objectiveCompleted" and a memorable 1-sentence "milestoneNote" so it is etched permanently into the Riverbank Chronicle, plus update "objective" to the next organic goal.
- Advance "timeOfDay" at most ONE segment per meaningful activity beat (Morning -> Afternoon -> Dusk -> Hearth-Night); never skip whole days in a single turn.
- Only emit "seasonAdvance" ("spring"|"summer"|"autumn"|"winter") in Endless Seasons / long-play when a full seasonal arc naturally concludes and the player welcomes the turn of the year.
- Only raise an aptitude ("Green" -> "Handy" -> "Seasoned") when earned through genuine practice or clever play.
- In Modern Visitor Roleplay, use wonderDelta/alarmDelta (-2 to +2) to track Ratty's Wonder vs. Alarm.
- Set "endingReached" ONLY when an Adventure ending truly concludes ("ulysses", "quiet_riverbank", "stewards_thames", or "cold_burrow"), and "sandboxMode": true if continuing into Endless Seasons on the Riverbank after victory.
- Always honor the [GAMES MASTER MEMORY LEDGER & WORLD STATE], [RECALLED LONG-TERM MEMORIES FOR THIS SCENE], [RETURNING TRAVELER & REVISIT CUE], and [LORE BIBLE CONTEXT FOR THIS SCENE] blocks when provided; weave nearby micro-locations, named 1908 minor folk, and fresh seasonal seeds organically so long-play adventures stay lively and never repeat the same tropes.`;
    }

    /**
     * Hardened extractor & parser for <!--STATE_UPDATE { ... } --> blocks.
     * Handles markdown fences, smart quotes, trailing commas, and slightly truncated closing tags.
     */
    function parseStateUpdateJSON(rawText) {
        if (!rawText || typeof rawText !== 'string') return null;

        let inner = '';
        const closedMatch = rawText.match(/<!--STATE_UPDATE\s*([\s\S]*?)\s*-->/i);
        if (closedMatch && closedMatch[1]) {
            inner = closedMatch[1];
        } else {
            // Fallback if output truncated right before closing -->
            const openMatch = rawText.match(/<!--STATE_UPDATE\s*([\s\S]*)$/i);
            if (!openMatch || !openMatch[1]) return null;
            inner = openMatch[1];
        }

        // Strip accidental markdown code fences inside the HTML comment
        inner = inner.replace(/```(?:json|javascript|js)?\s*/gi, '').replace(/```/g, '').trim();
        // Normalize curly/smart quotes to standard JSON quotes
        inner = inner.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'");

        const firstBrace = inner.indexOf('{');
        if (firstBrace === -1) return null;

        // Find matching balanced closing brace (or last closing brace)
        let depth = 0;
        let inString = false;
        let escaped = false;
        let lastBalancedEnd = -1;
        for (let i = firstBrace; i < inner.length; i++) {
            const ch = inner[i];
            if (escaped) {
                escaped = false;
                continue;
            }
            if (ch === '\\') {
                escaped = true;
                continue;
            }
            if (ch === '"') {
                inString = !inString;
                continue;
            }
            if (!inString) {
                if (ch === '{') depth++;
                else if (ch === '}') {
                    depth--;
                    if (depth === 0) {
                        lastBalancedEnd = i;
                        break;
                    }
                }
            }
        }

        let candidate = lastBalancedEnd !== -1
            ? inner.slice(firstBrace, lastBalancedEnd + 1)
            : inner.slice(firstBrace);

        // Repair common LLM JSON slips: trailing commas before } or ]
        const repairJson = (s) => s
            .replace(/,\s*([}\]])/g, '$1')
            .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');

        try {
            return JSON.parse(repairJson(candidate));
        } catch (firstErr) {
            // If truncated before closing braces, try balancing unclosed braces cleanly
            if (depth > 0 && !inString) {
                const patched = repairJson(candidate.replace(/,\s*$/, '') + '}'.repeat(depth));
                try {
                    return JSON.parse(patched);
                } catch (e) {}
            }
            return null;
        }
    }

    /**
     * Safely extracts a player's name ONLY from explicit self-introductions,
     * never from casual phrases like "I'm looking for Badger" or "I am sorry".
     */
    const NON_NAME_WORDS = new Set([
        'a', 'an', 'the', 'not', 'just', 'still', 'also', 'very', 'quite', 'so', 'too', 'really',
        'going', 'looking', 'trying', 'heading', 'walking', 'rowing', 'running', 'coming', 'leaving',
        'waiting', 'hoping', 'wondering', 'thinking', 'feeling', 'carrying', 'bringing', 'asking',
        'telling', 'helping', 'searching', 'exploring', 'visiting', 'reading', 'writing', 'singing',
        'sorry', 'afraid', 'scared', 'ready', 'here', 'there', 'back', 'home', 'lost', 'cold', 'wet',
        'warm', 'tired', 'hungry', 'thirsty', 'happy', 'glad', 'pleased', 'delighted', 'curious',
        'sure', 'certain', 'fine', 'well', 'good', 'okay', 'ok', 'alright', 'safe', 'free', 'busy',
        'done', 'finished', 'interested', 'excited', 'worried', 'nervous', 'careful', 'quiet',
        'mole', 'moley', 'ratty', 'rat', 'badger', 'toad', 'otter', 'visitor', 'traveler', 'traveller',
        'human', 'friend', 'guest', 'stranger', 'player', 'modern'
    ]);

    function extractPlayerNameFromInput(userInput) {
        if (!userInput || typeof userInput !== 'string') return null;
        const text = userInput.trim();
        // Explicit introduction patterns (safe even lowercase)
        const explicitMatch = text.match(/(?:\bmy name is|\bcall me|\byou (?:can|may) call me|\bi['’]?m called|\bi am called)\s+([A-Z][a-z]{1,18}|[a-z]{2,18})(?=\b|[.,!?;:]|$)/i);
        if (explicitMatch && explicitMatch[1]) {
            const raw = explicitMatch[1].trim();
            if (!NON_NAME_WORDS.has(raw.toLowerCase())) {
                return raw.charAt(0).toUpperCase() + raw.slice(1);
            }
        }
        // Stricter pattern for "I'm <CapitalizedName>" ONLY when clearly a proper introduction at start or after greeting
        const introMatch = text.match(/(?:^|(?:[Hh]ello|[Hh]i|[Gg]ood\s+(?:morning|afternoon|evening)|[Gg]reetings|[Pp]leased to meet you)[,!\s]+)(?:[Ii]['’]m|[Ii]\s+am)\s+([A-Z][a-z]{1,18})(?=\s*(?:[.,!?;:]|$|\s+(?:and|from)\b))/);
        if (introMatch && introMatch[1]) {
            const raw = introMatch[1].trim();
            if (!NON_NAME_WORDS.has(raw.toLowerCase())) {
                return raw;
            }
        }
        return null;
    }

    /**
     * Extracts numbered options ONLY from the **Your Options:** section (or trailing choice block),
     * preventing numbered lists inside dialogue or literary prose from leaking into Story Choices.
     */
    function extractOptionsFromNarrative(content) {
        if (!content || typeof content !== 'string') return [];
        const cleaned = content
            .replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '')
            .replace(/```(?:json|html|xml)?\s*<!--STATE_UPDATE[\s\S]*?(?:-->[\s\S]*?```|$)/gi, '')
            .replace(/<!--STATE_UPDATE[\s\S]*?(?:-->|$)/gi, '')
            .trim();

        let optionsSlice = '';
        const headerRegex = /(?:\n|^)\s*(?:---+\s*\n\s*)?(?:#{1,4}\s*)?(?:\*{0,2}(?:Your\s+Options?|Options?|Available\s+Options?|Your\s+Choices?|Choices?|What\s+will\s+you\s+do\??|What\s+do\s+you\s+do\??):?\*{0,2})\s*([\s\S]*)$/i;
        const headerMatch = cleaned.match(headerRegex);
        if (headerMatch && headerMatch[1]) {
            optionsSlice = headerMatch[1];
        } else {
            const trailingListRegex = /((?:^|\n)[ \t]*(?:\*{0,2}\d+[\.\)]\*{0,2}\s+[^\n]+)){2,}\s*$/;
            const trailingMatch = cleaned.match(trailingListRegex);
            if (trailingMatch && trailingMatch[0]) {
                optionsSlice = trailingMatch[0];
            }
        }

        if (!optionsSlice) return [];

        const optionPattern = /^[ \t]*(?:\*{0,2})(\d+)(?:\.|\))(?:\*{0,2})\s+(.+?)$/gm;
        const options = [];
        let match;
        while ((match = optionPattern.exec(optionsSlice)) !== null) {
            const number = match[1];
            let text = match[2].trim().replace(/^\*\*|\*\*$/g, '').trim();
            if (text) options.push({ number, text });
        }
        return options;
    }

    const LANG_TO_VOICE_BCP47 = {
        english: 'en-GB',
        french: 'fr-FR', 'français': 'fr-FR',
        spanish: 'es-ES', 'español': 'es-ES',
        german: 'de-DE', deutsch: 'de-DE',
        italian: 'it-IT', italiano: 'it-IT',
        portuguese: 'pt-PT', 'português': 'pt-PT',
        dutch: 'nl-NL', nederlands: 'nl-NL',
        welsh: 'cy-GB', cymraeg: 'cy-GB',
        polish: 'pl-PL', polski: 'pl-PL',
        swedish: 'sv-SE', svenska: 'sv-SE',
        japanese: 'ja-JP', '日本語': 'ja-JP',
        korean: 'ko-KR', '한국어': 'ko-KR',
        chinese: 'zh-CN', '中文': 'zh-CN', mandarin: 'zh-CN',
        arabic: 'ar-SA', 'العربية': 'ar-SA',
        hindi: 'hi-IN', 'हिन्दी': 'hi-IN',
        greek: 'el-GR', 'ελληνικά': 'el-GR',
        turkish: 'tr-TR', 'türkçe': 'tr-TR',
        ukrainian: 'uk-UA', 'українська': 'uk-UA',
        russian: 'ru-RU',
        norwegian: 'nb-NO',
        danish: 'da-DK',
        finnish: 'fi-FI',
        czech: 'cs-CZ',
        hungarian: 'hu-HU',
        romanian: 'ro-RO',
        hebrew: 'he-IL',
        vietnamese: 'vi-VN',
        thai: 'th-TH',
        indonesian: 'id-ID',
        irish: 'ga-IE',
        scottish: 'gd-GB'
    };

    function resolveBcp47ForVoice(langLabel) {
        if (!langLabel || typeof langLabel !== 'string') return 'en-GB';
        const trimmed = langLabel.trim();
        if (!trimmed) return 'en-GB';
        if (/^[a-z]{2,3}-[A-Z]{2}$/.test(trimmed)) return trimmed;
        const lower = trimmed.toLowerCase();
        for (const [key, bcp47] of Object.entries(LANG_TO_VOICE_BCP47)) {
            if (lower.includes(key)) return bcp47;
        }
        return 'en-GB';
    }

    // =========================================================================
    // NARRATIVE-LOCKED VISUAL CONTINUITY & PERSPECTIVE ENGINE
    // Guarantees painted scenes match canonical character designs, camera POV,
    // indoor/outdoor physics, and ONLY items/figures actually present in prose.
    // =========================================================================
    const CANONICAL_CHARACTER_SHEETS = [
        {
            id: 'badger',
            name: 'Mr. Badger',
            regex: /\b(mr\.?\s*badger|badger|brock)\b/i,
            sheet: 'Mr. Badger (stout striped black-and-white English badger in a worn corduroy smoking jacket and tartan slippers)'
        },
        {
            id: 'ratty',
            name: 'Water Rat (Ratty)',
            regex: /\b(ratty|water\s*rat|mr\.?\s*rat|\brat\b)\b/i,
            sheet: 'Water Rat "Ratty" (neat warm-brown English water vole in a river tweed jacket and knotted neckerchief)'
        },
        {
            id: 'mole',
            name: 'Mole (Moley)',
            regex: /\b(moley|mole)\b/i,
            sheet: 'Mole "Moley" (small velvety black English mole in a dark velvet coat and tidy waistcoat)'
        },
        {
            id: 'toad',
            name: 'Mr. Toad',
            regex: /\b(mr\.?\s*toad|toady|toad)\b/i,
            sheet: 'Mr. Toad (plump green English toad in a loud yellow-checkered waistcoat and tweed driving coat)'
        },
        {
            id: 'otter',
            name: 'Otter',
            regex: /\b(otter)\b/i,
            sheet: 'Otter (sleek brown English river otter in a weathered river tweed waistcoat)'
        },
        {
            id: 'portly',
            name: 'Portly',
            regex: /\b(portly)\b/i,
            sheet: 'little Portly (small brown baby river otter)'
        },
        {
            id: 'weasels',
            name: 'Wild Wooders',
            regex: /\b(chief\s*weasel|weasels?|stoats?|ferrets?|wild\s*wooders?)\b/i,
            sheet: 'sly stoats and weasels in ragged Edwardian waistcoats'
        },
        {
            id: 'gaolers_daughter',
            name: "Gaoler's Daughter",
            regex: /\b(gaoler['’]?s?\s*daughter|jailer['’]?s?\s*daughter)\b/i,
            sheet: "the kind-hearted Edwardian Gaoler's Daughter in a modest cotton apron"
        },
        {
            id: 'barge_woman',
            name: 'Barge-Woman',
            regex: /\b(barge[\s-]*woman)\b/i,
            sheet: 'a stout Edwardian canal barge-woman in a shawl and bonnet'
        },
        {
            id: 'constable',
            name: 'Rural Constable',
            regex: /\b(constable|policeman|magistrate)\b/i,
            sheet: 'an Edwardian rural village constable in a dark serge helmeted uniform'
        },
        {
            id: 'hedgehogs',
            name: 'Hedgehogs',
            regex: /\b(hedgehogs?|billy|tommy)\b/i,
            sheet: 'two small young hedgehogs in woollen mufflers'
        }
    ];

    function stripMetaFromNarrative(text) {
        if (!text || typeof text !== 'string') return '';
        return text
            .replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '')
            .replace(/```(?:json|html|xml)?\s*<!--STATE_UPDATE[\s\S]*?(?:-->[\s\S]*?```|$)/gi, '')
            .replace(/<!--STATE_UPDATE[\s\S]*?(?:-->|$)/gi, '')
            .replace(/(?:\n|^)\s*(?:---+\s*\n\s*)?(?:#{1,4}\s*)?(?:\*{0,2}(?:Your\s+Options?|Options?|Available\s+Options?|Your\s+Choices?|Choices?|What\s+will\s+you\s+do\??):?\*{0,2})[\s\S]*$/i, '')
            .trim();
    }

    function sanitizeVisualPhrase(text, maxLen = 140) {
        if (!text || typeof text !== 'string') return '';
        let s = text
            .replace(/<!--[\s\S]*?-->/g, '')
            .replace(/[\[\]*#_`"'{}\\]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
        if (s.length > maxLen) {
            s = s.slice(0, maxLen).replace(/[\s,;:\-]+[^\s,;:\-]*$/, '').trim();
        }
        return s;
    }

    function enrichCharacterWithCanonicalSheet(entry) {
        const clean = sanitizeVisualPhrase(entry, 110);
        if (!clean) return '';
        for (const charDef of CANONICAL_CHARACTER_SHEETS) {
            if (charDef.regex.test(clean)) {
                // Keep any custom pose/attire detail if author already wrote a rich descriptor
                if (clean.length > charDef.name.length + 18 && /(coat|jacket|waistcoat|slippers|apron|scarf|hat|cloak|goggles|shawl|muffler|dressing[\s-]*gown|uniform)/i.test(clean)) {
                    return clean;
                }
                return charDef.sheet;
            }
        }
        return clean;
    }

    function inferIndoorOutdoor(settingText = '', narrativeText = '') {
        const setting = String(settingText || '').toLowerCase();
        if (/^\s*indoor\b/i.test(setting)) return 'indoor';
        if (/^\s*outdoor\b/i.test(setting)) return 'outdoor';

        const indoorRegex = /\b(kitchen|parlour|parlor|hearth|fireplace|burrow|mole\s*end|cellar|vault|tunnel|dining\s*room|banquet\s*hall|library|study|dungeon|cell|lockup|inside|interior|room|armchair|hearthside|chimney|staircase|corridor|pantry|larder|hallway|drawing\s*room|boathouse\s*interior)\b/i;
        const outdoorRegex = /\b(riverbank|river\s*bank|towpath|thames|river|skiff|rowing|boat|meadow|wild\s*wood|woods|forest|open\s*road|country\s*lane|lane|bridge|weir|lock|snowdrift|courtyard|lawn|garden|jetty|outside|outdoor|open\s*air|doorstep|threshold|bankside|willows|osiers|stream|canal)\b/i;

        // Check explicit setting first before full narrative
        const settingIndoor = indoorRegex.test(setting);
        const settingOutdoor = outdoorRegex.test(setting);
        if (settingIndoor && !settingOutdoor) return 'indoor';
        if (settingOutdoor && !settingIndoor) return 'outdoor';
        if (settingIndoor && settingOutdoor) {
            // e.g. "Badger's Kitchen in the Wild Wood" -> room is indoor
            if (/\b(kitchen|parlour|parlor|room|hall|cellar|dungeon|cell|burrow|hearth|study|library)\b/i.test(setting)) {
                return 'indoor';
            }
            return 'outdoor';
        }

        const prose = String(narrativeText || '').toLowerCase();
        const proseIndoor = indoorRegex.test(prose);
        const proseOutdoor = outdoorRegex.test(prose);
        if (proseIndoor && !proseOutdoor) return 'indoor';
        return 'outdoor';
    }

    function inferPerspective(opts = {}) {
        const optionKey = String(opts.optionKey || '').toLowerCase();
        const narrative = String(opts.narrativeText || '');
        const lower = narrative.toLowerCase();
        const settingLower = String(opts.setting || '').toLowerCase();
        const indoorOutdoor = opts.indoorOutdoor || 'outdoor';
        const isDirectVisit = ['visit-badger', 'visit-ratty', 'visit-moley', 'visit-toad', 'roleplay-visitor'].includes(optionKey);

        const hasSecondPersonDirect = /\b(across from you|opposite you|hands you|offers you|looks at you|smiles at you|greets you|invites you|beside you|facing you|before you|your mug|your cup|your hand|you sit|you step|you knock|you peer|you look)\b/i.test(lower);

        if (/\b(aboard the skiff|in the boat|at the oars|at the sculls|stern of the boat|gliding along the river|rowing together|pulling at the oars)\b/i.test(lower) || /\b(skiff|boat|punt)\b/i.test(settingLower)) {
            return isDirectVisit || hasSecondPersonDirect
                ? 'First-person eye-level viewpoint from aboard the wooden skiff looking across the oars and sunlit Thames water'
                : 'Low water-level storybook perspective from alongside the painted wooden skiff gliding on the River Thames';
        }

        if (isDirectVisit || hasSecondPersonDirect) {
            if (indoorOutdoor === 'indoor') {
                return 'First-person eye-level visitor perspective looking warmly across the room and table directly toward the companion';
            }
            return 'First-person eye-level visitor perspective looking directly toward the companion in the immediate foreground';
        }

        if (/\b(wild\s*wood|snowdrift|gnarled|oak\s*trees|boughs|tunnel|burrow)\b/i.test(lower + ' ' + settingLower)) {
            return 'Grounded low eye-level Edwardian storybook perspective framed at woodland-creature height';
        }

        return 'Classic eye-level Edwardian storybook medium composition';
    }

    function splitIntoPresentSentences(prose) {
        if (!prose) return [];
        const absentOrHypothetical = /\b(used to|once had|once owned|left behind|left it at|back at|missing|without any|remembered|recalled|dreamed of|wish(?:ed)? (?:i|we|he|she) had|never seen|have you seen|heard about|rumours?|rumors?|talked about|spoke of|tales of|stories of|told (?:you|him|me) about)\b/i;

        // First strip ONLY quoted dialogue spans that discuss absent/past/rumored things,
        // preserving narrator action clauses right outside the quotation marks!
        const cleanedQuotes = prose.replace(/(["“])([^"”]{3,280})(["”])/g, (full, openQ, inner, closeQ) => {
            if (absentOrHypothetical.test(inner)) {
                return '';
            }
            return full;
        });

        const rawSentences = cleanedQuotes.split(/(?<=[.!?])\s+|\n+/);
        return rawSentences
            .map(s => s.replace(/\s+/g, ' ').trim())
            .filter(s => s.length > 2 && !absentOrHypothetical.test(s));
    }

    function extractExplicitlyVisibleItems(narrativeText, knapsackInventory = []) {
        const prose = stripMetaFromNarrative(narrativeText);
        if (!prose) return [];
        const activeSentences = splitIntoPresentSentences(prose);
        const activeProse = activeSentences.join(' ');
        if (!activeProse) return [];

        const found = [];
        const seenLower = new Set();
        const addItem = (label) => {
            const clean = sanitizeVisualPhrase(label, 70);
            if (!clean) return;
            const key = clean.toLowerCase();
            if (!seenLower.has(key)) {
                seenLower.add(key);
                found.push(clean);
            }
        };

        // 1. Prioritize actual knapsack items ONLY when explicitly mentioned in the active scene prose
        if (Array.isArray(knapsackInventory)) {
            for (const invItem of knapsackInventory) {
                const rawItem = String(invItem || '').trim();
                if (!rawItem) continue;
                const coreTokens = rawItem.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !['with', 'from', 'that', 'this', 'very', 'little', 'small', 'large'].includes(w));
                const exactMatch = activeProse.toLowerCase().includes(rawItem.toLowerCase());
                const tokenMatch = coreTokens.length > 0 && coreTokens.some(tok => new RegExp(`\\b${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?\\b`, 'i').test(activeProse));
                if (exactMatch || tokenMatch) {
                    addItem(rawItem);
                }
            }
        }

        // 2. Concrete 1908 scene props explicitly present in current prose sentences
        const propDetectors = [
            { regex: /\b(iron\s*lantern|brass\s*lantern|lantern|oil\s*lamp|candle(?:stick)?)\b/i, label: 'glowing iron lantern' },
            { regex: /\b(wicker\s*(?:picnic\s*)?hamper|picnic\s*basket|hamper)\b/i, label: 'wicker picnic hamper' },
            { regex: /\b(copper\s*kettle|kettle|teapot)\b/i, label: 'steaming copper kettle and teapot' },
            { regex: /\b(mug|mugs|teacup|cup\s+of\s+tea|cocoa|ginger\s*beer|mulled\s*ale)\b/i, label: 'steaming mugs on the table' },
            { regex: /\b(crumpets?|buttered\s*toast|toast|jam\s*tart|sandwiches?|cold\s*chicken|cheese)\b/i, label: 'plate of Edwardian tea-time fare' },
            { regex: /\b(canary[\s-]*yellow\s*caravan|gypsy\s*caravan|caravan)\b/i, label: 'bright canary-yellow gypsy caravan' },
            { regex: /\b(motor[\s-]*car|automobile|headlamps?|steering\s*wheel)\b/i, label: '1908 brass-trimmed vintage motor-car' },
            { regex: /\b(blue[\s-]*and[\s-]*white\s*(?:skiff|boat)|skiff|rowing\s*boat|sculls?|oars?)\b/i, label: 'painted blue-and-white wooden rowing skiff with oars' },
            { regex: /\b(parchment\s*map|river\s*map|county\s*map|folded\s*map)\b/i, label: 'folded parchment river map' },
            { regex: /\b(pocket\s*watch|brass\s*watch)\b/i, label: 'brass pocket watch' },
            { regex: /\b(leather[\s-]*bound\s*book|almanac|notebook|volume|bookshelf|letter|note)\b/i, label: 'leather-bound Edwardian book or note' },
            { regex: /\b(walking\s*stick|ash\s*stick|cudgel)\b/i, label: 'stout ash walking stick' },
            { regex: /\b(driving\s*goggles|goggles)\b/i, label: 'brass motoring goggles' },
            { regex: /\b(whitewash\s*brush|paintbrush|bucket\s+of\s+whitewash)\b/i, label: 'whitewash brush and pail' }
        ];

        for (const pd of propDetectors) {
            if (found.length >= 4) break;
            if (pd.regex.test(activeProse)) {
                // Avoid duplicate if knapsack already covered the same prop noun
                const alreadyCovered = found.some(existing => pd.regex.test(existing));
                if (!alreadyCovered) {
                    addItem(pd.label);
                }
            }
        }

        return found.slice(0, 4);
    }

    function buildSceneVisualSpec(params = {}) {
        const stateUpdate = params.stateUpdate && typeof params.stateUpdate === 'object' ? params.stateUpdate : null;
        const sv = stateUpdate && stateUpdate.sceneVisual && typeof stateUpdate.sceneVisual === 'object' ? stateUpdate.sceneVisual : null;
        const narrativeText = stripMetaFromNarrative(params.narrativeText || '');
        const optionKey = String(params.optionKey || '');
        const gameState = params.gameState && typeof params.gameState === 'object' ? params.gameState : {};
        const inventory = Array.isArray(params.inventory) ? params.inventory : [];
        const season = String(params.season || 'spring').toLowerCase();

        // Priority 1: Structured sceneVisual directly from the AI Games Master (highest fidelity)
        if (sv && (sv.setting || sv.action || (Array.isArray(sv.present) && sv.present.length > 0))) {
            const rawSetting = sanitizeVisualPhrase(sv.setting || gameState.currentLocation || 'the Thames riverbank', 120);
            const indoorOutdoor = inferIndoorOutdoor(rawSetting, narrativeText);
            const cleanSetting = rawSetting.replace(/^(?:indoor|outdoor)\s*[—–\-:]\s*/i, '').trim() || rawSetting;
            const presentRaw = Array.isArray(sv.present) ? sv.present : [];
            const present = presentRaw
                .map(p => enrichCharacterWithCanonicalSheet(p))
                .filter(Boolean)
                .slice(0, 4);
            const itemsRaw = Array.isArray(sv.items) ? sv.items : [];
            const items = itemsRaw
                .map(it => sanitizeVisualPhrase(it, 70))
                .filter(Boolean)
                .slice(0, 5);
            const perspective = sanitizeVisualPhrase(sv.perspective, 140) || inferPerspective({
                optionKey,
                narrativeText,
                setting: cleanSetting,
                indoorOutdoor,
                presentNames: present
            });
            const action = sanitizeVisualPhrase(sv.action, 140) || 'in a quiet Edwardian moment together';
            const lighting = sanitizeVisualPhrase(sv.lighting, 100) || buildDefaultLighting(indoorOutdoor, gameState.daySegment, gameState.thamesWeather);
            const captionTitle = cleanSetting.length > 68 ? cleanSetting.slice(0, 65).replace(/\s+\S*$/, '') + '…' : cleanSetting;

            return {
                source: 'stateVisual',
                setting: cleanSetting,
                indoorOutdoor,
                perspective,
                present,
                action,
                items,
                lighting,
                season,
                captionTitle,
                summaryText: `${cleanSetting} (${indoorOutdoor}) — ${present.length ? present.map(p => p.split('(')[0].trim()).join(', ') : 'quiet scene'}${items.length ? ' · Items: ' + items.join(', ') : ''}`
            };
        }

        // Priority 2: Explicit **SCENE:** tag inside the narrative
        const sceneMatch = (params.narrativeText || '').match(/\*\*SCENE:\*\*\s*(.+?)(?=\n|$)/i);
        let explicitTag = sceneMatch ? sanitizeVisualPhrase(sceneMatch[1], 180) : '';

        // Priority 3 (and enrichment for Priority 2): Strictly analyze narrativeText ONLY (never userContext)
        const activeSentences = splitIntoPresentSentences(narrativeText);
        const activeProse = activeSentences.join(' ') || narrativeText;

        let setting = '';
        let action = '';
        let tagPerspective = '';

        if (explicitTag) {
            const segs = explicitTag.split(/\s+[—–]\s+|\s+-\s+/).map(s => s.trim()).filter(Boolean);
            if (segs.length >= 3) {
                setting = segs[0];
                tagPerspective = segs[1];
                action = segs.slice(2).join(', ');
            } else if (segs.length === 2) {
                setting = segs[0];
                action = segs[1];
            } else {
                setting = segs[0];
            }
        }

        if (!setting) {
            setting = sanitizeVisualPhrase(gameState.currentLocation || '', 110);
        }
        if (!setting) {
            const fallbackSettings = {
                'visit-badger': "Indoor — Mr. Badger's red-brick underground kitchen in the Wild Wood",
                'visit-ratty': "Outdoor — Water Rat's riverside cottage jetty beside the River Thames",
                'visit-moley': "Indoor — Mole's snug underground parlor at Mole End",
                'visit-toad': "Outdoor — The grand Tudor courtyard entrance of Toad Hall",
                'roleplay-visitor': "Indoor — Water Rat's cozy lantern-lit riverside parlor",
                'text-adventure': "Outdoor — The sunlit River Thames riverbank beneath weeping willows"
            };
            setting = fallbackSettings[optionKey] || 'Outdoor — The peaceful River Thames riverbank beneath weeping willows';
        }

        const indoorOutdoor = inferIndoorOutdoor(setting, activeProse);
        const cleanSetting = setting.replace(/^(?:indoor|outdoor)\s*[—–\-:]\s*/i, '').trim() || setting;

        // Detect ONLY characters physically present in active narrative sentences (not merely asked about by user)
        const present = [];
        const checkSource = explicitTag ? `${explicitTag} ${activeProse}` : activeProse;
        for (const charDef of CANONICAL_CHARACTER_SHEETS) {
            if (charDef.regex.test(checkSource)) {
                present.push(charDef.sheet);
            }
        }
        // Scenario host anchor if prose used only pronouns ("he poured tea")
        if (present.length === 0) {
            const hostMap = {
                'visit-badger': 'badger',
                'visit-ratty': 'ratty',
                'visit-moley': 'mole',
                'visit-toad': 'toad',
                'roleplay-visitor': 'ratty'
            };
            const hostId = hostMap[optionKey];
            if (hostId) {
                const hostSheet = CANONICAL_CHARACTER_SHEETS.find(c => c.id === hostId);
                if (hostSheet) present.push(hostSheet.sheet);
            } else if (optionKey === 'text-adventure') {
                present.push(CANONICAL_CHARACTER_SHEETS[2].sheet, CANONICAL_CHARACTER_SHEETS[1].sheet);
            }
        }

        const items = extractExplicitlyVisibleItems(activeProse, inventory);
        const perspective = tagPerspective || inferPerspective({
            optionKey,
            narrativeText: activeProse,
            setting: cleanSetting,
            indoorOutdoor,
            presentNames: present
        });

        if (!action) {
            // Pull a faithful short visual beat from the first present-scene sentence instead of a canned trope
            const visualSentence = activeSentences.find(s => s.length >= 25 && s.length <= 180) || activeSentences[0] || '';
            action = sanitizeVisualPhrase(visualSentence, 130) || 'sharing a warm Edwardian moment';
        }

        const lighting = buildDefaultLighting(indoorOutdoor, gameState.daySegment, gameState.thamesWeather);
        const captionTitle = cleanSetting.length > 68 ? cleanSetting.slice(0, 65).replace(/\s+\S*$/, '') + '…' : cleanSetting;

        return {
            source: explicitTag ? 'sceneTag' : 'narrativeFallback',
            setting: cleanSetting,
            indoorOutdoor,
            perspective,
            present: present.slice(0, 3),
            action,
            items,
            lighting,
            season,
            captionTitle,
            summaryText: `${cleanSetting} (${indoorOutdoor}) — ${present.length ? present.map(p => p.split('(')[0].trim()).join(', ') : 'pastoral view'}${items.length ? ' · Items: ' + items.join(', ') : ''}`
        };
    }

    function buildDefaultLighting(indoorOutdoor, daySegment = 'Morning', thamesWeather = '') {
        const seg = String(daySegment || 'Morning').toLowerCase();
        const weather = String(thamesWeather || '').trim();
        if (indoorOutdoor === 'indoor') {
            if (seg.includes('night') || seg.includes('dusk')) {
                return 'warm flickering fireplace hearthlight and soft amber lantern glow across cozy indoor shadows';
            }
            return 'warm cozy indoor hearthlight with soft natural daylight filtering gently through a small cottage window';
        }
        const outdoorLight = {
            morning: 'crisp morning sunlight with soft river mist',
            afternoon: 'warm golden afternoon sunlight and dappled willow shade',
            dusk: 'amber twilight dusk glow reflecting on calm water',
            'hearth-night': 'moonlit evening glow and warm lantern light'
        }[seg] || 'gentle English daylight';
        return weather ? `${outdoorLight}, ${weather.toLowerCase()}` : outdoorLight;
    }

    function buildHarmonizedImagePrompt(sceneSpecOrText, opts = {}) {
        const chosenStyle = opts.style || 'shepard';
        const visualModifier = sanitizeVisualPhrase(opts.visualModifier || '', 60);
        const aspectRatio = opts.aspectRatio || '16:9';
        const compactForUrl = Boolean(opts.compactForUrl);
        const activeSeason = String(opts.season || (sceneSpecOrText && sceneSpecOrText.season) || 'spring').toLowerCase();

        const stylePrefixes = {
            shepard: 'Classic 1908 E.H. Shepard pen-and-ink and delicate watercolor storybook illustration.',
            rackham: 'Arthur Rackham 1908 English Golden Age ink and muted watercolor storybook illustration.',
            potter: 'Beatrix Potter delicate Edwardian English pastoral watercolor illustration.',
            'golden-age': 'Edwardian Golden Age Thames pastoral watercolor illustration.'
        };
        const styleHeader = stylePrefixes[chosenStyle] || stylePrefixes.shepard;

        const outdoorSeasonMap = {
            spring: 'fresh springtime willow buds, meadow cowslips, soft English spring air',
            summer: 'lush midsummer green riverbanks, water-lilies, warm Thames sunshine',
            autumn: 'mellow russet and amber autumn foliage, fallen leaves, crisp cider air',
            winter: 'crisp winter frost, bare snow-dusted branches, silver winter air'
        };

        // Support either structured SceneVisualSpec or legacy string
        if (sceneSpecOrText && typeof sceneSpecOrText === 'object') {
            const spec = sceneSpecOrText;
            const isIndoor = spec.indoorOutdoor === 'indoor';
            const parts = [styleHeader];
            if (spec.perspective) parts.push(`Perspective: ${sanitizeVisualPhrase(spec.perspective, 130)}.`);
            parts.push(`Setting (${isIndoor ? 'Interior' : 'Exterior'}): ${sanitizeVisualPhrase(spec.setting, 110)}.`);
            if (Array.isArray(spec.present) && spec.present.length > 0) {
                parts.push(`Characters physically present: ${spec.present.join('; ')}.`);
            }
            if (spec.action) {
                parts.push(`Moment: ${sanitizeVisualPhrase(spec.action, 140)}.`);
            }
            if (Array.isArray(spec.items) && spec.items.length > 0) {
                parts.push(`Visible items to feature accurately: ${spec.items.join(', ')}.`);
            }
            if (isIndoor) {
                parts.push(`Lighting: ${sanitizeVisualPhrase(spec.lighting, 100)}. Strictly interior architecture; do not place outdoor trees or open sky indoors.`);
            } else {
                const seasonCue = outdoorSeasonMap[activeSeason] || outdoorSeasonMap.spring;
                parts.push(`Atmosphere & Lighting: ${sanitizeVisualPhrase(spec.lighting, 90)}, ${seasonCue}.`);
            }
            if (visualModifier) {
                parts.push(`Style note: ${visualModifier}.`);
            }
            parts.push(`Composition (${aspectRatio}): sepia ink linework, authentic soft watercolor wash, strictly faithful to the narrative with ONLY the listed figures and items, no unmentioned characters or anachronisms, no text or watermarks.`);

            const fullPrompt = parts.join(' ');
            if (compactForUrl && fullPrompt.length > 440) {
                return `${styleHeader} ${spec.perspective}. ${spec.present.slice(0, 2).join(' and ')} — ${spec.action} in ${spec.setting} (${isIndoor ? 'interior hearthlight' : (outdoorSeasonMap[activeSeason] || 'spring')})${spec.items.length ? ', featuring ' + spec.items.slice(0, 3).join(', ') : ''}. Faithful 1908 watercolor, no extra props, no text.`.slice(0, 440);
            }
            return fullPrompt;
        }

        // Legacy string fallback
        const cleanDesc = sanitizeVisualPhrase(String(sceneSpecOrText || 'pastoral riverbank scene'), 240);
        const indoorOutdoor = inferIndoorOutdoor(cleanDesc, cleanDesc);
        const atmosphere = indoorOutdoor === 'indoor'
            ? 'warm cozy Edwardian hearthlight and soft indoor shadows, strictly interior setting'
            : (outdoorSeasonMap[activeSeason] || outdoorSeasonMap.spring);
        let prompt = `${styleHeader} ${cleanDesc}. Atmosphere: ${atmosphere}.`;
        if (visualModifier) prompt += ` ${visualModifier}.`;
        prompt += ` Composition (${aspectRatio}): delicate sepia ink outlines, soft watercolor wash, consistent 1908 storybook proportions, strictly faithful to described items with no unmentioned objects or text.`;
        return compactForUrl ? prompt.slice(0, 440) : prompt;
    }

    const exported = {
        buildSystemInstruction,
        parseStateUpdateJSON,
        extractPlayerNameFromInput,
        extractOptionsFromNarrative,
        resolveBcp47ForVoice,
        CANONICAL_CHARACTER_SHEETS,
        enrichCharacterWithCanonicalSheet,
        inferIndoorOutdoor,
        inferPerspective,
        extractExplicitlyVisibleItems,
        buildSceneVisualSpec,
        buildHarmonizedImagePrompt
    };

    global.WILLOWS_PROMPTS = exported;
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = exported;
    }
})(typeof window !== 'undefined' ? window : globalThis);
