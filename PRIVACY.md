# Privacy

What SkyBlock Better Safari (SBBS) sends, to whom, why and for how long. Applies from
version 1.2.2.

The mod's own server is run by **GaelPreixy**, the creator of SBBS, at
`sbbs-online.gaelpreixy.workers.dev`, hosted by Cloudflare. Its whole code is in the
[`server`](server) folder.

## Online counter (on by default)

| | |
| --- | --- |
| Sent | A random number made once and kept in `config/sbbs-id.txt`, and the mod's version |
| Not sent | No player name, account identifier or anything about your game |
| When | Only on Hypixel: every two minutes, when the options screen opens, and when you leave |
| Why | To show how many players are online with the mod, and which versions are in use |
| Kept | Until you leave; after a crash or lost connection, about 5 minutes (11 minutes for 1.2.1) |
| Basis | The creator's legitimate interest in knowing how the mod is used |

Turn it off with **Online counter** in the Display tab. Deleting `config/sbbs-id.txt` makes
a new number. Version 1.2.1 sends a number made anew at each launch.

## Share armor with party (off by default)

Nothing here happens unless you turn it on, and then only in the Safari, in a party, with
someone else there who runs the mod.

| | |
| --- | --- |
| Sent | Your account identifier (UUID); what your armor looks like (item type, dye, head skin, trim, glint, SkyBlock item type and skin id); the UUIDs of the party members whose armor is asked for |
| Not sent | Your player name, item names, enchantments, identifiers of your pieces |
| Why | So that party members can see each other's cosmetic armor |
| Kept | Armor: 15 minutes, or removed when you turn the option off while playing. Sign-in (your UUID and a temporary token): 6 hours. The UUIDs you ask about: not kept |
| Basis | Your consent, given by turning the option on |

To show that it is really you, the mod signs in with the certificate Mojang gives your game
for chat signing: your UUID, the public key, Mojang's signature of it and a line signed with
it. The server checks them and does not keep them. The private key and your account token
never leave your computer.

Another player using this option could ask for your armor by your UUID, though the mod only
asks about its own party.

Expired entries are erased the next time the server receives a request.

## IP addresses

As with any website, your IP address reaches the server that answers you. The server's code
does not read or store it. Cloudflare, which hosts it, processes it to deliver and protect
the service, under [its own privacy policy](https://www.cloudflare.com/privacypolicy/), and
may do so outside your country.

## Other services the mod contacts

- `api.hypixel.net`, for bazaar prices (turn off **Track shard value** in the Profit tab).
- `api.github.com`, once per launch, to look for a newer version (can be turned off in the
  Alerts tab).

Nothing about you is added to those requests.

## Your rights

You can ask what is held about you, ask for it to be erased, or object, by
[opening an issue](https://github.com/gaelpreixy42-max/.SkyBlock-Better-Safari/issues).
Issues are public, so do not write personal information in one. Turning the options off
stops the sending at once. The online counter holds nothing that says who you are. If you
are in the European Union you may also complain to your data protection authority.
