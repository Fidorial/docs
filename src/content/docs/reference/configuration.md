---
title: Server configuration
description: Every setting of config/fidorial.yaml and of the per-world files.
---

The server reads its settings from YAML files in `config/`, written with their default values and a
comment on each key the first time it starts. Restart the server after changing them.

| File                                                                    | Content                                                                                                  |
|-------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------|
| `config/fidorial.yaml`                                                  | Settings of the whole server.                                                                            |
| `config/fidorial-world-default.yaml`                                    | Default settings of every world.                                                                         |
| `world/dimensions/<namespace>/<name>/data/fidorial/fidorial-world.yaml` | Overrides for one world (for instance `…/minecraft/overworld/…`). Only list the keys you want to change. |

Each file starts with a `config-version` key, used to upgrade the file between Fidorial versions: do
not edit it. A file without it, or written by a newer Fidorial, is refused at startup with a message
saying what to do (usually: delete the file to get the defaults back). An invalid value also stops the
server, with the name of the key at fault.

:::tip
Older builds used a `fidorial.properties` file. If you still have one, move its values to the YAML
files by hand: the key names are almost the same, but grouped into sections.
:::

## `fidorial.yaml`

### `network`

| Key                                | Default | Purpose                                                                                                                                       |
|------------------------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| `port`                             | `25565` | Port the server listens on (1–65535).                                                                                                         |
| `online-mode`                      | `true`  | Authenticate players with Mojang. `false` accepts any name: local tests only. Ignored behind Velocity, where the proxy authenticates players. |
| `encrypt-offline-mode-connections` | `false` | Encrypt connections even in offline mode.                                                                                                     |
| `key-rotation-period-seconds`      | `60`    | Minimum time, in seconds, before the key used to encrypt new connections is renewed. `0` uses a new key for every connection.                 |
| `compression-threshold`            | `256`   | Packets at least this size (in bytes) are compressed. `-1` disables compression.                                                              |
| `compression-level`                | `-1`    | How hard packets are compressed, from `1` (fastest) to `9` (smallest). `-1` uses the default level, 6, as zlib does. `0` only stores them: to turn compression off, set `compression-threshold` to `-1`. |
| `use-io-uring`                     | `false` | Use the io_uring network transport when the system supports it (Linux). When io_uring cannot be used, or its event loops fail to start, the server says why in the console and falls back to epoll. |
| `use-native-codecs`                | `true`  | Compress and encrypt packets with native libraries (libdeflate, and OpenSSL or CommonCrypto on macOS) where [crumple](https://github.com/PaperMC/crumple) ships them: Linux x86_64 and aarch64, macOS on Apple Silicon. Elsewhere, or with `false`, the JDK's own implementations are used. |
| `enforce-secure-chat`              | `true`  | Require signed chat messages.                                                                                                                 |
| `accepts-transfers`                | `false` | Let in players sent here by another server with `/transfer` (or a transfer packet). With `false`, they are disconnected.                      |
| `proxy.mode`                       | `none`  | `none` for direct connections, `velocity` behind a Velocity proxy (modern forwarding).                                                        |
| `proxy.secret`                     | empty   | Velocity's `forwarding.secret`. Required when `mode` is `velocity`.                                                                           |
| `proxy-protocol.enabled`           | `false` | Every connection starts with a PROXY protocol header, v1 or v2, sent by HAProxy or a load balancer, whose address becomes the player's. Clients can then only connect through it ([guide](/getting-started/server/#haproxy-and-load-balancers)). |
| `proxy-protocol.trusted-proxies`   | empty   | IP addresses or CIDR blocks the proxies connect from, such as `[10.0.0.0/8, 2001:db8::/32]`. Connections from anywhere else are closed. Empty accepts the header from any address. |

### `status`

How the server appears in the multiplayer list.

| Key           | Default                                                      | Purpose                                                                                                        |
|---------------|--------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| `motd`        | `<red>Fidorial <white>\| <blue>Alternative Minecraft Server` | Description, in [MiniMessage](https://docs.advntr.dev/minimessage/format.html) (colours and decorations only). |
| `max-players` | `100`                                                        | Maximum number of players online at once.                                                                      |

A plugin can change both at runtime with `server().listing()`, or answer each ping differently
with `ServerStatusRequestEvent` (see [Events](/guides/events/#customising-the-server-list)).

### `general`

| Key                        | Default   | Purpose                                                                                                                                                                                              |
|----------------------------|-----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `view-distance`            | `10`      | Render distance announced to clients, in chunks.                                                                                                                                                     |
| `send-distance`            | `10`      | Radius of chunks actually sent around a player. Cannot exceed `view-distance`.                                                                                                                       |
| `auto-save-seconds`        | `5`       | Interval between automatic saves.                                                                                                                                                                    |
| `generation-cache-seconds` | `60`      | How long world generation keeps what it prepared for chunks no player is near (their terrain, the chunks whose decorations wait for a neighbour). Lower uses less memory. Checked at each auto-save. |
| `plugins-path`             | `plugins` | Folder plugins are loaded from.                                                                                                                                                                      |

### `worlds`

| Key                     | Default               | Purpose                                                                                                               |
|-------------------------|-----------------------|-----------------------------------------------------------------------------------------------------------------------|
| `path`                  | `world`               | Folder holding the worlds.                                                                                            |
| `default-world`         | `minecraft:overworld` | World used by default, for instance to spawn new players.                                                             |
| `level-seed`            | random                | Seed of the default world generator, used when the world is first created.                                            |
| `initial-enabled-packs` | `[minecraft:vanilla]` | Feature packs enabled when the world is first created. Must contain `minecraft:vanilla`. Ignored for existing worlds. |

### `threading`

Sizes of the thread pools, and layout of the regions. Leave a value empty to let the server pick it (pool sizes are
based on the number of cores, `N`). Each `*-workers` value must be at least 1. Changes take effect on restart.

| Key                    | Default              | Purpose                                                                                                                                                                                                                                                                                                                                                    |
|------------------------|----------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `region-workers`       | `N / 2` (at least 2) | Threads ticking the [regions](/guides/threads/).                                                                                                                                                                                                                                                                                                           |
| `chunk-workers`        | `N / 8` (at least 2) | Chunk loading and generation.                                                                                                                                                                                                                                                                                                                              |
| `light-workers`        | `N / 8` (at least 2) | Light updates.                                                                                                                                                                                                                                                                                                                                             |
| `ai-workers`           | `N / 8` (at least 2) | Mob pathfinding.                                                                                                                                                                                                                                                                                                                                           |
| `region-section-shift` | `5`                  | Size of the sections [regions](/guides/threads/#the-model) are made of, as a power of two: a section is 2<sup>shift</sup> × 2<sup>shift</sup> chunks. `4` = 16×16, `5` = 32×32, `6` = 64×64. Smaller sections fit the regions closer to what is loaded, so areas lying apart tick on separate threads sooner; larger ones change less often. From 0 to 10. |

### `resource-pack`

Sent to players when they join. Leave `url` empty to send nothing.

| Key        | Purpose                                                                 |
|------------|-------------------------------------------------------------------------|
| `url`      | Address of the pack.                                                    |
| `hash`     | SHA-1 of the pack, in lowercase hexadecimal (optional but recommended). |
| `id`       | UUID of the pack, generated on first start if missing.                  |
| `required` | Kick players who refuse the pack.                                       |
| `prompt`   | Message shown with the request, in MiniMessage.                         |

### `code-of-conduct`

| Key       | Default         | Purpose                                                                   |
|-----------|-----------------|---------------------------------------------------------------------------|
| `enabled` | `false`         | Show a Code of Conduct screen to players joining for the first time.      |
| `path`    | `codeofconduct` | Folder holding the texts. Example files are written there on first start. |

### `spark`

| Key       | Default | Purpose                                                                                 |
|-----------|---------|-----------------------------------------------------------------------------------------|
| `enabled` | `true`  | Enable the built-in [spark](https://spark.lucko.me/) profiler and its `/spark` command. |
| `path`    | `spark` | Folder for spark's temporary files.                                                     |

### `ender-chest`

The size of the players' ender chests, chosen by permission (see
[Items and inventories](/guides/items/#ender-chests)).

| Key            | Default | Purpose                                                                                                                                                                                                                                          |
|----------------|---------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `default-rows` | `3`     | Rows of the players holding none of the `fidorial.enderchest.rows.<one…six>` permissions, from 1 to 6. A player holding some of them sees the most rows they give, even fewer than this.                                                         |
| `hidden-rows`  | `clear` | What becomes of the items of the rows a player no longer sees. `clear` empties those rows when the player opens their ender chest (the items are lost, and logged); `keep` keeps them out of reach until the player is granted those rows again. |

### `update-checker`

| Key               | Default | Purpose                                                                                                                                                                                                         |
|-------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `enabled`         | `true`  | Look on GitHub for new Fidorial builds, at startup then every 6 hours. The console, and the players holding `fidorial.updates.notify` when they join, are told where to download them. Local builds never look. |
| `newer-minecraft` | `true`  | Also tell about builds for a newer Minecraft version, which players need a newer client to join. A newer build for the same Minecraft version is always told; `/version` shows both anyway.                     |

## World settings

These keys go in `fidorial-world-default.yaml` (every world) or in a world's own
`fidorial-world.yaml` (that world only).

### `gameplay`

| Key                                                         | Default                       | Purpose                                                                                                                                                                       |
|-------------------------------------------------------------|-------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `pvp`                                                       | `true`                        | Whether players can hurt each other.                                                                                                                                          |
| `default-game-mode`                                         | `survival`                    | Mode of players joining for the first time: `survival`, `creative`, `adventure` or `spectator`.                                                                               |
| `generate-structures`                                       | `true`                        | Generate structures. Only has an effect if a data pack provides them.                                                                                                         |
| `spawn.x`, `spawn.y`, `spawn.z`, `spawn.yaw`, `spawn.pitch` | `8.5`, `-48`, `8.5`, `0`, `0` | Where new players appear. Left at its default on a world generated from noise, the spawn is searched once on dry land near the origin instead. Any other value is used as is. |

### `storage`

| Key                       | Default | Purpose                                                                                                                                                                                                                                                           |
|---------------------------|---------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `region-compression`      | `zlib`  | Compression of chunks and entities in region files (`.mca`): `zlib` (vanilla's default), `gzip`, `lz4` (much faster, bigger files), `none` (fastest, largest), or `zstd` (smaller, **unreadable by vanilla**). Fidorial reads every format, whatever the setting. |
| `convert-existing-chunks` | `true`  | After changing `region-compression`, rewrite every saved chunk in the new format the next time it loads (once per change, may take a while on a large world). With `false`, chunks are only converted as they load.                                               |

To open a world with vanilla after using `zstd`, switch back to `zlib` (or `lz4`) and let the world
convert first.

### `redstone`

| Key                              | Default                    | Purpose                                                                                                                                                                                                                                                                                                                                                                                                               |
|----------------------------------|----------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `dust-implementation`            | `vanilla`                  | How redstone dust works out its power. `vanilla`: each dust updates on its own, in an order that depends on where it is. `alternate-current`: Space Walker's [Alternate Current](https://github.com/SpaceWalkerRS/alternate-current) updates a whole network at once, which lags far less, in an order that follows the flow of power. Circuits relying on vanilla's location-dependent order may behave differently. |
| `alternate-current.update-order` | `horizontal-first-outward` | With `alternate-current`, the order the blocks around a dust are updated in: `horizontal-first-outward`, `horizontal-first-inward`, `vertical-first-outward`, `vertical-first-inward`.                                                                                                                                                                                                                                |

### `mobs`

What the mobs of the world may do. The settings letting a mob change blocks only narrow the
`mob_griefing` game rule, which must allow it too.

| Key                               | Default | Purpose                                                                                             |
|-----------------------------------|---------|-----------------------------------------------------------------------------------------------------|
| `creeper.explosions-break-blocks` | `true`  | Whether creeper explosions break blocks. They hurt and push entities either way.                    |
| `enderman.moves-blocks`           | `true`  | Whether endermen pick blocks up and put them down elsewhere. One already carrying a block keeps it. |
| `silverfish.hides-in-blocks`      | `true`  | Whether silverfish slip into stone and the like, turning them into infested blocks.                 |
| `zombie.breaks-doors`             | `true`  | Whether the zombies able to break wooden doors do so (only on hard difficulty).                     |
| `zombie.converts-in-water`        | `true`  | Whether a zombie kept under water turns into a drowned, and a husk or a frostbite into a zombie.    |
| `zombie.converts-in-powder-snow`  | `true`  | Whether a zombie kept in powder snow turns into a frostbite, and a husk or a drowned into a zombie. |

The `zombie` settings apply to zombies, husks, drowned and frostbites.

### `blocks`

| Key                         | Default | Purpose                                                                                                                                                                                                                                                        |
|-----------------------------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `barrel.rows`               | `3`     | Rows of slots of every barrel of the world, from 1 to 6.                                                                                                                                                                                                       |
| `barrel.hidden-rows`        | `clear` | What becomes of the items of the rows a barrel no longer shows once `rows` is lowered: `clear` empties them when a player opens the barrel (lost, and logged), `keep` keeps them until `rows` is raised again. Breaking a barrel spills everything either way. |
| `hopper.transfer-cooldown`  | `8`     | Game ticks a hopper waits after pushing or pulling items, from 1 to 1200 (8 in vanilla). Picking up items lying above does not wait.                                                                                                                           |
| `hopper.items-per-transfer` | `1`     | How many items of one slot a hopper moves at once, from 1 to 64 (1 in vanilla).                                                                                                                                                                                |
