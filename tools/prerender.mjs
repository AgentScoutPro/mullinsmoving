// Injects the server-rendered homepage into dist/index.html so every heading,
// paragraph and link is in the first HTML response (crawlable with JS off).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const { render } = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const file = path.join(dist, "index.html");
const html = fs.readFileSync(file, "utf8").replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
fs.writeFileSync(file, html);
fs.rmSync(path.resolve("dist-ssr"), { recursive: true, force: true });
console.log("Prerendered", file, `${(html.length / 1024).toFixed(1)} KB`);
