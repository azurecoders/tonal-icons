const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const CONFIG = {
  id: "tonal-icons",
  name: "tonal-icons",
  displayName: "Tonal Icons",
  description:
    "Clean, cohesive vector file and folder icons designed for dark and light VS Code themes.",
  version: "1.0.0",
  repoUrl: "https://github.com/azurecoders/tonal-icons",
};

fs.rmSync("icons", { recursive: true, force: true });
fs.mkdirSync("icons", { recursive: true });

const theme = {
  hidesExplorerArrows: false,
  iconDefinitions: {},
  fileExtensions: {},
  fileNames: {},
  languageIds: {},
  folderNames: {},
  folderNamesExpanded: {},
  file: "file",
  folder: "folder",
  folderExpanded: "folder-open",
  rootFolder: "folder-root",
  rootFolderExpanded: "folder-root-open",
  light: {
    file: "file-light",
    fileExtensions: {},
    fileNames: {},
    languageIds: {},
  },
};

const list = (s = "") => s.trim().split(/\s+/).filter(Boolean);
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function save(id, body) {
  fs.writeFileSync(
    `icons/${id}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body}</svg>`,
  );
  theme.iconDefinitions[id] = { iconPath: `./icons/${id}.svg` };
}

// Unique gradient helper so inlined SVGs never collide on id="g"
const grad = (id, a, b, dir = "0 0 1 1") => {
  const [x1, y1, x2, y2] = dir.split(" ");
  return `<defs><linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
};

// Clean satin monogram tile (no harsh black stroke; optical centering for 16px readability)
function tile(id, label, bgTop, bgBot, ink = "#ffffff") {
  const len = [...label].length;
  const fontSize = len >= 3 ? 10 : len === 2 ? 12.5 : 15;
  const gId = `tg_${id}`;
  save(
    id,
    `${grad(gId, bgTop, bgBot, "0 0 0 1")}
    <rect x="3" y="3" width="26" height="26" rx="6.5" fill="url(#${gId})"/>
    <rect x="3.75" y="3.75" width="24.5" height="24.5" rx="5.75" fill="none" stroke="#ffffff" stroke-opacity=".16" stroke-width="1.2"/>
    <text x="16" y="17.2" dominant-baseline="middle" text-anchor="middle" font-family="Inter, 'Segoe UI', system-ui, -apple-system, sans-serif" font-weight="800" letter-spacing="-0.4" font-size="${fontSize}" fill="${ink}">${esc(label)}</text>`,
  );
}

// Safely inline an external Devicon SVG (avoids Chromium's broken base64 <image> restriction)
function inlineSvg(filePath, x, y, size, uid) {
  let raw = fs
    .readFileSync(filePath, "utf8")
    .replace(/<\?xml[\s\S]*?\?>/g, "")
    .replace(/<!DOCTYPE[\s\S]*?>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();

  // Prefix internal IDs so gradients/clips never clash with parent SVG
  const ids = [...raw.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  for (const oldId of new Set(ids)) {
    const next = `${uid}_${oldId}`;
    raw = raw
      .replace(new RegExp(`id="${oldId}"`, "g"), `id="${next}"`)
      .replace(new RegExp(`url\\(#${oldId}\\)`, "g"), `url(#${next})`)
      .replace(new RegExp(`href="#${oldId}"`, "g"), `href="#${next}"`);
  }

  const vbMatch = raw.match(/viewBox="([^"]+)"/);
  const viewBox = vbMatch ? vbMatch[1] : "0 0 128 128";
  const inner = raw.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${viewBox}">${inner}</svg>`;
}

function register(id, { exts = "", names = "", langs = "", lightId = null }) {
  for (const x of list(exts)) {
    theme.fileExtensions[x] = id;
    if (lightId) theme.light.fileExtensions[x] = lightId;
  }
  for (const n of list(names)) {
    theme.fileNames[n] = id;
    if (lightId) theme.light.fileNames[n] = lightId;
  }
  for (const l of list(langs)) {
    theme.languageIds[l] = id;
    if (lightId) theme.light.languageIds[l] = lightId;
  }
}

// ============================================================================
// 1. HAND-CRAFTED VECTOR FILE ICONS (Crisp at 16px, zero OS emoji bugs)
// ============================================================================

