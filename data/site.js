/*
 * DOLAPO — SITE DATA
 * Everything on the page comes from this file. Edit here, nothing else needs to change.
 *
 * ADDING A VIDEO
 * Copy one block inside `videos`, then fill it in:
 *   group     a group key from `groups`  which format heading it sits under
 *   brand     brand name                 shown on the round logo badge
 *   title     short title
 *   note      one line of proof, e.g. "Ran as a paid ad" or "252 likes on X"
 *   src       "assets/videos/name.mp4"   the video file the site plays
 *   mp4       X's 720p video link: the deploy downloads it into `src`. If that fails, X's player is used
 *   poster    "assets/img/name.jpg"      a still frame shown before play (optional)
 *   url       link to the original X post. With no `src`, the video plays in X's own player
 *   duration  "m:ss" shown on the card
 * Leave a group with no videos and the page shows "Video coming soon" slots instead.
 */
window.SITE = {
  name: "Dolapo",
  handle: "@Oxdolapo",
  email: "Oxdolapo@gmail.com",
  role: "UGC creator for apps & digital products",
  niches: ["Tech", "Fintech", "Web3", "AI"],
  socials: [
    { label: "X", url: "https://x.com/Oxdolapo" },
    { label: "TikTok", url: "https://www.tiktok.com/@dolapo.ugc" },
    { label: "Instagram", url: "https://www.instagram.com/jus_dola" }
  ],

  // Words that scroll in the blue strip under the hero
  ticker: ["More signups", "Tech UGC", "Fewer skips", "Web3 explainers", "Clearer products", "Better ads", "More installs"],

  // "If you hire me tomorrow" numbers. Only use numbers she can show proof for.
  stats: [
    { value: "8.4M", label: "Impressions on X in the last year" },
    { value: "1.7M", label: "Impressions in the last 3 months" },
    { value: "5.1K", label: "Followers on X" },
    { value: "21+", label: "Episodes in her GenLayer explainer series" }
  ],

  // Empty result slots for analytics screenshots. Add { img: "assets/img/x.png", caption: "..." }
  results: [
    { img: "assets/img/x-analytics-1y.jpg", caption: "Last 12 months: 8.4M impressions, 100.8K likes" },
    { img: "assets/img/x-analytics-3m.jpg", caption: "Last 3 months: 1.7M impressions, bookmarks up 309%" },
    { img: "assets/img/x-analytics-2w.jpg", caption: "Last 2 weeks: impressions up 42%, every number up" }
  ],

  brands: ["Ridima", "Monica", "Cleva", "Spenda", "GenLayer", "Gloam", "Questflow", "SpoutFi", "Blink", "WalletConnect", "Roxom"],

  // Brand logos: each brand's X handle. The deploy saves their current X profile picture
  // into assets/logos/<handle>.jpg. A brand without a handle shows its name instead.
  logos: {
    Monica: "Monicanigeria", Cleva: "clevabanking", Spenda: "MySpenda", GenLayer: "GenLayer", Gloam: "gloamtrade",
    SpoutFi: "SpoutFi", WalletConnect: "WalletConnect", Roxom: "roxom", Original: "Oxdolapo"
  },
  logoFiles: { Ridima: "assets/img/badge-ridima.webp" },

  // Videos are grouped by format, in this order. slots = empty "coming soon" phones while a group has no videos.
  groups: [
    { key: "talk",  label: "Talking head + demo", slots: 0 },
    { key: "voice", label: "Voiceover + demo",    slots: 0 },
    { key: "story", label: "Storytelling",        slots: 0 },
    { key: "unbox", label: "Unboxing",            slots: 0 },
    { key: "explainer", label: "Explainer series", slots: 0 }
  ],

  videos: [
    { id: "monica-x", group: "talk", brand: "Monica", title: "USDT to naira in 60 seconds", note: "274 likes on X", duration: "1:09", poster: "https://pbs.twimg.com/amplify_video_thumb/2125447089794465793/img/98gO0sY8JJSrXw38.jpg", url: "https://x.com/Oxdolapo/status/2125447339707953158", src: "assets/videos/monica-x.mp4", mp4: "https://video.twimg.com/amplify_video/2125447089794465793/vid/avc1/1280x720/K2OSQcD6oHU6trGR.mp4?tag=29" },
    { id: "questflow-agent", group: "talk", brand: "Questflow", title: "Build an AI agent in under a minute", note: "158 likes on X", duration: "0:38", poster: "https://pbs.twimg.com/amplify_video_thumb/2128633904487686144/img/DbKtzaF1ovlRFVXI.jpg", url: "https://x.com/Oxdolapo/status/2128713038937092372", src: "assets/videos/questflow-agent.mp4", mp4: "https://video.twimg.com/amplify_video/2128633904487686144/vid/avc1/1280x720/_1vVXYVrsiOoKyA8.mp4?tag=29" },
    { id: "gloam-privacy", group: "voice", brand: "Gloam", title: "Gloam: private payments", note: "175 likes on X", duration: "1:41", poster: "https://pbs.twimg.com/amplify_video_thumb/2122023873331724288/img/vLhoLr-1bUB02k_K.jpg", url: "https://x.com/Oxdolapo/status/2122024101011452018", src: "assets/videos/gloam-privacy.mp4", mp4: "https://video.twimg.com/amplify_video/2122023873331724288/vid/avc1/1280x720/syPzKPFdNej3xJ0J.mp4?tag=29" },
    { id: "spenda-2", group: "story", brand: "Spenda", title: "Spenda 2.0: sharing out payments", note: "234 likes on X", duration: "1:34", poster: "https://pbs.twimg.com/amplify_video_thumb/2111321177159348225/img/cqrhSG-mG2RXC4zT.jpg", url: "https://x.com/Oxdolapo/status/2111321383376695492", src: "assets/videos/spenda-2.mp4", mp4: "https://video.twimg.com/amplify_video/2111321177159348225/vid/avc1/720x1280/4-34ImLNVW9wYtUw.mp4?tag=29" },
    { id: "blink-mum", group: "story", brand: "Blink", title: "My mum and her lectures", note: "108 likes on X", duration: "0:27", poster: "https://pbs.twimg.com/amplify_video_thumb/2132554654550532096/img/x-XJh5IdjPwEwwII.jpg", url: "https://x.com/Oxdolapo/status/2132554793591681150", src: "assets/videos/blink-mum.mp4", mp4: "https://video.twimg.com/amplify_video/2132554654550532096/vid/avc1/1280x720/ZbAr0Hah9hm5DOtF.mp4?tag=29" },
    { id: "cleva-merch", brand: "Cleva", title: "Unboxing Cleva merch", note: "102 likes on X", duration: "1:16", poster: "https://pbs.twimg.com/amplify_video_thumb/2075090182273921024/img/ktgE0pscXy_pJ3NF.jpg", url: "https://x.com/Oxdolapo/status/2075090392391754104", src: "assets/videos/cleva-merch.mp4", mp4: "https://video.twimg.com/amplify_video/2075090182273921024/vid/avc1/1280x720/x8x3zRjF2iG9eBQA.mp4?tag=28", group: "unbox" },
    { id: "genlayer-ep7", group: "explainer", brand: "GenLayer", title: "GenLayer Ep. 7: AI on the blockchain", note: "96 likes on X", duration: "1:38", poster: "https://pbs.twimg.com/amplify_video_thumb/2054799289012920320/img/ZnfQA9NwEMJ6DZq6.jpg", url: "https://x.com/Oxdolapo/status/2054799574217236942", src: "assets/videos/genlayer-ep7.mp4", mp4: "https://video.twimg.com/amplify_video/2054799289012920320/vid/avc1/1280x720/Z3rq4ZF7--mTQjxI.mp4?tag=27" },
    { id: "genlayer-ep21", group: "explainer", brand: "GenLayer", title: "Learning GenLayer With Me, Ep. 21", note: "143 likes on X", duration: "2:04", poster: "https://pbs.twimg.com/amplify_video_thumb/2086680631237296128/img/c7wfKfVad5CyWU0T.jpg", url: "https://x.com/Oxdolapo/status/2086680894878646613", src: "assets/videos/genlayer-ep21.mp4", mp4: "https://video.twimg.com/amplify_video/2086680631237296128/vid/avc1/1280x720/K_VKUQZvSuZHY9s2.mp4?tag=29" },
  ],

  // Brand quotes: only real ones, linked to the original post
  quotes: [
    { text: "amazing", by: "@GenLayer", about: "on Learning GenLayer With Me, Ep. 7", url: "https://x.com/GenLayer/status/2054842804195512616" },
    { text: "Nice video", by: "@SpoutFi", about: "on her SpoutFi explainer", url: "https://x.com/SpoutFi/status/2058124406669394377" }
  ],

  packages: [
    { title: "Starter", line: "1–2 videos in one format, with a few hook options to test." },
    { title: "Content bundle", line: "3–5 videos in different formats: talking head, voiceover demo, storytelling, unboxing." },
    { title: "Monthly content", line: "A fresh batch of videos every month, planned around your launches." },
    { title: "Custom", line: "Tell me what you need and we'll shape it together." }
  ],
  addons: "Add-ons: extra hooks, raw footage, captions, ad usage rights, or posting on my X, TikTok or Instagram.",

  tools: ["CapCut", "Claude / ChatGPT", "X Analytics"],

  process: [
    { title: "Hooks first", line: "Every brief gets more than one opening, so you can test what stops the scroll." },
    { title: "Script, shoot, edit", line: "One person from idea to final cut. No hand-offs, no lost context." },
    { title: "Fast turnaround", line: "First drafts come back quickly, with room for a round of changes." },
    { title: "Made to be understood", line: "Complex products explained the way a friend would explain them." }
  ],

  about: [
    "I'm Dolapo, a UGC creator and digital storyteller making content for apps and digital products: fintech, Web3, AI and more.",
    "I make UGC ads, product walkthroughs and explainers that help people get what a product does, and why they'd want it."
  ],
  affiliate: { now: "Ridima", before: "Mojo" }
};
