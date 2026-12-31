# What Remuda is

Remuda is a work-in-progress multiplayer framework for the 2024 PC release of Red Dead Redemption, which shipped without multiplayer. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

You can't play it yet and there's no download. These pages cover what's in the source code today and what we plan to build on top of it.

## What you'll need

You'll need a legitimate copy of Red Dead Redemption on Steam. That's the only version we're working on. You'll sign in through Steam as well, and we'll never ask for a Rockstar login.

Game updates can break a mod like this. When one does, Remuda will refuse to load until we've caught up.

## What works today

- The messages a player and a server send each other.
- The server's rules for who can join, which movement it believes and who hears about it.
- Smoothing, so other players don't jerk around when messages arrive unevenly.

All of that has automated tests, and none of it needs the game to run. The server program, the client and the launcher don't exist yet.

We also have prototypes that run inside the game. They're for finding out what the game lets us do, and we'll throw them away.