const vectorFiles = [
  {
    id: "file",
    light: (c) =>
      `<path d="M7 4.5A2.5 2.5 0 0 1 9.5 2H19l6 6v19.5A2.5 2.5 0 0 1 22.5 30h-13A2.5 2.5 0 0 1 7 27.5z" fill="${c.bg}" stroke="${c.stroke}" stroke-width="1.8"/><path d="M19 2v6h6" fill="none" stroke="${c.stroke}" stroke-width="1.8" stroke-linejoin="round"/>`,
    darkColors: { bg: "#1e293b", stroke: "#94a3b8" },
    lightColors: { bg: "#f1f5f9", stroke: "#475569" },
  },
  {
    id: "docker",
    svg: `
      <g fill="#38bdf8">
        <rect x="13.5" y="5.5" width="3.3" height="2.8" rx=".6"/>
        <rect x="9.5" y="9" width="3.3" height="2.8" rx=".6"/>
        <rect x="13.5" y="9" width="3.3" height="2.8" rx=".6"/>
        <rect x="17.5" y="9" width="3.3" height="2.8" rx=".6"/>
        <rect x="5.5" y="12.5" width="3.3" height="2.8" rx=".6"/>
        <rect x="9.5" y="12.5" width="3.3" height="2.8" rx=".6"/>
        <rect x="13.5" y="12.5" width="3.3" height="2.8" rx=".6"/>
        <rect x="17.5" y="12.5" width="3.3" height="2.8" rx=".6"/>
      </g>
      <path d="M2.5 16.5h19c.9 0 1.6-.5 2.1-1.3.5-.9 1.4-1.5 2.4-1.6.1 1.1.4 2.1 1.1 2.8.9 0 1.8.3 2.4.8-.7 1.1-1.8 1.8-3.1 1.8-1.1 4.1-4.7 7.2-10.9 7.2-6.9 0-12-3.4-13-9.7z" fill="#0ea5e9"/>
      <circle cx="8" cy="20" r="1.15" fill="#0f172a"/>`,
    exts: "dockerfile",
    names:
      "Dockerfile dockerfile Dockerfile.dev Dockerfile.prod Dockerfile.local Dockerfile.test docker-compose.yml docker-compose.yaml docker-compose.dev.yml docker-compose.prod.yml docker-compose.override.yml compose.yml compose.yaml .dockerignore docker-bake.hcl",
    langs: "dockerfile dockercompose",
  },
  {
    id: "react",
    svg: `
      <circle cx="16" cy="16" r="2.7" fill="#38bdf8"/>
      <g fill="none" stroke="#38bdf8" stroke-width="1.8">
        <ellipse cx="16" cy="16" rx="12.5" ry="4.8"/>
        <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(60 16 16)"/>
        <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(120 16 16)"/>
      </g>`,
    exts: "jsx tsx",
    langs: "javascriptreact typescriptreact",
  },
  {
    id: "vue",
    svg: `
      <path d="M2.5 6h5.6L16 19.6 23.9 6h5.6L16 28.5 2.5 6z" fill="#34d399"/>
      <path d="M8.1 6h4.7L16 11.6 19.2 6h4.7L16 19.6 8.1 6z" fill="#0f766e"/>`,
    exts: "vue",
    langs: "vue",
  },
  {
    id: "tailwind",
    svg: `<path d="M16 9c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3.1 6.4 3.1 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9C21 10.7 19.4 9 16 9zm-7 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3.1 6.4 3.1 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3.1-6.4-3.1z" fill="#38bdf8"/>`,
    names:
      "tailwind.config.js tailwind.config.cjs tailwind.config.mjs tailwind.config.ts",
  },
  {
    id: "vite",
    svg: `${grad("g_vite", "#60a5fa", "#a855f7")}
      <path d="M28.4 7.3L16.7 28.3c-.3.5-1.1.5-1.4 0L3.6 7.3c-.3-.6.2-1.2.8-1.1l11.6 2 11.6-2c.6-.1 1.1.5.8 1.1z" fill="url(#g_vite)"/>
      <path d="M21.4 4L13 5.6l-1.3 9.2 3.4-.8-1 6.4 2.1-.6 4.8-9.5-3.6.8L21.4 4z" fill="#fde047"/>`,
    names:
      "vite.config.js vite.config.mjs vite.config.cjs vite.config.ts vitest.config.ts vitest.config.js",
  },
  {
    id: "nextjs",
    light: (c) =>
      `<circle cx="16" cy="16" r="12.5" fill="${c.bg}" stroke="${c.ring}" stroke-width="1.6"/>
       <path d="M11.2 22V10.5l10.6 13.6" fill="none" stroke="${c.ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M20.8 10.5v7.2" fill="none" stroke="${c.ink}" stroke-width="2.3" stroke-linecap="round"/>`,
    darkColors: { bg: "#0f172a", ring: "#e2e8f0", ink: "#f8fafc" },
    lightColors: { bg: "#0f172a", ring: "#0f172a", ink: "#ffffff" },
    names: "next.config.js next.config.mjs next.config.ts next-env.d.ts",
  },
  {
    id: "astro",
    svg: `
      <path d="M12.2 5h7.6l6.7 19h-4.7l-1.7-5h-8.2l-1.7 5H5.5L12.2 5zm1.3 10.2h5L16 8.3l-2.5 6.9z" fill="#e2e8f0"/>
      <path d="M12.3 22.8c1.1 2.9 2.4 4.7 3.7 5.7 1.3-1 2.6-2.8 3.7-5.7-2.4 1.1-5 1.1-7.4 0z" fill="#fb923c"/>`,
    exts: "astro",
    names: "astro.config.mjs astro.config.ts astro.config.js",
    langs: "astro",
  },
  {
    id: "svelte",
    svg: `<path d="M24.2 6.8c-2.6-3.7-7.7-4.6-11.4-2L7.3 8.3c-2.5 1.7-3.8 4.8-3.2 7.8.4 1.6 1.2 3 2.4 4-.5 1.4-.5 3 0 4.5 1.1 3.7 4.9 6 8.7 5.4 1.2-.2 2.4-.7 3.4-1.4l5.5-3.5c2.5-1.7 3.8-4.8 3.2-7.8-.4-1.6-1.2-3-2.4-4 .5-1.4.5-3 0-4.5-.2-.7-.4-1.4-.7-2z" fill="#f97316"/>
      <path d="M14.3 25.3c-2.2.3-4.3-.9-4.9-3-.3-1-.1-2 .4-2.8l.4-.6.6.4c1.3 1 2.9 1.6 4.5 1.9l.4.1-.1.4c-.1.4 0 .9.3 1.2.4.5 1 .7 1.6.6.3 0 .6-.2.9-.3l5.5-3.5c.7-.4 1-1.2.9-2-.2-.8-.9-1.4-1.7-1.4h-.5l-3.7.7c-2.5.5-5-.7-6.1-3-1.1-2.3-.4-5.1 1.7-6.5l5.5-3.5c2.1-1.4 5-1.1 6.7.8 1.4 1.5 1.7 3.7.8 5.5l-.4.6-.6-.4c-1.3-1-2.9-1.6-4.5-1.9l-.4-.1.1-.4c.1-.4 0-.9-.3-1.2-.4-.5-1-.7-1.6-.6-.3 0-.6.2-.9.3l-5.5 3.5c-.7.4-1 1.2-.9 2 .2.8.9 1.4 1.7 1.4h.5l3.7-.7c2.5-.5 5 .7 6.1 3 1.1 2.3.4 5.1-1.7 6.5l-5.5 3.5c-.6.4-1.2.6-1.9.7z" fill="#fff"/>`,
    exts: "svelte",
    names: "svelte.config.js svelte.config.ts",
    langs: "svelte",
  },
  {
    id: "angular",
    svg: `
      <path d="M16 3L4.5 7.2 6.3 22.8 16 29l9.7-6.2 1.8-15.6z" fill="#e11d48"/>
      <path d="M16 3v26l9.7-6.2 1.8-15.6z" fill="#be123c"/>
      <path d="M16 7.5L9.8 21.5h2.7l1.2-3.1h4.6l1.2 3.1h2.7L16 7.5zm1.5 8.5h-3l1.5-3.9 1.5 3.9z" fill="#fff"/>`,
    exts: "component.ts service.ts module.ts directive.ts pipe.ts guard.ts",
    names: "angular.json .angular-cli.json",
  },
  {
    id: "graphql",
    svg: `
      <g fill="none" stroke="#e879f9" stroke-width="1.8" stroke-linejoin="round">
        <polygon points="16,4.5 26,10.2 26,21.8 16,27.5 6,21.8 6,10.2"/>
        <polygon points="16,4.5 26,21.8 6,21.8"/>
      </g>
      <g fill="#f0abfc">
        <circle cx="16" cy="4.5" r="2.2"/><circle cx="26" cy="10.2" r="2.2"/>
        <circle cx="26" cy="21.8" r="2.2"/><circle cx="16" cy="27.5" r="2.2"/>
        <circle cx="6" cy="21.8" r="2.2"/><circle cx="6" cy="10.2" r="2.2"/>
      </g>`,
    exts: "graphql gql",
    names:
      ".graphqlrc .graphqlrc.yml .graphqlrc.json graphql.config.js graphql.config.ts",
    langs: "graphql",
  },
  {
    id: "prisma",
    light: (c) =>
      `<path d="M14.7 3.8L5.4 19.6c-.4.7-.1 1.6.6 2l8.5 5.8c.7.5 1.6.5 2.3.1l9.5-4.8c.8-.4 1.1-1.3.7-2.1L17.4 3.8c-.6-1.1-2.1-1.1-2.7 0zm1.5 4.2l6.7 12.2-6.7 3.4V8z" fill="${c.fill}"/>`,
    darkColors: { fill: "#5eead4" },
    lightColors: { fill: "#0f766e" },
    exts: "prisma",
    names: "schema.prisma prisma.config.ts",
    langs: "prisma",
  },
  {
    id: "html",
    svg: `<path d="M11 10L4.5 16 11 22M21 10l6.5 6L21 22M18 7.5l-4 17" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    exts: "html htm xhtml",
    langs: "html",
  },
  {
    id: "css",
    svg: `<path d="M12.5 6.5l-2.5 19M22 6.5l-2.5 19M6.5 12h19.5M5.5 20h19.5" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>`,
    exts: "css pcss",
    langs: "css",
  },
  {
    id: "json",
    svg: `<path d="M12 6c-2.5 0-3.5 1.2-3.5 3.5v3c0 1.8-.9 3-2.5 3.5 1.6.5 2.5 1.7 2.5 3.5v3c0 2.3 1 3.5 3.5 3.5M20 6c2.5 0 3.5 1.2 3.5 3.5v3c0 1.8.9 3 2.5 3.5-1.6.5-2.5 1.7-2.5 3.5v3c0 2.3-1 3.5-3.5 3.5" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    exts: "json jsonc json5",
    langs: "json jsonc",
  },
  {
    id: "md",
    light: (c) =>
      `<rect x="3" y="7" width="26" height="18" rx="3.5" fill="none" stroke="${c.stroke}" stroke-width="2.1"/>
       <path d="M7.5 20.5v-9l4 4.5 4-4.5v9M22.5 11.5v8.5m-3-3l3 3.2 3-3.2" fill="none" stroke="${c.stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
    darkColors: { stroke: "#7dd3fc" },
    lightColors: { stroke: "#0369a1" },
    exts: "md mdx markdown",
    langs: "markdown mdx",
  },
  {
    id: "shell",
    light: (c) =>
      `<rect x="3" y="5.5" width="26" height="21" rx="4.5" fill="${c.bg}" stroke="${c.border}" stroke-width="1.8"/>
       <path d="M8.5 12l4.5 4-4.5 4M15.5 20h7.5" fill="none" stroke="${c.ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
    darkColors: { bg: "#0f172a", border: "#475569", ink: "#4ade80" },
    lightColors: { bg: "#1e293b", border: "#334155", ink: "#4ade80" },
    exts: "sh bash zsh fish bat cmd ps1",
    names: ".bashrc .zshrc .profile .bash_profile",
    langs: "shellscript powershell bat",
  },
  {
    id: "sql",
    svg: `
      <ellipse cx="16" cy="8.5" rx="10" ry="3.8" fill="#fbbf24"/>
      <path d="M6 8.5v15c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-15" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
      <path d="M6 16c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8" fill="none" stroke="#f59e0b" stroke-width="2.2"/>`,
    exts: "sql sqlite sqlite3 db ddl",
    langs: "sql",
  },
  {
    id: "git",
    svg: `
      <path d="M10.5 9v14M21.5 10.5c0 4-3 5.5-11 6.5" fill="none" stroke="#fb7185" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="10.5" cy="8" r="3" fill="#f43f5e"/>
      <circle cx="21.5" cy="9.5" r="3" fill="#fb7185"/>
      <circle cx="10.5" cy="24" r="3" fill="#f43f5e"/>`,
    names: ".gitignore .gitattributes .gitmodules .gitkeep .gitconfig .mailmap",
    langs: "ignore git-commit git-rebase",
  },
  {
    id: "env",
    svg: `
      <circle cx="11" cy="16" r="5" fill="none" stroke="#facc15" stroke-width="2.5"/>
      <path d="M16 16h12M23.5 16v4.2M27.5 16v3" fill="none" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>`,
    exts: "env",
    names:
      ".env .env.local .env.development .env.production .env.test .env.example .env.sample .env.staging",
    langs: "dotenv",
  },
  {
    id: "lock",
    light: (c) =>
      `<path d="M11 14v-3.2a5 5 0 0 1 10 0V14" fill="none" stroke="${c.stroke}" stroke-width="2.4" stroke-linecap="round"/>
       <rect x="7" y="13.5" width="18" height="13.5" rx="3.5" fill="${c.body}"/>
       <circle cx="16" cy="20" r="1.8" fill="${c.hole}"/>`,
    darkColors: { stroke: "#94a3b8", body: "#64748b", hole: "#0f172a" },
    lightColors: { stroke: "#64748b", body: "#475569", hole: "#f8fafc" },
    exts: "lock",
    names:
      "package-lock.json yarn.lock pnpm-lock.yaml bun.lockb bun.lock Cargo.lock uv.lock poetry.lock Gemfile.lock composer.lock",
  },
  {
    id: "config",
    light: (c) =>
      `<path d="M6 10h20M6 16h20M6 22h20" stroke="${c.line}" stroke-width="2.2" stroke-linecap="round"/>
       <circle cx="11.5" cy="10" r="2.7" fill="${c.dot}"/>
       <circle cx="20.5" cy="16" r="2.7" fill="${c.dot}"/>
       <circle cx="13.5" cy="22" r="2.7" fill="${c.dot}"/>`,
    darkColors: { line: "#64748b", dot: "#cbd5e1" },
    lightColors: { line: "#94a3b8", dot: "#334155" },
    exts: "ini conf cfg properties",
    names:
      ".editorconfig .nvmrc .node-version .browserslistrc .npmrc .yarnrc .yarnrc.yml pnpm-workspace.yaml turbo.json vercel.json netlify.toml postcss.config.js postcss.config.mjs postcss.config.cjs webpack.config.js babel.config.js .babelrc",
  },
  {
    id: "eslint",
    svg: `
      <polygon points="16,3.5 27,9.8 27,22.2 16,28.5 5,22.2 5,9.8" fill="none" stroke="#818cf8" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="16,9.5 21.5,12.7 21.5,19.3 16,22.5 10.5,19.3 10.5,12.7" fill="#6366f1"/>`,
    names:
      ".eslintrc .eslintrc.js .eslintrc.cjs .eslintrc.json .eslintrc.yml .eslintignore eslint.config.js eslint.config.mjs eslint.config.ts",
  },
  {
    id: "prettier",
    svg: `
      <g stroke-width="2.6" stroke-linecap="round">
        <path d="M7 8h11" stroke="#38bdf8"/><path d="M21 8h4" stroke="#facc15"/>
        <path d="M7 13.5h6" stroke="#f472b6"/><path d="M16 13.5h9" stroke="#34d399"/>
        <path d="M7 19h14" stroke="#fb923c"/>
        <path d="M7 24.5h8" stroke="#a78bfa"/>
      </g>`,
    names:
      ".prettierrc .prettierrc.js .prettierrc.cjs .prettierrc.json .prettierrc.yml .prettierignore prettier.config.js prettier.config.mjs biome.json biome.jsonc",
  },
  {
    id: "test",
    svg: `
      <path d="M12 5h8M14 5v6.5L7.8 23.2A2.5 2.5 0 0 0 10 27h12a2.5 2.5 0 0 0 2.2-3.8L18 11.5V5" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10.5 20.5h11l1.8 3.3c.3.6-.1 1.2-.8 1.2h-13c-.7 0-1.1-.6-.8-1.2z" fill="#22c55e" fill-opacity=".65"/>`,
    exts: "test.js test.ts test.jsx test.tsx spec.js spec.ts spec.jsx spec.tsx cy.js cy.ts",
    names:
      "jest.config.js jest.config.ts playwright.config.ts cypress.config.ts",
  },
  {
    id: "readme",
    svg: `
      <circle cx="16" cy="16" r="12" fill="#0284c7" fill-opacity=".2" stroke="#38bdf8" stroke-width="2.1"/>
      <circle cx="16" cy="10.8" r="1.6" fill="#38bdf8"/>
      <path d="M16 15v7" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>`,
    names:
      "README.md readme.md README README.txt CHANGELOG.md changelog.md CONTRIBUTING.md",
  },
  {
    id: "license",
    svg: `
      <path d="M16 3.5L6.5 7.5v7.8c0 6.2 4 11.2 9.5 13.2 5.5-2 9.5-7 9.5-13.2V7.5z" fill="#f59e0b" fill-opacity=".2" stroke="#fbbf24" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M12 16l2.8 2.8L20.5 13" fill="none" stroke="#fbbf24" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
    names:
      "LICENSE LICENSE.md LICENSE.txt license license.md license.txt COPYING",
  },
  {
    id: "image",
    svg: `
      <rect x="3.5" y="5.5" width="25" height="21" rx="3.5" fill="#10b981" fill-opacity=".18" stroke="#34d399" stroke-width="2"/>
      <circle cx="11" cy="12" r="2.2" fill="#6ee7b7"/>
      <path d="M5.5 23.5l6.5-6.8 4.2 4.3 3.3-3.5 7 6z" fill="#34d399"/>`,
    exts: "png jpg jpeg gif webp ico bmp avif tiff",
  },
  {
    id: "svg",
    svg: `
      <path d="M7 24C7 14 25 18 25 8" fill="none" stroke="#fbbf24" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="7" cy="24" r="3" fill="#f59e0b"/>
      <circle cx="25" cy="8" r="3" fill="#f59e0b"/>
      <rect x="13.2" y="13.2" width="5.6" height="5.6" rx="1.2" fill="#fef08a"/>`,
    exts: "svg",
  },
  {
    id: "video",
    svg: `
      <rect x="3.5" y="6" width="25" height="20" rx="4" fill="#c084fc" fill-opacity=".18" stroke="#c084fc" stroke-width="2"/>
      <polygon points="13.5,11.5 21.5,16 13.5,20.5" fill="#d8b4fe"/>`,
    exts: "mp4 mov mkv webm avi",
  },
  {
    id: "audio",
    svg: `
      <g stroke="#f472b6" stroke-width="2.6" stroke-linecap="round">
        <path d="M7 13v6M11.5 8.5v15M16 5.5v21M20.5 10v12M25 13.5v5"/>
      </g>`,
    exts: "mp3 wav ogg flac m4a aac",
  },
  {
    id: "zip",
    svg: `
      <rect x="5" y="4" width="22" height="24" rx="4" fill="#d97706" fill-opacity=".2" stroke="#f59e0b" stroke-width="2"/>
      <path d="M16 4v24" stroke="#fbbf24" stroke-width="2" stroke-dasharray="2.5 2.5"/>
      <rect x="13" y="13" width="6" height="6" rx="1.5" fill="#fbbf24"/>`,
    exts: "zip tar gz tgz rar 7z bz2 xz",
  },
  {
    id: "text",
    light: (c) =>
      `<path d="M7 4.5A2.5 2.5 0 0 1 9.5 2H19l6 6v19.5A2.5 2.5 0 0 1 22.5 30h-13A2.5 2.5 0 0 1 7 27.5z" fill="${c.bg}" stroke="${c.stroke}" stroke-width="1.8"/>
       <path d="M11 13h10M11 18h10M11 23h6.5" stroke="${c.stroke}" stroke-width="2" stroke-linecap="round"/>`,
    darkColors: { bg: "#1e293b", stroke: "#cbd5e1" },
    lightColors: { bg: "#f8fafc", stroke: "#475569" },
    exts: "txt log csv tsv",
    langs: "plaintext log",
  },
  {
    id: "terraform",
    svg: `
      <polygon points="4,4 12,8.6 12,17.8 4,13.2" fill="#a78bfa"/>
      <polygon points="13.5,9.5 21.5,14.1 21.5,23.3 13.5,18.7" fill="#8b5cf6"/>
      <polygon points="13.5,20.2 21.5,24.8 21.5,29 13.5,24.4" fill="#7c3aed"/>
      <polygon points="23,14.1 30,10 30,19.2 23,23.3" fill="#c4b5fd"/>`,
    exts: "tf tfvars hcl",
    langs: "terraform",
  },
  {
    id: "makefile",
    svg: `
      <path d="M6 25V7l10 10L26 7v18" fill="none" stroke="#f87171" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    names: "Makefile makefile GNUmakefile Justfile justfile CMakeLists.txt",
    langs: "makefile cmake",
  },
];

