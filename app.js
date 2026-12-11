/* =========================================================================
   MILES, STORMS & MORNING JALEBIS — TACTILE DRAG-TO-PROGRESS SCRAPBOOK
   100% Static Scrapbook Spread · Curve-Projected Object Dragging Engine
   ========================================================================= */

const CHAPTERS = [
  {
    id: 0,
    shortLabel: "Jul '25 · Reunion",
    stamp: "JULY 2025",
    route: "TEMPE, AZ ✈ INDIA",
    title: "Touchdown: 13,400 km Finally Hit Zero",
    prompt: "Drag the folded airmail plane from Arizona to India →",
    handleTag: "Drag flight ✈",
    handleImg: "assets/stickers/airmail_plane.png",
    handleWidth: 122,
    rotateWithPath: true,
    flipX: false,
    moodWash: "radial-gradient(circle at 75% 35%, rgba(255, 214, 145, 0.22), transparent 65%)",
    weather: "none",
    showTear: false,
    pathColor: "#B84A27",
    pathD: "M 150 345 Q 545 85 920 325",
    narrativeStart: "After months of screens and opposite clocks, you boarded that July flight from Arizona to India. Drag the plane across the ocean to bring us face-to-face.",
    narrativeDone: "Zero kilometers apart! Suddenly you weren't pixels on a call anymore — you were right there in front of me.",
    statFn: (t) => `${Math.round(13400 * (1 - t)).toLocaleString()} km`,
    folder: "photos/01-reunion/",
    decor: [
      { type: "postmark", x: 155, y: 405, rot: -4, text: "TEMPE, AZ · DEPARTURE", at: 0 },
      { type: "postmark", x: 910, y: 390, rot: 3, text: "INDIA · JULY '25 ARRIVAL", at: 0 },
      { type: "polaroid", x: 285, y: 195, rot: -6, caption: "Counting down flight hours", file: "01.jpg", at: 0.22 },
      { type: "sticker", src: "assets/stickers/couple_reunion.png", x: 560, y: 285, w: 220, rot: 0, at: 0.88 },
      { type: "polaroid", x: 785, y: 185, rot: 6, caption: "First hello back in India ♥", file: "02.jpg", at: 0.90 }
    ],
    frames: [
      { code: "01A", file: "01.jpg", caption: "Touchdown from Arizona" },
      { code: "02A", file: "02.jpg", caption: "First hug back in India" },
      { code: "03A", file: "03.jpg", caption: "Zero kilometers between us" }
    ]
  },
  {
    id: 1,
    shortLabel: "Goa Days",
    stamp: "JULY 2025",
    route: "GOA · WITH SCHOOL FRIENDS",
    title: "Sun, Waves & Chaos in Goa",
    prompt: "Drag the memory packet across the Goa shore →",
    handleTag: "Unpack Goa →",
    handleImg: "assets/stickers/airmail_letter.png",
    handleWidth: 108,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 30% 30%, rgba(255, 204, 112, 0.25), rgba(56, 189, 248, 0.08) 70%)",
    weather: "none",
    showTear: false,
    pathColor: "#0E7490",
    pathD: "M 175 415 Q 410 350 610 405 T 945 365",
    narrativeStart: "Off to Goa together with your school friends! Slide across the shoreline to lay out our favorite beach memories.",
    narrativeDone: "Salty breeze, chaotic group table laughs, beach walks, and watching you beam around your childhood people.",
    statFn: (t) => `Goa Snaps: ${Math.min(3, Math.floor(t * 3.1 + 0.2))}/3`,
    folder: "photos/02-goa/",
    decor: [
      { type: "sticker", src: "assets/stickers/goa_beach.png", x: 250, y: 235, w: 265, rot: -2, at: 0 },
      { type: "polaroid", x: 515, y: 215, rot: -5, caption: "With the school gang in Goa!", file: "01.jpg", at: 0.20 },
      { type: "polaroid", x: 705, y: 235, rot: 4, caption: "Waves, food & sunset walks", file: "02.jpg", at: 0.55 },
      { type: "polaroid", x: 890, y: 205, rot: -4, caption: "Happiest golden-hour smiles", file: "03.jpg", at: 0.88 },
      { type: "note", x: 605, y: 458, rot: -1, text: "“Goa sunsets + watching you laugh with your school friends = core memory”", at: 0.65 }
    ],
    frames: [
      { code: "04A", file: "01.jpg", caption: "Hanging out with her school friends" },
      { code: "05A", file: "02.jpg", caption: "Goa beach & golden waves" },
      { code: "06A", file: "03.jpg", caption: "Late evening Goa memories" }
    ]
  },
  {
    id: 2,
    shortLabel: "Jalebi Surprise",
    stamp: "JULY 2025",
    route: "JALGAON · MORNING SURPRISE",
    title: "Surprise at the Morning Jalebi Shop!",
    prompt: "Sneak the hot jalebis along the morning trail into Jalgaon →",
    handleTag: "Sneak in! 🥨",
    handleImg: "assets/stickers/jalebi_bowl.png",
    handleWidth: 106,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 80% 40%, rgba(251, 146, 60, 0.22), transparent 68%)",
    weather: "none",
    showTear: false,
    pathColor: "#D97706",
    pathD: "M 140 365 C 310 445, 455 235, 685 320",
    narrativeStart: "You went home to Jalgaon after Goa thinking we wouldn't meet for a bit. Drag the hot morning jalebis to pull off the surprise!",
    narrativeDone: "I still don't remember that Jalebi shop's name — only your priceless shocked face seeing me standing in Jalgaon that morning!",
    statFn: (t) => (t < 0.88 ? "Sneaking into Jalgaon..." : "SURPRISE!!"),
    folder: "photos/03-jalebi-surprise/",
    decor: [
      { type: "sticker", src: "assets/stickers/jalgaon_temple_jalebi.png", x: 865, y: 248, w: 265, rot: 2, at: 0 },
      { type: "postmark", x: 860, y: 415, rot: -2, text: "JALGAON · MORNING JALEBI SHOP", at: 0 },
      { type: "note", x: 350, y: 195, rot: -3, text: "“Forgot the shop's name… will never forget your reaction!”", at: 0.38 },
      { type: "sticker", src: "assets/stickers/couple_reunion.png", x: 525, y: 270, w: 195, rot: -2, at: 0.88 },
      { type: "polaroid", x: 245, y: 235, rot: -6, caption: "Morning surprise in Jalgaon!", file: "01.jpg", at: 0.88 }
    ],
    frames: [
      { code: "07A", file: "01.jpg", caption: "Morning Jalebi shop surprise!" },
      { code: "08A", file: "02.jpg", caption: "Starting 5 golden days in Jalgaon" }
    ]
  },
  {
    id: 3,
    shortLabel: "Jalgaon Scooty",
    stamp: "JULY 2025",
    route: "JALGAON · 4–5 GOLDEN DAYS → MUMBAI",
    title: "Omkareshwar, Trek, Outskirts Scooty Ride & Birthday Night",
    prompt: "Drive our scooty across every stop of those 5 Jalgaon days →",
    handleTag: "Ride scooty 🛵",
    handleImg: "assets/stickers/couple_scooty.png",
    handleWidth: 132,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.16), transparent 70%)",
    weather: "none",
    showTear: false,
    pathColor: "#9A3412",
    pathD: "M 125 360 C 275 215, 430 435, 595 250 S 815 415, 955 295",
    narrativeStart: "Four to five unforgettable days in your hometown. Ride the scooty along the road to revisit every stop before my night ride back to Mumbai.",
    narrativeDone: "Omkareshwar Temple, the trek, riding to the outskirts mandir with two of your friends, and celebrating your friend's birthday on my last night before Mumbai.",
    statFn: (t) => {
      if (t < 0.26) return "1/4 · Omkareshwar";
      if (t < 0.56) return "2/4 · The Trek";
      if (t < 0.84) return "3/4 · Outskirts w/ 2 Friends";
      return "4/4 · Birthday → Mumbai";
    },
    folder: "photos/04-jalgaon-days/",
    decor: [
      { type: "postmark", x: 190, y: 175, rot: -3, text: "① OMKARESHWAR TEMPLE", at: 0.08 },
      { type: "polaroid", x: 215, y: 275, rot: -6, caption: "Omkareshwar blessings", file: "01.jpg", at: 0.16 },
      { type: "postmark", x: 445, y: 450, rot: 2, text: "② JALGAON TREK", at: 0.35 },
      { type: "polaroid", x: 560, y: 165, rot: 4, caption: "Outskirts temple w/ 2 friends", file: "02.jpg", at: 0.56 },
      { type: "postmark", x: 745, y: 435, rot: -2, text: "③ OUTSKIRTS SCOOTY RIDE", at: 0.60 },
      { type: "polaroid", x: 870, y: 175, rot: 6, caption: "Friend's b'day → Mumbai night", file: "03.jpg", at: 0.88 }
    ],
    frames: [
      { code: "09A", file: "01.jpg", caption: "Omkareshwar Temple visit" },
      { code: "10A", file: "02.jpg", caption: "Trek & outskirts temple scooty ride" },
      { code: "11A", file: "03.jpg", caption: "Friend's birthday celebration night" },
      { code: "12A", file: "04.jpg", caption: "Heading back to Mumbai that night" }
    ]
  },
  {
    id: 4,
    shortLabel: "Aug · Back to AZ",
    stamp: "AUGUST 2025",
    route: "INDIA ✈ ARIZONA",
    title: "Back Across the Ocean to Arizona",
    prompt: "Guide the August flight leftward back across the world to Arizona ←",
    handleTag: "← Back to AZ",
    handleImg: "assets/stickers/airmail_plane.png",
    handleWidth: 120,
    rotateWithPath: false,
    flipX: true,
    moodWash: "linear-gradient(180deg, rgba(148, 163, 184, 0.18), transparent)",
    weather: "none",
    showTear: false,
    pathColor: "#475569",
    pathD: "M 925 335 Q 545 85 165 335",
    narrativeStart: "August arrived, and it was time for your flight back to Tempe. Drag the plane westward as 5 minutes away turns back into 12.5 hours of time difference.",
    narrativeDone: "13,400 km and opposite time zones again — heading into a heavy, demanding final year of your Master's in Arizona.",
    statFn: (t) => `${Math.round(13400 * t).toLocaleString()} km · 12.5h`,
    folder: "photos/05-back-to-arizona/",
    decor: [
      { type: "postmark", x: 905, y: 398, rot: 3, text: "MUMBAI · IST", at: 0 },
      { type: "postmark", x: 175, y: 398, rot: -3, text: "ARIZONA · MST", at: 0 },
      { type: "polaroid", x: 685, y: 245, rot: 5, caption: "August airport see-you-soon", file: "01.jpg", at: 0.30 },
      { type: "note", x: 540, y: 375, rot: 0, text: "“Two clocks, two continents, still holding onto the screen.”", at: 0.65 },
      { type: "polaroid", x: 325, y: 245, rot: -5, caption: "Late-night calls across oceans", file: "02.jpg", at: 0.88 }
    ],
    frames: [
      { code: "13A", file: "01.jpg", caption: "August departure back to Arizona" },
      { code: "14A", file: "02.jpg", caption: "Opposite clocks (IST ↔ MST)" }
    ]
  },
  {
    id: 5,
    shortLabel: "Mar '26 · Spiti",
    stamp: "MARCH 2026",
    route: "SPITI VALLEY ✉ ARIZONA",
    title: "Postcards from Spiti Valley (Curing Your FOMO!)",
    prompt: "Fly the Spiti trip updates leftward from the Himalayas to Sakshi in AZ ←",
    handleTag: "Send update ✉",
    handleImg: "assets/stickers/airmail_letter.png",
    handleWidth: 108,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 82% 35%, rgba(125, 211, 252, 0.24), transparent 68%)",
    weather: "none",
    showTear: false,
    pathColor: "#0369A1",
    pathD: "M 840 295 Q 515 100 185 315",
    narrativeStart: "In March I went to Spiti Valley with your real sister from Jalgaon and her boyfriend — and you had major FOMO! Drag the airmail packet across to send every mountain update straight to your phone.",
    narrativeDone: "Every freezing mountain turn, monastery view, and laugh with Didi & her bf went straight to your chat first so it felt like you were right there with us.",
    statFn: (t) => `FOMO Updates: ${Math.min(3, Math.floor(t * 3.1 + 0.2))}/3`,
    folder: "photos/06-spiti-fomo/",
    decor: [
      { type: "sticker", src: "assets/stickers/spiti_mountains.png", x: 865, y: 255, w: 270, rot: 2, at: 0 },
      { type: "postmark", x: 855, y: 420, rot: 2, text: "SPITI · W/ YOUR SISTER & BF", at: 0 },
      { type: "postmark", x: 185, y: 390, rot: -4, text: "SAKSHI IN AZ: MAJOR FOMO!", at: 0 },
      { type: "polaroid", x: 615, y: 255, rot: 5, caption: "Spiti snow w/ Didi & her bf", file: "01.jpg", at: 0.28 },
      { type: "polaroid", x: 405, y: 235, rot: -4, caption: "Live update straight to AZ!", file: "02.jpg", at: 0.62 },
      { type: "note", x: 350, y: 415, rot: -2, text: "“Every view in Spiti came with: ‘Wait, let me tell Sakshi first!’”", at: 0.85 }
    ],
    frames: [
      { code: "15A", file: "01.jpg", caption: "Spiti Valley with her sister & her bf" },
      { code: "16A", file: "02.jpg", caption: "Spamming Sakshi with live FOMO updates" },
      { code: "17A", file: "03.jpg", caption: "Saving a mountain trip for us next" }
    ]
  },
  {
    id: 6,
    shortLabel: "Apr · The Storm",
    stamp: "APR – MAY 2026",
    route: "THE HEAVY SEASON · OWNING MY MISTAKE",
    title: "When Storms Hit Both Sides — And My Hardest Lesson",
    prompt: "Pull the wax-sealed confession letter upward along the torn page ↑",
    handleTag: "Unfold note ↑",
    handleImg: "assets/stickers/airmail_letter.png",
    handleWidth: 112,
    rotateWithPath: false,
    flipX: false,
    moodWash: "linear-gradient(180deg, rgba(100, 116, 139, 0.30), rgba(148, 163, 184, 0.18))",
    weather: "rain",
    showTear: true,
    washiInitial: 0,
    pathColor: "#475569",
    pathD: "M 550 430 L 550 185",
    narrativeStart: "Real stories have chapters that ache. Roommate issues were draining you while my own unshared problems piled up. Pull the letter upward to read the honest truth.",
    narrativeDone: "When nobody was handling what I was carrying, I chose to take a break — a mistake from my end that I own completely. Even through that silence, it was always you.",
    statFn: () => "Honest Chapter",
    folder: "photos/07-stormy-season/",
    decor: [
      { type: "postmark", x: 250, y: 175, rot: -4, text: "AZ · ROOMMATE CHAOS & LONELINESS", at: 0 },
      { type: "postmark", x: 845, y: 175, rot: 4, text: "IN · HEAVY UNSHARED BATTLES", at: 0 },
      { type: "note", x: 265, y: 315, rot: -2, text: "“Both of us fighting the same exhausting battles miles apart…”", at: 0.35 },
      { type: "note", x: 825, y: 315, rot: 2, text: "“Stepping back was my mistake — and it taught me never to let go of us.”", at: 0.85 }
    ],
    frames: [
      { code: "18A", file: "01.jpg", caption: "Weathering the hardest season" },
      { code: "19A", file: "02.jpg", caption: "Learning what truly matters" }
    ]
  },
  {
    id: 7,
    shortLabel: "May · ASU Grad",
    stamp: "MID-MAY 2026",
    route: "TEMPE, AZ · ASU MASTER'S GRADUATION",
    title: "Master's Degree in Hand — Proud, Happy & Heavy All at Once",
    prompt: "Turn the graduation seal leftward across the ceremonial arc ←",
    handleTag: "Turn tassel 🎓",
    handleImg: "assets/stickers/airmail_letter.png",
    handleWidth: 104,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 28% 40%, rgba(255, 198, 39, 0.22), rgba(140, 29, 64, 0.10) 70%)",
    weather: "none",
    showTear: true,
    washiInitial: 0,
    pathColor: "#8C1D40",
    pathD: "M 865 295 Q 615 135 425 285",
    narrativeStart: "After every lonely tear and uphill battle in Arizona, mid-May arrived. Glide across the maroon-and-gold arc to celebrate the moment you earned.",
    narrativeDone: "Standing at ASU with your Master's degree in your hand — happy and sad at the exact same time, carrying everything it took to conquer it.",
    statFn: (t) => (t < 0.88 ? "ASU Class of '26" : "Master's Earned! 🎓"),
    folder: "photos/08-asu-graduation/",
    decor: [
      { type: "sticker", src: "assets/stickers/sakshi_asu_grad.png", x: 245, y: 268, w: 215, rot: -1, at: 0 },
      { type: "postmark", x: 245, y: 445, rot: -2, text: "ARIZONA STATE UNIVERSITY · MS '26", at: 0 },
      { type: "polaroid", x: 645, y: 285, rot: -4, caption: "Master's degree in hand!", file: "01.jpg", at: 0.35 },
      { type: "polaroid", x: 845, y: 225, rot: 5, caption: "Bittersweet proud graduation", file: "02.jpg", at: 0.88 },
      { type: "note", x: 690, y: 430, rot: -1, text: "“Happy and sad at the same time — and so unbelievably resilient.”", at: 0.70 }
    ],
    frames: [
      { code: "20A", file: "01.jpg", caption: "Sakshi graduating from ASU with her Master's!" },
      { code: "21A", file: "02.jpg", caption: "Bittersweet & proud graduation smile" },
      { code: "22A", file: "03.jpg", caption: "Closing the Arizona chapter strong" }
    ]
  },
  {
    id: 8,
    shortLabel: "Jun · Frisco & Us",
    stamp: "JUNE 2026",
    route: "FRISCO, TEXAS & BACK TOGETHER",
    title: "Home Again in Frisco — And Taping Us Back Together",
    prompt: "Drag the golden washi tape roll straight down the tear to mend the page ↓",
    handleTag: "Mend w/ tape ↓",
    handleImg: "assets/stickers/gold_washi_roll.png",
    handleWidth: 108,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 35% 40%, rgba(253, 224, 71, 0.25), rgba(251, 146, 60, 0.10) 75%)",
    weather: "none",
    showTear: true,
    washiInitial: 0,
    unrollWashi: true,
    pathColor: "#D97706",
    pathD: "M 550 85 L 550 435",
    narrativeStart: "A month after graduation you moved to your sister's place in Frisco, Texas — surrounded by family, feeling like home again! Roll the golden tape down the rip to mend our story back together.",
    narrativeDone: "All that Arizona loneliness vanished in Frisco — and in June we came back together. Smoother days, constant calls, and choosing each other wiser and stronger.",
    statFn: (t) => `Mended: ${Math.round(t * 100)}% ♥`,
    folder: "photos/09-frisco-and-us/",
    decor: [
      { type: "sticker", src: "assets/stickers/frisco_home.png", x: 240, y: 255, w: 275, rot: -2, at: 0 },
      { type: "postmark", x: 240, y: 425, rot: -2, text: "FRISCO, TX · SISTER'S PLACE = HOME", at: 0 },
      { type: "polaroid", x: 785, y: 195, rot: 4, caption: "Family warmth in Frisco", file: "01.jpg", at: 0.30 },
      { type: "sticker", src: "assets/stickers/couple_reunion.png", x: 735, y: 315, w: 185, rot: 2, at: 0.78 },
      { type: "polaroid", x: 915, y: 335, rot: -5, caption: "June '26: Our endless calls again ♥", file: "02.jpg", at: 0.90 }
    ],
    frames: [
      { code: "23A", file: "01.jpg", caption: "Feeling at home again with family in Frisco" },
      { code: "24A", file: "02.jpg", caption: "June 2026: Back together & smoother days" },
      { code: "25A", file: "03.jpg", caption: "Endless calls & smiles across time zones" }
    ]
  },
  {
    id: 9,
    shortLabel: "2027 ✨",
    stamp: "NEW YEAR 2027",
    route: "MUMBAI ↔ FRISCO · STILL TOGETHER",
    title: "Happy New Year 2027, Sakshi ♥",
    prompt: "Glide our sparklers across the golden arc to light up 2027 ✨",
    handleTag: "Light 2027 ✨",
    handleImg: "assets/stickers/couple_sparklers.png",
    handleWidth: 132,
    rotateWithPath: false,
    flipX: false,
    moodWash: "radial-gradient(circle at 50% 42%, rgba(251, 191, 36, 0.28), rgba(225, 29, 72, 0.08) 72%)",
    weather: "sparkles",
    showTear: false,
    pathColor: "#D97706",
    pathD: "M 210 385 Q 550 250 890 375",
    narrativeStart: "From an Arizona touchdown and morning jalebis in Jalgaon to every storm we outgrew — sweep across the page to light up our 2027.",
    narrativeDone: "Happy New Year 2027, Sakshi! Through every high, every low, and every mile between Mumbai and Frisco — still us, and the best chapters are still ahead.",
    statFn: (t) => (t < 0.9 ? "Lighting 2027..." : "HAPPY 2027! ✨"),
    folder: "photos/10-new-year-2027/",
    decor: [
      { type: "polaroid", x: 225, y: 205, rot: -6, caption: "How far we've come", file: "01.jpg", at: 0.18 },
      { type: "polaroid", x: 875, y: 205, rot: 6, caption: "Ready for 2027 together", file: "02.jpg", at: 0.52 },
      { type: "note", x: 550, y: 165, rot: 0, text: "“Happy New Year 2027, my Goluda — thank you for every laugh, grace, and new beginning. Forever yours, Hardik ♥”", at: 0.86 }
    ],
    frames: [
      { code: "26A", file: "01.jpg", caption: "Favorite snapshot closing out 2026" },
      { code: "27A", file: "02.jpg", caption: "Frame 01 of 2027 — waiting for our next hug" }
    ]
  }
];

