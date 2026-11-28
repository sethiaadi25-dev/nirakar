/* =============================================================================
   NIRAKAR — SITE CONTENT
   Everything the website says lives in this one file. Edit text here, save,
   and refresh the browser. No build step.

   ADDING A PROJECT
   1. Put its web-ready media in  media/<slug>/  (or add it to _tools/build-media.mjs
      and run  node build-media.mjs  — it compresses images and videos for you).
   2. Copy one of the project blocks below, change the slug, text and file names.
   3. Order in this list = order on the site.

   MEDIA PATHS are relative to the project's folder: 'street' means
   media/<slug>/street.webp (the -sm.webp version is used automatically for thumbnails).
   Videos end in .mp4: 'bankai.mp4' means media/<slug>/bankai.mp4.

   BLOCK TYPES for a project page (the "story" list):
     { type: 'text',    title: '…', body: ['paragraph', 'paragraph'] }
     { type: 'image',   src: 'name', caption: '…', size: 'full' | 'wide' | 'inset' }
     { type: 'gallery', items: ['a','b','c'], cols: 2 | 3 | 4, caption: '…' }
     { type: 'video',   src: 'name.mp4', poster: 'name-poster', caption: '…', vertical: true|false }
     { type: 'reels',   items: [{ src, poster, label }] }      (row of vertical videos)
     { type: 'facts',   items: [['label','value'], …] }
     { type: 'quote',   text: '…' }
     { type: 'site',    desktop: 'page-home', mobile: 'page-home-mobile', url: 'example.com', caption: '…' }  (browser + phone you can scroll inside)
     { type: 'browsers', items: [['page-courses', 'example.com/courses']], cols: 2, caption: '…' }

   Add  link: 'https://…'  to a project to show a “Visit site” button on its page.
   ========================================================================== */

