---
description: "What the client and server each do, and which parts exist today."
---

# How it fits together

Remuda has a client that runs inside your game and a server that everyone connects to. They share the code for talking to each other.

| Part | What it does | Today |
|---|---|---|
| `remuda-client` | Runs inside the game. It reads what your character is doing, sends it to the server and draws the other players. | Prototypes only |
| `remuda-server` | Decides who can join, checks what players send and passes it on. | The rules are written, but there's no server program yet |
| `remuda-net` | The messages between the two, and the smoothing for other players. | Working and tested |
| `remuda-lua` | Will run scripts written in Lua. | Not started |
| `remuda-sdk` | Will be the public API for resources and tools. | Not started |

## How the server handles messages

Your game tells the server what it's doing, and the server can reject it. Any message could come from a cheater, so the server checks its size and every number in it before using it.

## What depends on the game

Anything that depends on the game's internals is in one layer of `remuda-client`, so that's the part we have to fix when a game update changes something. You can build the network code and the server's rules, and run their tests, on a PC that has never had the game installed.
