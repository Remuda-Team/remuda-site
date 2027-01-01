---
description: "How to build Remuda on Windows, run its tests and host a test session on one PC."
---

# Build from source

You can build the test launcher, the test server and the part of Remuda that runs inside the game. You do not need the game to build them or to run the tests.

## Before you start

Install these programs:

- Visual Studio 2022 with the C++ tools
- CMake 3.28 or newer
- Ninja
- Git

The first build downloads two libraries from GitHub: MinHook and doctest.

## Build and test

1. Get the source:

   ```powershell
   git clone https://github.com/Remuda-Team/remuda-client.git
   cd remuda-client
   ```

2. Build the debug version:

   ```powershell
   .\tools\dev.cmd cmake --preset debug
   .\tools\dev.cmd cmake --build --preset debug
   ```

3. Run the tests:

   ```powershell
   .\tools\dev.cmd ctest --preset debug
   ```

If a test fails, the last command shows its output.

## Use it with the game

Build the release version. The debug version is only for the tests.

```powershell
.\tools\dev.cmd cmake --preset release
.\tools\dev.cmd cmake --build --preset release
```

The programs are in `build\release\bin`:

| File | What it is |
|---|---|
| `remuda-launch.exe` | The test launcher. It starts the game and loads Remuda into it |
| `remuda-server.exe` | The test server |
| `remuda_client.dll` | The game module, the part that runs inside the game |

The [README](https://github.com/Remuda-Team/remuda-client#readme) explains how to host a test session. Read all of it first, because this is early test code and the game can crash.
