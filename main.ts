// Roast entry: emits the codebase roast into entry.txt. Deterministic, offline, no randomness.
import { mkdirSync as roastMkdir, writeFileSync as roastWrite } from 'node:fs';
import { resolve as roastResolve } from 'node:path';
const roastDir = roastResolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
roastMkdir(roastDir, { recursive: true });
const roastText = "Your codebase has 14 ways to format a date and none of them agree on what day it is.";
roastWrite(roastResolve(roastDir, 'entry.txt'), roastText + '\n');
