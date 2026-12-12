
const zonePalette = {
  z_mouse: { accent: '#2563eb', soft: '#dbeafe' },
  z_typing: { accent: '#4f46e5', soft: '#e0e7ff' },
  z_hw: { accent: '#0d9488', soft: '#ccfbf1' },
  z_create: { accent: '#7c3aed', soft: '#f3e8ff' },
  z_code: { accent: '#059669', soft: '#d1fae5' },
  z_safe: { accent: '#e11d48', soft: '#ffe4e6' },
  z_steam: { accent: '#ea580c', soft: '#ffedd5' },
  z_det: { accent: '#0284c7', soft: '#e0f2fe' }
};

const subCategories = {
  z_mouse: [
    { id: 'all', label: 'All Mouse & Trackpad' },
    { id: 'click', label: '���� Click & Accuracy' },
    { id: 'drag', label: '��� Drag & Drop' },
    { id: 'path', label: '���� Tracking & Pathing' }
  ],
  z_typing: [
    { id: 'all', label: 'All Keyboarding & Typing' },
    { id: 'firstkeys', label: '���� Beginner Letter Finding' },
    { id: 'homerow', label: '���� Home Row Technique' },
    { id: 'words', label: '���� Words & Sentences' },
    { id: 'arcade', label: '��� Speed & Arcade Typing' }
  ],
  z_hw: [
    { id: 'all', label: 'All Hardware & OS' },
    { id: 'periph', label: '���� Peripherals & Parts' },
    { id: 'os', label: '���� OS, Files & Shortcuts' }
  ],
  z_create: [
    { id: 'all', label: 'All Create & Story' },
    { id: 'anim', label: '���� Animation & Stories' },
    { id: 'word', label: '���� Word Processing' },
    { id: 'canva', label: '���� Canva & Design' },
    { id: 'arts', label: '���� Music & AI Art' }
  ],
  z_code: [
    { id: 'all', label: 'All Coding & AI' },
    { id: 'blocks', label: '���� Block Coding' },
    { id: 'robotics', label: '���� Robotics & Hardware' },
    { id: 'ai', label: '���� AI & Logic' }
  ],
  z_safe: [
    { id: 'all', label: 'All Cyber Safety' },
    { id: 'safetygames', label: '���� Safety Adventures' },
    { id: 'privacy', label: '���� Passwords & Privacy' },
    { id: 'medialit', label: '������� Scam & Media Literacy' }
  ],
  z_steam: [
    { id: 'all', label: 'All STEAM Labs' },
    { id: 'science', label: '���� Science & Physics' },
    { id: 'math', label: '���� Math & Logic' },
    { id: 'earth', label: '���� Earth, Space & Data' }
  ],
  z_det: [
    { id: 'all', label: 'All Vic DET / Arc Hub' }
  ],
  all: [
    { id: 'all', label: 'All Sub-Topics (72)' }
  ]
};

// Known domains that enforce X-Frame-Options: DENY/SAMEORIGIN or CSP frame-ancestors 'self'
const IFRAME_BLOCKED_DOMAINS = [
  'canva.com',
  'code.org',
  'esafety.gov.au',
  'vic.gov.au',
  'digitaltechnologieshub.edu.au',
  'learnfree.org',
  'pbs.org',
  'pbskids.org',
  'withgoogle.com',
  'coolmathgames.com',
  'typing.com',
  'typingclub.com',
  'radio.garden',
  'identify.plantnet.org'
];