for (const item of vectorFiles) {
  if (item.light) {
    save(item.id, item.light(item.darkColors));
    save(`${item.id}-light`, item.light(item.lightColors));
    register(item.id, { ...item, lightId: `${item.id}-light` });
  } else {
    save(item.id, item.svg);
    register(item.id, item);
  }
}

// ============================================================================
// 2. REFINED MONOGRAM TILES (Languages, Data, Package Managers)
// ============================================================================
// id | label | top | bottom | ink | extensions | exact file names | language ids
const monogramFiles = `
js|JS|#fde047|#eab308|#111827|js mjs cjs||javascript
ts|TS|#3b82f6|#1d4ed8|#ffffff|ts mts cts d.ts|tsconfig.json tsconfig.app.json tsconfig.node.json tsconfig.build.json jsconfig.json|typescript
sass|S|#f472b6|#db2777|#ffffff|scss sass less||scss sass less
py|Py|#3b82f6|#1e40af|#fde047|py pyw ipynb|requirements.txt pyproject.toml Pipfile|python
java|Jv|#fb923c|#c2410c|#ffffff|java jar class gradle|pom.xml build.gradle build.gradle.kts|java
kotlin|Kt|#c084fc|#7e22ce|#ffffff|kt kts||kotlin
c|C|#64748b|#334155|#ffffff|c h||c
cpp|C+|#60a5fa|#1d4ed8|#ffffff|cpp cc cxx hpp hh||cpp
cs|C#|#a855f7|#6b21a8|#ffffff|cs csproj sln||csharp
go|Go|#38bdf8|#0284c7|#ffffff|go|go.mod go.sum|go
rust|Rs|#fb923c|#9a3412|#ffffff|rs|Cargo.toml cargo.toml|rust
php|Php|#818cf8|#4338ca|#ffffff|php|composer.json|php
ruby|Rb|#fb7185|#be123c|#ffffff|rb|Gemfile gemfile Rakefile|ruby
swift|Sw|#fb923c|#ea580c|#ffffff|swift|Package.swift|swift
dart|Dt|#2dd4bf|#0369a1|#ffffff|dart|pubspec.yaml|dart
lua|Lua|#60a5fa|#1e3a8a|#ffffff|lua||lua
zig|Zig|#fbbf24|#b45309|#111827|zig|build.zig|zig
elixir|Ex|#a78bfa|#5b21b6|#ffffff|ex exs|mix.exs|elixir
sol|Sol|#94a3b8|#334155|#ffffff|sol||solidity
proto|Pb|#34d399|#047857|#ffffff|proto||proto3
nix|Nix|#7dd3fc|#0369a1|#ffffff|nix|flake.nix|nix
yaml|YML|#f472b6|#9d174d|#ffffff|yml yaml||yaml
toml|TML|#94a3b8|#475569|#ffffff|toml||toml
xml|XML|#fb923c|#c2410c|#ffffff|xml xsl plist||xml
npm|npm|#ef4444|#b91c1c|#ffffff||package.json|
bun|Bun|#f5d0fe|#a21caf|#ffffff||bunfig.toml|
deno|Dn|#34d399|#065f46|#ffffff||deno.json deno.jsonc|
nuxt|Nx|#4ade80|#15803d|#052e16||nuxt.config.ts nuxt.config.js|
pdf|PDF|#ef4444|#991b1b|#ffffff|pdf||
font|Aa|#fb7185|#9f1239|#ffffff|ttf otf woff woff2 eot||
`;

