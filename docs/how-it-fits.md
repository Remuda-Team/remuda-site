# How it fits together

Remuda has a client that runs inside your game and a server that everyone connects to. They share the code for talking to each other.

| Part | What it does | Today |
|---|---|---|
| `remuda-client` | Runs inside the game. It reads what your character is doing, sends it to the server and draws the other players. | Prototypes only |
| `remuda-server` | Decides who can join, checks what players send and passes it on. | The rules exist, the program doesn't |
| `remuda-net` | The messages between the two, and the smoothing for other players. | Working and tested |
| `remuda-lua` | Will run scripts written in Lua. | Not started |
| `remuda-sdk` | Will be the public API for resources and tools. | Not started |

## The server decides

Your game tells the server what it's doing, and the server can say no. It treats every message as if a cheater sent it, so it checks the size and every number before using any of them.

## Only one part touches the game

Anything that depends on how the game works inside stays in one layer of `remuda-client`. If a game update moves things around, that layer is what we have to fix. The network code and the server's rules build and run their tests on a PC that has never had the game installed.
