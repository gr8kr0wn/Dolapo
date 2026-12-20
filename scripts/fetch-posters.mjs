// Runs on Vercel at deploy time: saves each video's X thumbnail into assets/posters/<id>.jpg
// so the site serves its own copies and doesn't depend on X keeping them online.
import fs from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("data/site.js", "utf8"), ctx);
const videos = (ctx.window.SITE && ctx.window.SITE.videos) || [];
fs.mkdirSync("assets/posters", { recursive: true });

let ok = 0;
for (const v of videos) {
  if (!v.id || !/^https?:\/\//.test(v.poster || "")) continue;
  try {
    const res = await fetch(v.poster);
    if (!res.ok) throw new Error("HTTP " + res.status);
    fs.writeFileSync(`assets/posters/${v.id}.jpg`, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) {
    console.warn(`Skipped ${v.id}: ${e.message} (the site falls back to X's copy)`);
  }
}
console.log(`Saved ${ok} of ${videos.length} thumbnails`);