for (const line of monogramFiles.trim().split("\n")) {
  const [id, label, top, bot, ink, exts, names, langs] = line.split("|");
  tile(id, label, top, bot, ink);
  register(id, { exts, names, langs });
}

// ============================================================================
// 3. ARCHITECTURAL LAYERED FOLDERS (Clean depth + subtle mini glyph badges)
// ============================================================================

const miniGlyphs = {
  code: `<path d="M19.5 18.5L17 21l2.5 2.5M23.5 18.5L26 21l-2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  cube: `<path d="M21.5 16.5l4.2 2.3v4.4l-4.2 2.3-4.2-2.3v-4.4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M21.5 21v4.5M21.5 21l4.2-2.2M21.5 21l-4.2-2.2" fill="none" stroke="currentColor" stroke-width="1.4"/>`,
  layers: `<path d="M21.5 17l4.5 2.3-4.5 2.3-4.5-2.3zM17 22.5l4.5 2.3 4.5-2.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  image: `<rect x="17.3" y="17.8" width="8.4" height="6.4" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="19.8" cy="20" r=".9" fill="currentColor"/><path d="M18.2 23.4l2.2-2 1.6 1.4 1.3-1.2 1.8 1.8" fill="none" stroke="currentColor" stroke-width="1.3"/>`,
  globe: `<circle cx="21.5" cy="21" r="4.3" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="21.5" cy="21" rx="2" ry="4.3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M17.3 21h8.4" stroke="currentColor" stroke-width="1.3"/>`,
  palette: `<circle cx="21.5" cy="21" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="20" cy="19.8" r=".9" fill="currentColor"/><circle cx="22.8" cy="19.8" r=".9" fill="currentColor"/><circle cx="20.2" cy="22.4" r=".9" fill="currentColor"/>`,
  wrench: `<path d="M24.2 17.8a2.7 2.7 0 0 0-3.5 3.5l-3.1 3.1a1 1 0 0 0 1.4 1.4l3.1-3.1a2.7 2.7 0 0 0 3.5-3.5l-1.5 1.5-1.4-1.4z" fill="currentColor"/>`,
  bolt: `<path d="M22.4 16.5L18 21.4h3.2l-.6 4.1 4.4-4.9h-3.2z" fill="currentColor"/>`,
  db: `<ellipse cx="21.5" cy="18.3" rx="3.8" ry="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M17.7 18.3v5.4c0 .8 1.7 1.5 3.8 1.5s3.8-.7 3.8-1.5v-5.4" fill="none" stroke="currentColor" stroke-width="1.4"/>`,
  gear: `<circle cx="21.5" cy="21" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M21.5 16.8v1.4M21.5 23.8v1.4M17.3 21h1.4M24.3 21h1.4M18.5 18l1 1M23.5 23l1 1M24.5 18l-1 1M19.5 23l-1 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  check: `<path d="M18.2 21.2l2.1 2.2 4.5-4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  book: `<path d="M17.5 18.2c1.4-.6 2.8-.6 4 0v6.2c-1.2-.6-2.6-.6-4 0zm8 0c-1.4-.6-2.8-.6-4 0v6.2c1.2-.6 2.6-.6 4 0z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  branch: `<circle cx="19.3" cy="18.4" r="1.2" fill="currentColor"/><circle cx="23.7" cy="19.4" r="1.2" fill="currentColor"/><circle cx="19.3" cy="23.8" r="1.2" fill="currentColor"/><path d="M19.3 19.6v3M23.7 20.6c0 1.4-1.5 1.8-4.4 2" fill="none" stroke="currentColor" stroke-width="1.4"/>`,
  box: `<path d="M17.8 18.5h7.4v6.2h-7.4zM17 18.5h9l-1-1.7h-7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  hook: `<path d="M23 17.5v4.2a2.5 2.5 0 0 1-5 0v-.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="23" cy="17.5" r="1.2" fill="currentColor"/>`,
  shield: `<path d="M21.5 16.8l3.7 1.5v2.7c0 2.2-1.5 4-3.7 4.7-2.2-.7-3.7-2.5-3.7-4.7v-2.7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  terminal: `<path d="M18.3 19l2.2 2-2.2 2M21.5 23h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
};

