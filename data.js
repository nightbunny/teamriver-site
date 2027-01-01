/* ==========================================================
   TEAM RIVER — site content
   Everything on the website comes from this file.
   To update the site, edit the values below and push.
   ========================================================== */

window.SITE = {
  contact: {
    // Booking form → WhatsApp. The number is never shown on the page: it is stored encoded
    // (base64 of the digits reversed) and only decoded when someone sends the form.
    // Leave empty to send bookings to Instagram DM instead.
    whatsappEnc: "NDY0NTczNDIyMTgyNg==",
    email: "",
    instagram: "teamriver.id",
    founderInstagram: "riverdhan"
  },

  // "From FOH" section: short muted loops (about 10 s, under ~3 MB each) in media/booth.
  // The speaker button on each clip opens "source" (the original Instagram post) in a pop-up, with sound.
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
  content: [],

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
      host: "The We Like To Party crew",
      lineup: ["Keebo", "Bravy", "Mister Aloy", "JayJax"],
      release: "Single · 2025 · Package Records",
      youtube: "3TZ5zNYTIhU", video: "", poster: "",
      photos: ["media/wltp-tour-1.jpg", "media/wltp-tour-2.jpg", "media/wltp-tour-3.jpg", "media/wltp-tour-4.jpg", "media/wltp-tour-5.jpg", "media/wltp-tour-6.jpg", "media/wltp-tour-7.jpg", "media/wltp-tour-8.jpg", "media/wltp-tour-9.jpg", "media/wltp-tour-10.jpg", "media/wltp-tour-11.jpg", "media/wltp-tour-12.jpg"],
      credit: "", source: ""
    }
  ],

  // Portfolio cards. For each show:
  //   youtube: the video ID from a YouTube link (youtube.com/watch?v=THIS_PART), or
  //   instagram: the full link of an Instagram post or reel (opens in a pop-up), or
  //   photos:  a list of images in /media (opens a photo gallery); credit + source = photo credit and original post link, or
  //   videos:  a list of clips (opens a video gallery, whole frame, full length): name, info, video, poster, thumb;
  //            w/h only if the clip isn't 2304 x 704. cover = 16:9 card image. Keep each clip under ~20 MB, or
  //   video:   a short compressed .mp4 in /media (e.g. "media/bravy.mp4"), or
  //   leave both empty to show a "clip coming soon" card.
  //   venue:   optional venue/event name shown under the artist.
  //   start:   optional start time in seconds for a YouTube set (from a ...&t=522s link).
  //   note:    optional short line under a live set.
  //   poster:  optional still image in /media.
  work: [
    { artist: "Hakordia 2026",      role: "LED content",       type: "Government event", venue: "Palu, Central Sulawesi",
      cover: "media/hakordia-2026/cover.jpg",
      videos: [
        { name: "Opening film", info: "LED chase bumper + 3D logo reveal", video: "media/hakordia-2026/opening-film.mp4", poster: "media/hakordia-2026/opening-film.jpg", thumb: "media/hakordia-2026/opening-film-sm.jpg" },
        { name: "Animated key visual", info: "4608 × 1408 px wall", video: "media/hakordia-2026/key-visual.mp4", poster: "media/hakordia-2026/key-visual.jpg", thumb: "media/hakordia-2026/key-visual-sm.jpg" },
        { name: "Animated key visual", info: "3072 × 1408 px wall", video: "media/hakordia-2026/key-visual-3072.mp4", poster: "media/hakordia-2026/key-visual-3072.jpg", thumb: "media/hakordia-2026/key-visual-3072-sm.jpg", w: 1536 },
        { name: "Governor’s address", info: "Stage screen", video: "media/hakordia-2026/governor-address.mp4", poster: "media/hakordia-2026/governor-address.jpg", thumb: "media/hakordia-2026/governor-address-sm.jpg" },
        { name: "Governor and vice governor", info: "Stage screen", video: "media/hakordia-2026/governor-vice-governor.mp4", poster: "media/hakordia-2026/governor-vice-governor.jpg", thumb: "media/hakordia-2026/governor-vice-governor-sm.jpg" },
        { name: "Anti-corruption declaration", info: "Stage screen", video: "media/hakordia-2026/declaration.mp4", poster: "media/hakordia-2026/declaration.jpg", thumb: "media/hakordia-2026/declaration-sm.jpg" },
        { name: "Ali Akbar", info: "Stand-up comedy backdrop", video: "media/hakordia-2026/ali-akbar.mp4", poster: "media/hakordia-2026/ali-akbar.jpg", thumb: "media/hakordia-2026/ali-akbar-sm.jpg" },
        { name: "Ali Akbar entrance", info: "Chevron reveal", video: "media/hakordia-2026/ali-akbar-reveal.mp4", poster: "media/hakordia-2026/ali-akbar-reveal.jpg", thumb: "media/hakordia-2026/ali-akbar-reveal-sm.jpg" },
        { name: "Sulawesi Tengah", info: "Province logo reveal", video: "media/hakordia-2026/province-sulawesi-tengah.mp4", poster: "media/hakordia-2026/province-sulawesi-tengah.jpg", thumb: "media/hakordia-2026/province-sulawesi-tengah-sm.jpg" },
        { name: "Sulawesi Utara", info: "Province logo reveal", video: "media/hakordia-2026/province-sulawesi-utara.mp4", poster: "media/hakordia-2026/province-sulawesi-utara.jpg", thumb: "media/hakordia-2026/province-sulawesi-utara-sm.jpg" },
        { name: "Sulawesi Selatan", info: "Province logo reveal", video: "media/hakordia-2026/province-sulawesi-selatan.mp4", poster: "media/hakordia-2026/province-sulawesi-selatan.jpg", thumb: "media/hakordia-2026/province-sulawesi-selatan-sm.jpg" },
        { name: "Sulawesi Tenggara", info: "Province logo reveal", video: "media/hakordia-2026/province-sulawesi-tenggara.mp4", poster: "media/hakordia-2026/province-sulawesi-tenggara.jpg", thumb: "media/hakordia-2026/province-sulawesi-tenggara-sm.jpg" },
        { name: "Sulawesi Barat", info: "Province logo reveal", video: "media/hakordia-2026/province-sulawesi-barat.mp4", poster: "media/hakordia-2026/province-sulawesi-barat.jpg", thumb: "media/hakordia-2026/province-sulawesi-barat-sm.jpg" },
        { name: "Gorontalo", info: "Province logo reveal", video: "media/hakordia-2026/province-gorontalo.mp4", poster: "media/hakordia-2026/province-gorontalo.jpg", thumb: "media/hakordia-2026/province-gorontalo-sm.jpg" },
        { name: "Kalimantan Timur", info: "Province logo reveal", video: "media/hakordia-2026/province-kalimantan-timur.mp4", poster: "media/hakordia-2026/province-kalimantan-timur.jpg", thumb: "media/hakordia-2026/province-kalimantan-timur-sm.jpg" },
        { name: "Kalimantan Utara", info: "Province logo reveal", video: "media/hakordia-2026/province-kalimantan-utara.mp4", poster: "media/hakordia-2026/province-kalimantan-utara.jpg", thumb: "media/hakordia-2026/province-kalimantan-utara-sm.jpg" }
      ] },
    { artist: "Bravy",              role: "Visuals",           type: "Club set",         venue: "80 Proof Ultra", youtube: "QB8pumlp8_o", start: 522, video: "", poster: "",
      note: "Full set, with many custom visuals we made for Bravy" },
    { artist: "Bravy",              role: "Visuals",           type: "Festival set",     venue: "Cowboy Festival · Jakarta", focus: "center 50%",
      photos: ["media/bravy-cowboyfest-1.jpg", "media/bravy-cowboyfest-2.jpg", "media/bravy-cowboyfest-3.jpg", "media/bravy-cowboyfest-4.jpg", "media/bravy-cowboyfest-5.jpg", "media/bravy-cowboyfest-6.jpg", "media/bravy-cowboyfest-7.jpg", "media/bravy-cowboyfest-8.jpg", "media/bravy-cowboyfest-9.jpg", "media/bravy-cowboyfest-10.jpg", "media/bravy-cowboyfest-11.jpg", "media/bravy-cowboyfest-12.jpg"],
      credit: "Photos: @_gawski" },
    { artist: "Bravy x ROB$TEE",    role: "Visuals",           type: "B2B DJ set",       venue: "", focus: "center 50%",
      photos: ["media/bravy-robstee-1.jpg", "media/bravy-robstee-2.jpg", "media/bravy-robstee-3.jpg", "media/bravy-robstee-4.jpg", "media/bravy-robstee-5.jpg", "media/bravy-robstee-6.jpg", "media/bravy-robstee-7.jpg", "media/bravy-robstee-8.jpg", "media/bravy-robstee-9.jpg", "media/bravy-robstee-10.jpg"],
      credit: "Photos: @_gawski" },
    { artist: "Bravy",              role: "Visuals",           type: "Club set",         venue: "Orca · Bandung", focus: "center 50%",
      photos: ["media/bravy-orca-bandung-1.jpg", "media/bravy-orca-bandung-2.jpg", "media/bravy-orca-bandung-3.jpg", "media/bravy-orca-bandung-4.jpg", "media/bravy-orca-bandung-5.jpg", "media/bravy-orca-bandung-6.jpg", "media/bravy-orca-bandung-7.jpg", "media/bravy-orca-bandung-8.jpg", "media/bravy-orca-bandung-9.jpg", "media/bravy-orca-bandung-10.jpg"],
      credit: "Photos: @orcabdg__", source: "https://www.tiktok.com/@orcabdg__/photo/7712864013197233426" },
    { artist: "Bravy",              role: "Visuals",           type: "Festival set",     venue: "Pesta Rakyat Manado", focus: "center 50%",
      photos: ["media/bravy-pestarakyat-manado-1.jpg", "media/bravy-pestarakyat-manado-2.jpg", "media/bravy-pestarakyat-manado-3.jpg", "media/bravy-pestarakyat-manado-4.jpg", "media/bravy-pestarakyat-manado-5.jpg", "media/bravy-pestarakyat-manado-6.jpg", "media/bravy-pestarakyat-manado-7.jpg", "media/bravy-pestarakyat-manado-8.jpg", "media/bravy-pestarakyat-manado-9.jpg", "media/bravy-pestarakyat-manado-10.jpg"],
      credit: "Photos: @_gawski" },
    { artist: "Bravy",              role: "Visuals",           type: "Festival set",     venue: "Nawasena Fest · Muara Bungo, Jambi", focus: "center 50%",
      photos: ["media/bravy-nawasena-1.jpg", "media/bravy-nawasena-2.jpg", "media/bravy-nawasena-3.jpg", "media/bravy-nawasena-4.jpg", "media/bravy-nawasena-5.jpg", "media/bravy-nawasena-6.jpg", "media/bravy-nawasena-7.jpg", "media/bravy-nawasena-8.jpg", "media/bravy-nawasena-9.jpg", "media/bravy-nawasena-10.jpg"],
      credit: "Photos: @_gawski" },
    { artist: "Keebo x East Blake", role: "Visuals",           type: "B2B festival set", venue: "Pesta Rakyat Manado", focus: "center 50%",
      photos: ["media/keebo-eastblake-pestarakyat-1.jpg", "media/keebo-eastblake-pestarakyat-2.jpg", "media/keebo-eastblake-pestarakyat-3.jpg", "media/keebo-eastblake-pestarakyat-4.jpg", "media/keebo-eastblake-pestarakyat-5.jpg", "media/keebo-eastblake-pestarakyat-6.jpg", "media/keebo-eastblake-pestarakyat-7.jpg", "media/keebo-eastblake-pestarakyat-8.jpg", "media/keebo-eastblake-pestarakyat-9.jpg", "media/keebo-eastblake-pestarakyat-10.jpg", "media/keebo-eastblake-manado-1.jpg", "media/keebo-eastblake-manado-2.jpg", "media/keebo-eastblake-manado-3.jpg", "media/keebo-eastblake-manado-4.jpg"],
      credit: "Photos: @_gawski · via @keebo.mr", source: "https://www.instagram.com/p/DfwhW7yoypn/" },
    { artist: "Bravy",              role: "Visuals",           type: "Festival set",     venue: "Scream or Dance · Day 1", youtube: "Ri7lP00GIlQ", video: "", poster: "", focus: "center 45%",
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
      photos: ["media/bravy-jayjax-blackowl-1.jpg", "media/bravy-jayjax-blackowl-2.jpg", "media/bravy-jayjax-blackowl-3.jpg", "media/bravy-jayjax-blackowl-4.jpg", "media/bravy-jayjax-blackowl-5.jpg", "media/bravy-jayjax-blackowl-6.jpg", "media/bravy-jayjax-blackowl-7.jpg", "media/bravy-jayjax-blackowl-8.jpg", "media/bravy-jayjax-blackowl-9.jpg", "media/bravy-jayjax-blackowl-10.jpg", "media/bravy-jayjax-blackowl-11.jpg", "media/bravy-jayjax-blackowl-12.jpg", "media/bravy-jayjax-1.jpg", "media/bravy-jayjax-2.jpg", "media/bravy-jayjax-3.jpg", "media/bravy-jayjax-4.jpg", "media/bravy-jayjax-5.jpg", "media/bravy-jayjax-6.jpg"],
      credit: "Photos: @m.reynaldo__ · Black Owl", source: "https://www.instagram.com/jayjaxdj/p/DfFNPp2AfjA/" }
  ]
};
