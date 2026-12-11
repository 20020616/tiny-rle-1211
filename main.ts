import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';

const file = readdirSync('/input')[0];
const text = readFileSync('/input/' + file, 'utf8');
const body = text.replace(/.*\n/, '');
const encoded = body.replace(/(.)\1*/g, (a, b) => a.length + b);
writeFileSync('/output/' + file.slice(0, -2) + 'out', encoded);