function makeFolder(key, lightCol, darkCol, badgeSvg = "") {
  const gId = `fg_${key}`;
  const back = `<path d="M2.5 8.5A3 3 0 0 1 5.5 5.5h6.6l2.6 3.2h11.8a3 3 0 0 1 3 3V24a3 3 0 0 1-3 3h-21a3 3 0 0 1-3-3z" fill="${darkCol}"/>`;

  // Closed folder with subtle top highlight edge
  save(
    key,
    `${grad(gId, lightCol, darkCol, "0 0 0 1")}${back}
    <rect x="2.5" y="10.5" width="27" height="16.5" rx="3" fill="url(#${gId})"/>
    <path d="M5.5 11.2h21" stroke="#ffffff" stroke-opacity=".28" stroke-width="1.1" stroke-linecap="round"/>
    ${badgeSvg}`,
  );

  // Open folder with clean tilted front flap
  save(
    `${key}-open`,
    `${grad(gId, lightCol, darkCol, "0 0 0 1")}${back}
    <rect x="5" y="10" width="22" height="5" rx="1.2" fill="#0f172a" fill-opacity=".28"/>
    <path d="M5.5 13.5h23a2 2 0 0 1 1.9 2.6l-2.5 9.2A2.5 2.5 0 0 1 25.5 27H4.8a2.3 2.3 0 0 1-2.2-2.9l2.4-9.2a1.8 1.8 0 0 1 .5-1.4z" fill="url(#${gId})"/>
    <path d="M6.8 14.3h21" stroke="#ffffff" stroke-opacity=".3" stroke-width="1.1" stroke-linecap="round"/>
    ${badgeSvg}`,
  );
}