// =========================================================================
// ENGINE STATE
// =========================================================================
let currentChapterIdx = 0;
let dragProgress = 0;        // 0.00 -> 1.00 along active curve
let isDragging = false;
let isChapterComplete = false;
let completedSet = new Set();
let sampledCurve = [];       // 240 pre-sampled { t, x, y, angle } points in 1100x520 SVG space
let totalCurveLen = 1;
let customPreviewPhotoURL = null;

// DOM refs
const stageArea = document.getElementById("stageArea");
const pathSvg = document.getElementById("pathSvg");
const guidePathBg = document.getElementById("guidePathBg");
const drawnPathFg = document.getElementById("drawnPathFg");
const startCircle = document.getElementById("startCircle");
const endOuterRing = document.getElementById("endOuterRing");
const endInnerDot = document.getElementById("endInnerDot");
const dragHandle = document.getElementById("dragHandle");
const dragStickerImg = document.getElementById("dragStickerImg");
const dragFloatingTag = document.getElementById("dragFloatingTag");
const sceneDecorLayer = document.getElementById("sceneDecorLayer");
const tornSeamLayer = document.getElementById("tornSeamLayer");
const unrolledWashiStrip = document.getElementById("unrolledWashiStrip");
const nextChapterRibbon = document.getElementById("nextChapterRibbon");
const fxCanvas = document.getElementById("fxCanvas");
const fxCtx = fxCanvas.getContext("2d");

