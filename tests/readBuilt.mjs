// Čtení souborů pro testy. Sestavení vkládá do textu stránek pevné mezery (scripts/tie-text.mjs).
// Testy hledají věty tak, jak je autor napsal, proto se v sestavených stránkách HTML převedou zpět
// na obyčejné. Samotné pevné mezery hlídá tests/mezery.test.mjs.

import { readFileSync as readSync } from "node:fs";
import { readFile as read } from "node:fs/promises";

const isPage = (path) => /[/\\]dist[/\\]client[/\\].*\.html$/.test(decodeURIComponent(String(path)));
const untie = (path, content) => (isPage(path) && typeof content === "string" ? content.replaceAll("\u00a0", " ") : content);

export const readFile = async (path, ...options) => untie(path, await read(path, ...options));
export const readFileSync = (path, ...options) => untie(path, readSync(path, ...options));