// Base & root folders
makeFolder("folder", "#7c93c3", "#475a85");
makeFolder("folder-root", "#60a5fa", "#2563eb");

// id | top | bottom | glyph | badge tint | folder names
const semanticFolders = `
src|#34d399|#059669|code|#a7f3d0|src source app apps
components|#38bdf8|#0284c7|cube|#bae6fd|components component widgets ui
pages|#a78bfa|#6d28d9|layers|#ddd6fe|pages views routes layouts screens
assets|#f472b6|#be185d|image|#fbcfe8|assets images img icons media fonts
public|#60a5fa|#1d4ed8|globe|#bfdbfe|public static www dist-public
styles|#818cf8|#4338ca|palette|#c7d2fe|styles style css scss sass themes theme
utils|#fbbf24|#b45309|wrench|#fde68a|utils util helpers lib shared common constants
hooks|#2dd4bf|#0f766e|hook|#99f6e4|hooks composables
store|#c084fc|#7e22ce|layers|#e9d5ff|store stores state context redux zustand
types|#60a5fa|#1e40af|code|#bfdbfe|types typings interfaces schemas models
api|#fb923c|#c2410c|bolt|#fed7aa|api server services controllers backend routes-api
data|#facc15|#a16207|db|#fef08a|data db database migrations seed seeds prisma
config|#94a3b8|#475569|gear|#e2e8f0|config configs .vscode .idea settings .devcontainer
test|#4ade80|#15803d|check|#bbf7d0|test tests __tests__ spec specs e2e cypress playwright
docs|#38bdf8|#0369a1|book|#bae6fd|docs doc documentation wiki
git|#fb7185|#be123c|branch|#fecdd3|.git .github .gitlab .husky
scripts|#2dd4bf|#047857|terminal|#a7f3d0|scripts bin tools cli
security|#f87171|#b91c1c|shield|#fecaca|auth middleware security guards
i18n|#38bdf8|#0e7490|globe|#cffafe|i18n locales lang translations
build|#94a3b8|#334155|box|#cbd5e1|dist build out target .next .nuxt .output coverage
modules|#a3e635|#4d7c0f|box|#ecfccb|node_modules vendor packages workspaces
`;

