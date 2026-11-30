// build-standalone.js - make one HTML file that runs without a web server.
//
// The simulator normally uses ES modules, so a browser must get the files from
// a web server. A school computer with no server and no internet cannot run it.
// This script joins the same source files into one HTML file. A user opens that
// file with a double click.
//
// The file is a backup only. The defense uses src/, and this script copies that
// source. It never holds its own copy of a scheduling rule.
//
// Run it with:  node tools/build-standalone.js

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'backup', 'simulator-standalone.html');

// The order is the dependency order. A file comes after the files it uses,
// because the browser reads one script from the top to the bottom.
const SOURCES = [
  'src/core/pid-order.js',
  'src/core/timeline.js',
  'src/core/validate.js',
  'src/core/priority.js',
  'src/core/mlq.js',
  'src/core/index.js',
  'src/ui/parse-file.js',
  'src/ui/app.js',
];

const IMPORT_LINE = /^\s*import\s[^;]*;\s*$/;
const RE_EXPORT_LINE = /^\s*export\s*\{[^}]*\}\s*(from\s*'[^']*'\s*)?;\s*$/;
const EXPORT_KEYWORD = /^export\s+(function|const|let|var|class|async)\s/;

/** Remove the module syntax. Every file then shares one scope. */
function stripModuleSyntax(code) {
  return code
    .split('\n')
    .filter((line) => !IMPORT_LINE.test(line) && !RE_EXPORT_LINE.test(line))
    .map((line) => (EXPORT_KEYWORD.test(line) ? line.replace(/^export\s+/, '') : line))
    .join('\n');
}

/** Collect the names a file declares at the top level. */
function topLevelNames(code) {
  const names = [];
  for (const line of code.split('\n')) {
    const match = /^(?:function|const|let|var|class)\s+([A-Za-z_$][\w$]*)/.exec(line);
    if (match) names.push(match[1]);
  }
  return names;
}

const parts = [];
const seen = new Map();

for (const file of SOURCES) {
  const code = stripModuleSyntax(readFileSync(join(root, file), 'utf8'));

  // One shared scope cannot hold the same name twice. Stop with a clear
  // message instead of writing a file that fails in the browser.
  for (const name of topLevelNames(code)) {
    if (seen.has(name)) {
      throw new Error(`The name "${name}" is in ${seen.get(name)} and in ${file}.`);
    }
    seen.set(name, file);
  }

  parts.push(`/* ===== ${file} ===== */\n${code.trim()}`);
}

const css = readFileSync(join(root, 'src/ui/styles.css'), 'utf8');
let html = readFileSync(join(root, 'index.html'), 'utf8');

html = html.replace(
  '<link rel="stylesheet" href="src/ui/styles.css">',
  `<style>\n${css.trim()}\n</style>`,
);

// The script runs at the end of the body, so every element already exists.
// An IIFE keeps the names out of the global scope, as a module does.
html = html.replace(
  '<script type="module" src="src/ui/app.js"></script>',
  `<script>\n(function () {\n'use strict';\n\n${parts.join('\n\n')}\n})();\n</script>`,
);

html = html.replace(
  '<title>CPU Scheduling Simulator</title>',
  '<title>CPU Scheduling Simulator (offline copy)</title>',
);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, html, 'utf8');

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Wrote ${OUT} (${kb} kB) from ${SOURCES.length} source files.`);