window.NIRAKAR = {
  site: {
    name: 'Nirakar',
    tagline: 'Out of the formless.',
    intro: 'A studio for ideas that don’t have a shape yet.',
    manifesto: 'Nirakar — निराकार — means formless. Every world, frame and mark we make begins as nothing. We give it a shape.',
    disciplines: ['Game Design', '3D Animation', 'Set Design', 'Motion Graphics', 'Branding', 'Web Design', 'Fashion'],
    instagram: 'https://www.instagram.com/nirakar.co/',
    instagramHandle: '@nirakar.co',
    email: 'nirakar.company@gmail.com',   // leave '' to hide the email button
    location: 'India · working worldwide',
    year: 2026,
  },

  projects: [
    // ------------------------------------------------------------------------
    {
      slug: 'kinetic-redline',
      title: 'Kinetic Redline',
      kicker: 'Three lanes, one blade, and a core that dies if you slow down.',
      disciplines: ['Game Design', 'Set Design', 'Branding'],
      status: 'In development — build 0.5',
      year: '2026',
      role: 'Game design, programming, 3D, UI / HUD',
      tools: ['Unity 6.3', 'C#', 'Blender 5.2', 'Illustrator', 'After Effects', 'Photoshop'],
      cover: 'gp-overdrive',
      coverVideo: 'build-loop.mp4',
      featured: true,
      summary: 'Kinetic Redline is a high-speed cyberpunk runner. You are Ronin-0, a samurai unit whose core only stays alive while it runs hot. Dash, slash and parry your way through neon districts, earn credits, and buy new blades. Don’t slow down.',
      story: [
        { type: 'video', src: 'build-run.mp4', poster: 'build-run-poster', autoplay: true, caption: 'A full run from build 0.5: Neon Market to Corporate Spire, an augment draft and a gunship. Unmute for the game’s soundtrack.' },
        { type: 'facts', items: [['Engine', 'Unity 6.3'], ['Lanes', '3'], ['Blades', '4'], ['Hazards', '24']] },
        { type: 'text', title: 'How it plays', body: [
          'The road runs in three lanes and the speed keeps climbing. You dash, jump, slide, slash, and parry with the right mouse button. Tricks and kills feed the flow meter and the combo, which tops out at X8.',
          'Your core temperature is your life. Keep it hot by moving and fighting. If it drops to zero, the core stalls and the run is over.',
          'Districts announce themselves as you enter. Events break up the run: Overclock speeds everything up, and when a gunship comes in, you parry its missiles back at it.' ] },
        { type: 'gallery', items: ['gp-overdrive', 'gp-overclock', 'gp-gunship', 'gp-corporate-spire'], cols: 2, caption: 'In-game: overdrive, Overclock, “Gunship inbound” and the Corporate Spire district.' },
        { type: 'text', title: 'Around the run', body: [
          'Build 0.5 turns the runner into a full game loop. Daily contracts pay out credits, such as for shooting down a gunship or smashing blast doors. Credits buy blades in the shop: Redline, Oni Cleaver, Wraith and Volt, and each sword has its own moves.',
          'There’s also a Daily Run with its own best score, a pause menu, a tutorial, and a credits screen.' ] },
        { type: 'video', src: 'build-menus.mp4', poster: 'build-menus-poster', autoplay: true, caption: 'Title screen, the sword shop and the credits.' },
        { type: 'gallery', items: ['ui-title', 'ui-main-menu', 'ui-shop', 'ui-shop-wraith', 'ui-augments', 'ui-redlined'], cols: 2, caption: 'Title, main menu with contracts, the shop (Redline and Wraith), the augment draft, and the “Redlined” run report.' },
        { type: 'text', title: 'Interface', body: [
          'Core temperature sits top left with the dash and parry charges, distance and score sit top right, the combo stamp is on the right, and the flow bar runs along the bottom. Japanese sub-labels run through the whole interface.',
          'The whole UI is built in Unity from one small sprite kit, with each sprite tinted in-engine.' ] },
        { type: 'image', src: 'ui-kit', caption: 'The game’s UI sprite kit: actions, augments, menu icons and Japanese labels.', size: 'wide' },
        { type: 'image', src: 'game-logo', caption: 'Game logo.', size: 'inset' },
        { type: 'text', title: 'The blade', body: [
          'A first-person arm and katana, modelled and animated in Blender. It has nine animations: idle, flourish, draw, a three-hit combo, dash strike, block and block-hit. Every slash, parry and shockwave plays on screen.' ] },
        { type: 'video', src: 'build-blade.mp4', poster: 'build-blade-poster', autoplay: true, caption: 'Blade combat in build 0.5.' },
        { type: 'gallery', items: ['gp-slash', 'gp-blade', 'gp-blade-spire'], cols: 3 },
        { type: 'text', title: 'The city kit', body: [
          'Every district is a modular kit built in Blender: Neon Avenue, Market Gate, the docks, Billboard Plaza, the Undercity, Spire Gate, Tower Canyon and the Kinetic Tower.',
          'There are 24 hazards and enemies: drones, turrets, snipers, laser fences, blast doors, collapsing walkways and the gunship.' ] },
        { type: 'gallery', items: ['gp-neon-market', 'gp-karaoke-gate'], cols: 2, caption: 'Neon Market and the karaoke gate, in game.' },
        { type: 'image', src: 'aerial', caption: 'City kit, aerial render (Blender).', size: 'full' },
        { type: 'gallery', items: ['street', 'undercity', 'docks', 'gate'], cols: 2, caption: 'District renders from Blender.' },
        { type: 'image', src: 'seppuku-poster', caption: 'Key art: “Seppuku // Ronin-0”.', size: 'wide' },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'senbonzakura',
      title: 'Senbonzakura',
      kicker: 'A thousand blades, scattering like petals.',
      disciplines: ['3D Animation'],
      status: 'v5b — CG + live action',
      year: '2026',
      role: '3D, simulation, lighting, compositing, grade',
      tools: ['Blender 5.2', 'EEVEE', 'Python', 'Live-action plates'],
      cover: 'v5-walls',
      coverVideo: 'bankai-v5-loop.mp4',
      featured: true,
      summary: 'A tribute to a famous anime bankai. A hand lets go of a katana, it sinks into black water, and a field of blades rises and breaks into a storm of cherry-blossom petals around a real person. The CG is built in Blender and composited with live-action plates. Fan work.',
      story: [
        { type: 'video', src: 'bankai-v5.mp4', poster: 'bankai-v5-poster', caption: 'Senbonzakura v5b: CG and live action, 35 seconds.' },
        { type: 'facts', items: [['Length', '35 s · 833 frames'], ['Output', '1080p · 24 fps'], ['Renderer', 'EEVEE'], ['Plates', 'Live action']] },
        { type: 'text', title: 'The shot list', body: [
          'The hand lets go, the blade drops through the moonlit water, and the field of swords rises around the figure. The swords scatter into petals, the camera pushes into the eyes, a hand reaches out, and the petals close over the lens.',
          'The swords rise from back to front: the farthest blades break the surface first and the wave rolls towards camera.' ] },
        { type: 'gallery', items: ['v5-hand', 'v5-glint', 'v5-ripple', 'v5-field'], cols: 2, caption: 'The drop: hand, glint, ripple, and the figure in the field.' },
        { type: 'image', src: 'v5-storm', caption: 'The storm.', size: 'full' },
        { type: 'text', title: 'CG meets live action', body: [
          'v5 puts a real person inside the bankai. Live-action plates are tracked into the Blender camera, and the petal layers are split into in-front and behind passes, so the storm wraps around the figure. A scripted comp and grade then pass, done in Python, ties everything to the same pink-and-black palette.',
          'Underneath is a v2 scene built for compositing: a new katana mesh with a real cross-section, 36 tracked locators, stand-in proxies, and depth and cryptomatte passes.' ] },
        { type: 'gallery', items: ['v5-rise', 'v5-eyes', 'v5-reach', 'v5-walls'], cols: 2 },
        { type: 'image', src: 'v5-lens', caption: 'Petals over the lens: the final frame.', size: 'wide' },
        { type: 'gallery', items: ['drop', 'rise', 'scatter', 'petal-walls'], cols: 2, caption: 'Earlier CG-only passes (v2).' },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'color-thief',
      title: 'Color Thief',
      kicker: 'A grey town. A thief who steals colour. Every sound made from nothing.',
      disciplines: ['Set Design', '3D Animation'],
      status: 'Animatic',
      year: '2026',
      role: 'Sound design & score, 3D environments',
      tools: ['Python (numpy / scipy)', 'DaVinci Resolve', 'Blender'],
      cover: 'colour-street',
      coverVideo: 'color-thief-loop.mp4',
      featured: true,
      summary: 'A short film about a thief who drains a riverside town of its colour. We built its 3D sets and every second of its sound. No samples or recordings: all of it was synthesised from scratch in code.',
      story: [
        { type: 'video', src: 'color-thief.mp4', poster: 'color-thief-poster', caption: 'Full animatic with the final sound mix. Turn the sound on.' },
        { type: 'quote', text: 'Grey means drained of life. Colour means alive.' },
        { type: 'text', title: 'The sound', body: [
          'The grey world gets only night wind, a distant river and a dying traffic-light buzz: no birds, no insects, no traffic. Colour sounds bubbly, glassy and shimmering, with FM bells on a bright D-lydian scale and a soft choir.',
          'The thief is sneaky and dry: soft footsteps, cloak rustles and a pizzicato theme in D minor. The flower has its own music-box theme, which breaks apart while he hesitates.' ] },
        { type: 'facts', items: [['Length', '100 s'], ['Audio tracks', '21'], ['Samples used', '0'], ['Synthesis', 'Noise, FM, Karplus-Strong, modal']] },
        { type: 'gallery', items: ['grey-town', 'colour-room', 'wallpaper', 'house', 'the-flower', 'colour-street'], cols: 3, caption: 'Sets and boards, from the grey town to the colour room.' },
        { type: 'image', src: 'colour-street', caption: 'The street, after.', size: 'full' },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'imitation',
      title: 'Imitation',
      kicker: 'Imitation is the sincerest form of flattery.',
      disciplines: ['Set Design'],
      status: 'Wrapped — fashion editorial',
      year: '2026',
      role: 'Set design',
      tools: ['Real set', 'Props & dressing', 'Practical light'],
      cover: 'table-wide',
      coverVideo: 'film-loop.mp4',
      featured: true,
      summary: 'Set design for a fashion editorial film about taste: who owns it, who borrows it, and what is left when you trade it away. The set is one long candlelit dinner table, dressed so that every object looks as if it once belonged to someone else.',
      story: [
        { type: 'video', src: 'film.mp4', poster: 'film-poster', caption: 'The editorial film. Turn the sound on.' },
        { type: 'image', src: 'table-wide', caption: 'The table: a gilded centrepiece, dripping candles, white flowers and a woven basket, in deep amber.', size: 'full' },
        { type: 'facts', items: [['Set', 'One dinner table'], ['Light', 'Candles + practicals'], ['Palette', 'Amber · crimson · ivory'], ['Film', '113 s']] },
        { type: 'text', title: 'The table', body: [
          'Everything happens around one long table, so the table had to carry the story on its own. It’s laid like a feast that has gone slightly wrong: heavy cloth, crystal, gold-rimmed glass, wilting florals and candles left to burn down and drip.',
          'Nothing on it is new. The vases, the mirror, the playing cards and the trinkets all look borrowed or inherited, which is the film’s idea of taste, built out of objects.' ] },
        { type: 'gallery', items: ['flowers', 'chairs', 'glassware', 'mirror'], cols: 2, caption: 'Crimson and white florals, empty chairs pulled up to the table, crystal by candlelight, and a hand mirror left among the plates.' },
        { type: 'text', title: 'Props that play a part', body: [
          'Each prop is built for a moment in the film: a fur stole dropped on a plate, a red envelope left on the china, a card game in progress, a bottle passed around, and the wax-sealed letter that finally burns.' ] },
        { type: 'gallery', items: ['red-card', 'fur-plate', 'vase', 'letter-candle'], cols: 2 },
        { type: 'image', src: 'top-down', caption: 'Top-down: florals, plates, cards, keepsakes and bottles, arranged as one composition.', size: 'full' },
        { type: 'image', src: 'wax-seal', caption: 'The sealed letter, the last prop on the table.', size: 'wide' },
        { type: 'gallery', items: ['title-card', 'card-taste', 'card-remains'], cols: 3, caption: 'Intertitles: “Imitation is the sincerest form of flattery.” “What does it mean to have your own taste?” “If you exchange what defines you, what remains?”' },
        { type: 'facts', items: [['Set design', 'Aadi Sethi, Navneet Shivkumar'], ['Creative direction & camera', 'Navneet Shivkumar'], ['Styling', 'Maithili Kakad, Jar Gaikwad'], ['Make-up & hair', 'Maithili Kakad']] },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'a-stem-lounge',
      title: 'A Stem Lounge',
      kicker: 'Find your root. The full identity, motion and web for a JEE / NEET learning space.',
      disciplines: ['Branding', 'Motion Graphics'],
      status: 'Ongoing — remote',
      year: '2026',
      role: 'Brand identity & guidelines, motion reels, website',
      tools: ['After Effects', 'Astro'],
      cover: 'guide-01',
      coverVideo: 'zones-loop.mp4',
      featured: true,
      client: 'A Stem Lounge',
      summary: 'Ongoing work for A Stem Lounge, a coaching space for JEE and NEET students. We built its whole identity: the root-sign logo and tree icon, a five-colour system, typography, merchandise and a full brand guideline, plus vertical motion reels and the website.',
      story: [
        { type: 'text', title: 'The idea', body: [
          'Getting to the root of every concept. The square-root sign is the first symbol every JEE and NEET student learns to master. Its bar stretches over the name, so the institute sits under the root: the place where concepts are taken back to first principles.',
          'The icon is that root sign grown into a tree: one stroke becomes a trunk, a branch carries five gold leaves, and real roots spread from the base.' ] },
        { type: 'image', src: 'guide-01', caption: 'Brand guidelines 2026: cover.', size: 'full' },
        { type: 'gallery', items: ['guide-02', 'guide-03', 'guide-04', 'guide-05'], cols: 2, caption: 'The idea, the main logo and its everyday versions, three alternate colourways, and the icon in every colourway.' },
        { type: 'gallery', items: ['guide-06', 'guide-07'], cols: 2, caption: 'Colour: crimson and gold with three supporting colours. Typography: DM Serif Display and Poppins.' },
        { type: 'text', title: 'Merchandise', body: [
          'Student polos in red and black, a backpack with an embroidered patch, and A4 notes paper in Cornell, grid and ruled versions, with the tree printed faintly underneath. Every item comes with print-ready files.' ] },
        { type: 'gallery', items: ['guide-08', 'guide-09', 'guide-10', 'guide-11'], cols: 2, caption: 'The polo T-shirt, the backpack, the notes paper, and the usage rules with the file map.' },
        { type: 'reels', items: [
          { src: 'zones-reel.mp4', poster: 'zones-reel-poster', label: 'Four Zones' },
          { src: 'intro-reel.mp4', poster: 'intro-reel-poster', label: 'Intro' },
          { src: 'observation-reel.mp4', poster: 'observation-reel-poster', label: 'Observation' },
          { src: 'perelman-reel.mp4', poster: 'perelman-reel-poster', label: 'Perelman' } ] },
        { type: 'text', title: 'Motion', body: [
          'Short vertical reels for social media that explain how learning works: the four zones (comfort, fear, learning and growth), observation, and the stories behind great minds. Each reel is built in After Effects in the brand’s colours and type.' ] },
        { type: 'image', src: 'zones-sheet', caption: '“Four Zones”: frame sheet.', size: 'wide' },
        { type: 'gallery', items: ['intro-still', 'observation-still', 'perelman-still'], cols: 3 },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'aadi-sethi-site',
      title: 'Aadi Sethi — Portfolio',
      kicker: 'A personal site where your cursor renders the world.',
      disciplines: ['Web Design'],
      status: 'Live',
      year: '2026',
      role: 'Design & front-end development',
      tools: ['HTML / CSS / JS', 'WebGL'],
      cover: 'hero',
      coverVideo: 'scroll-loop.mp4',
      featured: true,
      link: 'https://sethiaadi25-dev.github.io/',
      summary: 'The personal portfolio of Nirakar’s founder, for 3D, game design and environment work. The hero is a live WebGL “render lens”: the scene sits in wireframe and solid view, and wherever you move the cursor, the final render burns through.',
      story: [
        { type: 'video', src: 'scroll.mp4', poster: 'scroll-poster', autoplay: true, caption: 'Scroll-through of the home page, recorded from the live site.' },
        { type: 'text', title: 'The render lens', body: [
          'Every hero scene comes from the work itself: Kinetic Redline’s Neon Avenue, the mountain street, the gaming room. Each one starts as a viewport, in wireframe, solid or clay, with a live sample counter. Move the cursor and a lens renders the final frame underneath it. Hold to render the whole frame, and click to cycle scenes.',
          'Hand-written WebGL with no framework, so the page stays light and loads fast.' ] },
        { type: 'site', desktop: 'page-home', mobile: 'page-home-mobile', url: 'sethiaadi25-dev.github.io', caption: 'Desktop and phone layouts. Scroll inside either frame.' },
        { type: 'text', title: 'Structure', body: [
          'A filterable index of selected work, a full-bleed featured case study, an about section with tools and pipeline, and a big contact call to action. Japanese labels and the red-on-black palette tie it to Kinetic Redline.' ] },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'a-stem-lounge-site',
      title: 'A Stem Lounge — Website',
      kicker: 'Find your root, online: the coaching institute’s website, from the brand up.',
      disciplines: ['Web Design', 'Branding'],
      status: 'Live — in progress',
      year: '2026',
      role: 'Design & development',
      tools: ['Astro', 'Cloudflare Workers', 'Google Sheets'],
      cover: 'hero',
      coverVideo: 'scroll-loop.mp4',
      featured: true,
      client: 'A Stem Lounge',
      link: 'https://astemlounge.com',
      summary: 'The website for A Stem Lounge, built on the brand we designed for it. It’s warm and editorial, with the root sign framing every headline, and it’s made for parents and JEE / NEET students to read on their phones.',
      story: [
        { type: 'video', src: 'scroll.mp4', poster: 'scroll-poster', autoplay: true, caption: 'Scroll-through of the home page.' },
        { type: 'text', title: 'Built on the brand', body: [
          'The square-root sign from the logo becomes the frame for every big headline. The site uses DM Serif Display and Poppins, crimson and gold on ivory, and illustrations in the brand colours, like “built for volume” versus “built for you”.',
          'The story runs in order: why three teachers left big coaching, what really stops students, and why the room has twenty-eight chairs.' ] },
        { type: 'site', desktop: 'page-home', mobile: 'page-home-mobile', url: 'astemlounge.com', caption: 'Home page on desktop and phone. Scroll inside either frame.' },
        { type: 'text', title: 'What’s inside', body: [
          'There’s a page for every 2027 entrance exam, including JEE Main, JEE Advanced, BITSAT and KCET, each with dates and what to do next. The free Study Check is an 8-minute quiz with no sign-up that gives back a 21-day plan. There are also course details, the founders’ journey, and a contact page with WhatsApp.',
          'Enquiries go straight to a Google Sheet through a small Cloudflare Worker. The text and photos can be edited through simple forms, without touching code.' ] },
        { type: 'browsers', items: [['page-journey', 'astemlounge.com/our-journey'], ['page-courses', 'astemlounge.com/courses'], ['page-exams', 'astemlounge.com/exams-2027'], ['page-exam-page', 'astemlounge.com/exams-2027/jee-main'], ['page-study-check', 'astemlounge.com/study-check'], ['page-contact', 'astemlounge.com/contact']], cols: 2, caption: 'Inner pages. Scroll inside each window.' },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'lampoon',
      title: 'Lampoon',
      kicker: 'One beach. One very tired man. One bird with a plan.',
      disciplines: ['3D Animation', 'Set Design'],
      status: 'In production',
      year: '2026',
      role: 'Character, set, animation',
      tools: ['Blender', 'Python'],
      cover: 'establish',
      coverVideo: 'bird-gag-loop.mp4',
      featured: true,
      summary: 'A stylised comedy short set on a sleepy beach. The character, the set and the gags are built in Blender, and much of it is generated by Python scripts so shots can be rebuilt fast.',
      story: [
        { type: 'video', src: 'bird-gag.mp4', poster: 'bird-gag-poster', caption: 'The bird gag — preview.' },
        { type: 'text', title: 'The set', body: [
          'A toon-shaded cove: soft sand, a painted sea, low-poly palms and one bench where the story happens. Four cameras cover it: the establishing shot, the bench, the bird’s-eye view and the top-down.' ] },
        { type: 'gallery', items: ['bench', 'sky-pov', 'top-down', 'establish'], cols: 2 },
        { type: 'text', title: 'The lead', body: [
          'Tall, tired and wearing bunny slippers. His expression sheet came first, so every gag starts from his face.' ] },
        { type: 'gallery', items: ['char-front', 'char-side', 'char-pose'], cols: 3 },
        { type: 'gallery', items: ['face-neutral', 'face-confused', 'face-shocked', 'face-smug'], cols: 4, caption: 'Expressions: neutral, confused, shocked, smug.' },
      ],
    },

    // ------------------------------------------------------------------------
    {
      slug: 'nirakar-apparel',
      title: 'Nirakar Apparel',
      kicker: 'Garments that look like they crawled out of the void.',
      disciplines: ['Fashion', 'Branding'],
      status: 'In design',
      year: '2026',
      role: 'Design, graphics, illustration',
      tools: ['Illustration', 'Print design'],
      cover: 'tees',
      featured: true,
      summary: 'The studio’s own clothing line: acid-washed oversized tees with metal-type graphics, a strapped and belted hooded bomber, and wide baggy trousers. Designed in-house, now heading towards samples.',
      story: [
        { type: 'image', src: 'tees', caption: 'Drop 01 tees: the back-print “maw” and the poppy wordmark.', size: 'full' },
        { type: 'text', title: 'Silhouettes', body: [
          'Boxy, heavy and dark. Straps, belts and hardware do the talking, and the logo stays small.' ] },
        { type: 'image', src: 'jacket', caption: 'Hooded tactical bomber — illustration.', size: 'wide' },
        { type: 'gallery', items: ['pants-1', 'pants-2'], cols: 2, caption: 'Baggy trousers, two variations.' },
        { type: 'gallery', items: ['clover-tee', 'shoot'], cols: 2 },
      ],
    },
  ],
};
