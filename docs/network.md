---
description: "The messages between the game module and the Remuda Server, as the code is today."
---

# Network messages

This page describes the code as it is today. The numbers and the format will change.

The game module and the server send each other UDP messages. For now, both must be on the same PC. The server uses port 29210 unless you choose another one.

## What is in a message

Every message starts with the same 18 bytes. All numbers are little-endian.

| Bytes | Field | Meaning |
|---|---|---|
| 2 | Mark | The letters `RM` |
| 1 | Version | 1 |
| 1 | Kind | One of the kinds below |
| 2 | Sender | The ID of the player who sent it, or 0 for the server |
| 2 | Target | The ID of the player it is for |
| 8 | Token | A secret number that the server gives each player |
| 2 | Length | The size of the content, up to 1,024 bytes |

The content comes after that. If a message is not exactly in this format, the receiver ignores it.

## Kinds of message

| Kind | Sent by | Meaning |
|---|---|---|
| Hello | Player | I want to connect |
| Welcome | Server | Here are your ID and your token |
| HostRequest | Player | Can I host the session? |
| HostAnswer | Server | Yes or no |
| GamePacket | Player | A message from the game for another player |
| Ping | Player and server | I am still here |
| Bye | Player and server | The connection ends |

## What the server does

- **Players:** it accepts up to 16 players, and never uses an ID twice until you restart it.
- **Host:** the first player who asks becomes the host. Any other player gets a no.
- **Game messages:** it passes each one to the player it is for. It does not read the content, so it cannot find cheating yet.
- **Identity:** each message must come from the right address, with the right ID and token. After 10 bad messages, the server disconnects the player.
- **Silence:** it disconnects a player who sends nothing valid for 15 seconds.
- **Addresses:** it never sends one player the IP address of another.

If the host leaves, the server disconnects everyone.

## How we test it

Automatic tests run the server with simulated players on a bad connection. In each direction, that connection loses 2% of the messages and adds about 100 milliseconds of delay. In the real game, the server has not passed a message between two players yet.
