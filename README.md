# SkyBlock Better Safari (SBBS)

A client-side Fabric mod for Hypixel SkyBlock's **Critter Safari**, for Minecraft **26.3**,
**26.2** and **26.1.2**.

MIT licence (see [LICENSE](LICENSE)).

## What it does

- **Navigation** (**H**): routes along the Safari's paths to Hideyho's hiding places, the bells,
  floor drops, each biome, the Birdfeeder, the ritual and the gem podiums. **J** skips a spot
- **Hideyho finder**: starts by itself when Hideyho says not to peek
- A tracker for the closest critter you have seen (sight only, never through walls)
- Hideonwall perch waypoints visible through walls from the whole Safari
- Biome names shown from the middle of the Safari
- A field guide HUD with one square per species, and a targets panel for your biome
- Five themes, its own options screen, run screen (**K**), log, species totals, bests, CSV
- Every guide line follows the shortest walking route; tours visit places in a short order
- **N** shows or hides the marks
- Party finder (off by default, `/sbbs pf`): Safari adverts from your lobby's chat, with a button to join
- Full-screen warning when you arrive in the Safari with fewer than four players in the tab list
- Other people running the mod get `[SBBS]` after their name (it says so in party chat on arrival; options "Tag other mod users" and "Tag outside the Safari")
- Update notice in chat with a download button (option "New version")
- Cosmetic option "Show my armor": draws the armor you were wearing on your own character inside the Safari, custom helmets included (picture only, for you only; dyes, animated dyes and skins kept)
- Profit is paused on the alpha server
- Animated red-and-black `[SBBS]` tag for the creator
- Session profit panel: shards, Safari Essence and Rainbow Feathers at bazaar prices, with coins per
  hour, for the session and for all runs together (`/sbbs profit`, `/sbbs profit reset [all]`)
- Creator badge in the tab list, in chat and above the head for GaelPreixy, seen by players who have SBBS
- Imports a Critter Mod run history on first launch

Do not install it together with Critter Mod. With SkyHanni installed, turn off one of the two
Hideyho finders.

## Credits

Full notices in [CREDITS.md](CREDITS.md).

- Tracking code from Critter Mod by MrCloudy2 (MIT)
- MoulConfig by the NotEnoughUpdates team (LGPL 3.0 or later), included in the jar
- Route data from [SkyHanni-REPO](https://github.com/hannibal002/SkyHanni-REPO) (MIT, hannibal2),
  licence in `assets/sbbs/skyhanni-repo-LICENSE.txt`
- The Hideyho finder follows the idea of SkyHanni's, written afresh

## Installing

Fabric Loader 0.20+, Fabric API, fabric-language-kotlin, and optionally Mod Menu.

## Commands

`/sbbs` run screen · `/sbbs nav` · `/sbbs hideyho` · `/sbbs stop` · `/sbbs help` lists the rest.

## Building

JDK 25. Set `org.gradle.java.home` in `gradle.properties` to yours.

```
./gradlew build             # 26.3, jar in build/libs
./gradlew build -Pmc=26.2   # 26.2, jar in build/26.2/libs
./gradlew build -Pmc=26.1.2 # 26.1.2, jar in build/26.1.2/libs
```