// =========================================================================
// SVG <-> STAGE PIXEL COORDINATE TRANSFORMS (100% Aspect-Ratio Exact)
// =========================================================================
function svgToStagePx(svgX, svgY) {
  const ctm = pathSvg.getScreenCTM();
  const stageRect = stageArea.getBoundingClientRect();
  if (!ctm) return { x: svgX, y: svgY };
  const pt = pathSvg.createSVGPoint();
  pt.x = svgX;
  pt.y = svgY;
  const screenPt = pt.matrixTransform(ctm);
  return {
    x: screenPt.x - stageRect.left,
    y: screenPt.y - stageRect.top
  };
}

function clientToSvgPt(clientX, clientY) {
  const ctm = pathSvg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const pt = pathSvg.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  return pt.matrixTransform(ctm.inverse());
}

// =========================================================================
// SAMPLE ACTIVE CHAPTER BEZIER CURVE FOR MAGNETIC DRAGGING
// =========================================================================
function sampleActivePath(pathD, color) {
  guidePathBg.setAttribute("d", pathD);
  drawnPathFg.setAttribute("d", pathD);
  drawnPathFg.setAttribute("stroke", color);
  endOuterRing.setAttribute("stroke", color);
  endInnerDot.setAttribute("fill", color);

  totalCurveLen = Math.max(1, guidePathBg.getTotalLength());
  drawnPathFg.style.strokeDasharray = `${totalCurveLen}`;
  drawnPathFg.style.strokeDashoffset = `${totalCurveLen}`;

  sampledCurve = [];
  const N = 240;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const len = t * totalCurveLen;
    const p = guidePathBg.getPointAtLength(len);
    const pAhead = guidePathBg.getPointAtLength(Math.min(totalCurveLen, len + 2.5));
    const pBehind = guidePathBg.getPointAtLength(Math.max(0, len - 2.5));
    const angle = (Math.atan2(pAhead.y - pBehind.y, pAhead.x - pBehind.x) * 180) / Math.PI;
    sampledCurve.push({ t, x: p.x, y: p.y, angle });
  }

  const first = sampledCurve[0];
  const last = sampledCurve[sampledCurve.length - 1];
  startCircle.setAttribute("cx", first.x);
  startCircle.setAttribute("cy", first.y);
  endOuterRing.setAttribute("cx", last.x);
  endOuterRing.setAttribute("cy", last.y);
  endInnerDot.setAttribute("cx", last.x);
  endInnerDot.setAttribute("cy", last.y);
}