// Resource library with device compatibility flags (requiresKeyboard: true/false)
const resources = [
  // ZONE 1: MOUSE & TRACKPAD CONTROL (Touch/iPad Friendly)
  { id: "mousercise", zone: "z_mouse", sub: "click", lvl: ["junior"], years: "F���Year 3", badge: "Mouse Control", title: "Mousercise!", desc: "Step-by-step interactive exercises for moving the mouse, clicking, double-clicking, dragging, and scrolling.", url: "https://pbc.gov/mousercise/mousercise.htm", requiresKeyboard: false, cropTop: 0, img: "https://pbc.gov/mousercise/images/logo.png", theme: ["#1e40af","#3b82f6","�������","CLICK & SCROLL"] },
  { id: "dragondrop", zone: "z_mouse", sub: "drag", lvl: ["junior","senior"], years: "F���Year 4", badge: "Direct Play", title: "Dragon Drop", desc: "Direct game canvas! Practice clicking, double-clicking, and drag-and-drop across 20 progressive stages.", url: "https://www.roomrecess.com/games/DragonDrop/play.html", requiresKeyboard: false, cropTop: 110, img: "", theme: ["#065f46","#10b981","����","20 STAGES ��� DRAG & DROP"] },
  { id: "bubbles", zone: "z_mouse", sub: "click", lvl: ["junior"], years: "F���Year 2", badge: "Mouse Tracking", title: "Bubble Practice", desc: "Pop floating bubbles to build cursor control and left-click accuracy with no sign-in required.", url: "https://frontend.letsgolearn.com/practice/bubbles", requiresKeyboard: false, cropTop: 0, img: "https://frontend.letsgolearn.com/static/bubble-pop/img/crowd.svg", theme: ["#0369a1","#38bdf8","����","POP BUBBLES"] },
  { id: "connectdots", zone: "z_mouse", sub: "path", lvl: ["junior"], years: "F���Year 2", badge: "Direct Play", title: "Connect the Dots", desc: "Direct game canvas! Trace or click dots in numerical or alphabetical order to reveal a picture.", url: "https://www.roomrecess.com/games/ConnectTheDots/play.html", requiresKeyboard: false, cropTop: 110, img: "https://www.roomrecess.com/Pictures/GB/ButConnectTheDots.jpg", theme: ["#7c2d12","#f97316","������","1 ��� 2 ��� 3 ��� CLICK"] },
  { id: "buildblocks", zone: "z_mouse", sub: "drag", lvl: ["junior"], years: "F���Year 3", badge: "Click & Drag", title: "Build 3D Blocks", desc: "Instant-play world builder! Click and drag blocks to build houses, farms, and towns on screen.", url: "https://toytheater.com/build/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/build.gif", theme: ["#b45309","#f59e0b","����","3D BLOCK BUILDER"] },
  { id: "slidingpic", zone: "z_mouse", sub: "click", lvl: ["junior"], years: "F���Year 3", badge: "Click Accuracy", title: "Sliding Picture Puzzle", desc: "Single-click tiles beside the empty space to reassemble constellation pictures on a 3��3 grid.", url: "https://toytheater.com/sliding-picture/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/sliding_picture.gif", theme: ["#312e81","#6366f1","�������","3��3 SLIDING TILES"] },
  { id: "visualmem", zone: "z_mouse", sub: "drag", lvl: ["junior"], years: "F���Year 3", badge: "Drag & Drop", title: "Visual Memory Grid", desc: "Memorise where coloured circles appear and drag and drop them back onto the right squares.", url: "https://toytheater.com/visual-memory/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/visual_memory.gif", theme: ["#831843","#ec4899","����","MEMORY DRAG GRID"] },
  { id: "mousehouse", zone: "z_mouse", sub: "drag", lvl: ["junior"], years: "F���Year 3", badge: "Mouse Mini-Games", title: "Mouse House", desc: "Beginner hand-eye coordination games practicing dragging, dropping, clicking, and scrolling.", url: "https://mouse-practice.com/", requiresKeyboard: false, cropTop: 70, img: "https://mouse-practice.com/wp-content/uploads/2021/02/logrun-300x201.png", theme: ["#14532d","#22c55e","����","MOUSE MINI-GAMES"] },
  { id: "learnmouse", zone: "z_mouse", sub: "path", lvl: ["junior","senior"], years: "F���Year 4", badge: "Cursor Pathing", title: "Learn Mouse: Orb Loop", desc: "Drag loops around blue orbs before they pop to develop smooth mouse movement and coordination.", url: "https://www.typinggames.zone/learn-mouse", requiresKeyboard: false, cropTop: 80, img: "https://www.typinggames.zone/web/game-thumbnails/learn-mouse-small.png", theme: ["#0f172a","#0ea5e9","����","LOOP THE ORBS"] },
  { id: "minimouse", zone: "z_mouse", sub: "click", lvl: ["junior"], years: "F���Year 2", badge: "Early Mousing", title: "Minimouse Mousercise", desc: "Kid-friendly mouse practice portal featuring simple moving, tracking, and clicking games.", url: "https://minimouse.us/", requiresKeyboard: false, cropTop: 0, img: "https://minimouse.us/main.jpg", theme: ["#0284c7","#38bdf8","�������","MINIMOUSE PRACTICE"] },
  { id: "mousetut", zone: "z_mouse", sub: "click", lvl: ["junior","senior"], years: "F���Year 6", badge: "Guided Tutorial", title: "Mouse Tutorial (LearnFree)", desc: "Interactive visual guide covering mouse grip, left/right clicking, rollovers, and drag-and-drop.", url: "https://www.learnfree.org/episode/mouse-tutorial", requiresKeyboard: false, cropTop: 65, img: "https://d39j36bbjeadmi.cloudfront.net/Default/CourseBackgroundImage/Aws_7791d73c9043467e829cb304076ca524_1.png", theme: ["#1e3a8a","#60a5fa","����","MOUSE GRIP & CLICK"] },

  // ZONE 2: KEYBOARD & TOUCH TYPING (Requires Physical Keyboard)
  { id: "typingclub", zone: "z_typing", sub: "arcade", lvl: ["junior","senior"], years: "F���Year 6", badge: "Touch Typing", title: "TypingClub & Jungle Junior", desc: "Structured touch-typing lessons and video guides for F���6 with no student sign-in required to start.", url: "https://www.typingclub.com/sportal/", requiresKeyboard: true, cropTop: 0, img: "https://static.typingclub.com/m/corp2/lessonplan-icons/typing-es.png", theme: ["#1e3a8a","#3b82f6","����","JUNGLE JUNIOR & TYPING"] },
  { id: "letterrain", zone: "z_typing", sub: "firstkeys", lvl: ["junior"], years: "F���Year 1", badge: "First Keys", title: "Letter Rain", desc: "Press matching keys on the laptop keyboard to catch falling letters���instant play with no login.", url: "https://typinggameskids.com/games/letter-rain/", requiresKeyboard: true, cropTop: 75, img: "", theme: ["#0c4a6e","#0284c7","�������","A ��� S ��� D ��� F RAIN"] },
  { id: "alphabetzoo", zone: "z_typing", sub: "firstkeys", lvl: ["junior"], years: "F���Year 2", badge: "A to Z Keys", title: "Alphabet Zoo", desc: "Type each letter from A to Z on your laptop keyboard to unlock the next animal in the zoo!", url: "https://typinggameskids.com/games/alphabet-zoo/", requiresKeyboard: true, cropTop: 75, img: "", theme: ["#14532d","#16a34a","����","A ��� Z ANIMAL ZOO"] },
  { id: "homerowhero", zone: "z_typing", sub: "homerow", lvl: ["junior","senior"], years: "Year 1���4", badge: "Home Row", title: "Home Row Hero", desc: "Master the ASDF JKL; resting position in outer space without looking down at the keyboard.", url: "https://typinggameskids.com/games/home-row-hero/", requiresKeyboard: true, cropTop: 75, img: "https://typinggameskids.com/images/games/home-row-hero.webp", theme: ["#311042","#9333ea","����","ASDF ��� JKL; HERO"] },
  { id: "keycatcher", zone: "z_typing", sub: "homerow", lvl: ["junior","senior"], years: "Year 1���4", badge: "Key Reflexes", title: "Key Catcher", desc: "Catch flying keys by pressing the matching home-row and alphabet letters before they leave the screen.", url: "https://typinggameskids.com/games/key-catcher/", requiresKeyboard: true, cropTop: 75, img: "", theme: ["#701a75","#d946ef","���","FLYING KEY CATCHER"] },
  { id: "dancemat", zone: "z_typing", sub: "homerow", lvl: ["junior","senior"], years: "Year 1���6", badge: "12 Stages", title: "Dance Mat Typing (1���4)", desc: "Learn home-row, top-row, and bottom-row touch typing across 12 guided stages with finger hints.", url: "https://typinggameskids.com/dance-mat-typing/", requiresKeyboard: true, cropTop: 75, img: "https://www.dancemattypingguide.com/wp-content/uploads/2022/11/Level1-Stage1.png", theme: ["#7c2d12","#ea580c","����","DANCE MAT LEVELS 1���4"] },
  { id: "letterleaper", zone: "z_typing", sub: "homerow", lvl: ["junior","senior"], years: "F���Year 4", badge: "Direct Play", title: "Letter Leaper", desc: "Direct game canvas! Choose Home Row, Top Row, Bottom Row, or All 26 Letters to leap to the moon.", url: "https://www.roomrecess.com/games/LetterLeaper/play.html", requiresKeyboard: true, cropTop: 110, img: "https://www.roomrecess.com/Pictures/mobilePics/SSLetterLeaper.png", theme: ["#1e1b4b","#4f46e5","����","LEAP TO THE MOON"] },
  { id: "dinodash", zone: "z_typing", sub: "words", lvl: ["junior","senior"], years: "Year 2���5", badge: "Word Typing", title: "Dino Dash", desc: "Type 3- to 5-letter words accurately to help your dinosaur run faster and escape the volcano.", url: "https://typinggameskids.com/games/dino-dash/", requiresKeyboard: true, cropTop: 75, img: "https://typinggameskids.com/images/games/dino-dash.webp", theme: ["#365314","#65a30d","����","DINO WORD DASH"] },
  { id: "wordbubbles", zone: "z_typing", sub: "words", lvl: ["junior","senior"], years: "Year 1���4", badge: "Word Fluency", title: "Word Bubbles", desc: "Pop underwater ocean bubbles by typing the sight words inside before they float to the top.", url: "https://typinggameskids.com/games/word-bubbles/", requiresKeyboard: true, cropTop: 75, img: "", theme: ["#164e63","#06b6d4","����","OCEAN WORD BUBBLES"] },
  { id: "tombrush", zone: "z_typing", sub: "words", lvl: ["senior"], years: "Year 2���6", badge: "Direct Play", title: "Tomb Rush", desc: "Direct game canvas! Type words to help the explorer jump over traps and reach the treasure.", url: "https://www.roomrecess.com/games/TombRush/play.html", requiresKeyboard: true, cropTop: 110, img: "https://www.roomrecess.com/Pictures/mobilePics/SSTombRush.png", theme: ["#78350f","#d97706","����","TOMB RUSH TYPING"] },
  { id: "keyboardjump", zone: "z_typing", sub: "arcade", lvl: ["senior"], years: "Year 2���6", badge: "Typing Platformer", title: "Keyboard Jump", desc: "Jump from platform to platform by typing words accurately across Easy, Medium, and Hard levels.", url: "https://www.typing.com/student/game/keyboard-jump", requiresKeyboard: true, cropTop: 65, img: "https://www.typing.com/dist/student/extras/game_files/tommyq/hero.jpg", theme: ["#14532d","#22c55e","����","KEYBOARD JUMP"] },
  { id: "keyboardninja", zone: "z_typing", sub: "arcade", lvl: ["senior"], years: "Year 2���6", badge: "Key Slicing", title: "Keyboard Ninja", desc: "Slice flying fruit and avoid bombs by pressing the correct home-row or full-keyboard keys.", url: "https://www.typing.com/student/game/keyboard-ninja", requiresKeyboard: true, cropTop: 65, img: "https://www.typing.com/dist/student/extras/game_files/keyboard-ninja/hero.jpg", theme: ["#7f1d1d","#ef4444","����","KEYBOARD NINJA"] },
  { id: "ztype", zone: "z_typing", sub: "arcade", lvl: ["senior"], years: "Year 3���6", badge: "Space Typing", title: "ZType Space Invaders", desc: "Fast-paced browser game where words descend like space invaders and you type them to defend your ship.", url: "https://zty.pe/", requiresKeyboard: true, cropTop: 0, img: "https://www.typing.com/dist/student/extras/game_files/ztype/hero.jpg", theme: ["#090d16","#38bdf8","����","ZTYPE SPACE DEFENSE"] },

  // ZONE 3: COMPUTER HARDWARE & OPERATING SYSTEMS
  { id: "compparts", zone: "z_hw", sub: "periph", lvl: ["junior"], years: "F���Year 4", badge: "Drag & Label", title: "Computer Parts Diagram", desc: "Click Start and drag labels directly onto the monitor, mouse, keyboard, printer, and system unit.", url: "https://wordwall.net/resource/272232/computing/computer-parts", embedUrl: "https://wordwall.net/embed/resource/272232/computing/computer-parts", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#312e81","#818cf8","�������","LABEL COMPUTER PARTS"] },
  { id: "iosort", zone: "z_hw", sub: "periph", lvl: ["junior","senior"], years: "Year 1���6", badge: "Group Sort", title: "Input, Output & Storage Sort", desc: "Drag and drop computer peripherals into Input, Output, and Storage buckets.", url: "https://wordwall.net/resource/4731188/computing/input-output-and-storage-devices", embedUrl: "https://wordwall.net/embed/resource/4731188/computing/input-output-and-storage-devices", requiresKeyboard: false, cropTop: 0, img: "https://screens.cdn.wordwall.net/800/8b67e7c52879459092a997145cf5c6ad_41", theme: ["#0f766e","#2dd4bf","����","INPUT vs OUTPUT SORT"] },
  { id: "iowhack", zone: "z_hw", sub: "periph", lvl: ["junior","senior"], years: "Year 1���6", badge: "Arcade Hardware", title: "Input / Output Whack-a-Mole", desc: "Practice mouse clicking while whacking only the correct Input and Output computer peripherals.", url: "https://wordwall.net/resource/35871661/input-output", embedUrl: "https://wordwall.net/embed/resource/35871661/input-output", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#9a3412","#fb923c","����","HARDWARE WHACK-A-MOLE"] },
  { id: "periphmatch", zone: "z_hw", sub: "periph", lvl: ["junior","senior"], years: "Year 2���6", badge: "Memory Cards", title: "Peripheral Devices Match", desc: "Match 12 common computer peripheral devices in an interactive browser memory game.", url: "https://planeta42.com/it/peripheralmatch/", requiresKeyboard: false, cropTop: 90, img: "", theme: ["#4c1d95","#a855f7","����","12 PERIPHERALS MATCH"] },
  { id: "mastercomp", zone: "z_hw", sub: "periph", lvl: ["senior"], years: "Year 3���6", badge: "Hardware Quiz", title: "Master Computers Peripheral Quiz", desc: "Identify whether external computer parts are Input, Output, or Storage peripheral devices.", url: "https://planeta42.com/it/mastercomputers/", requiresKeyboard: false, cropTop: 90, img: "https://planeta42.com/it/mastercomputers/egsMasterComputers.jpg", theme: ["#1e3a8a","#60a5fa","�������","PERIPHERAL QUIZ"] },
  { id: "tinytapperiph", zone: "z_hw", sub: "periph", lvl: ["junior"], years: "F���Year 3", badge: "Audio Hardware", title: "Computers & Peripheral Devices", desc: "Audio-supported interactive game introducing external hardware parts to younger learners.", url: "https://www.tinytap.com/activities/g461s/play/computers-and-peripheral-devices", requiresKeyboard: false, cropTop: 70, img: "https://content.tinytap.it/F4D4B8F4-9D9D-4E9F-BEBD-B8CF5F3E1572/coverImage.png?ver=0", theme: ["#047857","#34d399","�������","TINYTAP HARDWARE"] },
  { id: "osbasics", zone: "z_hw", sub: "os", lvl: ["senior"], years: "Year 3���6", badge: "Computer OS", title: "Getting to Know Your OS", desc: "Interactive walkthrough covering operating systems, desktop navigation, File Explorer, and Finder.", url: "https://www.learnfree.org/episode/computer-basics/?id=16376", requiresKeyboard: false, cropTop: 65, img: "https://learnfree.org/LearnFree/landing/lf-hero-lifestyle.webp", theme: ["#1e3a8a","#3b82f6","����","WINDOWS & MAC OS"] },
  { id: "chromebook", zone: "z_hw", sub: "os", lvl: ["junior","senior"], years: "Year 2���6", badge: "ChromeOS", title: "Chromebook Basics", desc: "Learn the Chromebook interface, touchpad gestures, shelf navigation, and printing.", url: "https://www.learnfree.org/series/chromebook-basics", requiresKeyboard: false, cropTop: 65, img: "", theme: ["#1e293b","#0ea5e9","����","CHROMEBOOK GUIDE"] },
  { id: "drivefiles", zone: "z_hw", sub: "os", lvl: ["senior"], years: "Year 3���6", badge: "Cloud Files", title: "Managing Google Drive Files", desc: "Practice creating folders, renaming files, and organising documents in Google Drive.", url: "https://www.learnfree.org/episode/google-drive/?id=15457", requiresKeyboard: false, cropTop: 65, img: "", theme: ["#065f46","#10b981","����","FOLDERS & CLOUD FILES"] },

  // ZONE 4: CREATE, WRITE, ANIMATE & STORYTELLING
  { id: "toywordpad", zone: "z_create", sub: "word", lvl: ["junior"], years: "F���Year 4", badge: "Beginner Word Pad", title: "Toy Theater Word Processor Pad", desc: "Start typing immediately! Practice changing font size, text colour, scrolling, and window resizing.", url: "https://toytheater.com/type/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/type.gif", theme: ["#1d4ed8","#60a5fa","����","FIRST WORD PROCESSOR"] },
  { id: "alphatiles", zone: "z_create", sub: "word", lvl: ["junior"], years: "F���Year 3", badge: "Letter & Word Board", title: "Alphabet Tiles Whiteboard", desc: "Drag letter tiles onto the lined grid and practice capitalization, spacing, and spelling.", url: "https://toytheater.com/alphabet-tiles/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/alphabet_tiles_2.gif", theme: ["#0369a1","#38bdf8","����","ALPHABET TILES"] },
  { id: "magnetboard", zone: "z_create", sub: "word", lvl: ["junior"], years: "F���Year 2", badge: "Magnet Letters", title: "Magnetic Letters & Numbers", desc: "Interactive whiteboard with uppercase, lowercase, numbers, and colour/size selectors.", url: "https://toytheater.com/magnets/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/magnets.gif", theme: ["#b91c1c","#f87171","����","MAGNETIC LETTERS"] },
  { id: "brushninja", zone: "z_create", sub: "anim", lvl: ["junior","senior"], years: "Year 1���6", badge: "GIF Animation", title: "Brush Ninja GIF Animator", desc: "Draw frame-by-frame cartoons, add stickers and backgrounds, and export animated GIFs with no login.", url: "https://brush.ninja/create/", requiresKeyboard: false, cropTop: 55, img: "https://ninjasparks.com/cache/browsershots/81e4452918722994090761ec61756440.png", theme: ["#4c1d95","#8b5cf6","����","BRUSH NINJA ANIMATOR"] },
  { id: "animstation", zone: "z_create", sub: "anim", lvl: ["junior","senior"], years: "F���Year 5", badge: "Frame Animation", title: "Animation Station Studio", desc: "Draw, add frames, and create looping frame-by-frame animations in a simple no-login studio.", url: "https://toytheater.com/animation-station/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/animation_station.gif", theme: ["#6d28d9","#c084fc","����","FRAME ANIMATION"] },
  { id: "wickeditor", zone: "z_create", sub: "anim", lvl: ["senior"], years: "Year 3���6", badge: "Timeline Studio", title: "Wick Editor Animation & Story", desc: "Open-source browser studio for multi-layer animations, onion skinning, and interactive stories.", url: "https://www.wickeditor.com/editor/", requiresKeyboard: false, cropTop: 0, img: "https://www.wickeditor.com/editor/static/media/blue_night_short.b4121f27.svg", theme: ["#1e1b4b","#6366f1","�������","WICK EDITOR STUDIO"] },
  { id: "piskel", zone: "z_create", sub: "anim", lvl: ["junior","senior"], years: "Year 2���6", badge: "Pixel Sprites", title: "Piskel Sprite & Pixel Animator", desc: "Create animated pixel-art game characters and export GIFs or spritesheets right in the browser.", url: "https://www.piskelapp.com/p/create/sprite/", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#701a75","#e879f9","����","PISKEL SPRITE STUDIO"] },
  { id: "flipanim", zone: "z_create", sub: "anim", lvl: ["junior","senior"], years: "Year 1���6", badge: "Flipbook", title: "FlipAnim Flipbook Maker", desc: "Draw digital flipbook pages with onion-skin transparency and speed controls for instant animations.", url: "https://flipanim.com/", requiresKeyboard: false, cropTop: 60, img: "https://flipanim.com/gfx/logo_fb.png", theme: ["#9d174d","#f472b6","����","FLIPBOOK ANIMATOR"] },
  { id: "makebeliefs", zone: "z_create", sub: "anim", lvl: ["junior","senior"], years: "Year 1���6", badge: "Comic Storytelling", title: "MakeBeliefsComix Strip Creator", desc: "Build multi-panel comic strips with expressive characters, speech/thought bubbles, and backgrounds.", url: "https://makebeliefscomix.com/Comix/", requiresKeyboard: false, cropTop: 70, img: "https://makebeliefscomix.s3.amazonaws.com/wp-content/uploads/2019/11/give-words-left03.gif", theme: ["#b45309","#fbbf24","����","COMIC STRIP CREATOR"] },
  { id: "storyseq", zone: "z_create", sub: "anim", lvl: ["junior"], years: "F���Year 2", badge: "Story Order", title: "Story Sequence Detective", desc: "Drag and order illustrated story panels (first, next, last) to build narrative logic.", url: "https://toytheater.com/story-sequence/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/story_sequence.gif", theme: ["#065f46","#34d399","�������","STORY SEQUENCE 1-2-3"] },
  { id: "storybuilder", zone: "z_create", sub: "anim", lvl: ["junior","senior"], years: "Year 2���5", badge: "Story Typing", title: "Story Builder", desc: "Type full sentences with capital letters and punctuation to advance an interactive story.", url: "https://typinggameskids.com/games/story-builder/", requiresKeyboard: true, cropTop: 75, img: "", theme: ["#6d28d9","#a78bfa","����","STORY BUILDER"] },
  { id: "pinkstory", zone: "z_create", sub: "anim", lvl: ["junior"], years: "F���Year 2", badge: "Storybook Maker", title: "Pinkcredible Story Maker", desc: "Choose settings, characters, props, and actions to create an animated digital storybook.", url: "https://pbskids.org/pinkalicious/games/pinkcredible-story-maker", requiresKeyboard: false, cropTop: 0, img: "https://static.wikia.nocookie.net/pinkalicious/images/f/f4/Pinkcredible_Story_Maker.jpg/revision/latest/scale-to-width-down/250?cb=20200324152034", theme: ["#be185d","#f9a8d4","����","STORYBOOK CREATOR"] },
  { id: "scribblesink", zone: "z_create", sub: "anim", lvl: ["junior"], years: "F���Year 3", badge: "Draw & Tell", title: "Scribbles & Ink Story Adventure", desc: "Draw characters and props on screen that come alive inside an interactive animated story.", url: "https://pbskids.org/scribblesandink/draw", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#0f766e","#5eead4","�������","SCRIBBLES & INK STORY"] },
  { id: "textshape", zone: "z_create", sub: "word", lvl: ["junior","senior"], years: "Year 1���6", badge: "Word Clouds", title: "TextShape Word Cloud Maker", desc: "Type words into a heart, star, or animal shape right in your browser���no login or watermark.", url: "https://textshape.app/word-cloud-generator", requiresKeyboard: false, cropTop: 65, img: "", theme: ["#be185d","#f472b6","������","SHAPED WORD CLOUDS"] },
  { id: "edwordle", zone: "z_create", sub: "word", lvl: ["senior"], years: "Year 2���6", badge: "Typography Cloud", title: "EdWordle Interactive Cloud", desc: "Generate a word cloud from typed text and re-font, re-colour, resize, and move individual words.", url: "https://www.edwordle.net/", requiresKeyboard: false, cropTop: 0, img: "https://www.edwordle.net/img/T1.png", theme: ["#0f172a","#38bdf8","����","EDWORDLE TYPOGRAPHY"] },
  { id: "songmaker", zone: "z_create", sub: "arts", lvl: ["junior","senior"], years: "F���Year 6", badge: "STEAM Music", title: "Chrome Music Lab: Song Maker", desc: "Visual grid-based music studio where students draw melodies, beats, and soundwaves instantly.", url: "https://musiclab.chromeexperiments.com/Song-Maker/", requiresKeyboard: false, cropTop: 0, img: "https://musiclab.chromeexperiments.com/Song-Maker/client/images/song-maker.jpg", theme: ["#be123c","#fb7185","����","CHROME SONG MAKER"] },
  { id: "musiclab", zone: "z_create", sub: "arts", lvl: ["junior","senior"], years: "F���Year 6", badge: "STEAM Sound", title: "Chrome Music Lab (All 14 Labs)", desc: "Explore Sound Waves, Rhythm, Spectrogram, Kandinsky art-to-music, and Strings with zero login.", url: "https://musiclab.chromeexperiments.com/", requiresKeyboard: false, cropTop: 0, img: "https://musiclab.chromeexperiments.com/img/experiments/thumbnail_spectrogram.jpg", theme: ["#0f766e","#2dd4bf","����","14 SOUND EXPERIMENTS"] },
  { id: "autodraw", zone: "z_create", sub: "arts", lvl: ["junior","senior"], years: "F���Year 6", badge: "AI Drawing", title: "AutoDraw (Google AI Canvas)", desc: "Google's AI experiment that guesses what you are doodling and turns rough sketches into clean clip art.", url: "https://www.autodraw.com/", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#1e40af","#60a5fa","������","AI AUTODRAW STUDIO"] },
  { id: "quickdraw", zone: "z_create", sub: "arts", lvl: ["junior","senior"], years: "Year 1���6", badge: "AI Game", title: "Quick, Draw! (Google AI)", desc: "20-second drawing challenge where a neural network speaks out loud trying to guess your sketch!", url: "https://quickdraw.withgoogle.com/", requiresKeyboard: false, cropTop: 0, img: "https://quickdraw.withgoogle.com/static/shareimg.png", theme: ["#b45309","#fbbf24","������","20s AI QUICK DRAW"] },
  { id: "canvawheel", zone: "z_create", sub: "canva", lvl: ["senior"], years: "Year 3���6", badge: "Canva Tool", title: "Canva Interactive Color Wheel", desc: "Experiment with complementary, analogous, and triadic colour schemes in real time with no login.", url: "https://www.canva.com/colors/color-wheel/", requiresKeyboard: false, cropTop: 70, img: "https://content-management-files.canva.com/4ecb025c-daf0-478d-ac98-fdb5f583af91/clientuibusinesswikicolorscolor_wheel_page_contentimagescomplementary-colors.png", theme: ["#7e22ce","#c084fc","����","CANVA COLOR WHEEL"] },

  // ZONE 5: CODING, ROBOTICS & AI LOGIC
  { id: "scratcheditor", zone: "z_code", sub: "blocks", lvl: ["junior","senior"], years: "Year 2���6", badge: "Visual Coding", title: "Scratch 3.0 Live Editor", desc: "Jump straight into the Scratch 3.0 block-coding workspace in-page (ad-free TurboWarp Scratch embed).", url: "https://scratch.mit.edu/projects/editor/?tutorial=getStarted", embedUrl: "https://turbowarp.org/editor?fps=30", requiresKeyboard: false, cropTop: 0, img: "https://scratch.mit.edu/images/scratch-og.png", theme: ["#d97706","#fbbf24","����","SCRATCH 3.0 EDITOR"] },
  { id: "blocklymaze", zone: "z_code", sub: "blocks", lvl: ["junior","senior"], years: "F���Year 6", badge: "Direct Block Maze", title: "Blockly Games: Maze & Puzzle", desc: "Direct launch! Snap move, turn, and repeat blocks together to guide the astronaut to the target.", url: "https://blockly.games/maze", requiresKeyboard: false, cropTop: 0, img: "https://www.thecodetale.com/assets/cards/block_coding.jpg", theme: ["#15803d","#4ade80","����","BLOCKLY MAZE & PUZZLE"] },
  { id: "makecode", zone: "z_code", sub: "robotics", lvl: ["senior"], years: "Year 3���6", badge: "Hardware Simulator", title: "MakeCode for micro:bit", desc: "Code in blocks or Python and test your program immediately on a virtual micro:bit simulator.", url: "https://makecode.microbit.org/", requiresKeyboard: false, canEmbed: false, cropTop: 0, img: "https://makecode.microbit.org/static/icons/apple-touch-icon.png", theme: ["#0f172a","#38bdf8","����","MICRO:BIT SIMULATOR"] },
  { id: "danceparty", zone: "z_code", sub: "blocks", lvl: ["junior","senior"], years: "Year 2���6", badge: "Code.org", title: "Code a Dance Party: AI Edition", desc: "Choreograph animated dancers and generate custom stage backgrounds using code blocks.", url: "https://code.org/en-US/hour-of-code/dance", requiresKeyboard: false, cropTop: 65, img: "https://contentful-images.code.org/90t6bu6vlf76/5oLQJXFhWjbAbxDym90e3W/e91d4b22f0c6c72302612098710c8c82/dance-party-activity-ai-edition-cropped.png", theme: ["#7e22ce","#f472b6","����","CODE A DANCE PARTY"] },
  { id: "minecraftcode", zone: "z_code", sub: "blocks", lvl: ["junior","senior"], years: "Year 2���6", badge: "Code.org", title: "Minecraft Hour of Code", desc: "Learn loops, events, and AI concepts in browser-based Minecraft coding adventures.", url: "https://code.org/en-US/minecraft", requiresKeyboard: false, cropTop: 65, img: "https://contentful-images.code.org/90t6bu6vlf76/6tfN4UDKAVfjKwlVU3KaAG/a033273aba490ae2eb03d4c887687bac/MCEDU_Reed_Smart_AI_Detective_Minecraft_Education_Web_Lesson_Page_480x270__1_.png", theme: ["#14532d","#22c55e","������","MINECRAFT CODING"] },
  { id: "rodocodo", zone: "z_code", sub: "blocks", lvl: ["junior","senior"], years: "F���Year 6", badge: "Coding Game", title: "Rodocodo: Code Hour", desc: "Guide a cat through puzzle levels while learning sequencing, debugging, loops, and functions.", url: "https://www.rodocodo.com/free-coding-game-for-kids/", requiresKeyboard: false, cropTop: 75, img: "https://www.rodocodo.com/wp-content/uploads/2021/12/hero-screenshot-1.png", theme: ["#0369a1","#38bdf8","����","RODOCODO CODE HOUR"] },
  { id: "spacemaze", zone: "z_code", sub: "blocks", lvl: ["junior"], years: "F���Year 2", badge: "Arrow-Key Maze", title: "Spaceship Maze", desc: "Use laptop arrow keys or clicks to navigate 10 levels of space mazes back to Earth.", url: "https://toytheater.com/maze/", requiresKeyboard: true, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/maze.gif", theme: ["#1e1b4b","#6366f1","����","ARROW-KEY SPACE MAZE"] },
  { id: "codebreaker", zone: "z_code", sub: "ai", lvl: ["junior","senior"], years: "Year 1���6", badge: "Logic Deduction", title: "Code Breaker Logic Game", desc: "Deductive Mastermind-style colour-code logic and algorithmic testing game.", url: "https://toytheater.com/code-breaker/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/code-breaker.gif", theme: ["#065f46","#10b981","����","CODE BREAKER LOGIC"] },
  { id: "teachable", zone: "z_code", sub: "ai", lvl: ["senior"], years: "Year 3���6", badge: "Train AI", title: "Teachable Machine (Google AI)", desc: "Train your own simple AI model in the browser using a webcam or microphone with no login.", url: "https://teachablemachine.withgoogle.com/train", requiresKeyboard: false, cropTop: 0, img: "https://teachablemachine.withgoogle.com/assets/img/Hero_image_16x9.jpg", theme: ["#1d4ed8","#60a5fa","����","TRAIN AI MODELS"] },
  { id: "explorables", zone: "z_code", sub: "ai", lvl: ["senior"], years: "Year 5���6", badge: "Systems Logic", title: "Explorabl.es", desc: "Interactive 'explorable explanations' where students test simulations to see how complex systems work.", url: "https://explorabl.es/", requiresKeyboard: false, cropTop: 0, img: "https://explorabl.es/-thumbs/4d.png", theme: ["#334155","#94a3b8","������","EXPLORABLE SYSTEMS"] },

  // ZONE 6: CYBER SAFETY, DIGITAL LITERACY & PRIVACY
  { id: "interland", zone: "z_safe", sub: "safetygames", lvl: ["junior","senior"], years: "Year 2���6", badge: "3D Safety Game", title: "Google Interland (Australia)", desc: "Explore four 3D lands to defeat hackers, spot phishers, build strong passwords, and share with care.", url: "https://beinternetawesome.withgoogle.com/en_au/interland", canEmbed: true, requiresKeyboard: false, cropTop: 0, img: "https://storage.googleapis.com/gweb-interland.appspot.com/en-us/interland/games/mindful-mountain/cards-frame/card_20.svg", theme: ["#1d4ed8","#38bdf8","�������","GOOGLE INTERLAND 3D"] },
  { id: "roboraven", zone: "z_safe", sub: "safetygames", lvl: ["junior","senior"], years: "Year 1���6", badge: "eSafety AU", title: "Robo Raven & the Ancient Relics", desc: "Official Australian eSafety Commissioner game teaching privacy, scam detection, and online respect.", url: "https://www.esafety.gov.au/educators/classroom-resources/mighty-heroes/robo-raven-and-the-ancient-relics-game", requiresKeyboard: false, cropTop: 80, img: "https://www.esafety.gov.au/sites/default/files/2026-10/Mighty%20heroes.png", theme: ["#0f766e","#2dd4bf","����","ROBO RAVEN eSAFETY"] },
  { id: "askforhelp", zone: "z_safe", sub: "safetygames", lvl: ["junior"], years: "F���Year 3", badge: "eSafety AU", title: "Mighty Heroes: Ask for Help", desc: "Lower-primary eSafety module on recognising unsafe online warning signs and asking a trusted adult.", url: "https://www.esafety.gov.au/educators/classroom-resources/mighty-heroes/ask-for-help-a-mighty-heroes-resource", requiresKeyboard: false, cropTop: 80, img: "https://www.esafety.gov.au/sites/default/files/2026-10/Ask%20for%20help%20image.png", theme: ["#be123c","#fb7185","����","ASK FOR HELP eSAFETY"] },
  { id: "underlock", zone: "z_safe", sub: "privacy", lvl: ["junior"], years: "F���Year 3", badge: "Privacy", title: "Mighty Heroes: Under Lock & Key", desc: "eSafety Commissioner activity teaching students how to protect personal information and passwords.", url: "https://www.esafety.gov.au/educators/classroom-resources/mighty-heroes/under-lock-and-key-a-mighty-heroes-resource", requiresKeyboard: false, cropTop: 80, img: "https://www.esafety.gov.au/sites/default/files/2026-10/Under%20lock%20and%20key%20image.png", theme: ["#b45309","#fbbf24","����","UNDER LOCK & KEY"] },
  { id: "novacyber", zone: "z_safe", sub: "privacy", lvl: ["senior"], years: "Year 5���6", badge: "Cyber Defense", title: "PBS NOVA Cybersecurity Lab", desc: "Defend a network from cyber attacks by testing passwords, spotting scams, and writing code.", url: "https://www.pbs.org/wgbh/nova/labs/lab/cyber/", requiresKeyboard: false, cropTop: 60, img: "https://orrery-media.s3.amazonaws.com/attr/2019-03/Scistarter_CSL_logo.png", theme: ["#0f172a","#22c55e","�������","NOVA CYBER LAB"] },
  { id: "investtruth", zone: "z_safe", sub: "medialit", lvl: ["junior","senior"], years: "Year 1���5", badge: "eSafety AU", title: "Mighty Heroes: Investigating Truth", desc: "Critical-thinking module helping primary students question fake news, pop-ups, and suspicious links.", url: "https://www.esafety.gov.au/educators/classroom-resources/mighty-heroes/investigating-the-truth-a-mighty-heroes-resource", requiresKeyboard: false, cropTop: 80, img: "https://www.esafety.gov.au/sites/default/files/2026-10/Investigating%20the%20truth%20image.png", theme: ["#4338ca","#818cf8","����","INVESTIGATING THE TRUTH"] },
  { id: "phishingquiz", zone: "z_safe", sub: "medialit", lvl: ["senior"], years: "Year 5���6", badge: "Scam Spotting", title: "Google Jigsaw Phishing Quiz", desc: "Inspect realistic emails and URLs to see if you can spot subtle phishing scams.", url: "https://phishingquiz.withgoogle.com/", requiresKeyboard: false, cropTop: 0, img: "https://phishingquiz.withgoogle.com/static/intro-hero.png", theme: ["#1e3a8a","#60a5fa","����","GOOGLE PHISHING QUIZ"] },
  { id: "badnews", zone: "z_safe", sub: "medialit", lvl: ["senior"], years: "Year 5���6", badge: "Media Literacy", title: "Bad News: Fake News Game", desc: "Browser simulation that inoculates students against clickbait and online misinformation.", url: "https://www.getbadnews.com/en", requiresKeyboard: false, cropTop: 0, img: "https://www.getbadnews.com/wp-content/uploads/2021/09/LFq72phE.png", theme: ["#7f1d1d","#f87171","����","BAD NEWS LITERACY"] },
  { id: "spottroll", zone: "z_safe", sub: "medialit", lvl: ["senior"], years: "Year 5���6", badge: "Digital Deception", title: "Spot the Troll Quiz", desc: "Examine social media profiles to identify signs of bots, fake accounts, and digital deception.", url: "https://spotthetroll.org/", requiresKeyboard: false, cropTop: 0, img: "https://spotthetroll.org/images/icon-logo.svg", theme: ["#0f766e","#2dd4bf","����","SPOT THE TROLL QUIZ"] },

  // ZONE 7: STEM & STEAM LABS
  { id: "phet", zone: "z_steam", sub: "science", lvl: ["junior","senior"], years: "F���Year 6", badge: "Science & Math Sims", title: "PhET: Forces & Motion Lab", desc: "Interactive physics and science lab manipulating forces, friction, and motion in real time.", url: "https://phet.colorado.edu/en/simulations/filter?levels=elementary-school&type=html", embedUrl: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_en.html", requiresKeyboard: false, cropTop: 0, img: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics-900.png", theme: ["#1e3a8a","#38bdf8","����","PhET INTERACTIVE LABS"] },
  { id: "sandspiel", zone: "z_steam", sub: "science", lvl: ["junior","senior"], years: "Year 2���6", badge: "Physics Sandbox", title: "Sandspiel Elemental Physics", desc: "Falling-sand physics simulator where students drop and mix water, fire, seeds, sand, and wind.", url: "https://sandspiel.club/", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#9a3412","#f59e0b","���","SAND ��� WATER ��� FIRE LAB"] },
  { id: "animagraffs", zone: "z_steam", sub: "science", lvl: ["senior"], years: "Year 3���6", badge: "3D Engineering", title: "Animagraffs 3D Cutaways", desc: "High-quality 3D animated infographics showing the internal workings of machines, vehicles, and structures.", url: "https://animagraffs.com/", requiresKeyboard: false, cropTop: 65, img: "https://animagraffs.com/wp-content/uploads/nascar-preview.png", theme: ["#1e293b","#ef4444","�������","INSIDE 3D MACHINES"] },
  { id: "minutelabs", zone: "z_steam", sub: "science", lvl: ["senior"], years: "Year 3���6", badge: "Physics Mini-Labs", title: "MinuteLabs.io", desc: "Bite-sized browser physics and science mini-labs designed for quick visual experimentation.", url: "https://minutelabs.io/", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#312e81","#818cf8","������","MINUTELABS PHYSICS"] },
  { id: "javalab", zone: "z_steam", sub: "science", lvl: ["senior"], years: "Year 4���6", badge: "Science Sims", title: "JavaLab Science Simulations", desc: "Web-based science and math simulations covering electricity, magnetism, earth science, and biology.", url: "https://javalab.org/en/", requiresKeyboard: false, cropTop: 75, img: "", theme: ["#065f46","#34d399","����","JAVALAB SIMULATIONS"] },
  { id: "scaleuniverse", zone: "z_steam", sub: "science", lvl: ["senior"], years: "Year 3���6", badge: "Space & Scale", title: "Scale of the Universe 2", desc: "Interactive zoom slider from quantum particles up through insects, humans, planets, and galaxies.", url: "https://htwins.net/scale2/", requiresKeyboard: false, cropTop: 0, img: "https://htwins.net/scale2/img/object.png", theme: ["#090d16","#a855f7","����","SCALE OF THE UNIVERSE"] },
  { id: "polypad", zone: "z_steam", sub: "math", lvl: ["junior","senior"], years: "F���Year 6", badge: "Math Manipulatives", title: "Mathigon Polypad Canvas", desc: "Open interactive canvas featuring fraction bars, tangrams, polygons, number tiles, and 3D polyhedra.", url: "https://mathigon.org/polypad", requiresKeyboard: false, cropTop: 55, img: "https://polypad.amplify.com/svg/angle.svg", theme: ["#1d4ed8","#38bdf8","����","MATHIGON POLYPAD"] },
  { id: "sugarsugar", zone: "z_steam", sub: "math", lvl: ["junior","senior"], years: "Year 1���6", badge: "Physics Logic", title: "Coolmath: Sugar, Sugar", desc: "Draw ramps and physics pathways on the screen to guide falling sugar grains into matching cups.", url: "https://www.coolmathgames.com/0-sugar-sugar", requiresKeyboard: false, cropTop: 95, img: "https://www.coolmathgames.com/sites/default/files/styles/mobile_game_image/public/Sugar%20Sugar%20OG%20Image.png.webp?itok=u_Rd9aB-", theme: ["#be185d","#f472b6","���","SUGAR PHYSICS LOGIC"] },
  { id: "mathsisfun", zone: "z_steam", sub: "math", lvl: ["junior","senior"], years: "F���Year 6", badge: "Math & Puzzles", title: "Math Is Fun Interactive", desc: "Clear math tutorials with built-in logic puzzles, interactive geometry diagrams, and games.", url: "https://www.mathsisfun.com/", requiresKeyboard: false, cropTop: 80, img: "", theme: ["#0369a1","#38bdf8","����","MATH IS FUN PUZZLES"] },
  { id: "mazerotate", zone: "z_steam", sub: "math", lvl: ["junior","senior"], years: "Year 1���6", badge: "Spatial Gravity", title: "Maze Rotate Gravity Puzzle", desc: "Rotate the entire maze board to use gravity and guide the ball through winding pathways.", url: "https://toytheater.com/maze-rotate/", requiresKeyboard: false, cropTop: 95, img: "https://toytheater.com/wp-content/uploads/maze_rotate.gif", theme: ["#4338ca","#818cf8","����","GRAVITY MAZE ROTATE"] },
  { id: "deepsea", zone: "z_steam", sub: "earth", lvl: ["junior","senior"], years: "Year 2���6", badge: "Ocean Scale", title: "Neal.fun: The Deep Sea", desc: "Scroll down from the ocean surface to the Mariana Trench to discover creatures at every depth.", url: "https://neal.fun/deep-sea/", requiresKeyboard: false, cropTop: 0, img: "https://neal.fun/share-cards/deep-sea.png", theme: ["#082f49","#0284c7","����","THE DEEP SEA SCROLL"] },
  { id: "radiogarden", zone: "z_steam", sub: "earth", lvl: ["senior"], years: "Year 4���6", badge: "3D World Globe", title: "Radio Garden Live Globe", desc: "Spin a 3D Earth covered in green dots and click any town to hear its live local radio broadcast.", url: "https://radio.garden/", requiresKeyboard: false, cropTop: 0, img: "https://radio.garden/public/icons/rg-twitter-1.jpg", theme: ["#064e3b","#10b981","����","LIVE WORLD RADIO GLOBE"] },
  { id: "ecoregions", zone: "z_steam", sub: "earth", lvl: ["senior"], years: "Year 4���6", badge: "3D Biomes", title: "Ecoregions 3D Biomes Globe", desc: "Interactive 3D globe visualising all of Earth's biomes, climate zones, and ecological regions.", url: "https://ecoregions.appspot.com/", requiresKeyboard: false, cropTop: 0, img: "", theme: ["#14532d","#4ade80","����","3D BIOMES & HABITATS"] },
  { id: "ekvis", zone: "z_steam", sub: "earth", lvl: ["junior","senior"], years: "F���Year 6", badge: "Geography Game", title: "Ekvis World Map Games", desc: "Gamified interactive geography platform for learning 220+ countries, flags, and continents.", url: "https://ekvis.com/", requiresKeyboard: false, cropTop: 60, img: "https://ekvis.com/og-images/g-es-02.png", theme: ["#1e3a8a","#60a5fa","�������","WORLD MAP & FLAGS"] },
  { id: "arcgis", zone: "z_steam", sub: "earth", lvl: ["senior"], years: "Year 5���6", badge: "Earth Data", title: "ArcGIS Living Atlas", desc: "Interactive global environmental maps covering weather patterns, oceans, and land cover change.", url: "https://livingatlas.arcgis.com/landcoverexplorer/", requiresKeyboard: false, cropTop: 0, img: "https://livingatlas.arcgis.com/media/landing-page/screenshots/flood_monitoring.jpg", theme: ["#0f172a","#38bdf8","�������","LIVING ATLAS MAPS"] },

  // ZONE 8: VIC DET / FUSE / ARC HUB
  { id: "arclrn", zone: "z_det", sub: "all", lvl: ["junior","senior"], years: "F���Year 6", badge: "Vic DET / FUSE", title: "Arc Learning (FUSE Hub)", desc: "Official Victorian Department of Education Digital Technologies lesson plans and FUSE resources.", url: "https://arc.educationapps.vic.gov.au/learning?fuse=1", requiresKeyboard: false, cropTop: 70, img: "", theme: ["#1e3a8a","#3b82f6","�������","VIC DET ��� ARC & FUSE"] },
  { id: "arcpriv", zone: "z_det", sub: "all", lvl: ["junior","senior"], years: "Year 1���4", badge: "Vic DET Privacy", title: "Protecting Personal Info (Arc)", desc: "Victorian DET lesson teaching how usernames and case-sensitive passwords protect private data.", url: "https://arc.educationapps.vic.gov.au/learning/sites/digital-technologies-lesson-plans/11966/Protecting-your-personal-information", requiresKeyboard: false, cropTop: 70, img: "", theme: ["#0f766e","#2dd4bf","����","USERNAMES & PASSWORDS"] },
  { id: "bullystop", zone: "z_det", sub: "all", lvl: ["senior"], years: "Year 3���6", badge: "Vic Gov", title: "Bully Stoppers Student Hub", desc: "Victorian Government student portal for preventing cyberbullying and staying safe online.", url: "https://www.vic.gov.au/students-bully-stoppers", requiresKeyboard: false, cropTop: 70, img: "https://www.vic.gov.au/sites/default/files/2022-03/Bully%20Stoppers_5.jpg?width=2048", theme: ["#be123c","#fb7185","����","BULLY STOPPERS VIC"] },
  { id: "dthub", zone: "z_det", sub: "all", lvl: ["junior","senior"], years: "F���Year 6", badge: "Australian Hub", title: "DT Hub: Privacy & Peripherals", desc: "Australian Government curriculum hub covering digital systems, peripherals, and cyber security.", url: "https://www.digitaltechnologieshub.edu.au/teach-and-assess/classroom-resources/topics/privacy-and-security/", requiresKeyboard: false, cropTop: 70, img: "", theme: ["#0369a1","#38bdf8","��������","DIGITAL TECH HUB AU"] }
];


// ==========================================
// ������ GOOGLE APPS SCRIPT CLOUD SYNC URL
// Paste your deployed Apps Script Web App URL below (https://script.google.com/macros/s/.../exec)
// ==========================================
const CLOUD_SYNC_URL = 'https://script.google.com/macros/s/AKfycbyafWgzbGllnOp3nLjo7JXSrdvZI1IesaxtA9bkbyUhUKPR7R88009xUryFjG1jYb8XXw/exec';

// ==========================================
// ���� INFOCUS LESSON MODE (Cloud + URL + Local)
// ==========================================
const SHARED_INFOCUS_KEY = 'dt_steam_infocus_v1';
let inFocusConfig = { title: "Today's Lesson Focus", lock: false, items: [] };
let draftInFocus = { title: "Today's Lesson Focus", lock: false, items: [] };

try {
  const savedIF = localStorage.getItem('dt_steam_infocus_v1');
  if (savedIF) inFocusConfig = JSON.parse(savedIF);
} catch (e) {}

// Check if URL has ?infocus=... parameter
function loadInFocusFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('infocus');
    if (raw) {
      const parsed = JSON.parse(decodeURIComponent(escape(atob(raw))));
      if (parsed && Array.isArray(parsed.items)) {
        inFocusConfig = parsed;
        localStorage.setItem('dt_steam_infocus_v1', JSON.stringify(inFocusConfig));
      }
    }
  } catch (e) {}
}
loadInFocusFromUrl();

function setInFocusSyncStatus(text, isOk) {
  const b = document.getElementById('infocusSyncBadge');
  const m = document.getElementById('ifModalSyncStatus');
  if (b) {
    b.textContent = text;
    b.style.color = isOk ? '#047857' : '#b45309';
    b.style.background = isOk ? '#d1fae5' : '#fef3c7';
  }
  if (m) {
    m.textContent = text;
    m.style.color = isOk ? '#047857' : '#b45309';
  }
}

async function syncCloudInFocus() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('infocus')) {
    setInFocusSyncStatus('���� Loaded from Lesson Link', true);
    return;
  }
  if (!CLOUD_SYNC_URL) {
    setInFocusSyncStatus('������ Local only ��� add Apps Script URL to live-sync', false);
    return;
  }
  try {
    const res = await fetch(`${CLOUD_SYNC_URL}?key=${SHARED_INFOCUS_KEY}&t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const cloudIF = await res.json();
      if (cloudIF && Array.isArray(cloudIF.items)) {
        if (JSON.stringify(cloudIF) !== JSON.stringify(inFocusConfig)) {
          inFocusConfig = cloudIF;
          localStorage.setItem('dt_steam_infocus_v1', JSON.stringify(inFocusConfig));
          renderInFocusBanner();
          renderCards();
        }
        setInFocusSyncStatus('������ Live-Synced', true);
      }
    } else {
      setInFocusSyncStatus('������ Sync failed ��� check Apps Script access', false);
    }
  } catch (e) {
    setInFocusSyncStatus('������ Network blocked ��� use Copy Lesson Link', false);
  }
}
syncCloudInFocus();
setInterval(syncCloudInFocus, 10000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) syncCloudInFocus();
});

function findResourceById(id) {
  const hubItem = resources.find(r => r.id === id);
  if (hubItem) return hubItem;
  if (inFocusConfig && Array.isArray(inFocusConfig.items)) {
    const customItem = inFocusConfig.items.find(x => x.id === id);
    if (customItem) return customItem;
  }
  return null;
}

function openInFocusModal() {
  draftInFocus = JSON.parse(JSON.stringify(inFocusConfig || { title: "Today's Lesson Focus", lock: false, items: [] }));
  document.getElementById('ifLessonTitleInput').value = draftInFocus.title || "Today's Lesson Focus";
  document.getElementById('ifLockCheckbox').checked = !!draftInFocus.lock;
  document.getElementById('ifPickerSearch').value = '';
  renderInFocusPicker();
  renderInFocusActiveList();
  document.getElementById('infocusModal').classList.add('open');
}

function closeInFocusModal() {
  document.getElementById('infocusModal').classList.remove('open');
}

function addCustomInFocusLink() {
  const titleEl = document.getElementById('ifCustomTitle');
  const urlEl = document.getElementById('ifCustomUrl');
  const descEl = document.getElementById('ifCustomDesc');
  const modeEl = document.getElementById('ifCustomMode');

  let title = titleEl.value.trim();
  let url = urlEl.value.trim();
  if (!url) { alert('Please enter a website URL.'); return; }
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  if (!title) {
    try { title = new URL(url).hostname.replace('www.', ''); } catch (e) { title = 'Lesson Link'; }
  }

  const mode = modeEl.value;
  const newItem = {
    id: 'custom_' + Date.now(),
    zone: 'z_det',
    badge: 'Lesson Link',
    years: 'Lesson',
    title: title,
    desc: descEl.value.trim() || 'Teacher-selected website for this lesson.',
    url: url,
    requiresKeyboard: false,
    canEmbed: mode === 'embed' ? true : (mode === 'window' ? false : undefined),
    cropTop: 0,
    img: '',
    theme: ['#d97706', '#f59e0b', '����', 'LESSON INFOCUS']
  };
  draftInFocus.items.push(newItem);
  titleEl.value = '';
  urlEl.value = '';
  descEl.value = '';
  renderInFocusActiveList();
}

function toggleHubItemInDraft(id) {
  const idx = draftInFocus.items.findIndex(x => x.id === id);
  if (idx >= 0) {
    draftInFocus.items.splice(idx, 1);
  } else {
    const found = resources.find(r => r.id === id);
    if (found) draftInFocus.items.push(found);
  }
  renderInFocusPicker();
  renderInFocusActiveList();
}

function removeDraftItem(idx) {
  draftInFocus.items.splice(idx, 1);
  renderInFocusPicker();
  renderInFocusActiveList();
}

function renderInFocusPicker() {
  const q = document.getElementById('ifPickerSearch').value.toLowerCase().trim();
  const list = document.getElementById('ifPickerList');
  const selectedIds = new Set(draftInFocus.items.map(x => x.id));
  const matches = resources.filter(r => !q || r.title.toLowerCase().includes(q) || r.badge.toLowerCase().includes(q));
  list.innerHTML = matches.map(r => `
    <label class="if-pick-item">
      <input type="checkbox" ${selectedIds.has(r.id) ? 'checked' : ''} onchange="toggleHubItemInDraft('${r.id}')">
      <span>${r.title}</span>
    </label>
  `).join('');
}

function renderInFocusActiveList() {
  document.getElementById('ifSelectedCount').textContent = draftInFocus.items.length;
  const box = document.getElementById('ifActiveList');
  if (!draftInFocus.items.length) {
    box.innerHTML = '<div style="font-size:12px; color:#64748b;">No sites selected yet. Add a custom URL above or tick games from the hub.</div>';
    return;
  }
  box.innerHTML = draftInFocus.items.map((item, idx) => `
    <div class="if-chip">
      <span>���� ${item.title} <span style="color:#64748b; font-weight:500;">(${item.url})</span></span>
      <button class="if-btn if-btn-ghost" style="padding:3px 8px; font-size:11px;" onclick="removeDraftItem(${idx})">Remove</button>
    </div>
  `).join('');
}

async function persistInFocus() {
  try { localStorage.setItem('dt_steam_infocus_v1', JSON.stringify(inFocusConfig)); } catch (e) {}
  if (!CLOUD_SYNC_URL) {
    setInFocusSyncStatus('������ Saved locally ��� add Apps Script URL to live-sync', false);
    return;
  }
  setInFocusSyncStatus('���� Syncing to published site...', true);
  try {
    const res = await fetch(`${CLOUD_SYNC_URL}?key=${SHARED_INFOCUS_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(inFocusConfig)
    });
    if (res.ok) {
      setInFocusSyncStatus('������ Live-Synced to Published Site', true);
    } else {
      setInFocusSyncStatus('������ Sync failed ��� set Apps Script access to Anyone', false);
    }
  } catch (e) {
    setInFocusSyncStatus('������ Network blocked ��� use Copy Lesson Link', false);
  }
}

function saveInFocusConfig() {
  draftInFocus.title = document.getElementById('ifLessonTitleInput').value.trim() || "Today's Lesson Focus";
  draftInFocus.lock = document.getElementById('ifLockCheckbox').checked;
  inFocusConfig = JSON.parse(JSON.stringify(draftInFocus));
  persistInFocus();
  closeInFocusModal();
  renderInFocusBanner();
  renderCards();
}

function clearInFocus() {
  inFocusConfig = { title: "Today's Lesson Focus", lock: false, items: [] };
  persistInFocus();
  renderInFocusBanner();
  renderCards();
}

function toggleFocusLock(state) {
  inFocusConfig.lock = state;
  persistInFocus();
  renderInFocusBanner();
  renderCards();
}

function copyInFocusShareUrl() {
  draftInFocus.title = document.getElementById('ifLessonTitleInput').value.trim() || "Today's Lesson Focus";
  draftInFocus.lock = document.getElementById('ifLockCheckbox').checked;
  try {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(draftInFocus))));
    const base = window.location.href.split('?')[0];
    const shareUrl = `${base}?infocus=${encoded}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Direct Lesson Link copied! Paste it into Google Classroom, Compass, or your Google Site.');
    }).catch(() => {
      prompt('Copy this direct Lesson Link:', shareUrl);
    });
  } catch (e) {}
}

function renderInFocusBanner() {
  const banner = document.getElementById('infocusBanner');
  const grid = document.getElementById('infocusGrid');
  const btn = document.getElementById('infocusBtn');
  const unlockBtn = document.getElementById('unlockFocusBtn');
  const mainGrid = document.getElementById('resource-grid');

  const items = (inFocusConfig && Array.isArray(inFocusConfig.items)) ? inFocusConfig.items : [];
  if (!items.length) {
    banner.classList.remove('visible');
    btn.classList.remove('active');
    btn.textContent = '���� InFocus';
    mainGrid.style.display = 'grid';
    return;
  }

  banner.classList.add('visible');
  btn.classList.add('active');
  btn.textContent = `���� InFocus (${items.length})`;
  document.getElementById('infocusLessonTitle').textContent = inFocusConfig.title || "Today's Lesson Focus";
  unlockBtn.style.display = inFocusConfig.lock ? 'inline-block' : 'none';
  mainGrid.style.display = inFocusConfig.lock ? 'none' : 'grid';

  grid.innerHTML = '';
  items.forEach(item => {
    grid.appendChild(buildCardElement(item, true));
  });
}

let activeZone = 'all';
let activeSub = 'all';
let activeLevel = 'all';
let sortTop = false;
let favOnly = false;
let isTouchOnlyMode = false;
let recentVoteId = null;
let currentGame = null;
let currentCropPx = 0;
let isCropped = true;

// Hybrid cross-device vote storage: localStorage + window.name + public cloud KV sync
const SHARED_KV_KEY = 'dt_steam_hub_ratings_v1';
let voteBank = {};
let userFavs = {};
let disabledEmbedIds = {};

// 1. Initialise local copies
try {
  voteBank = JSON.parse(localStorage.getItem('dt_steam_votes_v3') || '{}');
  userFavs = JSON.parse(localStorage.getItem('dt_steam_favs_v3') || '{}');
  disabledEmbedIds = JSON.parse(localStorage.getItem('dt_steam_no_iframe') || '{}');
} catch (e) {}

// 2. Fetch shared cross-device ratings from public cloud store (kvdb.io / free CORS KV)
async function syncCloudRatings() {
  try {
    if (!CLOUD_SYNC_URL) return;
    const res = await fetch(`${CLOUD_SYNC_URL}?key=${SHARED_KV_KEY}&t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const cloudData = await res.json();
      if (cloudData && typeof cloudData === 'object') {
        // Merge cloud data with local data (taking highest accumulated counts)
        Object.keys(cloudData).forEach(k => {
          if (!voteBank[k] || cloudData[k].count > voteBank[k].count) {
            voteBank[k] = cloudData[k];
          }
        });
        localStorage.setItem('dt_steam_votes_v3', JSON.stringify(voteBank));
        renderCards();
      }
    }
  } catch (err) {
    // Falls back gracefully to local storage
  }
}
syncCloudRatings();

