---
description: "The parts of Remuda, what each part does, and which parts exist today."
---

# How it fits together

Players open the Remuda Client. It starts the game and puts a small part of Remuda inside it, which we call the game module. The game module connects to a Remuda Server.

| Part | What it does | Today |
|---|---|---|
| Remuda Client | The app that players open. It will show servers and start the game. | Not started |
| Test launcher, `remuda-launch.exe` | Starts the game through Steam, checks its version and loads the game module. The Remuda Client will use it. | Works |
| Game module, `remuda_client.dll` | Runs inside the game. It carries the game's multiplayer messages to the server and back. | Hosts a session with one player |
| Remuda Server, `remuda-server.exe` | Gives each player an ID, approves the host and passes messages between players. | Works on one PC only |
| Lua scripting | Will run game modes that server owners write. | Not started |

## We use the game's own multiplayer code

The PC game still contains code that keeps players, horses and wagons in step. But the PC version never sends the messages that this code makes, and it refuses every request to host or join a session.

Remuda adds the missing parts:

- **Messages:** when the game wants to send a message to another player, the game module gives it to the server. The server passes it to that player.
- **Sessions:** when the game asks to host a session, the server answers instead.

We do not know yet if this works between two players. That is what the test with a second PC will show. If it does not work, we may have to write our own code to keep players in step.

## The host

For now, the game of one player is the host of the session. If that player leaves, the session ends for everyone. We want the server to do this job later.

## The world

The story missions and activities will be off, and only the townspeople will stay. Everything else will come from the server. We are working on this now, as part of direct join.

## When the game gets an update

The test launcher knows the exact game file that we tested. If the file is different, Remuda does not load. The game module also looks at the game's code before it changes anything in memory. Remuda never changes the game's files.
