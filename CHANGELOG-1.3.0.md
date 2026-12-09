## 1.3.0

### New
- **SBBS chat**: a chat for everyone who uses the mod, apart from Hypixel's own. Open it with **Y**, with the new **Chat** button on the run screen, in the options (new Chat tab) or on the pause menu. The first time, a card says what joining shares, and nothing is sent until you join. Lines read `[USER] Name: text`, with the brackets and the colon in dark grey and `USER` in light blue; the creator's tag is `[OWNER]`, animated in red and black like their `[SBBS]` badge. Tags are given by the server, so a line cannot claim one.
- Commands typed in the chat (`/p`, `/msg`, any command) are sent to the game as if typed in its own chat, and shown in the mod's chat for you only. They are never sent to the other players.
- `/sbbs chat mute <name>` and `/sbbs chat unmute <name>` hide a player for you. The creator can give tags and ban players from the chat.
- Two buttons in the corner of the pause menu: **SBBS Options** and **SBBS Chat**.
- A key for the chat (**Y** by default, in Controls).

- **Party finder, shared**: with the chat joined and the Party finder option on, the Safari adverts that any player of the mod sees in their lobby are shown to the others too (only a name and a number are sent). Players can also list their own party (goal, note, seats) and ask to join a listed one; the leader gets an `[Invite]` button and nobody is ever invited automatically. Open it with `/sbbs pf`, the **Party** button on the run screen, the pause menu, or a key (unbound by default).
- Adverts now stand out as a three-line banner with the seats as dots and a **[JOIN]** button, and appear **only at the Safari entrance in Torrhus Canyon**, no longer anywhere outside the Safari.

### Changed
- `/sbbs pf` now opens the party finder; `/sbbs pf toggle` turns the option on or off.
- Every alert is now on by default, except "Every bird at the Birdfeeder": the biome complete, "all but Macaw" and "everything done" announcements were off. For new settings only.
- The Minimal theme is now the default one, for new settings only.

### Privacy
- The chat sends your account identifier (proven with the certificate Mojang gives your game), your name and what you write, only once you join. See [PRIVACY.md](PRIVACY.md).

### Party finder, joining
- Click **Ask** on a listed party and its leader invites you (`/p`) automatically, if they left **Invite automatically** on (Party tab, or on the "Create my party" page) and have a seat free; you then accept it for yourself (`/p accept`), only for the leader you asked, within 90 seconds. Only a player who clicked can trigger an invitation, once a minute per leader.
- The seats left follow the real party, read from the game's messages (joined, left, disbanded, `/p list`). A full party is no longer offered.
- The "Macaw" goal is now called "Unique".
- At the Safari entrance, when you advertise in the open chat ("Safari", "1/4", "FC", "unique"...), your party is listed in the party finder for you (option "List my party when I advertise", on by default; needs the chat joined). Goals understood: FC / full clear, unique / macaw, learn / new.
- Your listed party is hidden from the party finder while it has 4 players, and listed again by itself as soon as someone leaves. If you leave the party, disband it, are kicked from it or hand it over, the party is dissolved and removed from the list: you list the next one yourself.
- Adverts that players without the mod write in the lobby chat at the entrance (and that a player of the mod sees) now appear in the party finder as parties marked "No mod", with their goal. **Request** sends them a party invite (`/p`); they have to accept it themselves, nothing is joined automatically. Needs the updated server.
- A "No mod" party is taken off the list for everybody as soon as a player of the mod clicks Request (or the chat's JOIN button) on it, comes back if its author writes again, and goes by itself after 2 minutes. Needs the updated server.
