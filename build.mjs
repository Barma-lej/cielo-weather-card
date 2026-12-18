// Bundles src/*.js in lexicographical order into a single zero-dependency ES module
// at dist/cielo-weather-card.js. Run via `npm run build` (`node build.mjs`).
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const srcDir = new URL("./src/", import.meta.url);
const files = readdirSync(srcDir).filter((f) => f.endsWith(".js")).sort();

// The epic sky engine (vendor/epic-engine, MIT) is inlined ahead of 58-epic.js as EPIC_ENGINE.
// Each ES module becomes a function scope in dependency order, the GLSL sources become strings
// and the license is kept verbatim with the code. Only plain named imports and exports are
// supported; anything else fails the build.
const ENGINE_DIR = new URL("./vendor/epic-engine/", import.meta.url);
const ENGINE_MODULES = ["library", "samples", "forms", "noise", "index"];
const ENGINE_GLSL = ["volume", "bake", "trace"];

function engineModule(name) {
  const exported = [];
  const code = readFileSync(new URL(`${name}.mjs`, ENGINE_DIR), "utf8")
    .replace(/^import \{([^}]*)\} from '\.\/(\w+)\.mjs';$/gm, (_, names, from) => `const {${names}} = epic_${from};`)
    .replace(/^export \{([^}]*)\} from '\.\/(\w+)\.mjs';$/gm, (_, names, from) => {
      for (const n of names.split(",").map((s) => s.trim())) exported.push(`${n}: epic_${from}.${n}`);
      return "";
    })
    .replace(/^export (async function|function|const|let) (\w+)/gm, (_, kind, n) => {
      exported.push(n);
      return `${kind} ${n}`;
    });
  if (/^\s*(import|export)\b|import\.meta|\bimport\(/m.test(code)) {
    throw Error(`build.mjs: unsupported module syntax in vendor/epic-engine/${name}.mjs`);
  }
  return `const epic_${name} = (() => {\n${code.trim()}\nreturn { ${exported.join(", ")} };\n})();`;
}

function engineBundle() {
  const license = readFileSync(new URL("LICENSE", ENGINE_DIR), "utf8").trim();
  const glsl = ENGINE_GLSL.map((n) => `${n}: ${JSON.stringify(readFileSync(new URL(`${n}.glsl`, ENGINE_DIR), "utf8"))}`);
  return [
    "/*",
    " * Volumetric cloud engine of the epic quality tier, adapted from the original below.",
    " *",
    ...license.split("\n").map((l) => (l ? ` * ${l}` : " *")),
    " */",
    "const EPIC_ENGINE = (() => {",
    ...ENGINE_MODULES.map(engineModule),
    `return { ...epic_index, bakeCells: epic_noise.bakeCells, glsl: { ${glsl.join(", ")} } };`,
    "})();",
  ].join("\n");
}

let out = files
  .map((f) => {
    const part = `// ---- ${f} ----\n${readFileSync(new URL(f, srcDir), "utf8").trim()}\n`;
    return f === "58-epic.js" ? `// ---- vendor/epic-engine ----\n${engineBundle()}\n\n${part}` : part;
  })
  .join("\n");
out = out.replaceAll("__VERSION__", pkg.version);

mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/cielo-weather-card.js", import.meta.url), out);
console.log(`dist/cielo-weather-card.js ${pkg.version} (${files.length} files, ${(out.length / 1024).toFixed(1)} KiB)`);
