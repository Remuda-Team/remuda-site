---
description: "What works today and what you'll need. There's no download yet."
---

# What Remuda is

Remuda is a work-in-progress multiplayer framework for the 2024 PC release of Red Dead Redemption, which shipped without multiplayer. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

You can't play it yet and there's no download. These pages cover what's in the source code today and what we plan to build on top of it.

## What you'll need

You'll need a legitimate copy of Red Dead Redemption on Steam. That's the only version we're working on. You'll sign in through Steam as well, and we'll never ask for a Rockstar login.

If a game update breaks Remuda, it won't load until we've fixed it.

## What works today

- The messages a player and a server send each other.
- The server's rules for who can join, what movement it accepts and which players it tells.
- Smoothing, so other players don't jerk around when messages arrive unevenly.

All of that has automated tests, and none of it needs the game to run. The server program, the client and the launcher don't exist yet.

We also have prototypes that run inside the game. We're using them to find out what the game lets us do, and they won't be part of the finished mod.
