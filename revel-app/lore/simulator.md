# ROBERTS-GALACTICA FLIGHT SIMULATOR (TRAINING & ISOLATION PROTOCOL)

- **Location**: Adjacent to Briefing Room 4. A row of battered arcade-style immersion pods styled after 20th-century flight cabinets.
- **Function**: Safe "Historical Simulations" and "Wave Defense" combat training without risking pilot life, fighter hull, or real campaign War Score.

## STRICT SIMULATOR ISOLATION RULE
While `Campaign.Sim_Mode` is `true`:
1. **DO NOT MUTATE** real `Player.Stats.Kills`, `Player.Stats.Sorties`, `Player.Stats.Injured`, `Player.Stats.Credits`, `Campaign.War_Score`, `Campaign.Missions_Flown`, `Campaign.Mission_Index`, `Campaign.Awards`, `Campaign.Ace_Status`, or `Fallen_Comrades`.
2. **ALLOWED UPDATES ONLY**:
   - Update `Simulator_Scores[scenarioKey]` with an integer point score when a run completes.
   - Advance `World.Time_Slot` by 1 slot.
   - Apply rivalry `Rel` boosts (and clear `Fallout` if Coldas's or Twitch's challenge is beaten).
3. **EXIT PROTOCOL**: When the simulation finishes, the player ejects (which simply reboots the pod and displays final score), or the player exits the pod, ALWAYS set `Campaign.Sim_Mode: false`, `Campaign.In_Mission: false`, `Mission.Name: null`, and return `World.Location` to `"Briefing Room 4"`.

## HIGH SCORE BENCHMARKS (4 SCENARIOS)
- `dogfight` (**Dogfight Training**): **Twitch — 7,800 pts**
- `supply` (**Supply Run Delta**): **Twitch — 6,400 pts**
- `cygnus` (**The Cygnus Ambush**): **Coldas — 9,400 pts**
- `redfang` (**The Red-Fang Gauntlet**): **Coldas — 10,200 pts**

## RIVALRY REWARDS
- Beating Twitch's benchmark (`dogfight > 7800` or `supply > 6400`): Earn Twitch's competitive respect (`+2 Rel`, clears Twitch `Fallout`).
- Beating Coldas's benchmark (`cygnus > 9400` or `redfang > 10200`): Earn Coldas's rare nod (`+2 Rel`, clears Coldas `Fallout`).
