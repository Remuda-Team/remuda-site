# Remuda website

The public site for Remuda, an unofficial multiplayer mod for Red Dead Redemption 1 on PC. The mod is in [remuda-client](https://github.com/Remuda-Team/remuda-client).

    npm install
    npm run dev
    npm run check     # tests, build, checks on the built site
    npm run release   # check, then fail while any link is a placeholder

## Rules

- Do not publish or deploy without the owner's yes.
- Never add Rockstar material. Do not name, quote or imitate other multiplayer platforms.
- Important: run the `humanizer` skill (github.com/blader/humanizer) on any text the public will read, before showing or saving it.
- Write public text in the ASD-STE100 style (STE-flavored): short sentences, active voice, simple tenses, no contractions, American spelling.
- Call the app that players open the Remuda Client, the program that people host the Remuda Server, and the part inside the game the game module.
- Before you describe what works, read the code and `docs/results` on the main branch of the mod repository. Never claim something works before it does. New planned features need the owner's yes.
- Red is only for the Discord button. No cards or slogans.
- Icons are our own drawings, kept in `data/icons.ts`. Never copy or trace the game's. Use them in bone or ink only.
- Lua's logo is the one exception. Its terms forbid changing it, so no wear on it, and the footer credits it.
- Treat server-list data as hostile. Check it in `lib/servers.ts` and show it only as text.
- No cookies, trackers or requests to other companies' servers.
- Ask before adding a dependency.
- `content/PHILOSOPHY.md` is the full text of the principles. Keep the titles in `data/principles.ts` the same. A test compares them.
