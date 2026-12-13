#!/usr/bin/env node
import fs from "node:fs";
import { validateMacro } from "./macro-lib.mjs";
const f = process.argv[2] || "data/macro.json";
try { validateMacro(JSON.parse(fs.readFileSync(f, "utf8"))); console.log("OK:", f); }
catch (e) { console.error("INVALID", f, e.message); process.exit(1); }