// 3. Auto-detect touch-only devices (iPad, iPhone, Android tablets/phones) on load
function detectDevice() {
  const isTouchDevice = ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  const isMobileUA = /iPad|iPhone|iPod|Android/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isTouchDevice && isMobileUA) {
    isTouchOnlyMode = true;
    updateDeviceBtn();
  }
}
detectDevice();

function updateDeviceBtn() {
  const btn = document.getElementById('deviceBtn');
  if (isTouchOnlyMode) {
    btn.classList.add('active');
    btn.textContent = '���� iPad / Touch Only';
  } else {
    btn.classList.remove('active');
    btn.textContent = '���� All / Laptop';
  }
}

function toggleDeviceFilter() {
  isTouchOnlyMode = !isTouchOnlyMode;
  updateDeviceBtn();
  renderCards();
}

// Automatically detect whether a resource supports in-page iframe embedding
function isEmbedSupported(item) {
  if (disabledEmbedIds[item.id]) return false;
  if (item.canEmbed === false) return false;
  if (item.canEmbed === true) return true;
  if (item.embedUrl) return true;
  try {
    const host = new URL(item.url).hostname.toLowerCase();
    for (const blocked of IFRAME_BLOCKED_DOMAINS) {
      if (host === blocked || host.endsWith('.' + blocked)) return false;
    }
  } catch (e) {}
  return true;
}