// =========================================================================
// LOAD CHAPTER ONTO THE STATIC COTTON SCRAPBOOK SPREAD
// =========================================================================
function loadChapter(idx) {
  currentChapterIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
  const ch = CHAPTERS[currentChapterIdx];
  dragProgress = 0;
  isChapterComplete = false;

  // Header & Wash
  document.getElementById("moodWash").style.background = ch.moodWash;
  const stampEl = document.getElementById("chapterStamp");
  stampEl.textContent = ch.stamp;
  stampEl.style.color = ch.pathColor;
  stampEl.style.borderColor = ch.pathColor;

  document.getElementById("chapterRoute").textContent = ch.route;
  document.getElementById("chapterTitle").textContent = ch.title;
  document.getElementById("chapterNarrative").textContent = ch.narrativeStart;
  document.getElementById("dragPromptText").textContent = ch.prompt;
  document.getElementById("dragPromptPill").style.borderColor = ch.pathColor;
  document.getElementById("dragPromptPill").style.color = ch.pathColor;
  document.getElementById("filmCountLabel").textContent = `Chapter Film (${ch.frames.length})`;

  // Torn paper seam state (Ch 7, 8, 9)
  if (ch.showTear) {
    tornSeamLayer.classList.remove("hidden");
    unrolledWashiStrip.style.height = `${ch.washiInitial || 0}%`;
  } else {
    tornSeamLayer.classList.add("hidden");
    unrolledWashiStrip.style.height = "0%";
  }

  // Draggable Sticker Handle setup
  dragStickerImg.src = ch.handleImg;
  dragHandle.style.width = `${ch.handleWidth}px`;
  dragFloatingTag.textContent = ch.handleTag;
  dragHandle.classList.remove("is-complete");
  nextChapterRibbon.classList.add("hidden");

  // Sample path & build scene decor DOM elements
  sampleActivePath(ch.pathD, ch.pathColor);
  buildSceneDecorDOM(ch);
  renderFilmDrawer(ch);
  renderBottomTimeline();
  updateProgressVisuals(0);
}

