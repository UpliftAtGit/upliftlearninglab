#!/usr/bin/env node
// Prints the Google Form "Program Name" regex built from programs.js.
// Run from the repo root:  node tools/form-regex.js
// Paste the output into: Form → Program Name → ⋮ → Response validation → Regular expression → Matches
global.window = {};
require("vm").runInThisContext(require("fs").readFileSync(__dirname + "/../programs.js", "utf8"));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const names = window.PROGRAMS.filter(p => !p.hidden).map(p => esc(p.formValue || p.title));
console.log("^(" + names.join("|") + ")$");
