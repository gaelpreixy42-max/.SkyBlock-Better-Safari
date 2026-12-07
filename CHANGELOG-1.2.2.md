## 1.2.2

### New
- **Share armor with party** (off by default, Cosmetic tab): in the Safari, party members who run the mod with this option on see each other's cosmetic armor, with dyes, animated dyes and head skins. Resource pack textures show if the viewer has the same pack. It sends the mod's server your account identifier, proven with the certificate Mojang gives your game (your account token never goes to that server), and what your armor looks like: no item names, enchantments or item identifiers. It is forgotten after 15 minutes, and taken back when you turn the option off.

### Changed
- The online counter now also sends the mod's version, so the creator can see how many players are on each version. The random number it sends is now made once and kept in `config/sbbs-id.txt` instead of changing at each launch, so restarting or updating does not count you twice. Still no name or account.
- The number of players online is refreshed each time you open the options screen.
- Leaving Hypixel or closing the game takes you out of the count at once; the counter now reports every two minutes.

### Fixed
- The online counter could show too few players when few were online.
