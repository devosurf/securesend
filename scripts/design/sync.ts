/**
 * The design canvas in design/ draws with the product's own system, never a copy
 * kept by hand. This writes the web app's tokens, motion and fonts into
 * design/shared/, and its component kit, with every file the kit imports, into
 * design/shared/system/. Run it after a change to the system lands on main;
 * `--check` names what has drifted and changes nothing.
 *
 *   pnpm design:sync [--check]
 *
 * design/ is a spool team project and stays out of git, so this script is the
 * only part of the canvas the repo holds.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";

const SOURCE = /\.tsx?$/;
const MODULE_IMPORT = /from "(\.{1,2}\/[^"]+)"/g;

const ROOT = join(import.meta.dirname, "../..");
const WEB = "apps/web";
const SRC = `${WEB}/src`;
const STYLES = `${SRC}/styles`;
const FONTS = `${WEB}/public/fonts`;
/* The kit, plus the motion helpers every take moves with. The nav is left out:
 * it links through the router, which the canvas does not run. */
const ENTRIES = [
  ...readdirSync(join(ROOT, SRC, "ui"))
    .filter((name) => SOURCE.test(name) && name !== "site-nav.tsx")
    .map((name) => `${SRC}/ui/${name}`),
  `${SRC}/lib/motion.tsx`,
];

const SHARED = "design/shared";
const SYSTEM = `${SHARED}/system`;
const FONT_DIR = `${SHARED}/assets/fonts`;

const header = (from: string, kind: "css" | "ts"): string =>
  kind === "css"
    ? `/* Written by \`pnpm design:sync\` from ${from}: edit it there. */\n`
    : `// Written by \`pnpm design:sync\` from ${from}: edit it there.\n`;

/** The entries and every source file they import relatively, each once. */
function code(): string[] {
  const todo = ENTRIES.map((path) => join(ROOT, path));
  const seen = new Set<string>();
  for (let file = todo.pop(); file !== undefined; file = todo.pop()) {
    if (seen.has(file)) {
      continue;
    }
    seen.add(file);
    const source = readFileSync(file, "utf8");
    for (const [, spec] of source.matchAll(MODULE_IMPORT)) {
      const base = join(dirname(file), spec ?? "");
      const found = [".tsx", ".ts"]
        .map((ext) => base + ext)
        .find((path) => existsSync(path));
      if (found === undefined) {
        throw new Error(
          `design sync: ${relative(ROOT, file)} imports ${spec}, which is not a file`
        );
      }
      todo.push(found);
    }
  }
  return [...seen].sort();
}

/** Every synced file, by its path under the repo root, with what it should hold. */
function synced(): Map<string, string | Buffer> {
  const css = (name: string): string =>
    header(`${STYLES}/${name}`, "css") +
    readFileSync(join(ROOT, STYLES, name), "utf8");
  const files = new Map<string, string | Buffer>([
    [`${SHARED}/tokens.css`, css("tokens.css")],
    [`${SHARED}/transitions.css`, css("transitions.css")],
    /* The product serves its fonts from /fonts; the canvas reads them beside
     * fonts.css. */
    [
      `${SHARED}/fonts.css`,
      css("fonts.css").replaceAll('url("/fonts/', 'url("assets/fonts/'),
    ],
  ]);
  for (const name of readdirSync(join(ROOT, FONTS))) {
    files.set(`${FONT_DIR}/${name}`, readFileSync(join(ROOT, FONTS, name)));
  }
  for (const file of code()) {
    const from = relative(join(ROOT, SRC), file);
    files.set(
      `${SYSTEM}/${from}`,
      header(`${SRC}/${from}`, "ts") + readFileSync(file, "utf8")
    );
  }
  return files;
}

/** Files under the synced folders that no longer come from the code. */
function strays(want: Map<string, string | Buffer>): string[] {
  return [SYSTEM, FONT_DIR].flatMap((folder) => {
    const dir = join(ROOT, folder);
    if (!existsSync(dir)) {
      return [];
    }
    return readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(ROOT, join(entry.parentPath, entry.name)))
      .filter((path) => !want.has(path));
  });
}

function same(path: string, want: string | Buffer): boolean {
  const at = join(ROOT, path);
  return existsSync(at) && readFileSync(at).equals(Buffer.from(want));
}

function main(check: boolean): number {
  if (!existsSync(join(ROOT, "design"))) {
    console.error("design sync: no design/ here; run `spool open .` first");
    return 1;
  }
  const want = synced();
  const stale = [
    ...[...want].filter(([path, text]) => !same(path, text)).map(([p]) => p),
    ...strays(want),
  ];
  if (check) {
    if (stale.length === 0) {
      return 0;
    }
    console.error(
      `design sync: the canvas has drifted from the code in ${stale.join(", ")}; run \`pnpm design:sync\``
    );
    return 1;
  }
  for (const path of stale) {
    const text = want.get(path);
    if (text === undefined) {
      rmSync(join(ROOT, path));
      continue;
    }
    mkdirSync(dirname(join(ROOT, path)), { recursive: true });
    writeFileSync(join(ROOT, path), text);
  }
  console.log(
    stale.length === 0
      ? "design sync: the canvas is in step"
      : `design sync: wrote ${stale.length} files`
  );
  return 0;
}

process.exitCode = main(process.argv.includes("--check"));
