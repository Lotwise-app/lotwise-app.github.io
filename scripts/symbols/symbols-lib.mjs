/** Node entry for the pair job: the parsers live in src/symbols-core.js (shared with the browser). */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../../src/symbols-core.js");
export const { EXCHANGES, COLS, QUOTES, PARSERS, clean, validate, dec, mulDec, pow10, isPos } = S;
export default S;
