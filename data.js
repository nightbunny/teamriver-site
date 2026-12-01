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
    email: "",
    instagram: "teamriver.id",
    founderInstagram: "riverdhan"
  },

  // Big names shown in the "Artists we've worked with" wall.
  artists: [
    "Bravy",
    "Keebo",
    "Whisnu Santika",
    "HBRP",
    "Bravy x ROB$TEE",
    "Keebo x East Blake",
    "Bravy x Keebo"
  ],

  // Portfolio cards. For each show:
  //   youtube: the video ID from a YouTube link (youtube.com/watch?v=THIS_PART), or
  //   video:   a short compressed .mp4 in /media (e.g. "media/bravy.mp4"), or
  //   leave both empty to show a "clip coming soon" card.
  //   poster:  optional still image in /media.
  work: [
    { artist: "Bravy",              role: "Visuals",           type: "Headline DJ set",  youtube: "", video: "", poster: "" },
    { artist: "Keebo",              role: "Visuals",           type: "Headline DJ set",  youtube: "", video: "", poster: "" },
    { artist: "Whisnu Santika",     role: "Visuals",           type: "Headline DJ set",  youtube: "", video: "", poster: "" },
    { artist: "HBRP",               role: "Visuals",           type: "Headline show",    youtube: "", video: "", poster: "" },
    { artist: "Bravy x ROB$TEE",    role: "Custom visual pack", type: "B2B show",        youtube: "", video: "", poster: "" },
    { artist: "Keebo x East Blake", role: "Visuals",           type: "B2B show",         youtube: "", video: "", poster: "" },
    { artist: "Bravy x Keebo",      role: "Visuals",           type: "B2B show",         youtube: "", video: "", poster: "" }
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
  ],

  // Crew members. photo: optional image in /media.
  crew: [
    { name: "River",  role: "Founder · Lead VJ",          photo: "" },
    { name: "Taufiq", role: "VJ",                         photo: "" },
    { name: "Wildan", role: "VJ · Show assist",           photo: "" },
    { name: "Arga",   role: "Presentation operator",      photo: "" },
    { name: "Ovel",   role: "Presentation operator",      photo: "" }
  ]
};