// Build stickers, Polaroids, postmarks & fountain-pen notes for the chapter
function buildSceneDecorDOM(ch) {
  sceneDecorLayer.innerHTML = "";
  ch.decor.forEach((item, i) => {
    const el = document.createElement("div");
    el.dataset.decorIdx = i;
    el.dataset.revealAt = item.at;
    el.dataset.svgX = item.x;
    el.dataset.svgY = item.y;
    el.dataset.rot = item.rot || 0;

    if (item.type === "sticker") {
      el.className = "placed-sticker";
      el.innerHTML = `<img src="${item.src}" alt="" style="width:${item.w}px; height:auto; display:block;" draggable="false"/>`;
    } else if (item.type === "postmark") {
      el.className = "paper-postmark";
      el.textContent = item.text;
    } else if (item.type === "note") {
      el.className = "margin-pen-note";
      el.textContent = item.text;
    } else if (item.type === "polaroid") {
      el.className = "taped-polaroid";
      const realPath = `${ch.folder}${item.file}`;
      const photoUrl = customPreviewPhotoURL || realPath;
      el.innerHTML = `
        <div class="polaroid-thumb" data-real-src="${realPath}">
          <span class="polaroid-slot-hint">📷 ${item.file}</span>
        </div>
        <p class="polaroid-caption">${item.caption}</p>
      `;
      // Automatically display real photo if user has placed it in photos/<chapter>/
      const thumb = el.querySelector(".polaroid-thumb");
      tryAttachImage(thumb, photoUrl);
      el.addEventListener("click", () => openPolaroidModal(item.caption, `${ch.folder}${item.file}`));
    }

    sceneDecorLayer.appendChild(el);
  });

  positionAllDecor();
}