// Listen for CSP frame-ancestors / security policy violations at runtime and auto-disable in-page iframe
window.addEventListener('securitypolicyviolation', (e) => {
  if (currentGame && (e.BlockedURI || e.violatedDirective.includes('frame'))) {
    disableInPageForCurrent();
  }
});

function disableInPageForCurrent() {
  if (!currentGame) return;
  disabledEmbedIds[currentGame.id] = true;
  try { localStorage.setItem('dt_steam_no_iframe', JSON.stringify(disabledEmbedIds)); } catch (e) {}
  const g = currentGame;
  closeGame();
  renderCards();
  openCleanPopup(g);
}

function makeWelcomeSvg(item) {
  const [c1, c2, icon, subtitle] = item.theme || ["#1e3a8a", "#3b82f6", "����", "INTERACTIVE LAB"];
  const safeTitle = item.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeSub = subtitle.replace(/&/g, '&amp;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220" viewBox="0 0 400 220">
    <defs>
      <linearGradient id="g_${item.id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="220" fill="url(#g_${item.id})"/>
    <circle cx="350" cy="40" r="65" fill="rgba(255,255,255,0.1)"/>
    <circle cx="45" cy="190" r="55" fill="rgba(255,255,255,0.08)"/>
    <rect x="24" y="20" width="352" height="180" rx="14" fill="rgba(15,23,42,0.26)" stroke="rgba(255,255,255,0.24)" stroke-width="1.5"/>
    <circle cx="44" cy="36" r="5" fill="#f87171"/>
    <circle cx="60" cy="36" r="5" fill="#fbbf24"/>
    <circle cx="76" cy="36" r="5" fill="#4ade80"/>
    <text x="200" y="102" font-size="48" text-anchor="middle">${icon}</text>
    <text x="200" y="142" font-family="Segoe UI, sans-serif" font-size="16" font-weight="800" fill="#ffffff" text-anchor="middle">${safeTitle}</text>
    <rect x="105" y="156" width="190" height="24" rx="12" fill="rgba(255,255,255,0.22)"/>
    <text x="200" y="172" font-family="Segoe UI, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1" text-anchor="middle">${safeSub}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getRatingData(id) {
  const entry = voteBank[id];
  if (!entry || !entry.count) return { avg: 0, count: 0, last: 0 };
  return { avg: +(entry.sum / entry.count).toFixed(1), count: entry.count, last: entry.last || 0 };
}

// Rate an item: updates local state + writes to shared cloud store
async function rateItem(e, id, stars) {
  if (e && e.stopPropagation) e.stopPropagation();
  const current = voteBank[id] || { sum: 0, count: 0, last: 0 };
  voteBank[id] = { sum: current.sum + stars, count: current.count + 1, last: stars };
  recentVoteId = id;
  try {
    localStorage.setItem('dt_steam_votes_v3', JSON.stringify(voteBank));
    // Push update to Apps Script cloud store so ratings accumulate across all student devices
    if (CLOUD_SYNC_URL) {
      fetch(`${CLOUD_SYNC_URL}?key=${SHARED_KV_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(voteBank)
      }).catch(() => {});
    }
  } catch (err) {}
  renderCards();
  if (currentGame && currentGame.id === id) renderTheatreStars();
}

function resetAllVotes() {
  if (confirm('Reset all student star ratings back to 0?')) {
    voteBank = {};
    recentVoteId = null;
    try {
      localStorage.removeItem('dt_steam_votes_v3');
      if (CLOUD_SYNC_URL) {
        fetch(`${CLOUD_SYNC_URL}?key=${SHARED_KV_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({})
        }).catch(() => {});
      }
    } catch (e) {}
    renderCards();
    if (currentGame) renderTheatreStars();
  }
}

function toggleFav(e, id) {
  if (e && e.stopPropagation) e.stopPropagation();
  userFavs[id] = !userFavs[id];
  try { localStorage.setItem('dt_steam_favs_v3', JSON.stringify(userFavs)); } catch (err) {}
  renderCards();
}

function renderSubSelect() {
  const sel = document.getElementById('subSelect');
  const subs = subCategories[activeZone] || subCategories.all;
  sel.innerHTML = subs.map(s => `<option value="${s.id}" ${activeSub === s.id ? 'selected' : ''}>${s.label}</option>`).join('');
}

function setZone(z, btn) {
  activeZone = z;
  activeSub = 'all';
  document.querySelectorAll('.zone-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSubSelect();
  renderCards();
}

function setSub(s) {
  activeSub = s;
  renderCards();
}

function setLevel(lvl) {
  activeLevel = lvl;
  renderCards();
}

function toggleSortTop() {
  sortTop = !sortTop;
  document.getElementById('sortBtn').classList.toggle('active', sortTop);
  renderCards();
}

function toggleFavOnly() {
  favOnly = !favOnly;
  document.getElementById('favBtn').classList.toggle('active', favOnly);
  renderCards();
}

// In-theatre stars renderer
function renderTheatreStars() {
  if (!currentGame) return;
  const container = document.getElementById('theatreStars');
  if (!container) return;
  const r = getRatingData(currentGame.id);
  const filledCount = r.count > 0 ? Math.round(r.avg) : 0;
  let html = '';
  for (let s = 1; s <= 5; s++) {
    html += `<span class="star ${s <= filledCount ? 'filled' : ''}" title="Rate ${s} stars" onclick="rateItem(event, '${currentGame.id}', ${s})">���</span>`;
  }
  container.innerHTML = html;
}

// Launch handler: automatically routes iframe-compatible games to In-Page Stage and restricted sites directly to a Clean Game Window
function openGame(id) {
  const item = findResourceById(id);
  if (!item) return;

  if (!isEmbedSupported(item)) {
    openCleanPopup(item);
    return;
  }

  currentGame = item;
  const targetUrl = item.embedUrl || item.url;
  document.getElementById('theatreTitle').textContent = item.title;
  renderTheatreStars();

  currentCropPx = typeof item.cropTop === 'number' ? item.cropTop : 75;
  isCropped = currentCropPx > 0;
  applyCropStyles();

  const iframe = document.getElementById('gameIframe');
  iframe.src = targetUrl;
  document.getElementById('theatreModal').classList.add('open');
}

function closeGame() {
  const iframe = document.getElementById('gameIframe');
  iframe.src = 'about:blank';
  document.getElementById('theatreModal').classList.remove('open');
  currentGame = null;
}

function applyCropStyles() {
  const vp = document.getElementById('frameViewport');
  const btn = document.getElementById('cropToggleBtn');
  if (isCropped && currentCropPx > 0) {
    vp.classList.add('cropped');
    vp.style.setProperty('--crop-top', `-${currentCropPx}px`);
    vp.style.setProperty('--crop-add', `${currentCropPx + 35}px`);
    btn.classList.add('active');
    btn.textContent = `���� Crop (${currentCropPx}px)`;
  } else {
    vp.classList.remove('cropped');
    btn.classList.remove('active');
    btn.textContent = '���� Crop: Off';
  }
}

function toggleCropMode() {
  isCropped = !isCropped;
  if (isCropped && currentCropPx === 0) currentCropPx = 75;
  applyCropStyles();
}

function nudgeCrop(delta) {
  isCropped = true;
  currentCropPx = Math.max(0, Math.min(260, currentCropPx + delta));
  applyCropStyles();
}

// Opens a centered, distraction-free standalone Game Window (no address bar, no browser toolbars)
function openCleanPopup(item) {
  const target = item || currentGame;
  if (!target) return;
  const w = Math.min(1140, window.screen.availWidth - 40);
  const h = Math.min(790, window.screen.availHeight - 60);
  const left = Math.round((window.screen.availWidth - w) / 2);
  const top = Math.round((window.screen.availHeight - h) / 2);
  window.open(
    target.url,
    'StudentGameWindow',
    `width=${w},height=${h},left=${left},top=${top},menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes`
  );
}

function renderCards() {
  const q = document.getElementById('searchBox').value.toLowerCase().trim();
  const grid = document.getElementById('resource-grid');
  grid.innerHTML = '';

  let filtered = resources.filter(item => {
    // Device check: if Touch/iPad mode is active, completely hide physical keyboard-only games
    if (isTouchOnlyMode && item.requiresKeyboard === true) {
      return false;
    }
    const matchZone = (activeZone === 'all' || q.length > 0 || favOnly || item.zone === activeZone);
    const matchSub = (activeSub === 'all' || q.length > 0 || item.sub === activeSub);
    const matchLvl = (activeLevel === 'all' || item.lvl.includes(activeLevel));
    const matchFav = (!favOnly || userFavs[item.id]);
    const matchText = (!q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q));
    return matchZone && matchSub && matchLvl && matchFav && matchText;
  });

  if (sortTop) {
    filtered.sort((a, b) => {
      const rB = getRatingData(b.id);
      const rA = getRatingData(a.id);
      if (rB.avg !== rA.avg) return rB.avg - rA.avg;
      return rB.count - rA.count;
    });
  }

  filtered.forEach(item => {
    grid.appendChild(buildCardElement(item, false));
  });
}

function buildCardElement(item, isFocusCard) {
  const r = getRatingData(item.id);
  const isFav = !!userFavs[item.id];
  const fallbackSvg = makeWelcomeSvg(item);
  const imgSrc = (item.img && item.img.length > 0) ? item.img : fallbackSvg;
  const pal = isFocusCard ? { accent: '#d97706', soft: '#fef3c7' } : (zonePalette[item.zone] || zonePalette.z_mouse);
  const canEmbed = isEmbedSupported(item);

  let starsHtml = '';
  const filledCount = r.count > 0 ? Math.round(r.avg) : 0;
  for (let s = 1; s <= 5; s++) {
    const filled = s <= filledCount;
    starsHtml += `<span class="star ${filled ? 'filled' : ''}" title="Click to add a ${s}-star vote" onclick="rateItem(event, '${item.id}', ${s})">���</span>`;
  }

  let ratingLabel = 'Rate this!';
  if (r.count > 0) {
    const voteWord = r.count === 1 ? 'vote' : 'votes';
    ratingLabel = `${recentVoteId === item.id ? '<span class="vote-toast">+1!</span> ' : ''}<span class="rating-active">��� ${r.avg}</span> (${r.count} ${voteWord})`;
  }

  const overlayText = canEmbed ? '��� Play In-Page' : '���� Open Game Window ���';
  const overlayClass = canEmbed ? 'play-pill' : 'play-pill direct-win';
  const modeBadge = canEmbed
    ? '<span class="mode-indicator mode-embed" title="Plays directly inside this page">��� In-Page</span>'
    : '<span class="mode-indicator mode-window" title="In-page embed disabled (opens direct game window)">���� Window ���</span>';

  const card = document.createElement('div');
  card.className = 'card';
  card.style.setProperty('--card-accent', pal.accent);
  card.style.setProperty('--card-soft', pal.soft);
  card.onclick = () => openGame(item.id);
  card.innerHTML = `
    <div class="thumb-wrap">
      <img src="${imgSrc}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='${fallbackSvg}';">
      <div class="play-overlay"><span class="${overlayClass}">${overlayText}</span></div>
      <button class="fav-heart" title="Save to Favourites" onclick="toggleFav(event, '${item.id}')">${isFav ? '������' : '����'}</button>
      <span class="level-pill">${item.years || 'Lesson'}</span>
      ${modeBadge}
    </div>
    <div class="card-body">
      <div class="badge-row">
        <span class="badge">${item.badge || 'Lesson Site'}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="rating-box" onclick="event.stopPropagation()">
        <div class="stars">${starsHtml}</div>
        <div class="rating-meta">${ratingLabel}</div>
      </div>
    </div>
  `;
  return card;

}

renderSubSelect();
renderInFocusBanner();
setInterval(() => document.querySelectorAll('[class*="star"], [class*="rate"], [id*="star"], [id*="rate"], button, span').forEach(el => { if (el.children.length === 0 && /^[?\s]+$/.test(el.textContent) && el.textContent.includes('?')) el.textContent = el.textContent.replace(/\?/g, '\u2605'); }), 500);
window.addEventListener('DOMContentLoaded', () => {
  setInterval(() => {
    document.querySelectorAll('.stars, .star, [class*="rate"], [class*="star"]').forEach(el => {
      el.innerHTML = el.innerHTML.replace(/[\uFFFD?]/g, '\u2605');
    });
    document.body.innerHTML = document.body.innerHTML.replace(/F\uFFFDYear/g, 'F\u2013Year').replace(/Year (\d)\uFFFD(\d)/g, 'Year $1\u2013$2');
  }, 400);
});

