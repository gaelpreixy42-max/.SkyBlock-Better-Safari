# SkyBlock Better Safari (SBBS)

A client-side Fabric companion for the **Critter Safari** on Hypixel SkyBlock: guided routes, a clean HUD and statistics for your runs.

*Not affiliated with or endorsed by Hypixel, Mojang or Microsoft. Use it at your own risk and check Hypixel's rules on modifications.*

## Features

**Navigation**
- Press **H** to get the shortest walking route along the Safari's paths to Hideyho's hiding places, the bells, floor drops, each biome, the Birdfeeder, the ritual or the gem podiums. **J** skips a spot.
- A Hideyho finder that starts by itself when Hideyho tells you not to peek.
- A tracker for the closest critter **you have seen**. Critters are picked up by sight only, never behind walls.
- Hideonwall perch waypoints. These are fixed positions and are drawn through walls.
- Biome names visible from the middle of the Safari.

**HUD and statistics**
- A field guide panel with one square per species, and a list of targets for your current biome.
- A run screen (**K**) with a log, species totals, personal bests and CSV export.
- Optional shard value, based on bazaar prices.
- Five themes, a movable HUD and its own options screen.

**Party**
- Encounter stages, milestones, sparkling critters, trades and more can be shared with your group. **Several of these are posted to party chat by default**, prefixed with `[SBBS]`. Each one can be set to Nobody, Party chat or All chat in the options.

## Keys and commands

| Key | Action |
| --- | --- |
| K | Run screen |
| H | Navigation menu |
| J | Skip the current spot |
| N | Show or hide marks |

`/sbbs help` lists all commands.

## Requirements

| Minecraft | Fabric Loader |
| --- | --- |
| 26.1.2 | 0.19.5 or newer |
| 26.2 | 0.20.0 or newer |
| 26.3 | 0.20.0 or newer |

- **Required:** Fabric API, Fabric Language Kotlin
- **Optional:** Mod Menu
- **Do not install together with Critter Mod.** Your Critter Mod run history is imported on first launch.
- If you also use SkyHanni, turn off one of the two Hideyho finders.

## Good to know

- The mod requests bazaar prices from Hypixel's public API (`api.hypixel.net`).
- The creator, GaelPreixy, has a small `[SBBS]` badge and coloured name in the tab list, in chat and above their head. Only players with the mod see it.

## Credits

- SBBS is a fork of **Critter Mod** by MrCloudy2 (MIT licence): [add the link to the original project here]. Compared with the original, SBBS adds route navigation, the Hideyho finder, the critter tracker, a new HUD, new screens and themes.
- Route data from [SkyHanni-REPO](https://github.com/hannibal002/SkyHanni-REPO) by hannibal2 (MIT licence). The Hideyho finder follows the idea of SkyHanni's.
- Includes [MoulConfig](https://github.com/NotEnoughUpdates/MoulConfig) by the NotEnoughUpdates team (LGPL 3.0 or later).

SBBS's changes to Critter Mod were written with an AI assistant (Claude).

**Licence:** MIT
