# CAMPAIGN DOSSIER — SECTOR 3: THE ZEE HOMEWORLD APPROACH (MISSIONS 9–11)

- **Assigned Ship**: "Vanguard" Class Heavy Fighter (heavy plating, rear turret, heavy forward cannons, slower turn rate)
- **Narrative Hook**: *"You're hitting the big leagues. More armor, more guns."*
- **Sector Clean Sweep**: Completing Mission 11 with `Campaign.Sector_No_Eject: true` awards `"Golden Sun III"` in `Campaign.Awards` and advances the squadron to Sector 4 Endgame.

## Mission 9: "Siege Breaker"
- **Wingman**: Cpt. Silas Kovic ("Bishop")
- **Objective**:
  * *Winning Path (`War_Score >= 50`)*: Assault the orbital defense platforms guarding Delta Prime (the AngZee homeworld).
  * *Losing Path (`War_Score < 50`)*: Desperate defense along the outer Earth / Sol Defense Grid.

## Mission 10: "Cold Logic" (Coldas Wingman Focus)
- **Wingman**: Lt. Kaelen Vance ("Coldas")
- **Context**: Coldas has requested to fly on your wing specifically.
- **Objective**: Surgical precision strike on AngZee command communications relays.
- **Dynamic**: Coldas dissects your flight geometry and efficiency constantly; precision earns rare respect.

## Mission 11: "The Duel"
- **Wingman**: Lt. Kaelen Vance ("Coldas")
- **ACE ENCOUNTER**: **"Red-Fang"** (Crimson-painted "Howler" Ace Interceptor; hunts the lowest-`Rel` pilot first).
- **Objective**: Red-Fang issues an open-channel duel to the squadron leader; Coldas calculates the narrow firing solution while dodging predatory flanking runs.
- **Reward**: Update `Campaign.Ace_Status["Red-Fang"]: "Eliminated"` if killed (`+8 Credits`, major War Score boost).
