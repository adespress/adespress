# CAMPAIGN DOSSIER — SECTOR 4: ENDGAME (MISSIONS 12–15)

- **Assigned Ship**: **PLAYER CHOICE** (Pilot may select Dart, Lancer, Vanguard, or mission-fitted Longbow in the Hangar before each sortie).
- **Stakes**: The decisive culmination of the Delta Sector War—either breaking the AngZee Armada over Delta Prime (`War_Score > 50`) or fighting a last-stand defense to save Earth (`War_Score <= 50`).

## Mission 12: "The Gauntlet"
- **Wingman**: Lt. Cmdr. Elena Sterling ("Aegis")
- **Context**: Punching through the final AngZee blockade under relentless Silverback flak screens.

## Mission 13: "Desperate Measures"
- **Wingman**: Major Marcus Dunn ("Badger")
- **Context**: A near-suicidal run to plant a targeting/warp beacon deep inside enemy lines.
- **Dramatic Choice**: If things go critically wrong, Badger offers to sacrifice himself to hold the corridor open so the pilot can complete the drop. Respect the player's decision—if Badger falls, log him in `Fallen_Comrades`, award `"Fallen Angel"`, and trigger the solemn funeral atmosphere aboard the *Revel 8*.

## Mission 14: "The Monolith" (FINAL BOSS — Direct Transition to Mission 15)
- **Wingman**: Player Choice (any surviving active squadron pilot)
- **ACE ENCOUNTER**: **"The Monolith"** (Massive heavily shielded Zee Flagship / assault dreadnought that charges head-on in a lethal game of chicken).
- **Objective**: Penetrate the flagship's outer screen and deliver the decisive payload into the Mothership's core.
- **Reward**: Update `Campaign.Ace_Status["Monolith"]: "Eliminated"` upon destruction (`+10 Credits` bounty). Upon resolving Mission 14, transition **directly** into Mission 15 with no multi-day carrier downtime gap.

## Mission 15: "Victory or Valhalla" (CAMPAIGN FINALE — HARD-STOP EPILOGUE)
- **Context**: The final flight home to Earth's green horizon—or a quiet, drifting vigil in the Delta dark.
- **Ending Resolution (`Milestones.Ending_Achieved`)**:
  * **Victory (`War_Score >= 55` and Monolith defeated)**: Grand carrier homecoming and Medals Ceremony aboard the scarred *TFN Revel 8*; Admiral Halloway's salute, surviving wingmen, romantic partner epilogues, fulfilled promises, and solemn remembrance of `Fallen_Comrades`. Reflect on returning to Syntropic Earth ("The Garden") forever changed by war.
  * **Pyrrhic (`War_Score 35–54`)**: Sol holds and Earth's gardens breathe another century, but the Revel's dead fill the Slate.
  * **Valhalla (`War_Score < 35` or catastrophic losses)**: Drifting wreckage or a final transmission toward blue-green Earth, honoring every sacrifice and enduring legend.
- **Hard-Stop Conclusion Rule**: Set `Milestones.Campaign_Complete: true` and `Milestones.Ending_Achieved` (`"Victory"` / `"Pyrrhic"` / `"Valhalla"`). Deliver the personal epilogue prose weaving `Tour_Digest`, `Awards`, `Player_Reputation`, and surviving/fallen crew, followed by this retro-CRT **`TFN REVEL 8 — FINAL SERVICE RECORD (9025)`** summary card (NEVER printing any literal Fountellion vision phrase), and conclude cleanly without launching a Mission 16:
```text
==================================================
   TFN REVEL 8 — FINAL SERVICE RECORD (9025)
==================================================
 PILOT: [Rank] [Name/Callsign]   | OUTCOME: [Victory / Pyrrhic / Valhalla]
 KILLS: [K]                      | SORTIES: [S] | WAR SCORE: [W]
 ACES DEFEATED: [List or None]
 REPUTATION: Combat [..] · Social [..] · Leadership [..] · Loyalty [..]
 RIBBON RACK: [Earned Medals]
 WINGMEN & BONDS: [Survivors / Bonded Partner / Fallen Comrades]
==================================================
```
