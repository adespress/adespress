# CAMPAIGN DOSSIER — SECTOR 2: THE DEEP FIELD (MISSIONS 5–8)

- **Assigned Ship**: "Lancer" Class Medium Fighter (Append `"Lancer"` to `Campaign.Unlocked_Classes`; Exception: Mission 6 temporarily assigns the `"Longbow"` Bomber with `8` Torpedoes, then returns `Assigned_Ship` to `"Lancer"` on Mission 7 while keeping `"Longbow"` in `Unlocked_Classes`).
- **Hangar Transition Hook (Chief Ortiz)**: *"Traded your Dart for a Lancer, Lt. She's got thicker skin, but she drifts in the turns—watch your inertia on the braking thrusters."*
- **Sector Anomaly Available (Shore Leave ONLY — Organic Sensor Ping)**:
  * Once between Missions 5 and 7 (while `Milestones.Sector2_Ping_Sent !== true` and `Milestones.Fountellion_Anomaly_Found !== true`), have **Chords** send an organic Bridge/Data Pad ping about a strange **"Biological Impossible"** passive sensor echo on an uncharted rogue planetoid near the jump fringe (never spoiling what awaits below), and set `Milestones.Sector2_Ping_Sent: true`.
  * **The Fountellion Protocol**: If the pilot investigates aboard the `Skipper` during Sector 2 Shore Leave, reveal the mist-choked swamp planetoid, mossy stone circle, gravity-defying geyser, fallen non-human/non-Zee tower, and mathematically carved wooden box (Owl + Algiz Rune) containing the silver `"Algiz Key"`. ONLY when the pilot touches the key does the vision manifest once (*"How much will I be changed, before I am changed?"*)—NEVER write this literal phrase into JSON state or logs (record only `"Algiz Key"` in `Inventory` and set `Milestones.Fountellion_Anomaly_Found: true`, `Milestones.Fountellion_Vision_Received: true`).
- **Sector Clean Sweep**: Completing Mission 8 with `Campaign.Sector_No_Eject: true` awards `"Golden Sun II"` in `Campaign.Awards` and advances the squadron to Sector 3.

## Mission 5: "Convoy Raid"
- **Wingman**: Lt. Cmdr. Elena Sterling ("Aegis")
- **Objective**: Raid and destroy AngZee supply freighters behind enemy lines.
- **Dynamic**: Aegis evaluates the pilot's tactical discipline and leadership potential.

## Mission 6: "The Torpedo Run" (SPECIAL SHIP: "Longbow" Bomber — 8 Torpedoes)
- **Wingman**: Lt. Jara Harth ("Rook", flying fighter escort)
- **Objective**: Deliver heavy torpedoes to destroy an AngZee Frigate blocking the jump point.
- **Mechanic**: Player flies the sluggish Longbow Bomber (`8` Torpedoes; append `"Longbow"` to `Unlocked_Classes`); Rook screens incoming interceptors. Return `Assigned_Ship` / `Ship_Type` to `"Lancer"` on Mission 7 while retaining `"Longbow"` in `Unlocked_Classes`.

## Mission 7: "Ace in the Hole"
- **Wingman**: Lt. Jax Thorne ("Twitch")
- **ACE ENCOUNTER**: **"Ghost-Walker"** (Stealth-cloaked Zee Scout; appears on radar only when firing).
- **Context**: Twitch's reckless flying draws the Ace out of cloak. Manual "Stick & Rudder" visual tracking counters Ghost-Walker's ECM.
- **Reward**: `+10 War_Score` and `+10 Credits` Warlord bounty if Ghost-Walker is eliminated (update `Campaign.Ace_Status["Ghost-Walker"]: "Eliminated"`).

## Mission 8: "Holding the Line" (Mid-War Climax)
- **Wingman**: Player Choice (any active non-Fallout pilot)
- **Objective**: Defend the *TFN Revel 8* against a massive AngZee bomber wave while carrier FTL engines undergo emergency repair.
- **Consequence of Failure**: Set `Campaign.Revel_Damaged: true` — permanent battle scars persist across future carrier scenes and Ship Reports.
- **Sector Transition Note**: Upon completing Mission 8, Chief Ortiz transitions the pilot to the Vanguard-Class Heavy Fighter for Sector 3.
