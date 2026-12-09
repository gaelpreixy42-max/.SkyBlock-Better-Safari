# SBBS dashboard

A page for the creator to see how the mod is used: players online, their versions, who is in
the chat and what is said, the party finder's parties and adverts, tags and bans.
It lets you ban, unban and delete lines (each asks to confirm). It does not show the players' settings: the mod never sends them.

1. Make a long random key and give it to the server (it is stored as a Cloudflare secret,
   never in this repository):

   ```
   cd server
   npx wrangler secret put DASHBOARD_KEY
   npx wrangler deploy
   ```

   Without that secret, `/dashboard` answers 404 to everyone. The key must be 24 characters or more.
2. Open `dashboard/index.html` in your browser, enter the server's address and the key.
   They are kept in your browser if you leave "Remember on this computer" ticked (untick it to keep them in that tab only); "Sign out" erases them. The page and the page refreshes every 10 seconds.

Treat the key like a password: whoever has it can read the chat and the names of the people in it.
The page only talks to `*.workers.dev`, and shows everything as plain text.
