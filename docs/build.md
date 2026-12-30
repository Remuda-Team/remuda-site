<script setup>
import { links } from '../data/links.ts'
</script>

# Build from source

There's nothing to play here yet. Building gives you the shared network code, the server's rules and their tests, and you don't need the game for any of it.

You'll need Windows, Visual Studio 2022 with its C++ tools, and CMake 3.25 or newer. Get the source from <a :href="links.github">GitHub</a>, open a terminal in its folder and run these:

```sh
cmake -S . -B build -G "Visual Studio 17 2022" -A x64
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

The last one runs the tests. If one fails, it prints what went wrong.

The server has to work on Linux too, but we haven't written up the steps for that yet.

## What you get

| Built | What it is |
|---|---|
| `remuda-net` | A library with the messages and the smoothing for other players |
| `messages_test`, `playback_test` | Tests for that library |
| `movement_check_test`, `room_test` | Tests for the server's rules |
| `local_server`, `bot`, `session_test` | A throwaway server, a pretend player and their test, for trying things out on one PC |
