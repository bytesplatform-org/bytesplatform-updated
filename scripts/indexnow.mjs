#!/usr/bin/env node
// Tells Bing and the other IndexNow search engines that pages changed, so they
// recrawl them now instead of on their next visit. ChatGPT search draws on
// Bing's index, so this also speeds up how soon new posts can be cited there.
//
//   node scripts/indexnow.mjs https://bytesplatform.com/blogs/some-post [more URLs]
//   node scripts/indexnow.mjs --sitemap      every URL in the live sitemap
//
// The key file public/<key>.txt proves the site owns these submissions.
import { readdirSync, readFileSync } from "node:fs";

const HOST = "bytesplatform.com";
const keyFile = readdirSync(new URL("../public/", import.meta.url)).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error("No IndexNow key file (32 hex characters + .txt) found in public/");
const key = readFileSync(new URL(`../public/${keyFile}`, import.meta.url), "utf8").trim();

let urls = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
if (process.argv.includes("--sitemap")) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}
urls = urls.filter((url) => new URL(url).host === HOST);
if (!urls.length) throw new Error("No bytesplatform.com URLs to submit");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls.slice(0, 10000) }),
});
console.log(`indexnow: submitted ${Math.min(urls.length, 10000)} URL(s), HTTP ${response.status}`);
if (response.status >= 400) process.exit(1);