// Gracefully load user photo if present in folder; keep vintage film card if not yet added
function tryAttachImage(thumbEl, url) {
  if (!url) return;
  const probe = new Image();
  probe.onload = () => {
    thumbEl.style.backgroundImage = `url('${url}')`;
    const hint = thumbEl.querySelector(".polaroid-slot-hint");
    if (hint) hint.style.display = "none";
  };
  probe.src = url;
}

function positionAllDecor() {
  const children = sceneDecorLayer.children;
  for (let i = 0; i < children.length; i++) {
    const el = children[i];
    const sx = parseFloat(el.dataset.svgX);
    const sy = parseFloat(el.dataset.svgY);
    const rot = parseFloat(el.dataset.rot || "0");
    const pos = svgToStagePx(sx, sy);
    el.style.left = `${pos.x}px`;
    el.style.top = `${pos.y}px`;
    const revealed = dragProgress >= parseFloat(el.dataset.revealAt) - 0.001;
    el.style.opacity = revealed ? "1" : "0";
    const sc = revealed ? 1 : 0.82;
    el.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`;
  }
}

// =========================================================================
// UPDATE VISUALS AS OBJECT IS DRAGGED ALONG THE INK LINE (t: 0.00 -> 1.00)
// =========================================================================
function updateProgressVisuals(t) {
  dragProgress = Math.max(0, Math.min(1, t));
  const ch = CHAPTERS[currentChapterIdx];

  // 1. Position & orient draggable sticker along sampled curve
  const sampleIdx = Math.min(sampledCurve.length - 1, Math.round(dragProgress * (sampledCurve.length - 1)));
  const pt = sampledCurve[sampleIdx];
  const stagePos = svgToStagePx(pt.x, pt.y);
  dragHandle.style.left = `${stagePos.x}px`;
  dragHandle.style.top = `${stagePos.y}px`;
  dragHandle.setAttribute("aria-valuenow", Math.round(dragProgress * 100));

  let imgTransform = "";
  if (ch.flipX) imgTransform += "scaleX(-1) ";
  if (ch.rotateWithPath) imgTransform += `rotate(${pt.angle.toFixed(1)}deg)`;
  dragStickerImg.style.transform = imgTransform.trim() || "none";

  // 2. Draw solid fountain-pen ink trail behind dragged sticker
  drawnPathFg.style.strokeDashoffset = `${totalCurveLen * (1 - dragProgress)}`;

  // 3. Unroll golden floral washi tape live in Chapter 9!
  if (ch.unrollWashi) {
    unrolledWashiStrip.style.height = `${Math.round(dragProgress * 92)}%`;
  }

  // 4. Emit golden sparkler embers while dragging in Chapter 10!
  if (ch.id === 9 && isDragging) {
    spawnSparklesAt(stagePos.x, stagePos.y + 50, 4);
  }

  // 5. Update live distance / milestone stat pill & progressive Polaroid/sticker reveals
  document.getElementById("liveStatBadge").textContent = ch.statFn(dragProgress);
  positionAllDecor();

  // 6. Check completion threshold (>= 94% snaps smoothly to 100%!)
  if (dragProgress >= 0.94 && !isChapterComplete) {
    completeCurrentChapter();
  }
}

function completeCurrentChapter() {
  isChapterComplete = true;
  dragProgress = 1;
  isDragging = false;
  dragHandle.classList.remove("is-dragging");
  dragHandle.classList.add("is-complete");
  completedSet.add(currentChapterIdx);

  const ch = CHAPTERS[currentChapterIdx];
  drawnPathFg.style.strokeDashoffset = "0";
  if (ch.unrollWashi) unrolledWashiStrip.style.height = "92%";

  // Position at exact endpoint
  const last = sampledCurve[sampledCurve.length - 1];
  const endPos = svgToStagePx(last.x, last.y);
  dragHandle.style.left = `${endPos.x}px`;
  dragHandle.style.top = `${endPos.y}px`;

  document.getElementById("chapterNarrative").textContent = ch.narrativeDone;
  document.getElementById("liveStatBadge").textContent = ch.statFn(1);
  document.getElementById("dragPromptText").textContent = "Memory unlocked! Click any Polaroid to enlarge ♥";
  dragFloatingTag.textContent = "Stamped ✓";
  positionAllDecor();
  renderBottomTimeline();

  // Pop celebration sparkles!
  spawnSparklesAt(endPos.x, endPos.y + 45, ch.id === 9 ? 65 : 22);
  if (ch.id === 9) {
    setTimeout(() => spawnSparklesAt(window.innerWidth * 0.35, window.innerHeight * 0.35, 55), 320);
    setTimeout(() => spawnSparklesAt(window.innerWidth * 0.68, window.innerHeight * 0.32, 55), 650);
  }

  // Show Next Memory wax-seal button
  const nextBtnText = document.getElementById("nextChapterBtnText");
  if (currentChapterIdx < CHAPTERS.length - 1) {
    nextBtnText.textContent = `Next: ${CHAPTERS[currentChapterIdx + 1].shortLabel} →`;
  } else {
    nextBtnText.textContent = "↺ Replay Our Journey from July 2025";
  }
  nextChapterRibbon.classList.remove("hidden");
}

// =========================================================================
// POINTER DRAG EVENTS (Mouse + Touch + Keyboard Accessible)
// =========================================================================
dragHandle.addEventListener("pointerdown", (e) => {
  if (isChapterComplete) return;
  e.preventDefault();
  isDragging = true;
  dragHandle.classList.add("is-dragging");
  dragHandle.setPointerCapture(e.pointerId);
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging || isChapterComplete) return;
  const svgPt = clientToSvgPt(e.clientX, e.clientY);

  // Find closest point along the curve within a local window so S-curves never teleport
  const N = sampledCurve.length - 1;
  const curIdx = Math.round(dragProgress * N);
  const minIdx = Math.max(0, curIdx - Math.round(N * 0.22));
  const maxIdx = Math.min(N, curIdx + Math.round(N * 0.30));

  let bestIdx = curIdx;
  let bestDistSq = Infinity;
  for (let i = minIdx; i <= maxIdx; i++) {
    const dx = sampledCurve[i].x - svgPt.x;
    const dy = sampledCurve[i].y - svgPt.y;
    const d2 = dx * dx + dy * dy;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      bestIdx = i;
    }
  }

  updateProgressVisuals(bestIdx / N);
});

window.addEventListener("pointerup", () => {
  if (!isDragging) return;
  isDragging = false;
  dragHandle.classList.remove("is-dragging");
});

// Keyboard arrow support when handle is focused
dragHandle.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    updateProgressVisuals(dragProgress + 0.08);
  } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    if (!isChapterComplete) updateProgressVisuals(dragProgress - 0.08);
  }
});

// Smooth auto-glide if user clicks destination target ring
function autoCompleteCurrentDrag() {
  if (isChapterComplete) return;
  const step = () => {
    if (isChapterComplete) return;
    updateProgressVisuals(dragProgress + 0.032);
    if (!isChapterComplete) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function replayCurrentChapter() {
  loadChapter(currentChapterIdx);
}

function goNextChapter() {
  if (currentChapterIdx < CHAPTERS.length - 1) {
    loadChapter(currentChapterIdx + 1);
  } else {
    loadChapter(0);
  }
}

function stepChapter(delta) {
  const target = currentChapterIdx + delta;
  if (target >= 0 && target < CHAPTERS.length) {
    loadChapter(target);
  }
}

// =========================================================================
// 35MM FILM DRAWER, TIMELINE & LIGHTBOX
// =========================================================================
function renderFilmDrawer(ch) {
  document.getElementById("filmDrawerTitle").textContent = `KODAK PORTRA 400 · ${ch.folder}`;
  const track = document.getElementById("filmFramesTrack");
  track.innerHTML = "";

  ch.frames.forEach((fr) => {
    const realUrl = customPreviewPhotoURL || `${ch.folder}${fr.file}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "film-cell";
    btn.innerHTML = `
      <div class="film-cell-code"><span>KODAK 400</span><span>► ${fr.code}</span></div>
      <div class="film-cell-thumb">📷 ${fr.file}</div>
      <div class="film-cell-cap">${fr.caption}</div>
    `;
    const thumb = btn.querySelector(".film-cell-thumb");
    const probe = new Image();
    probe.onload = () => {
      thumb.style.backgroundImage = `url('${realUrl}')`;
      thumb.textContent = "";
    };
    probe.src = realUrl;

    btn.addEventListener("click", () => openPolaroidModal(fr.caption, `${ch.folder}${fr.file}`));
    track.appendChild(btn);
  });
}