for (const line of semanticFolders.trim().split("\n")) {
  const [id, a, b, glyphName, tint, names] = line.split("|");
  const key = `folder-${id}`;
  const badge = `
    <rect x="14.5" y="14" width="14" height="14" rx="4.2" fill="#0f172a" fill-opacity=".86" stroke="${tint}" stroke-opacity=".45" stroke-width="1"/>
    <g color="${tint}">${miniGlyphs[glyphName] || ""}</g>`;
  makeFolder(key, a, b, badge);
  for (const n of list(names)) {
    theme.folderNames[n] = key;
    theme.folderNamesExpanded[n] = `${key}-open`;
  }
}

// ============================================================================
// 4. OPTIONAL DEVICON SERVICE FOLDERS (Properly Inlined, Never Blank!)
// ============================================================================
const services = `
docker|#38bdf8|#0284c7|docker .docker containers
kubernetes|#60a5fa|#2563eb|kubernetes k8s
terraform|#a78bfa|#6d28d9|terraform tf
postgresql|#60a5fa|#1d4ed8|postgres postgresql pg
mysql|#38bdf8|#0369a1|mysql
mongodb|#4ade80|#15803d|mongo mongodb
redis|#f87171|#b91c1c|redis cache
rabbitmq|#fb923c|#c2410c|rabbitmq rabbit amqp queue queues
apachekafka|#94a3b8|#475569|kafka
elasticsearch|#2dd4bf|#0f766e|elasticsearch elastic
nginx|#4ade80|#15803d|nginx
graphql|#f472b6|#be185d|graphql gql
firebase|#fbbf24|#b45309|firebase
supabase|#34d399|#059669|supabase
amazonwebservices|#fbbf24|#b45309|aws
azure|#38bdf8|#0369a1|azure
googlecloud|#60a5fa|#1d4ed8|gcp gcloud
grafana|#fb923c|#c2410c|grafana
prometheus|#f87171|#b91c1c|prometheus
swagger|#a3e635|#4d7c0f|swagger openapi
`;

let inlinedServices = 0;
for (const line of services.trim().split("\n")) {
  const [name, a, b, names] = line.split("|");
  const dir = path.join("node_modules", "devicon", "icons", name);
  const source = ["original", "plain"]
    .map((v) => path.join(dir, `${name}-${v}.svg`))
    .find((p) => fs.existsSync(p));

  const key = `service-${name}`;
  const mark = source
    ? inlineSvg(source, 16.5, 16, 10, `svc_${name}`)
    : `<text x="21.5" y="21.8" dominant-baseline="middle" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="8" fill="#f8fafc">${name.slice(0, 2).toUpperCase()}</text>`;

  if (source) inlinedServices++;

  const badge = `
    <rect x="14.5" y="14" width="14" height="14" rx="4.2" fill="#0f172a" fill-opacity=".9" stroke="#ffffff" stroke-opacity=".22" stroke-width="1"/>
    ${mark}`;
  makeFolder(key, a, b, badge);

  for (const n of list(names)) {
    theme.folderNames[n] = key;
    theme.folderNamesExpanded[n] = `${key}-open`;
  }
}

