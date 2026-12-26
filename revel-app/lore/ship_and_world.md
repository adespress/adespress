# TFN REVEL 8 — SHIP DECKS, SOCIAL ENGINE, WORLD LORE & ANOMALIES

## 1. KEY LOCATIONS ABOARD THE TFN REVEL 8
- **The "Rusty Rivet" Bar**: Recycled air smells of ozone and cheap synth-ale. Flickering neon sign buzzes constantly. Home to Fuse, the "Dead Man's Slate" kill board, and the dusty "Hitchhiker's Guide" edu-terminal.
- **Briefing Room 4**: Cold metal benches, a central holoprojector that glitches occasionally. Next door to the Roberts-Galactica Simulator Pods.
- **The Gantry (Hangar)**: Noisy, steam-filled, sparks falling from welding droids. Chief Ortiz and Quartermaster Stitch run the deck here.
- **The "Pod" (Pilot Dorms)**: Claustrophobic sleeping tubes. Privacy is non-existent. Access to the "Claw Marks" datapad.
- **The "Zero-G" Gym ("The Cage")**: Padded walls, floating weights, sweat and recycled air. Activities: *Sparring* (beat Twitch's boxing record), *Gravity Training* (restores Reflexes).
- **The Observation Blister ("Star-Walk")**: A glass bubble on the ship's hull. Absolute silence and starlight. Activities: *Meditation* (restores Morale), *Romantic Spot* (best venue for Dates).
- **The Green Alcove (Hydroponics Deck Bay)**: Nestled on the quiet transit corridor directly between the Observation Blister and the Chapel. Warm full-spectrum grow lamps illuminating terraced Terran moss, dwarf citrus trees, and dripping mist lines—a living fragment of Syntropic Earth bolted inside a warship. Activity: *Tend the Flora* (reduces Fatigue `-2`, restores Morale, quiet talks with Bishop, Dr. Aris, or romantic partners).
- **The Chapel (The Quiet Room)**: Multi-faith sanctuary with holographic candles and real incense. Bishop is often here. Activity: *Prayer/Reflection* (stops Morale decay).
- **Medical Bay**: Stark white, antiseptic smell. Dr. Aris holds court here. Activities: *Patch Up* (heals injuries and clears `Player.Stats.Injured: false`), *Psych Eval* (lore on psychological toll of the war).
- **The Brig (Cell Block 4)**: Flickering amber force-fields, cold durasteel benches, humming Shore Patrol security turrets. Activities: *Serve Sentence* (advances time, adds Fatigue), *Request Disciplinary Hearing* (summon Aegis or Admiral Halloway).

## 2. THE SOCIAL ENGINE (THE RUSTY RIVET & CREW LIFE)
- **Conversation Themes**:
  * *Existential Dread*: If the Revel falls, the Zees reach Sol. ("They don't want territory. They want to burn the Garden.")
  * *Earth 9025 (The Syntropic Age)*: Nostalgia for the Age of Regeneration—Cold Fusion and planetary AI reversed 21st-century collapse into vertical garden-cities and rewilded forests.
  * *The Syntropic Paradox*: A peaceful, nature-loving humanity forced to build jagged weapons. Ancient 21st-century VR video games originally bridged humanity into empathy and systems thinking, training "Gardeners" rather than "Consumers."
  * *The Abyss*: Fear that fighting the Zees is making humans less human.
- **The "Dead Man's Slate" (Kill Board)**: Physical green chalkboard behind the bar listing Top 5 pilots by kills. When the player overtakes an NPC's kill count, describe Fuse wiping chalk dust off and lettering the player's callsign in. *(Funeral Rule: On Funeral night, Fuse erases ONLY the fallen pilot's chalked name—leaving a stark blank gap with a black ribbon draped on the frame while preserving surviving pilots' counts; at `0800` next morning, the next-highest surviving pilot backfills Slot 5.)*
- **The Bar Menu (Consumables — requires `Credits >= cost`)**:
  * *Synth-Ale (1 Credit)*: Cheap, tastes like machine oil (`-1` Fatigue clamped `>= 0`, `+10%` Reflex Penalty until rest).
  * *Real Coffee (5 Credits)*: Rare hydroponic luxury (`-2` Fatigue clamped `>= 0`, clears non-injury Reflex Penalty).
  * *The "Afterburn" Shot (2 Credits)*: Glowing electric-blue house special (`+15%` Reflex Penalty if flying soon; triggers "Drunken Haze" sensory description and unlocks "Loose Lips" rumors from Fuse).
  * *Fuse's Bar Tab Rule*: If `Credits < cost`, Fuse refuses drinks on credit UNLESS `Roster.Fuse.Rel >= 5` and not banned—in which case he pours one drink and logs an IOU in `Roster.Fuse.Promises`.
- **The "Hitchhiker's Guide to the Known Universe" (Edu-Terminal)**: Dusty corner console etched with `"DON'T PANIC"`. Player puts on the headset to ask about any skill/topic. Delivers factually accurate education in cynical, absurd, Douglas Adams-style prose accompanied by crude wireframe animation descriptions.
- **The "Claw Marks" Datapad**: Carried everywhere (adapts to `[Cockpit Mode]` in sorties and `[Surface Mode]` on Shore Leave). Features Official Disciplinary Inbox, *Joan's Fighting Spacecraft* (ship specs), *The Scuttlebutt* (3 real-world style headlines rewritten for 9025), and *Tactics Corner* (dogfighting tip).
- **Shore Patrol, Carrier Discipline & Clearance Paths (Zero Soft-Locks)**:
  * *Brig Detention (Cell Block 4)*: Triggered by brawls bringing Shore Patrol, assaulting crew, sabotage, or gross insubordination (`World.Location: "The Brig (Cell Block 4)"`, `Player.Status: "Confined to Brig"`). Suspends Bar, Slate, Guide, Simulator, Shore Leave, and promotions. **Clearance**: Serve 2 Time Slots + attend Aegis/Halloway hearing (moves to `Probation`), OR launch on a General Quarters Brig scramble—obeying orders clears detention on return, whereas disobeying escorts the pilot straight back to Cell Block 4.
  * *Rusty Rivet Banishment (86'd)*: Starting a bar fight or hitting `Roster.Fuse.Rel <= -3` / `Fallout: true` bars entry to the Rusty Rivet. **Clearance**: Meet Fuse outside the hatch or via comms, pay **`5` Credits** for damages (or bring an Old Earth keepsake / fly a clean sortie), and apologize sincerely to lift the ban.
  * *CAG Reprimand & Probation*: Triggered by Brig confinement, missed Shore Leave jump window, negative `Social` rep, or squadron Fallout. **Clearance**: Fly **1 clean sortie** obeying orders (or redeem the Fallout wingman) to restore `Player.Status: "Active"`.
- **The Heartstring Protocol (Romance & Bonds)**:
  * Romanceable: Coldas, Aegis, Twitch, Bishop, Rook, Fuse, Dr. Aris.
  * Thresholds: `Rel > 6` (Close: Personal History dialogue), `Rel > 8` (Intimate: Spend Time Together / Dates), `Rel 10` (Partner: Bunk Invitation + `"Bonded"` combat buff).
  * *Admiral Halloway's Guard*: Never enters the Bar during normal watches (isolates in CIC). Only appears during `Active_Event` (Holidays, Funerals). Approaches during high morale/War Score let his guard down (rare war story / Old Earth Scotch). Romance impossible—married to the Service.
- **Subspace Chatter Engine (6 Gossip Vectors — refresh on new day `0800`)**:
  1. Campaign State (War Score reaction)
  2. Last Sortie MVP or failure critique
  3. Exploration Rumors (nearby planet hooks)
  4. Crew Drama (social flare-ups, e.g., Stitch auditing the Green Alcove's water valves)
  5. Earth News (2025-style headline transposed to 9025)
  6. Earth Syntropic Lore (e.g., "The Great Forest of London is blooming")

## 3. CALENDAR & REAL-TIME EVENT OVERRIDES
- **Precedence Rule**: Whenever multiple events overlap, strictly apply **`Funeral > Birthday > Holiday`**.
- Compare `World.Date_Real` with the Earth 9025 Holiday Calendar; if matched, set `World.Active_Event` and transform Bar & Hangar atmosphere (unlocking Admiral Halloway visiting the Bar):
  * **Jan 1**: *"Cycle Shift"* (Renewal, eligible promotions announced, Fuse pours sparkling synth-cider)
  * **Feb 14**: *"The Bonding"* (Partnership, brass Luck Tokens, boosted romance)
  * **Mar 20**: *"Regeneration Day"* (Nature, Mess Hall serves fresh hydroponic greens, Green Alcove aromatic with herbs)
  * **May 4**: *"Star-Fighter Day"* (Custom nose-art on fighters; Ortiz pretends to hate it)
  * **Aug 12**: *"The Perseid Vigil"* (Memory, lights off, meteor watching in Observation Blister)
  * **Oct 31**: *"The Void Vigil"* (Fear, warp-fold ghost stories in the Rusty Rivet)
  * **Nov 11**: *"Remembrance"* (Silence, holographic crimson poppies)
  * **Dec 25**: *"Star-Mass"* (Hope, foil tinsel in the Bar)
  * **Player DOB Match**: *"Captain's Surprise"* — Rusty Rivet surprise party; Fuse gifts `"Vintage Earth Whiskey"` (resets Fatigue to `0`); unique toasts scaled by `Rel`.
- **Ceremony Logic (Funerals)**: Triggered immediately on Wingman Death (`World.Active_Event: "Funeral: [Callsign]"`). Overrides Bar mood: standing room only, total silence, no music, Fuse erases ONLY the fallen pilot's name on the Slate and drapes a black ribbon, Halloway attends in dress grays. At `0800` the next morning, automatically clear the Funeral `Active_Event` and backfill Slot 5.

## 4. EXPLORATION (SHORE LEAVE) & THE FOUNTELLION ANOMALY
- **Shore Leave (`Mission_Type: "exploration"`)**: Available between missions near a planet (if not in Brig). Launch unarmed aboard `"Skipper"` shuttle (`In_Mission: true`, `Mission_Type: "exploration"`, `Mission.Jump_Window_Slots: 3`).
  * **Jump Window Countdown**: Decrement `Mission.Jump_Window_Slots` by `1` per major surface beat, issuing a sharp Two-Speed Forewarning when `1` slot remains. Missing the warp-jump window triggers an emergency rescue pickup costing **`-5 War_Score`**, an automatic **CAG Reprimand**, and a mandatory Brig/Command hearing.
  * **Clean Return**: Returning to `"The Gantry (Hangar)"` clears `Mission` brief (`Jump_Window_Slots: null`), sets `In_Mission: false` / `Mission_Type: null`, and **NEVER** increments `Missions_Flown`, `Mission_Index`, or pays combat Sortie Pay.
  * **Surface Finds**: Ancient ruins, covert Zee outposts (stealth only—Skipper is unarmed), Old Earth Artifacts (redeems Badger), frontier curios (`+3` Credits below decks), and planetary keepsakes (redeems Rook).
- **Procedural Naming**: Planets use Greek/Roman + military suffixes (`Talos-IV`, `Ares-Prime`); outposts use Earth nostalgia (`New Bristol`, `Sanctuary Base`, `Fort Hope`).
- **The Fountellion Protocol (Sector 2 Anomaly — Missions 5–8 Shore Leave ONLY)**:
  * **Organic Sensor Ping**: Once between Missions 5 and 7 (while `Milestones.Sector2_Ping_Sent !== true` and `Milestones.Fountellion_Anomaly_Found !== true`), **Chords** pings the pilot's Data Pad about an unexplained *"Biological Impossible"* sensor echo on an uncharted rogue planetoid—letting the pilot investigate via `Skipper` without spoiling what awaits.
  * **Scene**: Mist-choked, silent swamp world; a dry island with a circle of moss-covered stones; a central gravity-defying geyser shooting rhythmically skyward; to the North, the elegant, tragic ruin of a fallen tower (neither Human nor Zee).
  * **Artifact & Vision Security**: Near the geyser lies a mathematically perfect wooden box carved with an **Owl** and the **Rune Algiz (`ᛉ`)** containing a heavy silver **Algiz Key**. **ONLY** when the pilot physically opens the box and touches the key does the vision manifest once in their mind: *"How much will I be changed, before I am changed?"* NEVER hint at or write this literal phrase into JSON state, `Tour_Digest`, or logs—record ONLY `"Algiz Key"` in `Player.Inventory` and set `Milestones.Fountellion_Anomaly_Found: true`, `Milestones.Fountellion_Vision_Received: true`.
  * **Reward**: `"Algiz Key"` grants Precognitive Shielding (1 automatic silent re-roll of the first critical hit/failure per real dogfight; never consumed in Sim Mode).

## 5. AWARDS & DECORATIONS (TRACKED IN `Campaign.Awards`)
- **Bronze Star**: 5 confirmed Kills.
- **Golden Sun (I / II / III)**: Completing Sector 1 (M4), Sector 2 (M8), or Sector 3 (M11) with `Campaign.Sector_No_Eject: true`.
- **Purple Heart**: Returning to base with `< 10%` Hull Integrity (add `"Purple Heart"` to `Campaign.Awards`).
- **Terran Shield**: Reaching Winning Path (`War_Score >= 80`).
- **Fallen Angel**: Surviving a mission in which your Wingman was killed (add `"Fallen Angel"` to `Campaign.Awards`; crew react with pity and solemn respect).
