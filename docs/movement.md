---
description: "The messages players and the server send each other, as the code stands today."
---

# Movement and messages

This page describes the code as it is now. Numbers will change once more people are on a server at the same time.

## What gets sent

Each packet holds one message, and its first byte says which kind.

| Message | Sent by | Contents |
|---|---|---|
| Hello | Player | The version of the message format |
| Welcome | Server | Your player id |
| Refused | Server | Why you can't join: wrong version, or the server is full |
| PlayerState | Player | Where you are and how you're moving |
| PlayerAppeared | Server | Someone came into view: their id and state |
| PlayerUpdate | Server | New state for someone you can already see |
| PlayerGone | Server | The id of someone who left or went out of view |

A packet with the wrong length, an unknown kind or a number that's out of range is thrown away whole.

## Player state

| Field | Meaning | Allowed |
|---|---|---|
| `sequence` | Goes up by one each time, then starts again from 0 after 65,535 | Any |
| `timeMs` | The player's own clock in milliseconds, used to space out playback | Any |
| `x`, `y`, `z` | Position in metres, with `y` pointing up | Up to 20,000 either way |
| `heading` | Direction in degrees | -360 to 360 |
| `speed` | Metres per second | 0 to 100 |
| `mounted` | Whether the player is on a horse | Yes or no |

A state takes 28 bytes, and players are meant to send 20 of them a second.

## How the server checks movement

The server goes by its own clock and ignores the player's.

- **Speed:** you can move up to 30 metres for each second since the last position it accepted, plus 2 metres of slack for packets that arrive unevenly. The fastest gallop we've measured is about 17 metres a second.
- **Order:** a state that's older than the last one, or a repeat of it, is dropped.
- **Rate:** the server passes on up to 30 states a second from each player. It lets through a burst of 10 when a connection stalls and catches up.

If you go over the speed limit, other players see you frozen in place until your position is within the allowed distance again. That distance keeps growing while you're frozen, so something legitimate like fast travel goes through after a while.

We haven't measured trains, falls or the faster horses yet, so 30 may turn out to be too low.

## How other players are drawn

Messages don't arrive evenly, so your PC shows other players 150 milliseconds late. That leaves time to fill the gap when up to two states in a row go missing. If nothing arrives, the player stays at their last known position.

## Who you can see

A server holds up to 512 players, but it only tells you about the ones near you. That's the closest 32 within 300 metres, and it works out who they are up to twice a second. The 300 is a guess until we've measured it in the game.

The server needs to know where you are first, so it won't tell you about anyone until you've sent your own position. After that you get everyone in view, including people who are standing still.

The server treats players you can already see as a little closer than they are, so they don't flicker in and out at the edge.
