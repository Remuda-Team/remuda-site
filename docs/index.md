---
description: "What Remuda is, what works today, and what you need. There is no download yet."
---

<script setup>
import { links } from '../data/links.ts'
</script>

# What Remuda is

Remuda is an unofficial multiplayer mod for the 2024 PC release of Red Dead Redemption, which shipped without multiplayer. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

**You cannot play with other people yet, and there is no download.** The code is early test code for developers.

Remuda will have two programs:

- **Remuda Client:** the app that players open. It connects to a server and starts the game.
- **Remuda Server:** the program that people host.

## What works today

- A test launcher starts the game through Steam and loads Remuda into it. In our first test, Remuda ran inside the game for an hour without a crash.
- A test server runs on Windows. It accepts only connections from the same PC.
- The game hosts a multiplayer session through that server, with one player. In our longest test, the session held for about 20 minutes.

The [test results](https://github.com/Remuda-Team/remuda-client/tree/main/docs/results) on GitHub show what we did, what failed and what we did not test.

## What does not work yet

- Nobody can join your session. We need a second PC to test that.
- The Remuda Client app does not exist. The test launcher is a command-line program.
- You cannot run Lua scripts.

Now we are working on direct join. It will take you from Remuda into the world, without the game's menus. The <a href="/#roadmap">roadmap</a> shows what comes after that.

## What you need

- A legitimate copy of Red Dead Redemption on Steam. We tested only version 1.0.42.49788435. Remuda does not load into any other version.
- Windows, because the game and the test server run only there.
- No other mods in the game folder. The test launcher stops if it finds `dinput8.dll` or an `.asi` file.

Remuda changes nothing in the game folder. It never asks for a Rockstar login.

To try the code, read [Build from source](./build). To follow the work, join us on <a :href="links.discord">Discord</a>.
