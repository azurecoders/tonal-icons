<div align="center">

<img src="./icon.png" alt="Tonal Icons Logo" width="128" height="128" />

# Tonal Icons

**Clean, cohesive vector file and folder icons designed for dark and light VS Code themes — generated from a single declarative template engine.**

[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.70.0-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white)](https://code.visualstudio.com/)
[![SVG Icons](https://img.shields.io/badge/Icons-159%20SVGs-38bdf8?style=flat-square)](#complete-color-reference)
[![License: MIT](https://img.shields.io/badge/License-MIT-34d399?style=flat-square)](./LICENSE)
[![Generator](https://img.shields.io/badge/Built%20With-Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)](./build.js)

</div>

---

## Overview

**Tonal Icons** is a VS Code icon theme pack featuring **159 crisp vector SVGs** optimized for 16px Explorer readability—plus a reusable declarative generator template ([build.js](./build.js)). Designed to pair seamlessly with [**Tonal — Curated Color Themes**](https://github.com/azurecoders/tonal-themes), it supports both dark and light VS Code workbenches with zero OS emoji artifacts.

## Highlights

- **159 vector SVG icons** (32×32 `viewBox`) across 4 structured tiers:
  - **35 hand-crafted vector file icons** (with dual dark/light variants for `file`, `nextjs`, `prisma`, `md`, `shell`, `lock`, `config`, and `text`).
  - **30 satin monogram tiles** for languages, data formats, and package managers.
  - **Base, root, and 21 architectural layered semantic folders** with mini glyph badges (closed & open states).
  - **20 Devicon service folders** safely inlined as pure SVG (ID-prefixed to prevent gradient/clip collisions).
- **Zero blank icons** — Devicon SVGs are inlined directly instead of using broken base64 `<image>` data URIs.
- **Complete VS Code mapping** via `icons.json` covering `fileExtensions`, `fileNames`, `languageIds`, `folderNames`, `folderNamesExpanded`, and `light` overrides.

---

## Installation

### From VS Code
1. Open **Extensions** in VS Code (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **Tonal Icons** and click **Install**.
3. Open **File Icon Theme** (`Ctrl+Shift+P` → `Preferences: File Icon Theme`) and select **Tonal Icons**.

### From a Packaged `.vsix`
```powershell
code --install-extension tonal-icons-1.0.0.vsix
```

---

## Build & Package (Generator Template)

To regenerate all 159 SVG icons, `icons.json`, and `package.json`, and package the extension as a `.vsix`, run:

```powershell
node .\build.js
npx @vscode/vsce package --allow-missing-repository
```

> **Note:** If `node_modules/devicon` is missing (fresh clone), run `npm install` first so the 20 Devicon service folder marks are inlined cleanly.

---

## Template Architecture & Customization

All icons are generated in [`build.js`](./build.js) using 5 small helper functions:

| Helper | Purpose |
| :--- | :--- |
| `save(id, body)` | Wraps SVG markup in a `32×32` `viewBox`, writes `icons/{id}.svg`, and registers `iconDefinitions[id]`. |
| `grad(id, a, b, dir)` | Generates a unique `<linearGradient>` definition so inlined SVGs never collide on IDs. |
| `tile(id, label, bgTop, bgBot, ink)` | Renders a satin rounded monogram tile (`rx="6.5"`, inner highlight stroke `#ffffff` at `16%` opacity) with optically scaled text. |
| `inlineSvg(filePath, x, y, size, uid)` | Strips XML/DOCTYPE headers and prefixes internal SVG IDs before inlining Devicon vector marks. |
| `makeFolder(key, lightCol, darkCol, badgeSvg)` | Builds both closed and tilted-flap open layered folder variants with top sheen highlights and an optional dark badge (`#0f172a`). |
| `register(id, { exts, names, langs, lightId })` | Maps extensions, exact filenames, language IDs, and light-theme overrides into `icons.json`. |

### Shared UI & Structural Colors

| Element | Hex Code | Opacity / Notes |
| :--- | :---: | :--- |
| Gallery Banner | `#0f172a` | Dark banner in `package.json` |
| Base Folder (`folder`) | `#7c93c3` → `#475a85` | Top → Bottom gradient |
| Root Folder (`folder-root`) | `#60a5fa` → `#2563eb` | Top → Bottom gradient |
| Open Folder Interior | `#0f172a` | `28%` opacity |
| Semantic Folder Badge BG | `#0f172a` | `86%` opacity, tinted stroke `45%` opacity |
| Service Folder Badge BG | `#0f172a` | `90%` opacity, `#ffffff` stroke `22%` opacity |
| Monogram Tile Rim | `#ffffff` | `16%` opacity |
| Folder Top Sheen | `#ffffff` | `28%` (closed) / `30%` (open) opacity |

---

## Complete Color Reference

Every single hex color code defined inside [`build.js`](./build.js).

### 1. Hand-Crafted Vector File Icons (35)

| Icon ID | Hex Color Codes | Matched Files / Extensions |
| :--- | :--- | :--- |
| `file` (dark/light) | Dark: `#1e293b`, `#94a3b8` · Light: `#f1f5f9`, `#475569` | — |
| `docker` | `#38bdf8`, `#0ea5e9`, `#0f172a` | ext: dockerfile · file: Dockerfile, dockerfile, Dockerfile.dev… |
| `react` | `#38bdf8` | ext: jsx, tsx |
| `vue` | `#34d399`, `#0f766e` | ext: vue |
| `tailwind` | `#38bdf8` | file: tailwind.config.js, tailwind.config.cjs, tailwind.config.mjs… |
| `vite` | `#60a5fa`, `#a855f7`, `#fde047` | file: vite.config.js, vite.config.mjs, vite.config.cjs… |
| `nextjs` (dark/light) | Dark: `#0f172a`, `#e2e8f0`, `#f8fafc` · Light: `#0f172a`, `#0f172a`, `#ffffff` | file: next.config.js, next.config.mjs, next.config.ts… |
| `astro` | `#e2e8f0`, `#fb923c` | ext: astro · file: astro.config.mjs, astro.config.ts, astro.config.js |
| `svelte` | `#f97316`, `#fff` | ext: svelte · file: svelte.config.js, svelte.config.ts |
| `angular` | `#e11d48`, `#be123c`, `#fff` | ext: component.ts, service.ts, module.ts, directive.ts, pipe.ts… · file: angular.json, .angular-cli.json |
| `graphql` | `#e879f9`, `#f0abfc` | ext: graphql, gql · file: .graphqlrc, .graphqlrc.yml, .graphqlrc.json… |
| `prisma` (dark/light) | Dark: `#5eead4` · Light: `#0f766e` | ext: prisma · file: schema.prisma, prisma.config.ts |
| `html` | `#fb923c` | ext: html, htm, xhtml |
| `css` | `#60a5fa` | ext: css, pcss |
| `json` | `#fbbf24` | ext: json, jsonc, json5 |
| `md` (dark/light) | Dark: `#7dd3fc` · Light: `#0369a1` | ext: md, mdx, markdown |
| `shell` (dark/light) | Dark: `#0f172a`, `#475569`, `#4ade80` · Light: `#1e293b`, `#334155`, `#4ade80` | ext: sh, bash, zsh, fish, bat… · file: .bashrc, .zshrc, .profile… |
| `sql` | `#fbbf24`, `#f59e0b` | ext: sql, sqlite, sqlite3, db, ddl |
| `git` | `#fb7185`, `#f43f5e` | file: .gitignore, .gitattributes, .gitmodules… |
| `env` | `#facc15` | ext: env · file: .env, .env.local, .env.development… |
| `lock` (dark/light) | Dark: `#94a3b8`, `#64748b`, `#0f172a` · Light: `#64748b`, `#475569`, `#f8fafc` | ext: lock · file: package-lock.json, yarn.lock, pnpm-lock.yaml… |
| `config` (dark/light) | Dark: `#64748b`, `#cbd5e1` · Light: `#94a3b8`, `#334155` | ext: ini, conf, cfg, properties · file: .editorconfig, .nvmrc, .node-version… |
| `eslint` | `#818cf8`, `#6366f1` | file: .eslintrc, .eslintrc.js, .eslintrc.cjs… |
| `prettier` | `#38bdf8`, `#facc15`, `#f472b6`, `#34d399`, `#fb923c`, `#a78bfa` | file: .prettierrc, .prettierrc.js, .prettierrc.cjs… |
| `test` | `#4ade80`, `#22c55e` | ext: test.js, test.ts, test.jsx, test.tsx, spec.js… · file: jest.config.js, jest.config.ts, playwright.config.ts… |
| `readme` | `#0284c7`, `#38bdf8` | file: README.md, readme.md, README… |
| `license` | `#f59e0b`, `#fbbf24` | file: LICENSE, LICENSE.md, LICENSE.txt… |
| `image` | `#10b981`, `#34d399`, `#6ee7b7` | ext: png, jpg, jpeg, gif, webp… |
| `svg` | `#fbbf24`, `#f59e0b`, `#fef08a` | ext: svg |
| `video` | `#c084fc`, `#d8b4fe` | ext: mp4, mov, mkv, webm, avi |
| `audio` | `#f472b6` | ext: mp3, wav, ogg, flac, m4a… |
| `zip` | `#d97706`, `#f59e0b`, `#fbbf24` | ext: zip, tar, gz, tgz, rar… |
| `text` (dark/light) | Dark: `#1e293b`, `#cbd5e1` · Light: `#f8fafc`, `#475569` | ext: txt, log, csv, tsv |
| `terraform` | `#a78bfa`, `#8b5cf6`, `#7c3aed`, `#c4b5fd` | ext: tf, tfvars, hcl |
| `makefile` | `#f87171` | file: Makefile, makefile, GNUmakefile… |

### 2. Monogram Tile Icons (30)

| Icon ID | Label | Top Hex | Bottom Hex | Ink Hex | Matched Extensions / Files |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `js` | **JS** | `#fde047` | `#eab308` | `#111827` | js mjs cjs |
| `ts` | **TS** | `#3b82f6` | `#1d4ed8` | `#ffffff` | ts mts cts d.ts / tsconfig.json tsconfig.app.json tsconfig.node.json tsconfig.build.json jsconfig.json |
| `sass` | **S** | `#f472b6` | `#db2777` | `#ffffff` | scss sass less |
| `py` | **Py** | `#3b82f6` | `#1e40af` | `#fde047` | py pyw ipynb / requirements.txt pyproject.toml Pipfile |
| `java` | **Jv** | `#fb923c` | `#c2410c` | `#ffffff` | java jar class gradle / pom.xml build.gradle build.gradle.kts |
| `kotlin` | **Kt** | `#c084fc` | `#7e22ce` | `#ffffff` | kt kts |
| `c` | **C** | `#64748b` | `#334155` | `#ffffff` | c h |
| `cpp` | **C+** | `#60a5fa` | `#1d4ed8` | `#ffffff` | cpp cc cxx hpp hh |
| `cs` | **C#** | `#a855f7` | `#6b21a8` | `#ffffff` | cs csproj sln |
| `go` | **Go** | `#38bdf8` | `#0284c7` | `#ffffff` | go / go.mod go.sum |
| `rust` | **Rs** | `#fb923c` | `#9a3412` | `#ffffff` | rs / Cargo.toml cargo.toml |
| `php` | **Php** | `#818cf8` | `#4338ca` | `#ffffff` | php / composer.json |
| `ruby` | **Rb** | `#fb7185` | `#be123c` | `#ffffff` | rb / Gemfile gemfile Rakefile |
| `swift` | **Sw** | `#fb923c` | `#ea580c` | `#ffffff` | swift / Package.swift |
| `dart` | **Dt** | `#2dd4bf` | `#0369a1` | `#ffffff` | dart / pubspec.yaml |
| `lua` | **Lua** | `#60a5fa` | `#1e3a8a` | `#ffffff` | lua |
| `zig` | **Zig** | `#fbbf24` | `#b45309` | `#111827` | zig / build.zig |
| `elixir` | **Ex** | `#a78bfa` | `#5b21b6` | `#ffffff` | ex exs / mix.exs |
| `sol` | **Sol** | `#94a3b8` | `#334155` | `#ffffff` | sol |
| `proto` | **Pb** | `#34d399` | `#047857` | `#ffffff` | proto |
| `nix` | **Nix** | `#7dd3fc` | `#0369a1` | `#ffffff` | nix / flake.nix |
| `yaml` | **YML** | `#f472b6` | `#9d174d` | `#ffffff` | yml yaml |
| `toml` | **TML** | `#94a3b8` | `#475569` | `#ffffff` | toml |
| `xml` | **XML** | `#fb923c` | `#c2410c` | `#ffffff` | xml xsl plist |
| `npm` | **npm** | `#ef4444` | `#b91c1c` | `#ffffff` | package.json |
| `bun` | **Bun** | `#f5d0fe` | `#a21caf` | `#ffffff` | bunfig.toml |
| `deno` | **Dn** | `#34d399` | `#065f46` | `#ffffff` | deno.json deno.jsonc |
| `nuxt` | **Nx** | `#4ade80` | `#15803d` | `#052e16` | nuxt.config.ts nuxt.config.js |
| `pdf` | **PDF** | `#ef4444` | `#991b1b` | `#ffffff` | pdf |
| `font` | **Aa** | `#fb7185` | `#9f1239` | `#ffffff` | ttf otf woff woff2 eot |

### 3. Semantic Layered Folders (21)

| Folder ID | Top Hex | Bottom Hex | Badge Tint | Glyph | Matched Folder Names |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `folder-src` | `#34d399` | `#059669` | `#a7f3d0` | `code` | src source app apps |
| `folder-components` | `#38bdf8` | `#0284c7` | `#bae6fd` | `cube` | components component widgets ui |
| `folder-pages` | `#a78bfa` | `#6d28d9` | `#ddd6fe` | `layers` | pages views routes layouts screens |
| `folder-assets` | `#f472b6` | `#be185d` | `#fbcfe8` | `image` | assets images img icons media fonts |
| `folder-public` | `#60a5fa` | `#1d4ed8` | `#bfdbfe` | `globe` | public static www dist-public |
| `folder-styles` | `#818cf8` | `#4338ca` | `#c7d2fe` | `palette` | styles style css scss sass themes theme |
| `folder-utils` | `#fbbf24` | `#b45309` | `#fde68a` | `wrench` | utils util helpers lib shared common constants |
| `folder-hooks` | `#2dd4bf` | `#0f766e` | `#99f6e4` | `hook` | hooks composables |
| `folder-store` | `#c084fc` | `#7e22ce` | `#e9d5ff` | `layers` | store stores state context redux zustand |
| `folder-types` | `#60a5fa` | `#1e40af` | `#bfdbfe` | `code` | types typings interfaces schemas models |
| `folder-api` | `#fb923c` | `#c2410c` | `#fed7aa` | `bolt` | api server services controllers backend routes-api |
| `folder-data` | `#facc15` | `#a16207` | `#fef08a` | `db` | data db database migrations seed seeds prisma |
| `folder-config` | `#94a3b8` | `#475569` | `#e2e8f0` | `gear` | config configs .vscode .idea settings .devcontainer |
| `folder-test` | `#4ade80` | `#15803d` | `#bbf7d0` | `check` | test tests __tests__ spec specs e2e cypress playwright |
| `folder-docs` | `#38bdf8` | `#0369a1` | `#bae6fd` | `book` | docs doc documentation wiki |
| `folder-git` | `#fb7185` | `#be123c` | `#fecdd3` | `branch` | .git .github .gitlab .husky |
| `folder-scripts` | `#2dd4bf` | `#047857` | `#a7f3d0` | `terminal` | scripts bin tools cli |
| `folder-security` | `#f87171` | `#b91c1c` | `#fecaca` | `shield` | auth middleware security guards |
| `folder-i18n` | `#38bdf8` | `#0e7490` | `#cffafe` | `globe` | i18n locales lang translations |
| `folder-build` | `#94a3b8` | `#334155` | `#cbd5e1` | `box` | dist build out target .next .nuxt .output coverage |
| `folder-modules` | `#a3e635` | `#4d7c0f` | `#ecfccb` | `box` | node_modules vendor packages workspaces |

### 4. Devicon Service Folders (20)

| Folder ID | Top Hex | Bottom Hex | Matched Folder Names |
| :--- | :---: | :---: | :--- |
| `service-docker` | `#38bdf8` | `#0284c7` | docker .docker containers |
| `service-kubernetes` | `#60a5fa` | `#2563eb` | kubernetes k8s |
| `service-terraform` | `#a78bfa` | `#6d28d9` | terraform tf |
| `service-postgresql` | `#60a5fa` | `#1d4ed8` | postgres postgresql pg |
| `service-mysql` | `#38bdf8` | `#0369a1` | mysql |
| `service-mongodb` | `#4ade80` | `#15803d` | mongo mongodb |
| `service-redis` | `#f87171` | `#b91c1c` | redis cache |
| `service-rabbitmq` | `#fb923c` | `#c2410c` | rabbitmq rabbit amqp queue queues |
| `service-apachekafka` | `#94a3b8` | `#475569` | kafka |
| `service-elasticsearch` | `#2dd4bf` | `#0f766e` | elasticsearch elastic |
| `service-nginx` | `#4ade80` | `#15803d` | nginx |
| `service-graphql` | `#f472b6` | `#be185d` | graphql gql |
| `service-firebase` | `#fbbf24` | `#b45309` | firebase |
| `service-supabase` | `#34d399` | `#059669` | supabase |
| `service-amazonwebservices` | `#fbbf24` | `#b45309` | aws |
| `service-azure` | `#38bdf8` | `#0369a1` | azure |
| `service-googlecloud` | `#60a5fa` | `#1d4ed8` | gcp gcloud |
| `service-grafana` | `#fb923c` | `#c2410c` | grafana |
| `service-prometheus` | `#f87171` | `#b91c1c` | prometheus |
| `service-swagger` | `#a3e635` | `#4d7c0f` | swagger openapi |

---

## Project Structure

```text
tonal-icons/
├── icons/              # Generated vector SVG icons (159 files)
├── build.js            # Declarative icon & manifest generator template
├── icon.png            # Procedurally generated 256×256 extension logo
├── icons.json          # VS Code icon theme mapping manifest
├── package.json        # VS Code extension manifest
├── package-lock.json   # Dependency lockfile (devicon)
├── .vscodeignore       # Packaging exclusions for vsce
├── .gitignore          # Git exclusions
├── LICENSE             # MIT License
└── README.md           # Documentation & complete color code reference
```

---

## Author & License

Created by **Muzammil Ahmed Khan**. Licensed under the [MIT License](./LICENSE).
