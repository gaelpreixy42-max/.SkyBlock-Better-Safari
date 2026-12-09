# Fiche Modrinth

Tout ce qu'il faut copier dans les formulaires de https://modrinth.com (bouton **Create a project**).

## Avant d'envoyer : la règle sur l'IA

Les règles de Modrinth (section 6, lues le 7 décembre 2026) :

- coche **Contains AI-generated content** : le code et le texte de la page sont concernés ;
- un projet « principalement ou entièrement » produit par une IA ne peut pas être publié ;
- aucune image créée ou dérivée d'une IA, **icône comprise** : n'utilise pas `logo-400.png`,
  dessine ton icône toi-même (ou laisse celle par défaut).

Environ 57 % des lignes de code de SBBS se retrouvent dans Critter Mod ; le reste a été écrit
avec Claude. C'est la modération de Modrinth qui jugera.

## Réglages du projet

| Champ | Valeur |
| --- | --- |
| Name | `SkyBlock Better Safari` |
| URL (slug) | `skyblock-better-safari` |
| Summary | `Routes, a HUD, profit tracking and run statistics for the Critter Safari on Hypixel SkyBlock.` |
| Environment | Client uniquement |
| Categories | Utility, Social, Economy |
| License | MIT |
| Source code | `https://github.com/gaelpreixy42-max/.SkyBlock-Better-Safari` |
| Issue tracker | `https://github.com/gaelpreixy42-max/.SkyBlock-Better-Safari/issues` |

## Galerie (images dans `screenshots/curseforge`)

| Fichier | Titre | Description |
| --- | --- | --- |
| `2-armor-and-tag.jpg` (mise en avant) | `Show my armor` | `Your own armor drawn in the Safari, next to the SBBS tag.` |
| `3-navigation-targets.jpg` | `Routes and targets` | `A route to a critter in sight and the targets of your biome.` |
| `1-hud-editor.jpg` | `Movable HUD` | `Drag any panel and scroll to resize it.` |
| `4-missing-players-warning.jpg` | `Missing players warning` | `A warning when the Safari starts with fewer than four players.` |
| `5-options-profit.jpg` | `Options and profit` | `Bazaar prices and profit settings in the options screen.` |

## Versions (une par fichier, dans le dossier `jars`)

Loader **Fabric**, canal **Release**. Dépendances : **Fabric API** et **Fabric Language Kotlin**
en *required*, **Mod Menu** en *optional*.

| Fichier | Version number | Game version |
| --- | --- | --- |
| `sbbs-1.2.2+mc26.3.jar` | `1.2.2+mc26.3` | 26.3 |
| `sbbs-1.2.2+mc26.2.jar` | `1.2.2+mc26.2` | 26.2 |
| `sbbs-1.2.2+mc26.1.2.jar` | `1.2.2+mc26.1.2` | 26.1.2 |

Changelog, le même pour les trois :

```markdown
First release on Modrinth.

## 1.2.2

### New
- **Share armor with party** (off by default, Cosmetic tab): in the Safari, party members who run the mod with this option on see each other's cosmetic armor, with dyes, animated dyes and head skins. Resource pack textures show if the viewer has the same pack. It sends the mod's server your account identifier, proven with the certificate Mojang gives your game (your account token never goes to that server), and what your armor looks like: no item names, enchantments or item identifiers. It is forgotten after 15 minutes, and taken back when you turn the option off.

### Changed
- The online counter now also sends the mod's version, so the creator can see how many players are on each version. The random number it sends is now made once and kept in `config/sbbs-id.txt` instead of changing at each launch, so restarting or updating does not count you twice. Still no name or account.
- The number of players online is refreshed each time you open the options screen.
- Leaving Hypixel or closing the game takes you out of the count at once; the counter now reports every two minutes.

### Fixed
- The online counter could show too few players when few were online.
```

## Description

Tout ce qui suit la ligne ci-dessous.

---

A client-side Fabric companion for the **Critter Safari** on Hypixel SkyBlock: guided routes, a clean HUD, profit tracking and statistics for your runs.

**Built on Critter Mod:** SBBS includes the features of [Critter Mod](https://github.com/MrCloudy2/critterMod), reworked and improved, and adds many of its own. Its commands are found under `/sbbs`.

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
- **Show my armor** (off by default): draws the armor you were wearing on your own character inside the Safari, where the server takes it off. It is only a picture: nothing is equipped, nothing goes to Hypixel, and nobody else sees it unless you share it. Dyes, animated dyes, skins, custom helmets and resource packs that retexture armor are supported.
- **Share armor with party** (off by default): party members who run the mod with this on see each other's armor in the Safari. Resource pack textures show if the viewer has the same pack.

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
- **Online counter:** while on Hypixel, the mod sends its own server (`sbbs-online.gaelpreixy.workers.dev`, source in the `server` folder on GitHub) a random number made once and kept in `config/sbbs-id.txt`, every two minutes and when you open the options screen (and says when you leave), to count the players online, with the mod's version, so the creator can see which versions are in use. No name or account is sent. Turn it off with *Online counter* in the Display tab.
- **Share armor with party** (only if you turn it on): in the Safari, with a party member who runs the mod, it sends the same server your account identifier (UUID) and what your armor looks like (item type, dye, head skin, trim, glint, SkyBlock item type and skin id; no names, enchantments or identifiers of your pieces). It checks it is really you with the certificate Mojang gives your game for chat signing; the private key and your account token never leave your computer. Armor is forgotten after 15 minutes. Anyone using this option could ask for it by your UUID, though the mod only asks about your party.
- Full details of what is sent, why and for how long: [privacy page](https://github.com/gaelpreixy42-max/.SkyBlock-Better-Safari/blob/main/PRIVACY.md).
- The creator, GaelPreixy, has a small animated `[SBBS]` badge and coloured name in the tab list, in chat and above their head. Only players with the mod see it.

## Credits

- SBBS is a fork of **Critter Mod** by MrCloudy2 (MIT licence): https://github.com/MrCloudy2/critterMod. SBBS keeps the original's features, changes and improves them, and adds route navigation, the Hideyho finder, the critter tracker, profit tracking, a new HUD, new screens and themes.
- Route data from [SkyHanni-REPO](https://github.com/hannibal002/SkyHanni-REPO) by hannibal2 (MIT licence). The Hideyho finder follows the idea of SkyHanni's.
- Includes [MoulConfig](https://github.com/NotEnoughUpdates/MoulConfig) by the NotEnoughUpdates team (LGPL 3.0 or later).

SBBS's changes to Critter Mod, and the text of this page, were written with an AI assistant (Claude).

**Licence:** MIT
