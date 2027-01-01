# Remuda website

This is the source of [remuda.mp](https://remuda.mp), the website of Remuda. Remuda is an unofficial multiplayer mod for the 2024 PC release of Red Dead Redemption. The mod is in [remuda-client](https://github.com/Remuda-Team/remuda-client).

The site is static. It uses [VitePress](https://vitepress.dev) and has no server code, cookies or trackers.

## Run it

You need Node 24 or newer.

```sh
npm install
npm run dev
```

The second command shows the address of the site on your PC.

## Check it

```sh
npm run check
```

This command runs the tests, builds the site and then tests the built pages. The built site is in `.vitepress/dist`.

## Where things are

| Path | What is in it |
| --- | --- |
| `index.md`, `servers.md` | The home page and the server page |
| `docs/` | The docs |
| `data/` | The text and the status of the features, the roadmap and the principles |
| `content/PHILOSOPHY.md` | The full text of the principles |
| `.vitepress/theme/` | The design and the components |
| `lib/` | Code without a user interface, such as the checks for server lists |
| `tests/` | The tests. Those in `tests/built/` need a built site |
| `art/` | The original pictures, and the Python scripts that make `public/art/` |

You need Python with Pillow, NumPy and OpenCV only if you change the pictures. Run `python art/make.py` to make them again.

## Change the text

Read [AGENTS.md](AGENTS.md) first. It has the rules for people and for AI tools. The most important rule is that the site never says that something works before it does.

To mark a roadmap stage as done, add a link to its test result in `data/roadmap.ts`.

## License

GNU GPL, version 3 only, with an additional permission to combine Remuda with the game. See [LICENSE](LICENSE) and [LICENSE-EXCEPTION.md](LICENSE-EXCEPTION.md).

We made the landscape pictures with Gemini and then edited them. Alexandre Nakonechnyj designed the Lua logo.

Remuda is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