function toggleFilmDrawer() {
  document.getElementById("filmDrawer").classList.toggle("is-open");
}

function previewLocalPhoto(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (customPreviewPhotoURL) URL.revokeObjectURL(customPreviewPhotoURL);
  customPreviewPhotoURL = URL.createObjectURL(file);
  const ch = CHAPTERS[currentChapterIdx];
  buildSceneDecorDOM(ch);
  positionAllDecor();
  renderFilmDrawer(ch);
}

function renderBottomTimeline() {
  const box = document.getElementById("timelineNodes");
  box.innerHTML = CHAPTERS.map((ch, idx) => {
    const cls = idx === currentChapterIdx ? "tl-node is-active" : completedSet.has(idx) ? "tl-node is-done" : "tl-node";
    return `<button type="button" class="${cls}" onclick="loadChapter(${idx})">${idx + 1}. ${ch.shortLabel}</button>`;
  }).join("");
}

function openPolaroidModal(caption, filePath) {
  const modal = document.getElementById("polaroidModal");
  const box = document.getElementById("modalPhotoBox");
  document.getElementById("modalPhotoCaption").textContent = caption;
  document.getElementById("modalPhotoPath").textContent = `Photo slot: ${filePath}`;

  const urlToTry = customPreviewPhotoURL || filePath;
  box.innerHTML = `<div class="polaroid-slot-hint">Drop your photo at <strong>${filePath}</strong> to display it here!</div>`;
  const img = new Image();
  img.onload = () => {
    box.innerHTML = "";
    box.appendChild(img);
  };
  img.src = urlToTry;

  modal.classList.remove("hidden");
}

