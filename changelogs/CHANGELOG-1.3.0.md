## 1.3.0

### New
- **SBBS chat**: a chat for everyone who uses the mod, apart from Hypixel's own. Open it with **Y**, the **Chat** button on the run screen, the new Chat tab of the options, or the pause menu. The first time, a card says what joining shares, and nothing is sent until you join. Lines read `[USER] Name: text`, the name in the tag's colour; the creator is `[OWNER]`, animated red and black, with an animated pink and blue name. Tags are given by the server, so a line cannot claim one.
- Commands typed in the chat (`/p`, `/msg`...) go to the game as if typed in its own chat and are shown in the mod's chat for you only. They are never sent to the other players.
- A pop-up and a short beep for new messages while the chat is closed (both can be turned off). `/sbbs chat mute <name>` hides a player for you. The creator reads the chat to moderate it, and can delete lines and ban players.
- Two buttons on the pause menu: **SBBS Options** and **SBBS Chat**, plus **SBBS Party finder**.
- **Party finder, shared** (needs the chat joined and the Party finder option; open it with `/sbbs pf`, the **Party** button of the run screen or the pause menu):
  - adverts that players of the mod see in their lobby chat at the entrance are shown to the others, as parties marked "No mod". **Request** sends them a party invite and they accept it themselves; the advert is then taken off the list, and it goes by itself after 2 minutes;
  - when you advertise at the entrance ("Safari", "1/4", "FC", "unique"...), your party is listed for you, or you list it by hand with a goal (anything, full clear, unique, learning);
  - the seats left follow your real party. A full party is hidden, comes back when someone leaves, and is dissolved when you leave it, disband it or hand it over;
  - a player of the mod who clicks **Ask** on your party is invited by you automatically (option "Invite automatically", on by default) and accepts for themselves. Only a player who clicked can trigger it, once a minute each.
- Adverts now stand out as a three-line banner with the seats as dots and a **[JOIN]** button, and appear **only at the Safari entrance in Torrhus Canyon**, no longer anywhere outside the Safari.

### Changed
- `/sbbs pf` now opens the party finder; `/sbbs pf toggle` turns the option on or off.
- Every alert is now on by default, except "Every bird at the Birdfeeder". The Minimal theme is now the default one. Both for new settings only.

### Fixed
- Animated dyes jumped back to their first colour in the middle of the animation when you entered the Safari before the whole cycle had been seen. They now play forwards and back until it has.

### Privacy
- The chat sends your account identifier (proven with the certificate Mojang gives your game), your name and what you write, only once you join. The shared party finder sends the adverts your game sees at the entrance (the advertiser's name, seats and goal only) and the party you list. Nothing of the mod's settings is sent. See [PRIVACY.md](PRIVACY.md).
