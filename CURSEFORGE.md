# SkyBlock Better Safari (SBBS)

A client-side Fabric companion for the **Critter Safari** on Hypixel SkyBlock: guided routes, a clean HUD, profit tracking and statistics for your runs.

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
- Five themes, a movable HUD and its own options screen. Choose which panels are shown, from the options or the position editor. The HUD is hidden at the Safari Entrance and shown at the centre.

**Objectives**
- Optional (off by default): in each biome, one species to catch at a time, like `Foxtrot 2/7`, then the next one, with a route to it. `J` skips it.

**Profit**
- A profit panel: shards, Safari Essence and Rainbow Feathers at bazaar prices, with coins per hour, for the session and for all your runs together (kept across restarts).
- The timer runs from the moment the Safari Manager takes your ticket to the reward summary.
- The profit is paused on the alpha server, so it never mixes with your real runs.
- `/sbbs profit` and `/sbbs profit reset [all]`.

**Party**
- Encounter stages, milestones, sparkling critters, trades and more can be shared with your group. **Several of these are posted to party chat by default**, prefixed with `[SBBS]`. Each one can be set to Nobody, Party chat or All chat in the options.
- A **missing players warning**: a full-screen alert, and a line in party chat (`[SBBS] Warning! 1/4 players!`), when you arrive in the Safari with fewer than four players.
- An optional **party finder** (off by default): shows Safari adverts from your lobby's chat ("saf 2/4") with a button that sends `/p <name>`. Only your own lobby can be heard, and nothing is sent until you click.
- Other people running the mod get a small `[SBBS]` after their name, inside and outside the Safari (an option limits it to the Safari). In a party, the mod sends one short line to party chat on arrival in the Safari to say it is running. Can be turned off.

**Cosmetic**
- **Show my armor** (off by default): draws the armor you were wearing on your own character inside the Safari, where the server takes it off. It is only a picture, only for you: nothing is sent, nothing is equipped, and nobody else sees it. Dyes, animated dyes, skins, custom helmets and resource packs that retexture armor are supported.

**Updates**
- A message in chat with a download button when a newer version is released.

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

- The mod requests bazaar prices from Hypixel's public API (`api.hypixel.net`), and checks the latest release on GitHub (`api.github.com`) once per launch. Nothing about you is sent beyond what any request carries. The update check can be turned off in the options.
- **Online counter:** while on Hypixel, the mod sends its own server (`sbbs-online.gaelpreixy.workers.dev`, source in the `server` folder on GitHub) a random number made at each launch, every five minutes, to count the players online. No name or account is sent. Turn it off with *Online counter* in the Display tab.
- The creator, GaelPreixy, has a small animated `[SBBS]` badge and coloured name in the tab list, in chat and above their head. Only players with the mod see it.

## Credits

- SBBS is a fork of **Critter Mod** by MrCloudy2 (MIT licence): https://github.com/MrCloudy2/critterMod. Compared with the original, SBBS adds route navigation, the Hideyho finder, the critter tracker, profit tracking, a new HUD, new screens and themes.
- Route data from [SkyHanni-REPO](https://github.com/hannibal002/SkyHanni-REPO) by hannibal2 (MIT licence). The Hideyho finder follows the idea of SkyHanni's.
- Includes [MoulConfig](https://github.com/NotEnoughUpdates/MoulConfig) by the NotEnoughUpdates team (LGPL 3.0 or later).

SBBS's changes to Critter Mod were written with an AI assistant (Claude).

**Licence:** MIT