function closePolaroidModal() {
  document.getElementById("polaroidModal").classList.add("hidden");
}

// =========================================================================
// AMBIENT RAIN (CH 7) & GOLDEN SPARKLER PARTICLES (ALL COMPLETIONS + 2027)
// =========================================================================
let sparks = [];
let rainDrops = Array.from({ length: 44 }, () => ({
  x: Math.random() * 1600,
  y: Math.random() * 900,
  len: 14 + Math.random() * 14,
  speed: 4.5 + Math.random() * 3.5
}));

function resizeFxCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
  updateProgressVisuals(dragProgress);
}
window.addEventListener("resize", resizeFxCanvas);

function spawnSparklesAt(x, y, count) {
  const palette = ["#F5C451", "#FDE68A", "#FB7185", "#F97316", "#FFFBEB"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 4.2;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      r: 1.6 + Math.random() * 2.4,
      alpha: 1,
      color: palette[i % palette.length]
    });
  }
}

function fxTick() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  const ch = CHAPTERS[currentChapterIdx];

  // Subtle watercolor rain streaks in Chapter 7
  if (ch && ch.weather === "rain") {
    fxCtx.strokeStyle = "rgba(71, 85, 105, 0.32)";
    fxCtx.lineWidth = 1.5;
    fxCtx.beginPath();
    rainDrops.forEach((d) => {
      fxCtx.moveTo(d.x, d.y);
      fxCtx.lineTo(d.x - 5, d.y + d.len);
      d.y += d.speed;
      d.x -= 1.1;
      if (d.y > fxCanvas.height) {
        d.y = -20;
        d.x = Math.random() * fxCanvas.width;
      }
    });
    fxCtx.stroke();
  }

  // Golden celebration embers & 2027 fireworks
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.alpha -= 0.017;
    if (p.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    fxCtx.globalAlpha = p.alpha;
    fxCtx.fillStyle = p.color;
    fxCtx.beginPath();
    fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    fxCtx.fill();
  }
  fxCtx.globalAlpha = 1;

  requestAnimationFrame(fxTick);
}

// Boot Scrapbook!
window.addEventListener("DOMContentLoaded", () => {
  resizeFxCanvas();
  loadChapter(0);
  requestAnimationFrame(fxTick);
});
