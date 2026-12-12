# Fidorial documentation

Sources of [www.fidorial.moe](https://www.fidorial.moe), built with
[Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

- Main site: [www.fidorial.moe](https://www.fidorial.moe)
- API Javadoc: [javadocs.fidorial.moe](https://javadocs.fidorial.moe)
- Server code: [Fidorial/Fidorial](https://github.com/Fidorial/Fidorial)

## Working locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist/
npm run preview  # serves ./dist/ locally
```

## Layout

```
src/
├── content/docs/
│   ├── index.mdx                 # home page (English, the default language)
│   ├── download.mdx              # server builds, read from the GitHub releases
│   ├── getting-started/          # running a server, first plugin
│   ├── guides/                   # events, commands, services, threads, registries, worlds…
│   ├── ecosystem/                # compatible plugins (list in src/data/plugins.ts)
│   ├── reference/                # fidorial.json, server configuration
│   └── fr/                       # French translation, same file paths
└── styles/fidorial.css           # colours (white, pink, violet), fonts, component tweaks
astro.config.mjs                  # title, links, sidebar, languages, code theme
```

## Languages

English is served at `/`, French at `/fr/`. A page is linked to its translation by **sharing the
same path**: `guides/events.mdx` ↔ `fr/guides/events.mdx`. A page missing in French falls back to
the English one with a notice, so English is the one to write first.

To add a page: create the `.md`/`.mdx` file in `src/content/docs/`, add it to `sidebar` in
`astro.config.mjs` (with a `translations: { fr: '…' }` label), then add the French version under
`src/content/docs/fr/` when ready.

## Code examples

Examples must compile against the API of the documented branch (currently `dev/26.4`, API
`fr.fidorial:fidorial-api:26.4-build.N+0.1.0`; the old `0.1.0-SNAPSHOT` is no longer published). When
the API changes, check the affected pages in both languages, especially:

- the event list in `guides/events.mdx`;
- the services tables in `guides/services.mdx`;
- the built-in commands in `getting-started/server.mdx` and the built-in permissions in
  `guides/permissions.mdx`;
- every key of `config/fidorial.yaml` and of the world files in `reference/configuration.md`;
- what is cleaned up after `onDisable()` in `getting-started/first-plugin.mdx`.
