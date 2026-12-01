/* ==========================================================
   TEAM RIVER — site content
   Everything on the website comes from this file.
   To update the site, edit the values below and push.
   ========================================================== */

window.SITE = {
  contact: {
    // WhatsApp number in international format, digits only, e.g. "6281234567890".
    // Leave empty to send bookings to Instagram DM instead.
    whatsapp: "",
    email: "teamriver.id@gmail.com",
    instagram: "teamriver.id",
    founderInstagram: "riverdhan"
  },

  // "From the booth": short muted loops (about 10 s, under ~3 MB each) in media/booth.
  // One entry per show; "artist" is shown on each clip, the caption + link under the grid.
  booth: [
    {
      artist: "Keebo", caption: "Keebo at The Brotherhood Bunker, Bandung", source: "https://www.instagram.com/p/DcgmE-mGW-c/",
      clips: [
        { video: "media/booth/bunker-1.mp4", poster: "media/booth/bunker-1.jpg" },
        { video: "media/booth/bunker-3.mp4", poster: "media/booth/bunker-3.jpg" },
        { video: "media/booth/bunker-2.mp4", poster: "media/booth/bunker-2.jpg" },
        { video: "media/booth/bunker-4.mp4", poster: "media/booth/bunker-4.jpg" }
      ]
    },
    {
      artist: "Bravy", caption: "Bravy ft. @ardim3dixx at Pestipalin, Bandung", source: "https://www.instagram.com/p/DbPo1ZJGfo4/",
      clips: [
        { video: "media/booth/booth-1.mp4", poster: "media/booth/booth-1.jpg" },
        { video: "media/booth/booth-2.mp4", poster: "media/booth/booth-2.jpg" },
        { video: "media/booth/booth-3.mp4", poster: "media/booth/booth-3.jpg" },
        { video: "media/booth/booth-4.mp4", poster: "media/booth/booth-4.jpg" },
        { video: "media/booth/booth-5.mp4", poster: "media/booth/booth-5.jpg" },
        { video: "media/booth/booth-6.mp4", poster: "media/booth/booth-6.jpg" }
      ]
    }
  ],


  // Music release tours. lineup = the artists credited on the release.
  // Same clip options as the work cards below (youtube / video / poster).
  // "Logo loops": content-creation portfolio. Watermarked web previews in media/content
  // (960x540, one loop each). type = FLOAT / BUILD / DROP.
  content: [
    {
      artist: "BRAVY",
      clips: [
        { name: "Aurora", type: "FLOAT", video: "media/content/bravy-aurora.mp4", poster: "media/content/bravy-aurora.jpg" },
        { name: "Eclipse", type: "FLOAT", video: "media/content/bravy-eclipse.mp4", poster: "media/content/bravy-eclipse.jpg" },
        { name: "Star Trails", type: "FLOAT", video: "media/content/bravy-startrails.mp4", poster: "media/content/bravy-startrails.jpg" },
        { name: "Arches", type: "BUILD", video: "media/content/bravy-arches.mp4", poster: "media/content/bravy-arches.jpg" },
        { name: "Split-Flap", type: "BUILD", video: "media/content/bravy-splitflap.mp4", poster: "media/content/bravy-splitflap.jpg" },
        { name: "Chains", type: "DROP", video: "media/content/bravy-chains.mp4", poster: "media/content/bravy-chains.jpg" },
        { name: "Sticker Peel", type: "DROP", video: "media/content/bravy-stickerpeel.mp4", poster: "media/content/bravy-stickerpeel.jpg" },
        { name: "Split", type: "DROP", video: "media/content/bravy-split.mp4", poster: "media/content/bravy-split.jpg" },
        { name: "Rift", type: "DROP", video: "media/content/bravy-rift.mp4", poster: "media/content/bravy-rift.jpg" },
        { name: "Fireworks", type: "DROP", video: "media/content/bravy-fireworks.mp4", poster: "media/content/bravy-fireworks.jpg" },
        { name: "Weld Burst", type: "DROP", video: "media/content/bravy-weldburst.mp4", poster: "media/content/bravy-weldburst.jpg" },
        { name: "Fire & Ice", type: "DROP", video: "media/content/bravy-fireice.mp4", poster: "media/content/bravy-fireice.jpg" }
      ]
    },
    {
      artist: "KEEBO",
      clips: [
        { name: "Swoosh Scanners", type: "BUILD", video: "media/content/keebo-swooshscanners.mp4", poster: "media/content/keebo-swooshscanners.jpg" },
        { name: "Glint Sweeps", type: "BUILD", video: "media/content/keebo-glintsweeps.mp4", poster: "media/content/keebo-glintsweeps.jpg" },
        { name: "Field Lines", type: "BUILD", video: "media/content/keebo-fieldlines.mp4", poster: "media/content/keebo-fieldlines.jpg" },
        { name: "Spark Burst", type: "DROP", video: "media/content/keebo-sparkburst.mp4", poster: "media/content/keebo-sparkburst.jpg" },
        { name: "Magnet Pull", type: "DROP", video: "media/content/keebo-magnetpull.mp4", poster: "media/content/keebo-magnetpull.jpg" },
        { name: "Lightning Strike", type: "DROP", video: "media/content/keebo-lightning.mp4", poster: "media/content/keebo-lightning.jpg" },
        { name: "Ribbon Whip", type: "DROP", video: "media/content/keebo-ribbonwhip.mp4", poster: "media/content/keebo-ribbonwhip.jpg" },
        { name: "Tear Off", type: "DROP", video: "media/content/keebo-tearoff.mp4", poster: "media/content/keebo-tearoff.jpg" }
      ]
    }
  ],

  tours: [
    {
      name: "OLÉ OLÉ Tour",
      host: "Adnan Veron & friends",
      lineup: ["Keebo", "Adnan Veron", "Erga", "Liquid Silva"],
      release: "Single · 2026",
      photos: ["media/ole-ole-tour-1.jpg", "media/ole-ole-tour-2.jpg", "media/ole-ole-tour-3.jpg", "media/ole-ole-tour-4.jpg", "media/ole-ole-tour-5.jpg", "media/ole-ole-tour-6.jpg", "media/ole-ole-tour-7.jpg", "media/ole-ole-tour-8.jpg", "media/ole-ole-tour-9.jpg"],
      credit: "Photos: @riverdhan", source: "https://www.tiktok.com/@riverdhan/photo/7671310453397638408", focus: "center 60%"
    },
    {
      name: "VAMOS! Tour",
      host: "Whisnu Santika & friends",
      lineup: ["Whisnu Santika", "HBRP", "Keebo", "MC Spyder"],
      release: "Single · 2026 · 8 stops",
      youtube: "Mf9khXQHvxY", video: "", poster: "media/vamos-tour-1.jpg",
      photos: ["media/vamos-tour-1.jpg", "media/vamos-tour-2.jpg", "media/vamos-tour-3.jpg", "media/vamos-tour-4.jpg", "media/vamos-tour-5.jpg", "media/vamos-tour-6.jpg", "media/vamos-tour-7.jpg", "media/vamos-tour-8.jpg", "media/vamos-tour-9.jpg", "media/vamos-tour-10.jpg", "media/vamos-tour-11.jpg", "media/vamos-tour-12.jpg"],
      credit: "Photos: @klchristianyonathan via @riverdhan", source: "https://www.instagram.com/p/DYMsmoTGcjG/"
    },
    {
      name: "We Like To Party Tour",
      host: "Bravy & friends",
      lineup: ["Keebo", "Bravy", "Mister Aloy"],
      release: "Single · 2025 · Package Records",
      youtube: "3TZ5zNYTIhU", video: "", poster: ""
    }
  ],

  // Portfolio cards. For each show:
  //   youtube: the video ID from a YouTube link (youtube.com/watch?v=THIS_PART), or
  //   instagram: the full link of an Instagram post or reel (opens in a pop-up), or
  //   photos:  a list of images in /media (opens a photo gallery); credit + source = photo credit and original post link, or
  //   video:   a short compressed .mp4 in /media (e.g. "media/bravy.mp4"), or
  //   leave both empty to show a "clip coming soon" card.
  //   venue:   optional venue/event name shown under the artist.
  //   poster:  optional still image in /media.
  work: [
    { artist: "Keebo x East Blake", role: "Visuals",           type: "B2B festival set", venue: "Manado", focus: "center 50%",
      photos: ["media/keebo-eastblake-manado-1.jpg", "media/keebo-eastblake-manado-2.jpg", "media/keebo-eastblake-manado-3.jpg", "media/keebo-eastblake-manado-4.jpg"],
      credit: "Photos via @keebo.mr", source: "https://www.instagram.com/p/DfwhW7yoypn/" },
    { artist: "Bravy",              role: "Visuals",           type: "Festival set",     venue: "Scream or Dance · Day 1", focus: "center 45%",
      photos: ["media/bravy-screamordance-day1-1.jpg", "media/bravy-screamordance-day1-2.jpg", "media/bravy-screamordance-day1-3.jpg", "media/bravy-screamordance-day1-4.jpg", "media/bravy-screamordance-day1-5.jpg", "media/bravy-screamordance-day1-6.jpg"],
      credit: "Photos via @bravyson.vconk", source: "https://www.instagram.com/p/DfR7cs0mURX/" },
    { artist: "Bravy x DNA",        role: "Visuals",           type: "B2B festival set", venue: "Scream or Dance · Day 2", youtube: "fWUeKjOZoXU", video: "", poster: "",
      photos: ["media/bravy-dna-screamordance-day2-1.jpg", "media/bravy-dna-screamordance-day2-2.jpg", "media/bravy-dna-screamordance-day2-3.jpg", "media/bravy-dna-screamordance-day2-4.jpg", "media/bravy-dna-screamordance-day2-5.jpg"],
      credit: "Photos via @bravyson.vconk", source: "https://www.instagram.com/p/DfR7cs0mURX/" },
    { artist: "Bravy x The Side Brothers", role: "Visuals",      type: "B2B festival set", venue: "Mellow File Festival · Batam",
      photos: ["media/bravy-sidebrothers-mellowfile-1.jpg", "media/bravy-sidebrothers-mellowfile-2.jpg", "media/bravy-sidebrothers-mellowfile-3.jpg", "media/bravy-sidebrothers-mellowfile-4.jpg"],
      credit: "Photos via @bravyson.vconk", source: "https://www.instagram.com/p/DdOEPUOmXNn/" },
    { artist: "Bravy",              role: "Visuals",           type: "Festival set",     venue: "Pestapora · Day 2",
      photos: ["media/bravy-pestapora-1.jpg", "media/bravy-pestapora-2.jpg", "media/bravy-pestapora-3.jpg", "media/bravy-pestapora-4.jpg", "media/bravy-pestapora-5.jpg"],
      credit: "Photos via @bravyson.vconk", source: "https://www.instagram.com/p/Dd3QEdtGeR3/" },
    { artist: "Bravy x Ibot",       role: "Visuals",           type: "B2B festival set", venue: "Pestapora · Day 3",
      photos: ["media/bravy-ibot-pestapora-1.jpg", "media/bravy-ibot-pestapora-2.jpg", "media/bravy-ibot-pestapora-3.jpg", "media/bravy-ibot-pestapora-4.jpg", "media/bravy-ibot-pestapora-5.jpg", "media/bravy-ibot-pestapora-6.jpg"],
      credit: "Photos via @bravyson.vconk", source: "https://www.instagram.com/p/Dd3QEdtGeR3/" },
    { artist: "Keebo",              role: "Visuals",           type: "Headline DJ set",  venue: "PATS X", youtube: "LW_xiwqR-fg", video: "", poster: "" },
    { artist: "HBRP",               role: "Visuals",           type: "VAMOS! Tour",      venue: "Atlas Super Club", youtube: "EzYvBoM3qTc", video: "", poster: "" },
    { artist: "Bravy x JayJax",     role: "Visuals",           type: "B2B tour",         venue: "Black Owl · PIK, Gading Serpong, Medan, Surabaya",
      photos: ["media/bravy-jayjax-1.jpg", "media/bravy-jayjax-2.jpg", "media/bravy-jayjax-3.jpg", "media/bravy-jayjax-4.jpg", "media/bravy-jayjax-5.jpg", "media/bravy-jayjax-6.jpg"],
      credit: "Photos: Black Owl", source: "https://www.instagram.com/jayjaxdj/p/DfFNPp2AfjA/" }
  ],

  packages: [
    {
      name: "CLUB",
      for: "Club nights, single DJ",
      crew: "1 VJ",
      items: ["Own media server and controller", "House loop library", "Artist logo intro"]
    },
    {
      name: "ARTIST SHOW",
      for: "Headline DJ sets, b2b, tours",
      crew: "VJ + lighting operator",
      items: ["Custom logo loops and intro", "Timecode-synced cues from CDJs or Serato", "Show file prepared before the date"]
    },
    {
      name: "STAGE",
      for: "Festivals, concerts, multi-artist stages",
      crew: "2–3 VJs + lighting team",
      items: ["LED previz before the show", "Content per artist", "Rehearsal day and stage comms"]
    },
    {
      name: "CORPORATE",
      for: "Ceremonies, conferences, government events",
      crew: "VJ + presentation operators",
      items: ["Playback and presentation operation", "Opening video and branded content", "Run-down support"]
    }
  ]
};
