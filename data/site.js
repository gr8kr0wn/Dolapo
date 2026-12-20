/*
 * DOLAPO — SITE DATA
 * Everything on the page comes from this file. Edit here, nothing else needs to change.
 *
 * ADDING A VIDEO
 * Copy one block inside `videos`, then fill it in:
 *   tab       "ugc" or "web3"            which tab it shows under
 *   group     a group key from `groups`  which pill heading it sits under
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
  email: "jusdola1@gmail.com",
  role: "UGC & video creator · Web3 & fintech",
  socials: [
    { label: "X", url: "https://x.com/Oxdolapo" },
    { label: "TikTok", url: "https://www.tiktok.com/@dolapo.ugc" },
    { label: "Instagram", url: "https://www.instagram.com/jus_dola" }
  ],

  // Words that scroll in the blue strip under the hero
  ticker: ["More signups", "More trust", "Fewer skips", "Clearer products", "Better ads", "More installs"],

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

  brands: ["Ridima", "Cleva", "Spenda", "GenLayer", "Gloam", "SpoutFi", "WalletConnect", "Roxom"],

  // Brand logos: each brand's X handle. The deploy saves their current X profile picture
  // into assets/logos/<handle>.jpg. A brand without a handle shows its name instead.
  logos: {
    Cleva: "clevabanking", Spenda: "MySpenda", GenLayer: "GenLayer", Gloam: "gloamtrade",
    SpoutFi: "SpoutFi", WalletConnect: "WalletConnect", Roxom: "roxom", Original: "Oxdolapo"
  },
  logoFiles: { Ridima: "assets/img/badge-ridima.webp" },

  tabs: [
    { key: "ugc", label: "UGC" },
    { key: "web3", label: "Web3 & fintech" }
  ],

  // Pill headings inside each tab. `slots` = how many empty phones to show while it has no videos.
  groups: [
    { key: "fintechapps", tab: "ugc",  label: "Fintech apps in real life", slots: 4 },
    { key: "takes",       tab: "ugc",  label: "Creator takes",             slots: 4 },
    { key: "explain",     tab: "web3", label: "Web3 explainers",           slots: 4 },
    { key: "genlayer",    tab: "web3", label: "Learning GenLayer With Me", slots: 4 }
  ],

  videos: [
    { id: "spenda-2", tab: "ugc", group: "fintechapps", brand: "Spenda", title: "Spenda 2.0: sharing out payments",
      note: "234 likes on X", duration: "1:34",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2111321177159348225/img/cqrhSG-mG2RXC4zT.jpg",
      url: "https://x.com/Oxdolapo/status/2111321383376695492", src: "assets/videos/spenda-2.mp4",
      mp4: "https://video.twimg.com/amplify_video/2111321177159348225/vid/avc1/720x1280/4-34ImLNVW9wYtUw.mp4?tag=29" },
    { id: "cleva-ach", tab: "ugc", group: "fintechapps", brand: "Cleva", title: "Cleva: receiving USD with ACH",
      note: "252 likes on X", duration: "1:08",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2065306930982068224/img/rXVOTSNjtpcL8t00.jpg",
      url: "https://x.com/Oxdolapo/status/2065307119377600690", src: "assets/videos/cleva-ach.mp4",
      mp4: "https://video.twimg.com/amplify_video/2065306930982068224/vid/avc1/1280x720/dNL6GMCMYpEz786C.mp4?tag=27" },
    { id: "cleva-data", tab: "ugc", group: "fintechapps", brand: "Cleva", title: "Cleva: buying data in the app",
      note: "148 likes on X", duration: "1:39",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2097909481682440192/img/zIx0Rmci79QDeYaV.jpg",
      url: "https://x.com/Oxdolapo/status/2097909785043554804", src: "assets/videos/cleva-data.mp4",
      mp4: "https://video.twimg.com/amplify_video/2097909481682440192/vid/avc1/1280x720/jP9mr2nMJe2lnb_J.mp4?tag=29" },
    { id: "cleva-merch", tab: "ugc", group: "fintechapps", brand: "Cleva", title: "Unboxing Cleva merch",
      note: "102 likes on X", duration: "1:16",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2075090182273921024/img/ktgE0pscXy_pJ3NF.jpg",
      url: "https://x.com/Oxdolapo/status/2075090392391754104", src: "assets/videos/cleva-merch.mp4",
      mp4: "https://video.twimg.com/amplify_video/2075090182273921024/vid/avc1/1280x720/x8x3zRjF2iG9eBQA.mp4?tag=28" },
    { id: "online-tasks", tab: "ugc", group: "takes", brand: "Original", title: "Online tasks for crypto",
      note: "111 likes on X", duration: "1:02",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2058062246987603968/img/2uQmFyCdLYHSPBHP.jpg",
      url: "https://x.com/Oxdolapo/status/2058062502445941079", src: "assets/videos/online-tasks.mp4",
      mp4: "https://video.twimg.com/amplify_video/2058062246987603968/vid/avc1/720x1280/ZpMZsxP5UTi_e3Wx.mp4?tag=27" },
    { id: "insta-share", tab: "ugc", group: "takes", brand: "Contest", title: "Contest submission",
      note: "141 likes on X", duration: "0:55",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2060598208422641668/img/uwmK23iztpgO-ssS.jpg",
      url: "https://x.com/Oxdolapo/status/2060598356078981291", src: "assets/videos/insta-share.mp4",
      mp4: "https://video.twimg.com/amplify_video/2060598208422641668/vid/avc1/1280x720/H1CyI0ZIaEpSVvdJ.mp4?tag=27" },
    { id: "gloam-privacy", tab: "web3", group: "explain", brand: "Gloam", title: "Gloam: private payments",
      note: "175 likes on X", duration: "1:41",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2122023873331724288/img/vLhoLr-1bUB02k_K.jpg",
      url: "https://x.com/Oxdolapo/status/2122024101011452018", src: "assets/videos/gloam-privacy.mp4",
      mp4: "https://video.twimg.com/amplify_video/2122023873331724288/vid/avc1/1280x720/syPzKPFdNej3xJ0J.mp4?tag=29" },
    { id: "spoutfi-loans", tab: "web3", group: "explain", brand: "SpoutFi", title: "SpoutFi: borrow like the rich",
      note: "115 likes on X", duration: "1:17",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2056608007060889600/img/e9xlPmQhAlFlvosi.jpg",
      url: "https://x.com/Oxdolapo/status/2056608553863929916", src: "" },
    { id: "spoutfi-cake", tab: "web3", group: "explain", brand: "SpoutFi", title: "SpoutFi: eat your cake, keep it",
      note: "116 likes on X", duration: "1:04",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2054074743846838272/img/lbc-MpKl62wgaxUw.jpg",
      url: "https://x.com/Oxdolapo/status/2054074881025732934", src: "assets/videos/spoutfi-cake.mp4",
      mp4: "https://video.twimg.com/amplify_video/2054074743846838272/vid/avc1/1280x720/T-kjTggIiXNvYNq_.mp4?tag=27" },
    { id: "roxom-yield", tab: "web3", group: "explain", brand: "Roxom", title: "Roxom: put idle stables to work",
      note: "96 likes on X", duration: "1:30",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2047909273691447296/img/ubBAJdgLSZNFYLTz.jpg",
      url: "https://x.com/Oxdolapo/status/2047910524281585691", src: "assets/videos/roxom-yield.mp4",
      mp4: "https://video.twimg.com/amplify_video/2047909273691447296/vid/avc1/1280x720/YFSlfu1yzWCKNY6n.mp4?tag=21" },
    { id: "walletconnect-april", tab: "web3", group: "explain", brand: "WalletConnect", title: "WalletConnect: April recap",
      note: "75 likes on X", duration: "1:16",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2053345324790423553/img/7_KQ9Fy_H0P8sy5R.jpg",
      url: "https://x.com/Oxdolapo/status/2053345446957814098", src: "assets/videos/walletconnect-april.mp4",
      mp4: "https://video.twimg.com/amplify_video/2053345324790423553/vid/avc1/720x720/iGvt4_v6MhYEskVa.mp4?tag=27" },
    { id: "genlayer-ep7", tab: "web3", group: "genlayer", brand: "GenLayer", title: "GenLayer Ep. 7: AI on the blockchain",
      note: "96 likes on X", duration: "1:38",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2054799289012920320/img/ZnfQA9NwEMJ6DZq6.jpg",
      url: "https://x.com/Oxdolapo/status/2054799574217236942", src: "assets/videos/genlayer-ep7.mp4",
      mp4: "https://video.twimg.com/amplify_video/2054799289012920320/vid/avc1/1280x720/Z3rq4ZF7--mTQjxI.mp4?tag=27" },
    { id: "genlayer-ep21", tab: "web3", group: "genlayer", brand: "GenLayer", title: "Learning GenLayer With Me, Ep. 21",
      note: "143 likes on X", duration: "2:04",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2086680631237296128/img/c7wfKfVad5CyWU0T.jpg",
      url: "https://x.com/Oxdolapo/status/2086680894878646613", src: "assets/videos/genlayer-ep21.mp4",
      mp4: "https://video.twimg.com/amplify_video/2086680631237296128/vid/avc1/1280x720/K_VKUQZvSuZHY9s2.mp4?tag=29" },
    { id: "genlayer-points", tab: "web3", group: "genlayer", brand: "GenLayer", title: "GenLayer Points explained",
      note: "173 likes on X", duration: "1:49",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2091028169344110592/img/R7zX_jj4WzzDea9v.jpg",
      url: "https://x.com/Oxdolapo/status/2091028624132509924", src: "assets/videos/genlayer-points.mp4",
      mp4: "https://video.twimg.com/amplify_video/2091028169344110592/vid/avc1/1280x720/d1V76Q4i8qrLoihd.mp4?tag=29" },
    { id: "genlayer-staking", tab: "web3", group: "genlayer", brand: "GenLayer", title: "GenLayer: choosing validators",
      note: "131 likes on X", duration: "1:39",
      poster: "https://pbs.twimg.com/amplify_video_thumb/2110234525309530112/img/fDFaPMqOOg8893cf.jpg",
      url: "https://x.com/Oxdolapo/status/2110234806982230205", src: "assets/videos/genlayer-staking.mp4",
      mp4: "https://video.twimg.com/amplify_video/2110234525309530112/vid/avc1/1280x720/A7wHjb5_cLpz5V58.mp4?tag=29" },
  ],

  // Brand quotes: only real ones, linked to the original post
  quotes: [
    { text: "amazing", by: "@GenLayer", about: "on Learning GenLayer With Me, Ep. 7", url: "https://x.com/GenLayer/status/2054842804195512616" },
    { text: "Nice video", by: "@SpoutFi", about: "on her SpoutFi explainer", url: "https://x.com/SpoutFi/status/2058124406669394377" }
  ],

  packages: [
    { title: "Single video", line: "One video, scripted, shot and edited." },
    { title: "Video + thread", line: "A video plus an X thread that carries it further." },
    { title: "Monthly ambassador", line: "Ongoing videos and posts as your voice for the month." },
    { title: "Custom", line: "Tell me what you need and we'll shape it together." }
  ],

  tools: ["CapCut", "Claude / ChatGPT", "X Analytics"],

  process: [
    { title: "Hooks first", line: "Every brief gets more than one opening, so you can test what stops the scroll." },
    { title: "Script, shoot, edit", line: "One person from idea to final cut. No hand-offs, no lost context." },
    { title: "Fast turnaround", line: "First drafts come back quickly, with room for a round of changes." },
    { title: "Made to be understood", line: "Complex products explained the way a friend would explain them." }
  ],

  about: [
    "I'm Dolapo, a video creator and digital storyteller working with fintech, Web3, crypto and AI brands.",
    "I make UGC ads, product walkthroughs and explainers that help people get what a product does, and why they'd want it."
  ],
  affiliate: { now: "Ridima", before: "Mojo" }
};
