// Runs on Vercel at deploy time: saves each video's X thumbnail and each brand logo into assets/posters/<id>.jpg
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

// videos: X's 720p MP4 for each post, saved to the video's `src` path
fs.mkdirSync("assets/videos", { recursive: true });
let vk = 0;
for (const v of videos) {
  if (!v.mp4 || !v.src || fs.existsSync(v.src)) continue;
  try {
    const res = await fetch(v.mp4, { signal: AbortSignal.timeout(120000) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    fs.writeFileSync(v.src, Buffer.from(await res.arrayBuffer()));
    vk++;
  } catch (e) {
    console.warn(`Skipped video ${v.id}: ${e.message} (X's player is used instead)`);
  }
}
console.log(`Saved ${vk} videos`);

// TikTok videos: fetch a fresh video link and cover for each `tiktok` id
for (const v of videos) {
  if (!v.tiktok) continue;
  try {
    const page = `https://www.tiktok.com/@dolapo.ugc/video/${v.tiktok}`;
    const info = await (await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(page)}`, { signal: AbortSignal.timeout(30000) })).json();
    const d = info && info.data;
    if (!d || !d.play) throw new Error("no video link");
    if (d.cover && !fs.existsSync(`assets/posters/${v.id}.jpg`)) {
      const c = await fetch(d.cover); if (c.ok) fs.writeFileSync(`assets/posters/${v.id}.jpg`, Buffer.from(await c.arrayBuffer()));
    }
    if (v.src && !fs.existsSync(v.src)) {
      const m = await fetch(d.play, { signal: AbortSignal.timeout(120000) });
      if (!m.ok) throw new Error("HTTP " + m.status);
      fs.writeFileSync(v.src, Buffer.from(await m.arrayBuffer()));
      vk++;
    }
  } catch (e) {
    console.warn(`Skipped TikTok ${v.id}: ${e.message} (TikTok's player is used instead)`);
  }
}
console.log(`Saved ${vk} videos in total`);

// brand logos: current X profile picture for each handle
const logos = (ctx.window.SITE && ctx.window.SITE.logos) || {};
fs.mkdirSync("assets/logos", { recursive: true });
let lk = 0;
for (const h of new Set(Object.values(logos))) {
  try {
    const res = await fetch(`https://unavatar.io/x/${h}?fallback=false`);
    if (!res.ok || !/image/.test(res.headers.get("content-type") || "")) throw new Error("HTTP " + res.status);
    fs.writeFileSync(`assets/logos/${h}.jpg`, Buffer.from(await res.arrayBuffer()));
    lk++;
  } catch (e) {
    console.warn(`Skipped logo ${h}: ${e.message} (the site falls back to the name)`);
  }
}
console.log(`Saved ${lk} brand logos`);