// ============================================================================
// 5. GENERATE 256x256 PNG LOGO (Swiss dark tile + layered folder & accent bars)
// ============================================================================
function generateIconPng(filepath) {
  const size = 256;
  const raw = Buffer.alloc(size * (size * 4 + 1));

  const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * clamp(t);
  const sdRoundRect = (x, y, cx, cy, hw, hh, r) => {
    const dx = Math.abs(x - cx) - hw + r;
    const dy = Math.abs(y - cy) - hh + r;
    return (
      Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) +
      Math.min(Math.max(dx, dy), 0) -
      r
    );
  };
  const blend = (idx, [sr, sg, sb], sa) => {
    if (sa <= 0) return;
    const da = raw[idx + 3] / 255;
    const outA = sa + da * (1 - sa);
    if (outA <= 0) return;
    raw[idx] = Math.round((sr * sa + raw[idx] * da * (1 - sa)) / outA);
    raw[idx + 1] = Math.round((sg * sa + raw[idx + 1] * da * (1 - sa)) / outA);
    raw[idx + 2] = Math.round((sb * sa + raw[idx + 2] * da * (1 - sa)) / outA);
    raw[idx + 3] = Math.round(outA * 255);
  };

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // PNG filter: None
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const px = x + 0.5;
      const py = y + 0.5;

      // Dark slate rounded tile matching galleryBanner (#0f172a)
      const dBase = sdRoundRect(px, py, 128, 128, 120, 120, 48);
      blend(idx, [15, 23, 42], clamp(0.5 - dBase));

      // Subtle architectural rim (#334155)
      const dRim = Math.abs(dBase + 2) - 1;
      blend(idx, [51, 65, 85], clamp(0.5 - dRim) * 0.9);

      // Folder back plate with left tab (#1d4ed8 -> #1e40af)
      const dTab = sdRoundRect(px, py, 92, 86, 36, 18, 12);
      const dBack = sdRoundRect(px, py, 128, 126, 72, 48, 18);
      const dFolderBack = Math.min(dTab, dBack);
      blend(idx, [29, 78, 216], clamp(0.5 - dFolderBack));

      // Folder front body with vertical gradient (#38bdf8 -> #0284c7)
      const dFront = sdRoundRect(px, py, 128, 140, 72, 44, 18);
      if (dFront < 1) {
        const t = (py - 96) / 88;
        blend(
          idx,
          [lerp(56, 2, t), lerp(189, 132, t), lerp(248, 199, t)],
          clamp(0.5 - dFront),
        );
      }

      // Soft top sheen on front flap
      const dSheen = sdRoundRect(px, py, 128, 101, 56, 2, 2);
      blend(idx, [255, 255, 255], clamp(0.5 - dSheen) * 0.35);

      // Floating dark badge card on bottom-right corner (#0f172a + rim)
      const dBadge = sdRoundRect(px, py, 166, 162, 42, 34, 14);
      blend(idx, [15, 23, 42], clamp(0.5 - dBadge) * 0.95);
      const dBadgeRim = Math.abs(dBadge + 1.5) - 1;
      blend(idx, [125, 211, 252], clamp(0.5 - dBadgeRim) * 0.55);

      // Three crisp tonal vector bars inside badge (emerald, gold, coral)
      const dBar1 = sdRoundRect(px, py, 158, 148, 18, 4.2, 4);
      blend(idx, [52, 211, 153], clamp(0.5 - dBar1));
      const dBar2 = sdRoundRect(px, py, 166, 162, 24, 4.2, 4);
      blend(idx, [251, 191, 36], clamp(0.5 - dBar2));
      const dBar3 = sdRoundRect(px, py, 154, 176, 14, 4.2, 4);
      blend(idx, [251, 113, 133], clamp(0.5 - dBar3));
    }
  }

  const crcTable = new Uint32Array(256).map((_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const t = Buffer.from(type, "ascii");
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA

  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);

  fs.writeFileSync(filepath, png);
}

// ============================================================================
// 6. WRITE ICON.PNG, THEME JSON & MARKETPLACE PACKAGE.JSON
// ============================================================================
generateIconPng("icon.png");
fs.writeFileSync("icons.json", JSON.stringify(theme, null, 2));
fs.writeFileSync(
  "package.json",
  JSON.stringify(
    {
      name: CONFIG.name,
      displayName: CONFIG.displayName,
      description: CONFIG.description,
      version: CONFIG.version,
      publisher: CONFIG.publisher,
      license: "MIT",
      icon: "icon.png",
      galleryBanner: { color: "#0f172a", theme: "dark" },
      repository: {
        type: "git",
        url: CONFIG.repoUrl,
      },
      bugs: {
        url: `${CONFIG.repoUrl}/issues`,
      },
      homepage: `${CONFIG.repoUrl}#readme`,
      engines: { vscode: "^1.70.0" },
      categories: ["Themes"],
      keywords: ["icons", "icon-theme", "file-icons", "minimal", "tonal"],
      contributes: {
        iconThemes: [
          {
            id: CONFIG.id,
            label: CONFIG.displayName,
            path: "./icons.json",
          },
        ],
      },
    },
    null,
    2,
  ),
);

console.log(
  `Built ${Object.keys(theme.iconDefinitions).length} SVG icons (${inlinedServices} Devicon service folders inlined).`,
);
