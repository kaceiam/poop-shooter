// ===== Poop Pocket: the places =====
// Everything about the 13 places lives here: the list of places (PLACES), which place each level is in,
// how each place's scenery is drawn (drawPlace), and the seasonal touches (pumpkins, snow, hearts).
// It loads before the main game code in index.html and shares its variables (like W, H, level and emoji()).
//
// To add a new place: add it to PLACES, then add an "if (here.name === '...')" block in drawPlace().

// ---- Places: the place changes every 2 levels ----
// people: full-body emoji only. props: things they carry (only some people carry one).
// deco: things on the ground as [across 0-1, down 0-1, emoji, size].
const PLACES = [
  { name: 'The Park', icon: '🌳', sky: ['#6ec6ff', '#bfe8ff'], ground: '#7cc95a', path: '#d9c08a',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🕺', '💃'], props: ['🎈', '🐕', '☕'],
    deco: [[0.08, 0.85, '🌷', 30], [0.9, 0.15, '🌼', 26], [0.6, 0.9, '🌷', 28]] },
  { name: 'The Beach', icon: '🏖️', sky: ['#4fc3f7', '#e1f5fe'], ground: '#f4dca0', path: null,
    people: ['🚶', '🚶‍♀️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🏄', '🏄‍♀️', '🤸', '🤸‍♀️'], props: ['🍦', '🏐', '🛟', '🍉'],
    deco: [[0.06, 0.2, '🌴', 70], [0.94, 0.25, '🌴', 70], [0.3, 0.75, '⛱️', 50], [0.75, 0.85, '🏰', 40], [0.5, 0.15, '🐚', 24]] },
  { name: 'The School', icon: '🏫', sky: ['#90caf9', '#e3f2fd'], ground: '#a7adb3', path: '#f2c14e',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🎒', '🎒', '🎒', '📚', '🍎'],
    deco: [[0.12, 0.8, '⚽', 26], [0.85, 0.7, '🏀', 26]] },
  { name: 'The Zoo', icon: '🦁', sky: ['#81d4fa', '#e1f5fe'], ground: '#8bc96a', path: '#d9c08a',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🎈', '🎈', '🎈', '🍿', '🪣', '🍌'],
    deco: [[0.1, 0.82, '🌿', 30], [0.9, 0.78, '🪨', 30], [0.55, 0.92, '🦩', 40]] },
  { name: 'The Carnival', icon: '🎪', sky: ['#7e57c2', '#f8bbd0'], ground: '#d8b98a', path: '#c49a6c',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🕺', '💃'], props: ['🍭', '🌭', '🧸', '🎈', '🍦'],
    deco: [[0.08, 0.8, '🎯', 30], [0.88, 0.85, '🍿', 30], [0.5, 0.95, '🎠', 44]] },
  { name: 'The Mall', icon: '🛍️', indoor: true, sky: ['#e8dcc8', '#f6efe4'], ground: '#dcdfe3', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🛍️', '🛍️', '🛍️', '🥤', '🎁'],
    deco: [[0.5, 0.88, '⛲', 56], [0.08, 0.8, '🪴', 34], [0.92, 0.8, '🪴', 34]] },
  { name: 'The Farm', icon: '🚜', sky: ['#81d4fa', '#fff9c4'], ground: '#9ccc65', path: '#bcaaa4',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🌽', '🥕', '🪣', '🧺', '🥚'],
    deco: [[0.6, 0.9, '🌻', 34], [0.95, 0.88, '🌻', 30]] },
  { name: 'The Moon', icon: '🌙', indoor: true, lowGravity: true, helmets: true, sky: ['#000010', '#1a237e'], ground: '#9e9e9e', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🚩', '🔭', '🪐', '🛰️'],
    deco: [[0.12, 0.85, '🪨', 30], [0.9, 0.9, '🪨', 26]] },
  { name: 'The Reef', icon: '🐠', indoor: true, underwater: true, helmets: true, sky: ['#0d47a1', '#4fc3f7'], ground: '#e6d3a3', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🧍', '🧍‍♀️', '🏃', '🏃‍♀️'], props: ['🐚', '🦀', '🐠'],
    deco: [[0.08, 0.8, '🪸', 44], [0.3, 0.92, '🐚', 26], [0.72, 0.86, '🪸', 40], [0.94, 0.75, '🌿', 36]] },
  { name: 'The Mountain', icon: '🏔️', snowy: true, sky: ['#90caf9', '#e3f2fd'], ground: '#f5f9ff', path: null,
    people: ['⛷️', '🏂', '⛷️', '🏂', '🚶', '🚶‍♀️', '🧍', '🧍‍♀️'], props: ['☕', '🧣', '🎿'],
    deco: [[0.08, 0.82, '☃️', 50], [0.9, 0.7, '🌲', 50], [0.6, 0.92, '🌲', 40]] },
  { name: 'The City', icon: '🌃', indoor: true, rainy: true, sky: ['#0b0f2b', '#2c2a5a'], ground: '#3b3b48', path: '#f2c14e',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🕺', '💃'], props: ['📱', '📱', '🍕', '🛍️', '🌂'],
    deco: [[0.1, 0.9, '🚏', 40], [0.88, 0.85, '🗑️', 30]] },
  { name: 'The Jungle', icon: '🌴', sky: ['#1b5e20', '#81c784'], ground: '#558b2f', path: '#8d6e63',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🧭', '🗺️', '🔭', '🍌'],
    deco: [[0.06, 0.85, '🌿', 46], [0.5, 0.95, '🍄', 30], [0.7, 0.82, '🌺', 32]] },
  { name: 'The Desert', icon: '🏜️', sky: ['#ff8f00', '#ffe082'], ground: '#e9c46a', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['📷', '📷', '🗺️', '🧃'],
    deco: [[0.08, 0.82, '🌵', 46], [0.62, 0.95, '🌵', 36], [0.92, 0.88, '🦂', 22]] },
  { name: 'The Harbor', icon: '🏴‍☠️', sky: ['#4fc3f7', '#e1f5fe'], ground: '#a1887f', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🦜', '🦜', '💰', '🗺️', '⚓'],
    deco: [[0.08, 0.8, '🛢️', 34], [0.9, 0.9, '🛢️', 30], [0.55, 0.95, '🪙', 22]] },
  { name: 'Candy Town', icon: '🍭', sky: ['#f48fb1', '#fce4ec'], ground: '#f8bbd0', path: '#6d4c41',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🕺', '💃'], props: ['🍬', '🍫', '🧁', '🍩'],
    deco: [[0.08, 0.82, '🍭', 44], [0.9, 0.85, '🍩', 34], [0.6, 0.95, '🧁', 30]] },
  { name: 'The Haunted House', icon: '👻', indoor: true, sky: ['#1a0f33', '#4a2a6b'], ground: '#3e3a4f', path: '#5d5470',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🔦', '🔦', '🍬', '🎃'],
    deco: [[0.08, 0.85, '🪦', 34], [0.3, 0.95, '🎃', 30], [0.72, 0.88, '🪦', 30], [0.92, 0.95, '🎃', 28]] },
  { name: 'The Castle', icon: '🏰', sky: ['#81d4fa', '#e1f5fe'], ground: '#7cb342', path: '#9e9e9e',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🕺', '💃'], props: ['🛡️', '⚔️', '👑', '🍗'],
    deco: [[0.08, 0.82, '🌳', 40], [0.9, 0.86, '🐴', 34], [0.6, 0.95, '🌼', 22]] },
  { name: 'The Stadium', icon: '🏟️', sky: ['#1e88e5', '#90caf9'], ground: '#43a047', path: null,
    people: ['🚶', '🚶‍♀️', '🏃', '🏃‍♀️', '⛹️', '⛹️‍♀️', '🧍', '🕺'], props: ['⚽', '🏈', '🏀', '🧢', '🌭'],
    deco: [[0.08, 0.85, '🥅', 40], [0.92, 0.85, '🥅', 40], [0.5, 0.96, '⚽', 22]] },
  { name: 'The Volcano', icon: '🌋', hot: true, sky: ['#4e342e', '#ff8a65'], ground: '#5d4037', path: '#3e2723',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🧯', '🔥', '🌶️', '🪨'],
    deco: [[0.08, 0.85, '🪨', 34], [0.9, 0.88, '🪨', 30], [0.55, 0.96, '🔥', 22]] },
  { name: 'The Space Station', icon: '🛰️', indoor: true, lowGravity: true, helmets: true, sky: ['#263238', '#455a64'], ground: '#b0bec5', path: '#90a4ae',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🔧', '🧃', '📡', '🔋'],
    deco: [[0.08, 0.85, '🧯', 30], [0.92, 0.88, '📦', 30], [0.55, 0.96, '🔩', 20]] },
  { name: 'The Ice Rink', icon: '⛸️', icy: true, sky: ['#0d47a1', '#64b5f6'], ground: '#e1f5fe', path: null,
    people: ['🚶', '🚶‍♀️', '🧍', '🧍‍♀️', '🏃', '🏃‍♀️', '💃'], props: ['☕', '🧣', '🧤', '🏒'],
    deco: [[0.06, 0.85, '🌲', 40], [0.94, 0.85, '🌲', 40], [0.5, 0.97, '🧤', 18]] },
  { name: 'Blossom Garden', icon: '🌸', windy: true, sky: ['#f8bbd0', '#fff3e0'], ground: '#9ccc65', path: '#d7ccc8',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🍡', '🍵', '🎐', '🌸'],
    deco: [[0.08, 0.85, '🪨', 30], [0.92, 0.86, '🎋', 40], [0.6, 0.96, '🌷', 22]] },
  { name: 'The Museum', icon: '🏛️', indoor: true, sky: ['#5d4037', '#8d6e63'], ground: '#eceff1', path: '#b0bec5',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🧍', '🧍‍♀️', '🏃', '🏃‍♀️'], props: ['📷', '🗺️', '🎨', '🖼️'],
    deco: [[0.06, 0.85, '🏺', 34], [0.94, 0.85, '🏺', 34], [0.5, 0.97, '🪙', 16]] },
  { name: 'Cloud Kingdom', icon: '☁️', bouncy: true, indoor: true, sky: ['#b39ddb', '#e1f5fe'], ground: '#fafafa', path: '#e3f2fd',
    people: ['🚶', '🚶‍♀️', '🧚', '🧚‍♂️', '🏃', '🧍', '🧍‍♀️'], props: ['🎈', '🪁', '⭐', '🌈'],
    deco: [[0.08, 0.85, '☁️', 40], [0.92, 0.86, '☁️', 36], [0.55, 0.96, '⭐', 18]] },
  { name: 'The Campsite', icon: '🏕️', indoor: true, sky: ['#0d1b2a', '#1b3a4b'], ground: '#33691e', path: '#6d4c41',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🔦', '🍢', '🎒', '🪵'],
    deco: [[0.08, 0.85, '🌲', 44], [0.92, 0.86, '🌲', 40], [0.6, 0.96, '🍄', 20]] },
  { name: 'The Train Station', icon: '🚉', sky: ['#90a4ae', '#eceff1'], ground: '#9e9e9e', path: '#ffeb3b',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🧳', '🧳', '🎫', '☕'],
    deco: [[0.06, 0.85, '🪧', 34], [0.94, 0.86, '🧳', 30], [0.55, 0.96, '🎫', 18]] },
  { name: 'Wild West Town', icon: '🤠', sky: ['#ff8a65', '#ffe0b2'], ground: '#d7a86e', path: '#bc8f5a',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🌵', '🐴', '💰', '🥤'],
    deco: [[0.06, 0.85, '🌵', 42], [0.94, 0.86, '🌵', 36], [0.55, 0.96, '🪨', 20]] },
  { name: 'The Playground', icon: '🛝', sky: ['#4fc3f7', '#e1f5fe'], ground: '#8bc34a', path: '#ffe082',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🤸', '🤸‍♀️'], props: ['⚽', '🪁', '🍦', '🧃'],
    deco: [[0.08, 0.85, '🌳', 44], [0.92, 0.86, '🪣', 28], [0.6, 0.96, '⚽', 20]] },
  { name: 'The Water Park', icon: '🏊', pool: true, sky: ['#29b6f6', '#e1f5fe'], ground: '#ffe0b2', path: null,
    people: ['🚶', '🚶‍♀️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️', '🏄', '🤸'], props: ['🛟', '🩱', '🍦', '🕶️'],
    deco: [[0.06, 0.85, '⛱️', 42], [0.94, 0.86, '🌴', 44], [0.55, 0.97, '🩴', 20]] },
  { name: 'Pumpkin Patch', icon: '🎃', sky: ['#ffb74d', '#fff3e0'], ground: '#8d6e63', path: '#a1887f',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🎃', '🌽', '🍎', '🧺'],
    deco: [[0.06, 0.85, '🎃', 36], [0.94, 0.86, '🌽', 38], [0.55, 0.96, '🍂', 20]] },
  { name: 'The Aquarium', icon: '🐠', indoor: true, sky: ['#01579b', '#0277bd'], ground: '#455a64', path: '#546e7a',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['📷', '🎈', '🧸', '🍿'],
    deco: [[0.06, 0.85, '🪸', 34], [0.94, 0.86, '🪸', 32], [0.55, 0.97, '🐚', 18]] },
  { name: 'The North Pole', icon: '🎅', indoor: true, sky: ['#0d1b3e', '#283593'], ground: '#f5f9ff', path: '#e3f2fd',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '⛷️'], props: ['🎁', '🎁', '🍪', '🥛'],
    deco: [[0.06, 0.85, '🎄', 44], [0.94, 0.86, '⛄', 40], [0.55, 0.97, '🎁', 20]] },
  { name: 'Dino Land', icon: '🦕', sky: ['#ffcc80', '#fff8e1'], ground: '#7cb342', path: '#a1887f',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🦴', '🥚', '🔍', '🍖'],
    deco: [[0.06, 0.85, '🌿', 40], [0.94, 0.86, '🥚', 30], [0.55, 0.97, '🦴', 20]] },
  { name: 'Mushroom Forest', icon: '🍄', sky: ['#4a148c', '#9575cd'], ground: '#558b2f', path: '#6d4c41',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🔦', '🧺', '🍄', '🦋'],
    deco: [[0.06, 0.85, '🍄', 40], [0.94, 0.86, '🍄', 34], [0.55, 0.97, '🐌', 20]] },
  { name: 'The Theater', icon: '🎭', indoor: true, spotlight: true, sky: ['#1a0a0a', '#3e1010'], ground: '#5d3a1a', path: '#6d4425',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🕺', '💃', '🧍', '🧍‍♀️'], props: ['🌹', '🎟️', '🍿', '🎻'],
    deco: [[0.06, 0.85, '🎭', 34], [0.94, 0.86, '🌹', 26], [0.55, 0.97, '🎟️', 18]] },
  { name: 'The Launch Pad', icon: '🚀', rockets: true, sky: ['#0277bd', '#b3e5fc'], ground: '#9e9e9e', path: '#ffeb3b',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['📷', '🔭', '🧃', '📡'],
    deco: [[0.06, 0.85, '📡', 36], [0.94, 0.86, '🚧', 30], [0.55, 0.97, '🔩', 18]] },
  { name: 'The Bowling Alley', icon: '🎳', indoor: true, lanes: true, sky: ['#311b92', '#5e35b1'], ground: '#d7a86e', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🕺', '💃'], props: ['🎳', '🥤', '🍕', '🧦'],
    deco: [[0.06, 0.85, '🎳', 32], [0.94, 0.86, '🍕', 26], [0.55, 0.97, '🥤', 18]] },
  { name: 'The Bridge', icon: '🌉', bridge: true, sky: ['#ff8a65', '#ffe0b2'], ground: '#4fc3f7', path: null,
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🎣', '📷', '🧳', '🚲'],
    deco: [[0.06, 0.97, '🦆', 24], [0.94, 0.95, '🦢', 26]] },
  { name: 'Balloon Festival', icon: '🎈', balloons: true, sky: ['#81d4fa', '#fff9c4'], ground: '#9ccc65', path: '#ffe082',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🕺', '💃'], props: ['🎈', '🍭', '🧁', '🎉'],
    deco: [[0.06, 0.85, '🎪', 40], [0.94, 0.86, '🎠', 38], [0.55, 0.97, '🎈', 20]] },
  { name: 'Twilight Town', icon: '🌗', indoor: true, daynight: true, sky: ['#4fc3f7', '#e1f5fe'], ground: '#7cb342', path: '#bcaaa4',
    people: ['🚶', '🚶‍♀️', '🚶‍♂️', '🏃', '🏃‍♀️', '🧍', '🧍‍♀️'], props: ['🏮', '🔦', '🍦', '🎈'],
    deco: [[0.06, 0.85, '🌳', 40], [0.94, 0.86, '🏮', 30], [0.55, 0.97, '🌼', 18]] },
];
const ZOO_ANIMALS = ['🦁', '🐯', '🦒', '🐼', '🦓', '🐵'];
let lastShotX = 0;                                       // zoo animals turn to watch where you shot
const place = () => PLACES[Math.floor((level - 1) / 2) % PLACES.length];
const poolBand = () => { const hz = horizon(), top = pocketTop(); return [hz + (top - hz) * 0.42, hz + (top - hz) * 0.72]; };   // where the Water Park pool is
const SPOT_R = 90;   // The Theater: how wide the spotlight is
const spotX = () => W / 2 + Math.sin(performance.now() / 2000) * W * 0.32;   // where the spotlight is right now
const rocketPhase = () => (performance.now() / 1000) % 12;   // The Launch Pad: a rocket every 12 seconds (blast off at 9)
const bridgeBand = () => { const hz = horizon(), top = pocketTop(); return [hz + (top - hz) * 0.42, hz + (top - hz) * 0.62]; };   // The Bridge: where the deck is (people's feet)
const nightness = () => (1 - Math.cos(performance.now() / 20000 * Math.PI * 2)) / 2;   // Twilight Town: 0 = day, 1 = night (a full day every 20 s)

// ---- Seasons (looks only): the game checks today's date ----
let season = (() => { const m = new Date().getMonth(); return m === 9 ? 'fall' : m === 11 ? 'winter' : m === 1 ? 'love' : ''; })();
const SEASON_TEXT = { fall: '🎃 Happy Halloween season!', winter: '❄️ Happy holidays!', love: "💕 Happy Valentine's month!" };
function drawSeason(here, hz, top) {
  if (!season || lowPower) return;                     // low-power mode skips the seasonal extras
  const now = performance.now() / 1000;
  if (season === 'fall') {
    emoji('🎃', 0.36 * W, hz + 0.93 * (top - hz), 34); emoji('🎃', 0.8 * W, hz + 0.97 * (top - hz), 28);
    if (here.underwater || here.indoor && here.name !== 'The Haunted House') return;   // no falling leaves indoors
    for (let i = 0; i < 6; i++) {                                                   // falling leaves
      const x = ((i * 173) % W) + Math.sin(now + i) * 30, y = (now * (30 + i * 6) + i * 90) % top;
      emoji('🍂', x, y, 18);
    }
  } else if (season === 'winter') {
    emoji('🎄', 0.44 * W, hz + 0.95 * (top - hz), 44);
    if (here.underwater || here.indoor && !['The Haunted House', 'The City', 'The Campsite', 'Cloud Kingdom', 'The North Pole', 'Twilight Town'].includes(here.name)) return;   // no snow indoors (but yes at night outside)
    ctx.fillStyle = '#fff';                                                          // snow everywhere
    ctx.beginPath();                                                                 // all drawn in one go (faster)
    for (let i = 0; i < 35; i++) {
      const x = ((i * 89) % W + Math.sin(now + i) * 10 + W) % W, y = (now * (22 + (i % 4) * 7) + i * 41) % top;
      ctx.moveTo(x + 1.5 + (i % 3), y); ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    }
    ctx.fill();
  } else if (season === 'love') {
    for (let i = 0; i < 5; i++) {                                                    // little hearts floating up
      const x = ((i * 211) % W) + Math.sin(now * 1.5 + i) * 20, y = top - ((now * 25 + i * 120) % top);
      ctx.globalAlpha = 0.7; emoji('💕', x, y, 18); ctx.globalAlpha = 1;
    }
  }
}

function drawPlace() {
  const here = place(), hz = horizon(), top = pocketTop();
  const sky = ctx.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, here.sky[0]); sky.addColorStop(1, here.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz);
  if (!here.indoor) {                                  // no sun or clouds indoors or at night (indoor = no sky stuff)
    emoji('☀️', W * 0.8, 92, 50);
    emoji('☁️', W * 0.25, 50, 50); emoji('☁️', W * 0.6, 80, 40);
  }
  ctx.fillStyle = here.ground; ctx.fillRect(0, hz, W, H);

  if (here.name === 'Twilight Town') {
    const top = pocketTop(), n = nightness();
    const houses = W < 600 ? 4 : 7;
    for (let i = 0; i < houses; i++) {                                               // a row of little houses
      const x = (i + 0.5) * W / houses, w = Math.min(70, W / houses * 0.7), h = hz * (0.35 + (i % 3) * 0.08);
      ctx.fillStyle = ['#ef9a9a', '#ffe082', '#a5d6a7', '#90caf9'][i % 4]; ctx.fillRect(x - w / 2, hz - h, w, h);
      ctx.fillStyle = '#6d4c41'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, hz - h); ctx.lineTo(x, hz - h - w * 0.45); ctx.lineTo(x + w / 2 + 6, hz - h); ctx.fill();
      ctx.fillStyle = n > 0.5 ? '#ffd54f' : '#e3f2fd'; ctx.fillRect(x - w * 0.25, hz - h * 0.7, w * 0.18, h * 0.22); ctx.fillRect(x + w * 0.07, hz - h * 0.7, w * 0.18, h * 0.22);   // windows light up at night
    }
    if (n > 0.02) {                                                                   // the sky (and ground) gets darker
      ctx.fillStyle = `rgba(10,15,50,${(n * 0.6).toFixed(3)})`; ctx.fillRect(0, 0, W, hz);
      ctx.fillStyle = `rgba(10,15,50,${(n * 0.35).toFixed(3)})`; ctx.fillRect(0, hz, W, top - hz);
      ctx.fillStyle = `rgba(255,255,255,${n.toFixed(3)})`; for (let i = 0; i < 25; i++) ctx.fillRect((i * 97) % W, (i * 41) % (hz * 0.6), 2, 2);   // stars come out
    }
    const a = performance.now() / 20000 * Math.PI * 2;                               // the sun and the moon take turns
    emoji(n < 0.5 ? '🌞' : '🌝', W * 0.5 + Math.sin(a) * W * 0.35, hz * (0.25 + 0.3 * Math.abs(Math.cos(a))), Math.min(40, hz * 0.3));
    if (n > 0.5) label('🌙 Night bonus: +1 per splat', W / 2, hz + 16, 14, '#fff59d');
  }
  if (here.name === 'Balloon Festival') {
    const now = performance.now() / 1000;
    const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];  // hot-air balloons drifting in the sky
    for (let i = 0; i < 4; i++) {
      const x = ((i * 0.27 + (lowPower ? 0 : now * 0.01 * (1 + i % 2))) % 1.1) * W, y = hz * (0.45 + (i % 2) * 0.15) + Math.sin(now + i) * 6, r = Math.min(30, hz * 0.15);
      ctx.fillStyle = cols[i % cols.length]; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.quadraticCurveTo(x + r, y + r * 0.9, x, y + r * 1.2); ctx.quadraticCurveTo(x - r, y + r * 0.9, x - r, y); ctx.fill();
      ctx.fillStyle = '#8d6e63'; ctx.fillRect(x - 6, y + r * 1.35, 12, 9);
    }
    ctx.strokeStyle = '#e91e63'; ctx.lineWidth = 2; ctx.beginPath();                  // bunting across the top
    ctx.moveTo(0, hz * 0.06); ctx.quadraticCurveTo(W / 2, hz * 0.22, W, hz * 0.06); ctx.stroke();
    for (let i = 1; i < 12; i++) { const x = i * W / 12, y = hz * 0.06 + Math.sin(i / 12 * Math.PI) * hz * 0.08; ctx.fillStyle = cols[i % cols.length]; ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 14); ctx.fill(); }
  }
  if (here.name === 'The Bridge') {
    const top = pocketTop(), now = performance.now() / 1000, [b0, b1] = bridgeBand();
    ctx.fillStyle = '#0288d1'; ctx.fillRect(0, hz, W, top - hz);                      // the river
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const y = hz + 10 + ((i * 37) % Math.max(1, top - hz - 20)), x = ((i * 131 + (lowPower ? 0 : now * 30)) % (W + 60)) - 30; ctx.moveTo(x, y); ctx.lineTo(x + 30, y); }
    ctx.stroke();
    if (!lowPower) { emoji('⛵', ((now * 25) % (W + 100)) - 50, top - 22, 30); emoji('🛶', W - ((now * 18) % (W + 100)) + 50, hz + 18, 24, true); }   // boats passing under
    ctx.fillStyle = '#795548'; ctx.fillRect(0, b0 - 46, W, b1 - b0 + 46);               // the bridge deck (people walk on it)
    ctx.fillStyle = '#8d6e63'; for (let x = 0; x < W; x += 30) ctx.fillRect(x, b0 - 46, 3, b1 - b0 + 46);
    ctx.fillStyle = '#5d4037'; ctx.fillRect(0, b0 - 56, W, 6); ctx.fillRect(0, b1 + 2, W, 6);   // railings
    for (let x = 20; x < W; x += 80) { ctx.fillRect(x, b0 - 56, 5, 14); ctx.fillRect(x, b1 - 8, 5, 14); }
    ctx.strokeStyle = '#c62828'; ctx.lineWidth = 5; ctx.beginPath();                  // big red cables overhead
    ctx.moveTo(0, hz * 0.3); ctx.quadraticCurveTo(W / 2, b0 - 40, W, hz * 0.3); ctx.stroke();
    ctx.fillStyle = '#c62828'; ctx.fillRect(W * 0.08, hz * 0.2, 12, b0 - 46 - hz * 0.2); ctx.fillRect(W * 0.92 - 12, hz * 0.2, 12, b0 - 46 - hz * 0.2);   // towers
  }
  if (here.name === 'The Bowling Alley') {
    const top = pocketTop(), now = performance.now() / 1000, n = W < 600 ? 3 : 5;
    for (let i = 0; i < n; i++) {                                                     // lanes running back toward the pins
      const x0 = i * W / n, x1 = (i + 1) * W / n;
      ctx.fillStyle = i % 2 ? '#deb887' : '#e6c08f'; ctx.fillRect(x0, hz, x1 - x0, top - hz);
      ctx.fillStyle = '#4e342e'; ctx.fillRect(x0, hz, 4, top - hz);                     // gutter line
      for (let k = 0; k < 3; k++) emoji('🎳', (x0 + x1) / 2 + (k - 1) * 12, hz - 10 - (k % 2) * 6, 18);   // pins at the far end
      emoji('🔺', (x0 + x1) / 2, hz + (top - hz) * 0.7, 10);                            // lane arrow
    }
    const lights = ['#ff4081', '#40c4ff', '#ffd740', '#69f0ae'];                       // glowing score screens on the wall
    for (let i = 0; i < n; i++) { ctx.fillStyle = '#1a237e'; ctx.fillRect(i * W / n + 12, hz * 0.25, W / n - 24, hz * 0.3); ctx.fillStyle = lights[(i + Math.floor(lowPower ? 0 : now)) % 4]; ctx.fillRect(i * W / n + 18, hz * 0.3, (W / n - 36) * 0.6, 6); }
  }
  if (here.name === 'The Launch Pad') {
    const t = rocketPhase(), rx = W * 0.5, s = Math.min(90, hz * 0.7);
    ctx.fillStyle = '#616161'; ctx.fillRect(rx - s * 0.9, hz - s * 1.1, 10, s * 1.1);   // launch tower
    ctx.strokeStyle = '#424242'; ctx.lineWidth = 2; ctx.beginPath();
    for (let k = 0; k < 5; k++) { ctx.moveTo(rx - s * 0.9, hz - k * s * 0.22); ctx.lineTo(rx - s * 0.55, hz - k * s * 0.22 - s * 0.1); }
    ctx.stroke();
    ctx.fillStyle = '#757575'; ctx.fillRect(rx - s * 0.6, hz - 8, s * 1.2, 8);         // the pad
    const up = t < 9 ? 0 : (t - 9) * (t - 9) * hz * 0.5;                              // blast off after a countdown
    if (up < hz + s) {
      ctx.save(); ctx.translate(rx, hz - s * 0.55 - up); ctx.rotate(-Math.PI / 4); emoji('🚀', 0, 0, s, false); ctx.restore();   // the emoji leans, so turn it to point straight up
      if (t >= 8.5) for (let k = 0; k < 4; k++) emoji('🔥', rx + (k - 1.5) * 10, hz - s * 0.05 - up + Math.random() * 6, 22);   // flames
    }
    if (t >= 6 && t < 9) label(`T-${Math.ceil(9 - t)}`, rx, hz * 0.2, 26, '#ffeb3b');  // countdown
    if (t >= 9 && t < 10.5 && !lowPower) { ctx.fillStyle = 'rgba(200,200,200,0.5)'; ctx.beginPath(); ctx.arc(rx, hz - 6, 30 + (t - 9) * 60, Math.PI, 0); ctx.fill(); }   // smoke cloud
  }
  if (here.name === 'The Theater') {
    const top = pocketTop(), sx = spotX(), now = performance.now() / 1000;
    ctx.fillStyle = '#b71c1c';                                                       // big red curtains at the sides
    for (const side of [0, 1]) {
      const x0 = side ? W * 0.84 : 0;
      ctx.fillRect(x0, 0, W * 0.16, hz + 6);
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let k = 0; k < 4; k++) ctx.fillRect(x0 + k * W * 0.04 + W * 0.015, 0, W * 0.01, hz + 6); ctx.fillStyle = '#b71c1c';
    }
    ctx.fillStyle = '#c62828'; ctx.fillRect(0, 0, W, hz * 0.14);                     // the top curtain
    ctx.fillStyle = '#ffca28'; ctx.fillRect(0, hz * 0.14, W, 4);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1; ctx.beginPath();          // stage floor boards
    for (let y = hz + 20; y < top; y += 24) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();
    const g = ctx.createLinearGradient(0, 0, 0, top);                                 // the moving spotlight
    g.addColorStop(0, 'rgba(255,249,196,0.05)'); g.addColorStop(1, 'rgba(255,249,196,0.35)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(W / 2 - 10, 0); ctx.lineTo(W / 2 + 10, 0); ctx.lineTo(sx + SPOT_R, top); ctx.lineTo(sx - SPOT_R, top); ctx.fill();
    ctx.fillStyle = 'rgba(255,249,196,0.22)'; ctx.beginPath(); ctx.ellipse(sx, (hz + top) / 2, SPOT_R, (top - hz) / 2, 0, 0, Math.PI * 2); ctx.fill();
    if (!lowPower) emoji('✨', sx + Math.sin(now * 3) * 30, hz + 20, 18);
  }
  if (here.name === 'Mushroom Forest') {
    const top = pocketTop(), now = performance.now() / 1000;
    const caps = ['#e53935', '#ab47bc', '#29b6f6', '#ffb300', '#ec407a'];
    for (let i = 0; i < 6; i++) {                                                     // giant glowing mushrooms
      const x = (i + 0.5) * W / 6, h = hz * (0.4 + (i % 3) * 0.13), r = Math.min(60, W / 12) * (0.8 + (i % 2) * 0.3);
      ctx.fillStyle = '#fff3e0'; ctx.fillRect(x - r * 0.18, hz - h, r * 0.36, h);    // stem
      ctx.fillStyle = caps[i % caps.length]; ctx.beginPath(); ctx.ellipse(x, hz - h, r, r * 0.55, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';                                       // spots
      for (const [dx, dy] of [[-0.45, -0.22], [0.1, -0.38], [0.5, -0.18]]) { ctx.beginPath(); ctx.arc(x + dx * r, hz - h + dy * r, r * 0.1, 0, Math.PI * 2); ctx.fill(); }
    }
    if (!lowPower) {                                                                  // glowing spores floating up
      ctx.fillStyle = 'rgba(204,255,144,0.8)';
      for (let i = 0; i < 16; i++) {
        const x = ((i * 97) + Math.sin(now + i) * 20 + W) % W, y = top - ((now * (15 + (i % 4) * 6) + i * 53) % top);
        ctx.beginPath(); ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  if (here.name === 'Dino Land') {
    const now = performance.now() / 1000;
    ctx.fillStyle = '#6d4c41'; ctx.beginPath();                                      // a volcano far away
    ctx.moveTo(W * 0.62, hz); ctx.lineTo(W * 0.74, hz - hz * 0.5); ctx.lineTo(W * 0.8, hz - hz * 0.5); ctx.lineTo(W * 0.92, hz); ctx.fill();
    ctx.fillStyle = 'rgba(120,110,110,0.45)';
    for (let i = 0; i < 3; i++) { const k = ((lowPower ? 0 : now * 0.2) + i / 3) % 1; ctx.beginPath(); ctx.arc(W * 0.77 + Math.sin(k * 5) * 10, hz - hz * 0.5 - k * hz * 0.35, 8 + k * 14, 0, Math.PI * 2); ctx.fill(); }
    for (let i = 0; i < 6; i++) emoji('🌴', (i + 0.3) * W / 6, hz - 20, Math.min(50, hz * 0.4));   // prehistoric trees
    const s = Math.min(70, hz * 0.55), walk = lowPower ? 0 : now;                    // dinosaurs strolling in the back
    emoji('🦕', ((walk * 25) % (W + 200)) - 100, hz - s * 0.4, s, true);
    emoji('🦖', W - (((walk * 35) + W * 0.5) % (W + 200)) + 100, hz - s * 0.35, s * 0.8);
    if (!lowPower) emoji('🦅', ((now * 60) % (W + 100)) - 50, hz * 0.25 + Math.sin(now * 3) * 10, 22, true);   // a flying "pterodactyl"
  }
  if (here.name === 'The North Pole') {
    const now = performance.now() / 1000;
    const bands = [['rgba(105,240,174,0.35)', 0], ['rgba(64,196,255,0.3)', 1.7], ['rgba(234,128,252,0.25)', 3.1]];   // northern lights
    for (const [c, ph] of bands) {
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, hz * 0.2);
      for (let x = 0; x <= W; x += 30) ctx.lineTo(x, hz * (0.22 + 0.1 * Math.sin(x / 140 + (lowPower ? 0 : now * 0.6) + ph)));
      for (let x = W; x >= 0; x -= 30) ctx.lineTo(x, hz * (0.42 + 0.1 * Math.sin(x / 140 + (lowPower ? 0 : now * 0.6) + ph)));
      ctx.fill();
    }
    ctx.fillStyle = '#fff'; for (let i = 0; i < 25; i++) ctx.fillRect((i * 113) % W, (i * 41) % (hz * 0.5), 2, 2);   // stars
    const wx = W * 0.5, ww = Math.min(240, W * 0.4), wh = hz * 0.5;                   // Santa's workshop
    ctx.fillStyle = '#8d2b2b'; ctx.fillRect(wx - ww / 2, hz - wh, ww, wh);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(wx - ww / 2 - 12, hz - wh); ctx.lineTo(wx, hz - wh - wh * 0.6); ctx.lineTo(wx + ww / 2 + 12, hz - wh); ctx.fill();   // snowy roof
    ctx.fillStyle = 'rgba(255,224,130,0.9)'; ctx.fillRect(wx - ww * 0.35, hz - wh * 0.7, ww * 0.2, wh * 0.3); ctx.fillRect(wx + ww * 0.15, hz - wh * 0.7, ww * 0.2, wh * 0.3);
    ctx.fillStyle = '#4e342e'; ctx.fillRect(wx - ww * 0.08, hz - wh * 0.45, ww * 0.16, wh * 0.45);
    for (const cx of [W * 0.15, W * 0.85]) {                                          // candy cane poles
      ctx.lineWidth = 6; for (let k = 0; k < 6; k++) { ctx.strokeStyle = k % 2 ? '#fff' : '#e53935'; ctx.beginPath(); ctx.moveTo(cx, hz - k * 10); ctx.lineTo(cx, hz - k * 10 - 10); ctx.stroke(); }
    }
    emoji('🎁', wx - ww * 0.62, hz - 10, 26); emoji('🎁', wx + ww * 0.62, hz - 12, 22);
  }
  if (here.name === 'The Aquarium') {
    const now = performance.now() / 1000, n = W < 600 ? 2 : 3, tw = W / n;
    for (let i = 0; i < n; i++) {                                                     // big glass fish tanks
      const x = i * tw + 10, w = tw - 20, y = hz * 0.12, h = hz * 0.82;
      ctx.fillStyle = '#263238'; ctx.fillRect(x - 5, y - 5, w + 10, h + 10);
      ctx.fillStyle = '#4fc3f7'; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#ffe0b2'; ctx.fillRect(x, y + h - 10, w, 10);                    // sand
      emoji('🪸', x + w * 0.2, y + h - 18, 22); emoji('🌿', x + w * 0.85, y + h - 20, 22);
      const fish = ['🐠', '🐟', '🐡', '🦈', '🐢', '🦑'];
      for (let k = 0; k < 2; k++) {
        const sp = 0.15 + ((i + k) % 3) * 0.08, ph = (now * sp + i * 0.3 + k * 0.5) % 2, t = ph < 1 ? ph : 2 - ph;   // swim back and forth
        const fx = x + 20 + t * (w - 40), fy = y + h * (0.3 + k * 0.3) + Math.sin(now + i + k) * 6;
        emoji(fish[(i * 2 + k) % fish.length], fx, fy, 24, ph >= 1);
      }
      if (!lowPower) {                                                                // bubbles
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        for (let b = 0; b < 3; b++) { const by = y + h - ((now * 30 + b * 40 + i * 17) % h); ctx.beginPath(); ctx.arc(x + w * (0.3 + b * 0.2), by, 3, 0, Math.PI * 2); ctx.fill(); }
      }
    }
  }
  if (here.name === 'Pumpkin Patch') {
    const top = pocketTop(), now = performance.now() / 1000;
    ctx.fillStyle = '#9ccc65'; ctx.beginPath(); ctx.ellipse(W * 0.7, hz + 10, W * 0.45, hz * 0.35, 0, Math.PI, 0); ctx.fill();   // a green hill
    const bx = W * 0.72, bs = Math.min(70, hz * 0.45);                               // red barn on the hill
    ctx.fillStyle = '#c62828'; ctx.fillRect(bx - bs * 0.5, hz - bs * 0.95, bs, bs * 0.7);
    ctx.beginPath(); ctx.moveTo(bx - bs * 0.6, hz - bs * 0.95); ctx.lineTo(bx, hz - bs * 1.35); ctx.lineTo(bx + bs * 0.6, hz - bs * 0.95); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(bx - bs * 0.15, hz - bs * 0.55, bs * 0.3, bs * 0.3);
    const sx = W * 0.25, ss = Math.min(60, hz * 0.4);                                  // scarecrow
    ctx.strokeStyle = '#6d4c41'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx, hz + 6); ctx.lineTo(sx, hz - ss); ctx.moveTo(sx - ss * 0.5, hz - ss * 0.7); ctx.lineTo(sx + ss * 0.5, hz - ss * 0.7); ctx.stroke();
    ctx.fillStyle = '#5d4037'; ctx.fillRect(sx - ss * 0.2, hz - ss * 0.75, ss * 0.4, ss * 0.45);
    emoji('🎃', sx, hz - ss * 1.0, ss * 0.45); emoji('👒', sx, hz - ss * 1.25, ss * 0.45);
    for (let r = 0; r < 2; r++) for (let i = 0; i < Math.ceil(W / 70); i++) {       // rows of pumpkins
      emoji('🎃', i * 70 + 20 + r * 35, hz + 16 + r * 18, 18 - r * 2);
    }
    if (!lowPower) for (let i = 0; i < 6; i++) {                                     // leaves blowing about
      const x = ((i * 191 + now * 50) % (W + 40)) - 20, y = ((i * 67) + now * 35) % top;
      emoji('🍁', x, y, 14);
    }
  }
  if (here.name === 'The Water Park') {
    const top = pocketTop(), now = performance.now() / 1000, [p0, p1] = poolBand();
    ctx.fillStyle = '#e0f7fa'; ctx.fillRect(0, p0 - 6, W, p1 - p0 + 12);             // pool edge tiles
    ctx.fillStyle = '#26c6da'; ctx.fillRect(0, p0, W, p1 - p0);                       // the pool
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; ctx.beginPath();    // ripples
    for (let i = 0; i < 6; i++) {
      const y = p0 + (i + 0.5) * (p1 - p0) / 6, off = lowPower ? 0 : Math.sin(now * 2 + i) * 20;
      for (let x = -40 + off; x < W; x += 80) { ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 20, y - 4, x + 40, y); }
    }
    ctx.stroke();
    ctx.fillStyle = '#ef5350'; for (let x = 0; x < W; x += 60) ctx.fillRect(x, p0 + (p1 - p0) * 0.5 - 2, 30, 4);   // lane rope
    const s = Math.min(1, hz / 180);                                                  // a twisty water slide
    ctx.strokeStyle = '#ffca28'; ctx.lineWidth = 12 * s;
    ctx.beginPath(); ctx.moveTo(W * 0.15, hz - 100 * s); ctx.bezierCurveTo(W * 0.3, hz - 90 * s, W * 0.05, hz - 40 * s, W * 0.25, hz + 4); ctx.stroke();
    ctx.fillStyle = '#8d6e63'; ctx.fillRect(W * 0.15 - 4, hz - 100 * s, 8, 100 * s);
    if (!lowPower) emoji('🛟', W * 0.7 + Math.sin(now * 0.7) * 40, (p0 + p1) / 2 + Math.sin(now * 1.3) * 6, 26);   // a float drifting
  }
  if (here.name === 'The Playground') {
    const now = performance.now() / 1000, s = Math.min(1, hz / 180);
    const sx = W * 0.2, sh = 90 * s;                                                  // swings
    ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(sx - 50 * s, hz); ctx.lineTo(sx - 30 * s, hz - sh); ctx.lineTo(sx + 30 * s, hz - sh); ctx.lineTo(sx + 50 * s, hz); ctx.stroke();
    ctx.strokeStyle = '#424242'; ctx.lineWidth = 2;
    for (const [off, ph] of [[-14, 0], [14, 1.7]]) {
      const a = lowPower ? 0 : Math.sin(now * 2 + ph) * 0.5, px = sx + off * s, len = sh * 0.75;
      const ex = px + Math.sin(a) * len, ey = hz - sh + Math.cos(a) * len;
      ctx.beginPath(); ctx.moveTo(px, hz - sh); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = '#1976d2'; ctx.fillRect(ex - 8 * s, ey - 2, 16 * s, 5);
    }
    const lx = W * 0.55, lh = 80 * s;                                                 // slide
    ctx.fillStyle = '#ffb300'; ctx.fillRect(lx - 6, hz - lh, 6, lh);
    ctx.strokeStyle = '#ff7043'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(lx, hz - lh); ctx.quadraticCurveTo(lx + 50 * s, hz - lh * 0.2, lx + 90 * s, hz); ctx.stroke();
    ctx.strokeStyle = '#90a4ae'; ctx.lineWidth = 2; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(lx - 12, hz - k * lh / 5); ctx.lineTo(lx - 6, hz - k * lh / 5); ctx.stroke(); }
    const kx = W * 0.82, tilt = lowPower ? 0 : Math.sin(now * 1.5) * 0.25;           // seesaw
    ctx.fillStyle = '#6d4c41'; ctx.beginPath(); ctx.moveTo(kx - 8, hz); ctx.lineTo(kx, hz - 16); ctx.lineTo(kx + 8, hz); ctx.fill();
    ctx.save(); ctx.translate(kx, hz - 16); ctx.rotate(tilt); ctx.fillStyle = '#7cb342'; ctx.fillRect(-55 * s, -4, 110 * s, 7); ctx.restore();
    ctx.fillStyle = '#ffe0b2'; ctx.beginPath(); ctx.ellipse(W * 0.38, hz + 22, 46 * s, 12, 0, 0, Math.PI * 2); ctx.fill();   // sandbox
    emoji('🏰', W * 0.38, hz + 14, 20);
  }
  if (here.name === 'Wild West Town') {
    const top = pocketTop(), now = performance.now() / 1000;
    const shops = [['SALOON', '#8d6e63'], ['BANK', '#a1887f'], ['SHERIFF', '#795548'], ['STORE', '#8d6e63']];
    const n = W < 600 ? 2 : 4, sw = W / n;
    for (let i = 0; i < n; i++) {                                                     // wooden buildings with signs
      const [name, c] = shops[i], x = i * sw + sw * 0.1, w = sw * 0.8, h = hz * (0.55 + (i % 2) * 0.12);
      ctx.fillStyle = c; ctx.fillRect(x, hz - h, w, h);
      ctx.fillStyle = '#5d4037'; ctx.fillRect(x, hz - h, w, 6);
      ctx.fillStyle = '#fff3e0'; ctx.fillRect(x + w * 0.15, hz - h + 12, w * 0.7, 18);
      label(name, x + w / 2, hz - h + 21, Math.min(13, w / 8), '#5d4037', false);
      ctx.fillStyle = '#3e2723'; ctx.fillRect(x + w * 0.4, hz - h * 0.45, w * 0.2, h * 0.45);   // swinging doors
      ctx.fillStyle = 'rgba(255,224,130,0.8)'; ctx.fillRect(x + w * 0.1, hz - h * 0.6, w * 0.2, h * 0.18); ctx.fillRect(x + w * 0.7, hz - h * 0.6, w * 0.2, h * 0.18);
    }
    if (!lowPower) {                                                                  // a tumbleweed rolling across
      const tx = ((now * 90) % (W + 200)) - 100, ty = hz + (top - hz) * 0.35 - Math.abs(Math.sin(now * 4)) * 14, r = 14;
      ctx.strokeStyle = '#8d6e63'; ctx.lineWidth = 2; ctx.beginPath();
      for (let k = 0; k < 6; k++) { const a = now * 5 + k; ctx.moveTo(tx + Math.cos(a) * r, ty + Math.sin(a) * r); ctx.lineTo(tx - Math.cos(a + 1.3) * r, ty - Math.sin(a + 1.3) * r); }
      ctx.stroke(); ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.stroke();
    }
  }
  if (here.name === 'The Train Station') {
    const now = performance.now() / 1000;
    ctx.fillStyle = '#795548'; ctx.fillRect(0, hz * 0.25, W, 10);                     // station roof beam
    for (let x = 30; x < W; x += 160) { ctx.fillStyle = '#5d4037'; ctx.fillRect(x, hz * 0.25, 10, hz * 0.75); }   // pillars
    const cx = W * 0.7;
    if (W >= 600) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, hz * 0.38, Math.min(20, hz * 0.12), 0, Math.PI * 2); ctx.fill();   // the big clock
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 2; ctx.stroke();
    const cr = Math.min(20, hz * 0.12), m = new Date();
    ctx.beginPath(); ctx.moveTo(cx, hz * 0.38); ctx.lineTo(cx + Math.sin(m.getHours() / 6 * Math.PI) * cr * 0.5, hz * 0.38 - Math.cos(m.getHours() / 6 * Math.PI) * cr * 0.5);
    ctx.moveTo(cx, hz * 0.38); ctx.lineTo(cx + Math.sin(m.getMinutes() / 30 * Math.PI) * cr * 0.8, hz * 0.38 - Math.cos(m.getMinutes() / 30 * Math.PI) * cr * 0.8); ctx.stroke(); }   // (no room on phones)
    const ty = hz - 6;                                                                // the rails
    ctx.fillStyle = '#5d4037'; for (let x = 0; x < W; x += 24) ctx.fillRect(x, ty - 2, 12, 8);
    ctx.fillStyle = '#b0bec5'; ctx.fillRect(0, ty - 2, W, 2); ctx.fillRect(0, ty + 4, W, 2);
    const cyc = now % 9;                                                              // a train whooshes by every 9 seconds
    if (!lowPower && cyc < 2.5) {
      const tx = W + 100 - (cyc / 2.5) * (W + 900), s = Math.min(54, hz * 0.4);
      emoji('🚂', tx, ty - s * 0.4, s);
      for (let k = 1; k <= 5; k++) emoji('🚃', tx + k * s * 0.95, ty - s * 0.4, s);
    }
    ctx.fillStyle = '#ffeb3b'; ctx.fillRect(0, hz + 8, W, 5);                         // "mind the gap" line
  }
  if (here.name === 'The Campsite') {
    const top = pocketTop(), now = performance.now() / 1000;
    ctx.fillStyle = '#fff';                                                          // stars
    for (let i = 0; i < 30; i++) ctx.fillRect((i * 97) % W, (i * 53) % (hz * 0.7), 2, 2);
    ctx.fillStyle = '#fff9c4'; ctx.beginPath(); ctx.arc(W * 0.8, Math.min(92, hz * 0.5), Math.min(22, hz * 0.15), 0, Math.PI * 2); ctx.fill();   // moon
    for (let i = 0; i < 7; i++) emoji('🌲', (i + 0.5) * W / 7, hz - 22, Math.min(56, hz * 0.45));   // dark forest
    for (const [tx, c] of [[0.3, '#ff7043'], [0.72, '#42a5f5']]) {                   // tents
      const x = W * tx, s = Math.min(60, hz * 0.4);
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - s, hz + 6); ctx.lineTo(x, hz - s * 0.9); ctx.lineTo(x + s, hz + 6); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.moveTo(x - s * 0.25, hz + 6); ctx.lineTo(x, hz - s * 0.4); ctx.lineTo(x + s * 0.25, hz + 6); ctx.fill();
    }
    const fx = W * 0.5, fy = hz + 14, flick = lowPower ? 1 : 1 + Math.sin(now * 12) * 0.08;
    ctx.fillStyle = 'rgba(255,167,38,0.18)'; ctx.beginPath(); ctx.arc(fx, fy, 90 * flick, 0, Math.PI * 2); ctx.fill();   // campfire glow
    emoji('🪵', fx, fy + 8, 30); emoji('🔥', fx, fy - 10, 34 * flick);
    if (!lowPower) {                                                                  // fireflies
      ctx.fillStyle = '#eeff41';
      for (let i = 0; i < 12; i++) {
        const x = (i * 131 + Math.sin(now * 0.7 + i) * 40 + W) % W, y = hz + ((i * 47) % Math.max(1, top - hz - 20)) + Math.cos(now + i) * 10;
        if (Math.sin(now * 3 + i * 2) > 0) ctx.fillRect(x, y, 3, 3);
      }
    }
  }
  if (here.name === 'Cloud Kingdom') {
    const top = pocketTop(), now = performance.now() / 1000;
    const rc = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#7e57c2'];   // a big rainbow
    ctx.lineWidth = Math.max(5, hz * 0.04);
    rc.forEach((c, i) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(W * 0.5, hz, hz * (0.8 - i * 0.05), Math.PI, 0); ctx.stroke(); });
    ctx.fillStyle = '#fff';                                                          // fluffy cloud ground edge
    for (let i = 0; i < Math.ceil(W / 50) + 1; i++) { ctx.beginPath(); ctx.arc(i * 50, hz + 4, 30, Math.PI, 0); ctx.fill(); }
    ctx.fillStyle = 'rgba(227,242,253,0.9)';                                          // puffy bumps on the ground
    for (let i = 0; i < 8; i++) {
      const x = (i * 173) % W, y = hz + 30 + ((i * 59) % Math.max(1, top - hz - 50));
      ctx.beginPath(); ctx.ellipse(x, y, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (!lowPower) {                                                                  // floating islands drifting by
      emoji('🏝️', ((now * 20) % (W + 120)) - 60, hz * 0.3, 34);
      emoji('🎈', W * 0.82 + Math.sin(now) * 10, hz * 0.45 - (now * 10) % 30, 26);
    }
  }
  if (here.name === 'The Museum') {
    const top = pocketTop();
    ctx.fillStyle = '#bcaaa4'; ctx.fillRect(0, hz * 0.12, W, hz * 0.88);              // the gallery wall
    const n = W < 600 ? 2 : Math.max(3, Math.floor(W / 220)), art = ['🌻', '🌊', '🌙', '🍎', '🐈', '⛵'];
    for (let i = 0; i < n; i++) {                                                     // paintings in gold frames
      const fx = (i + 0.5) * W / n, fw = Math.min(90, W / n * 0.5), fh = Math.min(hz * 0.36, fw * 0.8), fy = hz * (W < 600 ? 0.55 : 0.42);
      ctx.fillStyle = '#ffca28'; ctx.fillRect(fx - fw / 2 - 5, fy - fh / 2 - 5, fw + 10, fh + 10);
      ctx.fillStyle = ['#bbdefb', '#c8e6c9', '#ffe0b2', '#e1bee7'][i % 4]; ctx.fillRect(fx - fw / 2, fy - fh / 2, fw, fh);
      emoji(art[i % art.length], fx, fy, fh * 0.6);
    }
    ctx.fillStyle = '#8d6e63'; ctx.fillRect(0, hz - 8, W, 8);                          // skirting board
    ctx.strokeStyle = 'rgba(144,164,174,0.35)'; ctx.lineWidth = 1;                    // marble floor tiles
    ctx.beginPath();
    for (let x = 0; x < W; x += 60) { ctx.moveTo(x, hz); ctx.lineTo(x - 30, top); }
    for (let y = hz + 30; y < top; y += 30) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();
    for (const sx of W < 600 ? [0.5] : [0.2, 0.8]) {                                  // statues on pedestals
      ctx.fillStyle = '#f5f5f5'; ctx.fillRect(W * sx - 18, hz - 8 - 34, 36, 34);
      emoji('🗿', W * sx, hz - 42 - 18, 36);
    }
    ctx.strokeStyle = '#c62828'; ctx.lineWidth = 3; ctx.beginPath();                  // velvet rope
    ctx.moveTo(W * 0.32, hz + 10); ctx.quadraticCurveTo(W * 0.5, hz + 24, W * 0.68, hz + 10); ctx.stroke();
  }
  if (here.name === 'Blossom Garden') {
    const top = pocketTop(), now = performance.now() / 1000;
    for (let i = 0; i < 6; i++) {                                                    // blossom trees
      const tx = (i + 0.5) * W / 6, th = hz * (0.35 + (i % 2) * 0.1);
      ctx.fillStyle = '#6d4c41'; ctx.fillRect(tx - 4, hz - th, 8, th);
      ctx.fillStyle = i % 2 ? '#f48fb1' : '#f8bbd0';
      for (const [dx, dy, r] of [[0, -1, 1], [-0.8, -0.6, 0.8], [0.8, -0.6, 0.8]]) {
        ctx.beginPath(); ctx.arc(tx + dx * th * 0.35, hz - th + dy * th * 0.25, th * 0.3 * r, 0, Math.PI * 2); ctx.fill();
      }
    }
    const py = hz + (top - hz) * 0.62, pw = Math.min(W * 0.22, 160);                 // the koi pond
    ctx.fillStyle = '#4fc3f7'; ctx.beginPath(); ctx.ellipse(W * 0.78, py, pw, pw * 0.28, 0, 0, Math.PI * 2); ctx.fill();
    if (!lowPower) {
      emoji('🐟', W * 0.78 + Math.cos(now * 0.8) * pw * 0.6, py + Math.sin(now * 0.8) * pw * 0.12, 18, Math.sin(now * 0.8) > 0);
      emoji('🐠', W * 0.78 - Math.cos(now * 0.6) * pw * 0.5, py - Math.sin(now * 0.6) * pw * 0.1, 16, Math.sin(now * 0.6) < 0);
    }
    ctx.strokeStyle = '#e53935'; ctx.lineWidth = 6; ctx.beginPath();                  // a little red bridge over it
    ctx.arc(W * 0.78, py + pw * 0.2, pw * 0.4, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    if (!lowPower) {                                                                  // petals blowing in the wind
      for (let i = 0; i < 10; i++) {
        const x = ((i * 157 + now * (40 + wind * 0.8)) % (W + 40) + W + 40) % (W + 40) - 20, y = ((i * 71) + now * 30) % top;
        emoji('🌸', x, y, 12);
      }
    }
  }
  if (here.name === 'The Ice Rink') {
    const top = pocketTop(), now = performance.now() / 1000;
    for (let i = 0; i < 9; i++) emoji('🌲', (i + 0.5) * W / 9, hz - 18, Math.min(44, hz * 0.35));   // snowy pine trees behind
    ctx.fillStyle = '#fff'; ctx.fillRect(0, hz - 4, W, 12);                           // the rink wall
    ctx.fillStyle = '#e53935'; ctx.fillRect(0, hz + 3, W, 3);
    ctx.strokeStyle = 'rgba(144,202,249,0.7)'; ctx.lineWidth = 1.5;                   // skate scratches on the ice
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const y = hz + 20 + ((i * 37) % Math.max(1, top - hz - 30)), x = (i * 131) % W;
      ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 60, y - 12, x + 130, y + 4);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(229,57,53,0.5)'; ctx.lineWidth = 3;                       // red centre line
    ctx.beginPath(); ctx.moveTo(W / 2, hz + 8); ctx.lineTo(W / 2, top); ctx.stroke();
    const bulbs = ['#ff5252', '#ffeb3b', '#69f0ae', '#40c4ff'];                       // twinkly lights along the top
    for (let i = 0; i < Math.ceil(W / 40); i++) {
      ctx.fillStyle = bulbs[(i + Math.floor(lowPower ? 0 : now * 2)) % bulbs.length];
      ctx.beginPath(); ctx.arc(i * 40 + 20, 14 + Math.sin(i) * 4, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (here.name === 'The Space Station') {
    const now = performance.now() / 1000;
    ctx.strokeStyle = '#37474f'; ctx.lineWidth = 2;                                  // metal wall panels
    for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, hz); ctx.stroke(); }
    const n = W < 600 ? 2 : 3;
    for (let i = 0; i < n; i++) {                                                     // round windows with space outside
      const wx = (i + 0.5) * W / n, wy = hz * 0.5, wr = Math.min(hz * 0.32, 70);
      ctx.fillStyle = '#78909c'; ctx.beginPath(); ctx.arc(wx, wy, wr + 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000014'; ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      for (let s = 0; s < 6; s++) ctx.fillRect(wx + Math.cos(s * 2.1 + i) * wr * 0.7, wy + Math.sin(s * 1.7 + i) * wr * 0.7, 2, 2);
      if (i === 1) emoji('🌍', wx + wr * 0.2, wy + wr * 0.15, wr * 0.9);   // Earth!
    }
    for (let i = 0; i < Math.ceil(W / 60); i++) {                                     // blinking control lights
      ctx.fillStyle = (Math.floor(now * 2 + i * 1.3) % 3) ? '#66bb6a' : '#ef5350';
      ctx.fillRect(i * 60 + 20, hz - 10, 8, 5);
    }
    if (!lowPower) emoji('🔧', W * 0.3 + Math.sin(now * 0.5) * 40, hz * 0.2 + Math.sin(now * 0.9) * 8, 22);   // a floating wrench
  }
  if (here.name === 'The Volcano') {
    const top = pocketTop(), now = performance.now() / 1000;
    const vx = W * 0.5, vw = Math.min(W * 0.7, 520), vh = hz * 0.75;
    ctx.fillStyle = '#3e2723'; ctx.beginPath();                                      // the big volcano
    ctx.moveTo(vx - vw / 2, hz); ctx.lineTo(vx - vw * 0.09, hz - vh); ctx.lineTo(vx + vw * 0.09, hz - vh); ctx.lineTo(vx + vw / 2, hz); ctx.fill();
    const glow = 0.75 + Math.sin(now * 3) * 0.2;
    ctx.fillStyle = `rgba(255,112,67,${glow})`; ctx.fillRect(vx - vw * 0.09, hz - vh - 4, vw * 0.18, 8);   // glowing crater
    ctx.strokeStyle = '#ff7043'; ctx.lineWidth = 5; ctx.beginPath();                // lava running down the side
    ctx.moveTo(vx - vw * 0.03, hz - vh); ctx.quadraticCurveTo(vx - vw * 0.12, hz - vh * 0.5, vx - vw * 0.06, hz); ctx.stroke();
    if (!lowPower) {
      ctx.fillStyle = 'rgba(120,110,110,0.5)';                                       // smoke puffs
      for (let i = 0; i < 5; i++) {
        const k = (now * 0.25 + i / 5) % 1;
        ctx.beginPath(); ctx.arc(vx + Math.sin(k * 6 + i) * 18, hz - vh - k * hz * 0.6, 10 + k * 22, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = '#ff5722'; ctx.fillRect(0, top - 14, W, 6);                      // a lava stream near the front
    ctx.fillStyle = 'rgba(255,204,128,0.6)'; ctx.fillRect(0, top - 13, W, 2);
  }
  if (here.name === 'The Stadium') {
    const top = pocketTop(), now = performance.now() / 1000;
    ctx.fillStyle = '#546e7a'; ctx.fillRect(0, hz * 0.45, W, hz * 0.55);             // the stands
    const cols = ['#ef5350', '#ffca28', '#42a5f5', '#fff', '#ab47bc', '#66bb6a'];
    for (let r = 0; r < 4; r++) {                                                    // the crowd (they do the wave!)
      const y0 = hz * (0.52 + r * 0.12);
      for (let i = 0; i < Math.ceil(W / 14); i++) {
        const x = i * 14 + (r % 2) * 7, wave = lowPower ? 0 : Math.max(0, Math.sin(now * 3 - i * 0.25)) * 6;
        ctx.fillStyle = cols[(i * 7 + r * 3) % cols.length];
        ctx.beginPath(); ctx.arc(x, y0 - wave, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = '#37474f';                                                       // floodlights
    for (const fx of W >= 600 ? [0.18, 0.82] : []) {   // (no room on phones)
      ctx.fillRect(W * fx - 3, hz * 0.05, 6, hz * 0.4);
      ctx.fillStyle = '#fff59d'; ctx.fillRect(W * fx - 16, hz * 0.02, 32, 14); ctx.fillStyle = '#37474f';
    }
    ctx.fillStyle = 'rgba(255,255,255,0.18)';                                        // stripes on the grass
    for (let i = 0; i < 8; i += 2) ctx.fillRect(i * W / 8, hz, W / 8, top - hz);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;                   // the field lines
    ctx.beginPath(); ctx.moveTo(W / 2, hz); ctx.lineTo(W / 2, top);
    const cr = Math.max(8, Math.min(70, (top - hz) * 0.35));                        // centre circle (never below 8, even on tiny screens)
    ctx.moveTo(W / 2 + cr, (hz + top) / 2);
    ctx.ellipse(W / 2, (hz + top) / 2, cr, cr * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (here.name === 'The Castle') {
    const now = performance.now() / 1000;
    const cx = W * 0.5, cw = Math.min(300, W * 0.5), ch = hz * 0.55, tw = Math.max(26, cw * 0.16);
    ctx.fillStyle = '#90a4ae'; ctx.fillRect(cx - cw / 2, hz - ch, cw, ch);           // the big stone wall
    ctx.fillStyle = '#78909c';
    for (const tx of [cx - cw / 2 - tw / 2, cx + cw / 2 - tw / 2, cx - tw / 2]) {      // three towers
      const th = tx === cx - tw / 2 ? ch * 1.45 : ch * 1.25;
      ctx.fillRect(tx, hz - th, tw, th);
      for (let k = 0; k < 3; k++) ctx.fillRect(tx + k * tw / 2.5, hz - th - 8, tw / 4, 8);   // bumpy tops
      ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 2; ctx.beginPath();               // flag pole and waving flag
      ctx.moveTo(tx + tw / 2, hz - th - 8); ctx.lineTo(tx + tw / 2, hz - th - 30); ctx.stroke();
      const wave = lowPower ? 0 : Math.sin(now * 4 + tx) * 4;
      ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.moveTo(tx + tw / 2, hz - th - 30);
      ctx.lineTo(tx + tw / 2 + 18, hz - th - 25 + wave); ctx.lineTo(tx + tw / 2, hz - th - 20); ctx.fill();
      ctx.fillStyle = '#78909c';
    }
    for (let k = 0; k < Math.floor(cw / 22); k++) ctx.fillRect(cx - cw / 2 + k * 22, hz - ch - 8, 12, 8);   // bumpy wall top
    ctx.fillStyle = '#4e342e'; ctx.beginPath();                                       // the gate
    ctx.arc(cx, hz - ch * 0.35, Math.min(24, cw * 0.1), Math.PI, 0); ctx.lineTo(cx + Math.min(24, cw * 0.1), hz); ctx.lineTo(cx - Math.min(24, cw * 0.1), hz); ctx.fill();
    ctx.fillStyle = '#4fc3f7'; ctx.fillRect(0, hz + 2, W, 10);                         // the moat
    ctx.fillStyle = '#8d6e63'; ctx.fillRect(cx - 26, hz + 1, 52, 12);                  // drawbridge
  }
  if (here.name === 'The Haunted House') {
    const top = pocketTop(), now = performance.now() / 1000;
    ctx.fillStyle = '#fff9c4'; ctx.beginPath(); ctx.arc(W * 0.82, hz * 0.32, Math.min(34, hz * 0.22), 0, Math.PI * 2); ctx.fill();   // full moon
    const hx = W * 0.5, hw = Math.min(220, W * 0.32), hh = hz * 0.78;               // the creaky old house
    ctx.fillStyle = '#2a1f3d'; ctx.fillRect(hx - hw / 2, hz - hh * 0.65, hw, hh * 0.65);
    ctx.beginPath(); ctx.moveTo(hx - hw / 2 - 12, hz - hh * 0.65); ctx.lineTo(hx, hz - hh); ctx.lineTo(hx + hw / 2 + 12, hz - hh * 0.65); ctx.fill();
    const glow = 0.6 + Math.sin(now * 2) * 0.25;                                     // flickering windows
    ctx.fillStyle = `rgba(255,213,79,${glow})`;
    for (const [fx, fy] of [[-0.3, 0.5], [0.3, 0.5], [-0.3, 0.25], [0.3, 0.25]]) ctx.fillRect(hx + fx * hw - 9, hz - hh * fy - 9, 18, 16);
    ctx.fillStyle = '#120b1f'; ctx.fillRect(hx - 12, hz - hh * 0.2, 24, hh * 0.2);    // door
    ctx.strokeStyle = '#1b1426'; ctx.lineWidth = 4;                                  // bare spooky trees
    for (const tx of [W * 0.12, W * 0.9]) {
      ctx.beginPath(); ctx.moveTo(tx, hz); ctx.lineTo(tx, hz - hh * 0.6);
      ctx.moveTo(tx, hz - hh * 0.4); ctx.lineTo(tx - 22, hz - hh * 0.62); ctx.moveTo(tx, hz - hh * 0.5); ctx.lineTo(tx + 20, hz - hh * 0.7);
      ctx.stroke();
    }
    if (!lowPower) {                                                                  // friendly ghosts and bats floating around
      emoji('👻', W * 0.25 + Math.sin(now * 0.8) * 60, hz * 0.45 + Math.sin(now * 1.7) * 12, 30);
      emoji('👻', W * 0.68 + Math.sin(now * 0.6 + 2) * 50, hz * 0.6 + Math.sin(now * 1.3) * 10, 24);
      emoji('🦇', ((now * 60) % (W + 100)) - 50, hz * 0.25 + Math.sin(now * 5) * 8, 22);
    }
    ctx.fillStyle = 'rgba(200,190,230,0.12)';                                         // low fog over the ground
    ctx.fillRect(0, top - 40, W, 40);
  }
  if (here.name === 'Candy Town') {
    const top = pocketTop(), now = performance.now() / 1000;
    const gum = ['#ef5350', '#ab47bc', '#42a5f5', '#66bb6a', '#ffca28'];             // gumdrop hills
    for (let i = 0; i < 6; i++) {
      const cx = (i + 0.5) * W / 6, r = hz * (0.28 + (i % 3) * 0.08);
      ctx.fillStyle = gum[i % gum.length]; ctx.beginPath(); ctx.arc(cx, hz, r, Math.PI, 0); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(cx - r * 0.35, hz - r * 0.6, r * 0.15, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 5; i++) emoji('🍭', (i + 0.3) * W / 5, hz - 26, Math.min(48, hz * 0.4));   // lollipop trees
    ctx.fillStyle = '#6d4c41'; ctx.fillRect(0, hz + 2, W, 14);                        // a chocolate river
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    for (let x = (now * 30) % 40 - 40; x < W; x += 40) ctx.fillRect(x, hz + 7, 18, 2);
    for (let i = 0; i < 8; i++) {                                                     // candy cane posts
      const x = (i + 0.5) * W / 8;
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 3, hz + 18, 6, 24);
      ctx.fillStyle = '#e53935'; for (let k = 0; k < 4; k++) ctx.fillRect(x - 3, hz + 20 + k * 6, 6, 3);
    }
    if (!lowPower) {                                                                  // sprinkles falling like snow
      const cols = ['#ef5350', '#42a5f5', '#ffee58', '#66bb6a', '#ab47bc'];
      for (let i = 0; i < 24; i++) {
        const x = (i * 71) % W + Math.sin(now + i) * 10, y = (now * (30 + (i % 4) * 8) + i * 43) % top;
        ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(x, y, 6, 2);
      }
    }
  }
  if (here.name === 'The Harbor') {
    const top = pocketTop(), now = performance.now() / 1000;
    ctx.fillStyle = '#1e88e5'; ctx.fillRect(0, hz - 50, W, 50);                      // the sea
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath();   // waves
    for (let x = 0; x <= W; x += 16) ctx.lineTo(x, hz - 44 + Math.sin(x / 25 + now * 2) * 3);
    ctx.stroke();
    const sx = W * 0.6, s = Math.min(1.1, hz / 175);                                  // the pirate ship, rocking on the waves
    ctx.save(); ctx.translate(sx, hz - 30); ctx.rotate(Math.sin(now * 1.3) * 0.05); ctx.scale(s, s);
    ctx.fillStyle = '#5d4037';
    ctx.beginPath(); ctx.moveTo(-110, -10); ctx.lineTo(110, -10); ctx.lineTo(85, 22); ctx.lineTo(-85, 22); ctx.fill();   // hull
    ctx.fillStyle = '#3e2723'; ctx.fillRect(-3, -110, 6, 100);                       // mast
    ctx.fillStyle = '#fafafa';
    ctx.beginPath(); ctx.moveTo(4, -100); ctx.quadraticCurveTo(55, -70, 4, -30); ctx.fill();   // sails
    ctx.beginPath(); ctx.moveTo(-4, -95); ctx.quadraticCurveTo(-45, -70, -4, -40); ctx.fill();
    for (let i = -2; i <= 2; i++) { ctx.fillStyle = '#212121'; ctx.beginPath(); ctx.arc(i * 35, 4, 5, 0, Math.PI * 2); ctx.fill(); }   // cannon holes
    ctx.restore();
    emoji('🏴‍☠️', sx + 4 * s, hz - 30 - 122 * s, 26);
    ctx.fillStyle = '#6d4c41';                                                        // the wooden dock
    for (let y = hz + 14; y < top; y += 22) ctx.fillRect(0, y, W, 2);
    for (const fx of [0.25, 0.75]) {                                                  // cannons on the dock
      const cx = fx * W, cy = hz + 26;
      ctx.fillStyle = '#263238'; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.25); ctx.fillRect(-4, -8, 42, 16); ctx.restore();
      ctx.fillStyle = '#4e342e'; ctx.beginPath(); ctx.arc(cx + 4, cy + 8, 9, 0, Math.PI * 2); ctx.fill();
    }
    emoji('🕊️', ((now * 50) % (W + 100)) - 50, hz * 0.3 + Math.sin(now * 2) * 8, 26);   // a seagull
  }
  if (here.name === 'The Desert') {
    const top = pocketTop(), now = performance.now() / 1000;
    for (const [fx, fs] of [[0.22, 0.9], [0.5, 1.15], [0.74, 0.75]]) {             // pyramids (light side and shady side)
      const cx = fx * W, h = hz * 0.62 * fs, w = h * 1.2;
      ctx.fillStyle = '#e0b15c'; ctx.beginPath(); ctx.moveTo(cx - w, hz); ctx.lineTo(cx, hz - h); ctx.lineTo(cx, hz); ctx.fill();
      ctx.fillStyle = '#c49140'; ctx.beginPath(); ctx.moveTo(cx, hz - h); ctx.lineTo(cx + w, hz); ctx.lineTo(cx, hz); ctx.fill();
    }
    const cx1 = ((now * 18) % (W + 200)) - 100;                                     // camels plodding along
    emoji('🐪', cx1, hz - 14, 40, true); emoji('🐫', cx1 - 50, hz - 12, 36, true);
    ctx.strokeStyle = 'rgba(255,248,225,0.6)'; ctx.lineWidth = 2;                   // sand blowing in the wind
    ctx.beginPath();                                                                 // all drawn in one go (faster)
    if (!lowPower) for (let i = 0; i < 18; i++) {
      const y = hz + ((i * 47) % Math.max(1, top - hz)), x = (now * (160 + (i % 4) * 40) + i * 131) % (W + 80) - 40;
      ctx.moveTo(x, y); ctx.lineTo(x + 22 + (i % 3) * 10, y - 2);
    }
    ctx.stroke();
  }
  if (here.name === 'The Jungle') {
    const top = pocketTop(), now = performance.now() / 1000;
    for (let i = 0; i < 6; i++) emoji('🌴', (i + 0.5) * W / 6, hz - 20, Math.min(70, hz * 0.6));   // jungle trees
    const wx = W * 0.82, ww = Math.min(60, W * 0.08);                                // waterfall
    ctx.fillStyle = '#4fc3f7'; ctx.fillRect(wx, 0, ww, hz + 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2;
    if (!lowPower) for (let i = 0; i < 6; i++) {
      const sx = wx + 6 + i * (ww - 12) / 5, sy = (now * 220 + i * 37) % (hz + 20);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 18); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(179,229,252,0.6)';                                          // splashy pool at the bottom
    ctx.beginPath(); ctx.ellipse(wx + ww / 2, hz + 22, ww, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 3;                                   // hanging vines that sway
    for (let i = 0; i < 7; i++) {
      const vx = (i + 0.3) * W / 7, len = hz * (0.4 + (i % 3) * 0.15), sway = Math.sin(now * 1.2 + i) * 8;
      ctx.beginPath(); ctx.moveTo(vx, 0); ctx.quadraticCurveTo(vx + sway, len / 2, vx + sway * 1.5, len); ctx.stroke();
      emoji('🍃', vx + sway * 1.5, len, 16);
    }
    const px = ((now * 90) % (W + 160)) - 80;                                        // parrots flying across
    emoji('🦜', px, hz * 0.3 + Math.sin(now * 3) * 10, 32, true);
    emoji('🦜', W - ((now * 70 + 400) % (W + 160)) + 80, hz * 0.5 + Math.sin(now * 2.5) * 8, 26);
    const mx = W * 0.3 + Math.sin(now * 1.5) * 40;                                   // a monkey swinging on a vine
    ctx.strokeStyle = '#33691e'; ctx.beginPath(); ctx.moveTo(W * 0.3, 0); ctx.lineTo(mx, hz * 0.55); ctx.stroke();
    emoji('🐒', mx, hz * 0.55 + 12, 30);
  }
  if (here.name === 'The City') {
    const top = pocketTop(), now = performance.now() / 1000;
    emoji('🌙', W * 0.85, hz * 0.3, Math.min(44, hz * 0.35));
    ctx.drawImage(citySkyline(hz), 0, 0);                                            // buildings (drawn once, then reused)
    const signs = [['PIZZA 🍕', '#ff4081'], ['OPEN', '#40c4ff'], ['CINEMA 🎬', '#b388ff']];   // neon signs
    signs.forEach(([text, c], i) => {
      const x = (i + 0.5) * W / signs.length, y = hz - 26, on = Math.sin(now * 3 + i * 2) > -0.8;   // they flicker
      ctx.strokeStyle = on ? c : '#444'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(x - 52, y - 15, 104, 30, 8); ctx.stroke();
      label(text, x, y, 15, on ? c : '#555', false, 'center', 96);
    });
    for (let i = 0; i < 4; i++) {                                                     // street lamps
      const x = (i + 0.5) * W / 4;
      ctx.fillStyle = '#555'; ctx.fillRect(x - 2, hz - 4, 4, 34);
      ctx.fillStyle = 'rgba(255,224,130,0.25)'; ctx.beginPath(); ctx.arc(x, hz - 4, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe082'; ctx.beginPath(); ctx.arc(x, hz - 4, 5, 0, Math.PI * 2); ctx.fill();
    }
    const tx = ((now * 160) % (W + 200)) - 100, tx2 = W - ((now * 120 + 300) % (W + 200)) + 100;   // taxis
    emoji('🚕', tx, hz + 18, 40, true); emoji('🚕', tx2, hz + 30, 36);
    ctx.strokeStyle = 'rgba(180,200,255,0.35)'; ctx.lineWidth = 1;                    // a little rain (all drawn in one go)
    ctx.beginPath();
    if (!lowPower) for (let i = 0; i < 50; i++) {
      const x = (i * 53) % W, y = (now * 420 + i * 47) % top;
      ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 10);
    }
    ctx.stroke();
  }
  if (here.name === 'The Mountain') {
    const top = pocketTop(), now = performance.now() / 1000;
    for (const [fx, fw, fh, c] of [[0.15, 0.5, 0.9, '#b0bec5'], [0.55, 0.6, 1.0, '#90a4ae'], [0.9, 0.45, 0.75, '#b0bec5']]) {
      const cx = fx * W, w = fw * W / 2, h = fh * hz * 0.85;                         // mountains with snowy tops
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(cx - w, hz); ctx.lineTo(cx, hz - h); ctx.lineTo(cx + w, hz); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx - w * 0.3, hz - h * 0.7); ctx.lineTo(cx, hz - h); ctx.lineTo(cx + w * 0.3, hz - h * 0.7); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(144,164,174,0.35)'; ctx.lineWidth = 2;                   // the slope runs downhill to the right
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, hz + i * (top - hz) / 5); ctx.lineTo(W, hz + (i + 0.6) * (top - hz) / 5); ctx.stroke(); }
    for (let i = 0; i < 8; i++) emoji('🌲', (i + 0.5) * W / 8, hz - 12, 34);
    ctx.fillStyle = '#fff';                                                           // falling snow
    ctx.beginPath();                                                                 // all drawn in one go (faster)
    if (!lowPower) for (let i = 0; i < 40; i++) {
      const x = ((i * 61) % W + Math.sin(now + i) * 12 + W) % W, y = (now * (25 + (i % 5) * 8) + i * 37) % top;
      ctx.moveTo(x + 1.5 + (i % 3), y); ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    }
    ctx.fill();
  }
  if (here.name === 'The Reef') {
    const now = performance.now() / 1000, top = pocketTop();
    ctx.fillStyle = 'rgba(79,195,247,0.35)'; ctx.fillRect(0, hz, W, top - hz);    // water over the sand
    ctx.fillStyle = 'rgba(255,255,255,0.08)';                                       // light rays from the surface
    if (!lowPower) for (let i = 0; i < 5; i++) {
      const x = (i + 0.5) * W / 5;
      ctx.beginPath(); ctx.moveTo(x - 20, 0); ctx.lineTo(x + 20, 0); ctx.lineTo(x + 70, top); ctx.lineTo(x + 10, top); ctx.fill();
    }
    const fish = ['🐠', '🐟', '🐡', '🐠'];                                          // fish swimming by
    if (!lowPower) fish.forEach((f, i) => {
      const dir = i % 2 ? 1 : -1, sp = 30 + i * 12;
      const x = ((now * sp * dir + i * 300) % (W + 120) + W + 120) % (W + 120) - 60;
      emoji(f, x, hz * (0.3 + i * 0.15) + Math.sin(now * 2 + i) * 6, 30 + (i % 2) * 8, dir === 1);
    });
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.5;                 // bubbles rising
    ctx.beginPath();                                                                 // all drawn in one go (faster)
    if (!lowPower) for (let i = 0; i < 14; i++) {
      const bx = (i * 97) % W + Math.sin(now * 2 + i) * 6, by = top - ((now * (30 + (i % 4) * 12) + i * 60) % top);
      ctx.moveTo(bx + 2 + (i % 3) * 2, by); ctx.arc(bx, by, 2 + (i % 3) * 2, 0, Math.PI * 2);
    }
    ctx.stroke();
  }
  if (here.name === 'The Moon') {
    ctx.fillStyle = '#fff';                                                         // stars (same spots every time)
    ctx.beginPath();                                                                 // all drawn in one go (faster)
    for (let i = 0; i < 70; i++) {
      const fx = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, fy = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
      const r = (i % 3) * 0.6 + 0.8;
      ctx.moveTo(fx * W + r, fy * hz * 0.95); ctx.arc(fx * W, fy * hz * 0.95, r, 0, Math.PI * 2);
    }
    ctx.fill();
    emoji('🌍', W * 0.82, hz * 0.42, Math.min(64, hz * 0.45));                      // the Earth in the sky
    emoji('🚀', W * 0.14, hz - 38, Math.min(76, hz * 0.6));
    emoji('🚩', W * 0.32, hz - 14, 34);
    const top = pocketTop();
    ctx.fillStyle = '#7d7d7d';                                                      // craters
    for (const [fx, fy, r] of [[0.22, 0.3, 40], [0.55, 0.6, 55], [0.82, 0.25, 30], [0.4, 0.88, 35], [0.92, 0.75, 45]]) {
      ctx.beginPath(); ctx.ellipse(fx * W, hz + fy * (top - hz), r, r * 0.35, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (here.name === 'The Farm') {
    const bh = Math.min(110, hz * 0.8), bw = Math.min(140, W * 0.22), bx = W * 0.06;
    ctx.fillStyle = '#c62828'; ctx.fillRect(bx, hz - bh * 0.7, bw, bh * 0.7);                     // barn
    ctx.fillStyle = '#8e0000';
    ctx.beginPath(); ctx.moveTo(bx - 8, hz - bh * 0.7); ctx.lineTo(bx + bw / 2, hz - bh); ctx.lineTo(bx + bw + 8, hz - bh * 0.7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(bx + bw * 0.3, hz - bh * 0.42, bw * 0.4, bh * 0.42);      // barn door
    ctx.strokeStyle = '#c62828'; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(bx + bw * 0.3, hz - bh * 0.42); ctx.lineTo(bx + bw * 0.7, hz);
    ctx.moveTo(bx + bw * 0.7, hz - bh * 0.42); ctx.lineTo(bx + bw * 0.3, hz); ctx.stroke();
    ctx.fillStyle = '#b0bec5'; ctx.fillRect(bx + bw + 14, hz - bh * 0.95, bw * 0.28, bh * 0.95);   // silo
    ctx.beginPath(); ctx.arc(bx + bw + 14 + bw * 0.14, hz - bh * 0.95, bw * 0.14, Math.PI, 0); ctx.fill();
    for (const [fx, e] of [[0.55, '🐄'], [0.68, '🐑'], [0.8, '🐓']]) emoji(e, fx * W, hz - 16, 34);   // farm animals
    const tx = (performance.now() / 40) % (W + 200) - 100;                                         // tractor driving by
    emoji('🚜', tx, hz - 14, 44, true);
    ctx.fillStyle = '#8d6e63';                                                                     // fence
    for (let x = 10; x < W; x += 40) ctx.fillRect(x, hz - 26, 6, 28);
    ctx.fillRect(0, hz - 22, W, 4); ctx.fillRect(0, hz - 10, W, 4);
    const top = pocketTop();
    for (const [fx, fy] of [[0.25, 0.82], [0.8, 0.7]]) {                                           // hay bales
      const x = fx * W, y = hz + fy * (top - hz);
      ctx.fillStyle = '#f9d976'; ctx.beginPath(); ctx.roundRect(x - 28, y - 18, 56, 30, 6); ctx.fill();
      ctx.strokeStyle = '#c9a43c'; ctx.lineWidth = 2;
      for (const k of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(x + k, y - 18); ctx.lineTo(x + k, y + 12); ctx.stroke(); }
    }
  }
  if (here.name === 'The Mall') {
    const top = pocketTop();
    ctx.strokeStyle = 'rgba(0,0,0,0.07)'; ctx.lineWidth = 2;                       // floor tiles
    for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, hz); ctx.lineTo(x, top); ctx.stroke(); }
    for (let y = hz + 40; y < top; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const sh = Math.min(100, hz * 0.7), count = Math.max(3, Math.floor(W / 180)), sw = W / count;
    const signs = ['👗', '👟', '🍕', '🎮', '🧸', '📚'], colors = ['#ef9a9a', '#90caf9', '#ffcc80', '#ce93d8', '#a5d6a7', '#fff59d'];
    for (let i = 0; i < count; i++) {                                              // shop fronts
      const x = i * sw + 8;
      ctx.fillStyle = colors[i % colors.length]; ctx.fillRect(x, hz - sh, sw - 16, sh);
      ctx.fillStyle = '#cfe8ff'; ctx.fillRect(x + 8, hz - sh * 0.62, sw - 32, sh * 0.62);   // shop window
      emoji(signs[i % signs.length], x + (sw - 16) / 2, hz - sh * 0.8, Math.min(30, sh * 0.32));
    }
    const ex = W * 0.7, eh = sh * 0.95;                                            // escalator
    ctx.fillStyle = '#9e9e9e';
    ctx.beginPath(); ctx.moveTo(ex, hz); ctx.lineTo(ex + 34, hz); ctx.lineTo(ex + 34 + eh * 0.8, hz - eh); ctx.lineTo(ex + eh * 0.8, hz - eh); ctx.fill();
    ctx.strokeStyle = '#616161'; ctx.lineWidth = 2;
    for (let k = 0.1; k < 1; k += 0.12) { ctx.beginPath(); ctx.moveTo(ex + eh * 0.8 * k, hz - eh * k); ctx.lineTo(ex + 34 + eh * 0.8 * k, hz - eh * k); ctx.stroke(); }
  }
  if (here.name === 'The Park') {
    for (let i = 0; i < 7; i++) emoji('🌳', (i + 0.5) * W / 7, hz - 10, 55);
  } else if (here.name === 'The Beach') {
    ctx.fillStyle = '#2b9be0'; ctx.fillRect(0, hz - 45, W, 55);                 // the sea
    ctx.fillStyle = '#7fd0ff'; ctx.fillRect(0, hz - 45, W, 6);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath();            // waves on the sand
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, hz + 10 + Math.sin(x / 30 + performance.now() / 600) * 3);
    ctx.stroke();
    emoji('⛵', W * 0.35, hz - 30, 34); emoji('🐬', W * 0.68, hz - 22, 26);
  } else if (here.name === 'The School') {
    const bh = Math.min(95, hz * 0.65);                                         // shorter on small screens
    ctx.fillStyle = '#c0564b'; ctx.fillRect(0, hz - bh, W, bh);                 // brick building
    ctx.fillStyle = '#9e3f36'; ctx.fillRect(0, hz - bh - 5, W, 8);
    ctx.fillStyle = '#bfe3ff';
    for (let x = 30; x < W - 40; x += 70) {
      if (Math.abs(x + 15 - W / 2) < 50) continue;                            // leave room for the door
      ctx.fillRect(x, hz - bh * 0.84, 30, bh * 0.25); ctx.fillRect(x, hz - bh * 0.47, 30, bh * 0.25);
    }
    ctx.fillStyle = '#6d4c41'; ctx.fillRect(W / 2 - 25, hz - bh * 0.58, 50, bh * 0.58);   // door
  }
  if (here.name === 'The Carnival') {
    const big = Math.min(130, hz * 0.85);
    emoji('🎡', W * 0.18, hz - big * 0.45, big);                                  // Ferris wheel
    emoji('🎢', W * 0.78, hz - big * 0.35, big * 0.8);                            // roller coaster
    for (let i = 0; i < 4; i++) emoji('🎪', (i + 0.5) * W / 4 + 30, hz - 18, Math.min(56, hz * 0.4));
    ctx.strokeStyle = '#333'; ctx.lineWidth = 1.5; ctx.beginPath();               // string lights
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, hz * 0.35 + Math.sin(x / 60) * 10);
    ctx.stroke();
    const colors = ['#ff5252', '#ffd740', '#69f0ae', '#40c4ff', '#e040fb'], blink = Math.floor(performance.now() / 400);
    for (let x = 20, i = 0; x < W; x += 40, i++) {
      ctx.fillStyle = colors[(i + blink) % colors.length];
      ctx.beginPath(); ctx.arc(x, hz * 0.35 + Math.sin(x / 60) * 10 + 4, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (here.name === 'The Zoo') {
    const ch = Math.min(90, hz * 0.65), cw = 110, count = Math.max(2, Math.floor(W / 150));
    for (let i = 0; i < count; i++) {
      const cx = (i + 0.5) * W / count;
      ctx.fillStyle = '#e8d9b0'; ctx.fillRect(cx - cw / 2, hz - ch, cw, ch);         // inside the cage
      const who = ZOO_ANIMALS[i % ZOO_ANIMALS.length];
      emoji(who, cx, hz - ch * 0.4, ch * 0.6, lastShotX > cx);                     // watching your poop
      ctx.fillStyle = '#555';
      for (let x = cx - cw / 2; x <= cx + cw / 2; x += 14) ctx.fillRect(x, hz - ch, 3, ch);   // bars
      ctx.fillRect(cx - cw / 2 - 3, hz - ch - 6, cw + 6, 7);
    }
  }
  if (here.path) {
    ctx.fillStyle = here.path;
    ctx.fillRect(0, hz + (top - hz) * 0.45, W, here.name === 'The School' ? 8 : 26);
  }
  for (const [fx, fy, e, size] of here.deco) emoji(e, fx * W, hz + fy * (top - hz), size);
  drawSeason(here, hz, top);                           // pumpkins in October, snow in December...
}

// The city's buildings and windows never change, so they're drawn once into a picture and reused
// (drawing hundreds of little windows every frame was slow). Redrawn only if the screen size changes.
let skyline = null, skylineKey = '';
function citySkyline(hz) {
  const key = W + 'x' + Math.round(hz);
  if (skyline && skylineKey === key) return skyline;
  skyline = document.createElement('canvas'); skyline.width = W; skyline.height = Math.ceil(hz); skylineKey = key;
  const c = skyline.getContext('2d'), count = Math.max(4, Math.floor(W / 110));
  for (let i = 0; i < count; i++) {
    const bw = W / count, bx = i * bw, bh = hz * (0.55 + ((i * 37) % 40) / 100);
    c.fillStyle = i % 2 ? '#1c1f3f' : '#252850'; c.fillRect(bx + 3, hz - bh, bw - 6, bh);
    c.fillStyle = '#ffe082';
    for (let wy = hz - bh + 10; wy < hz - 14; wy += 16)
      for (let wx = bx + 10; wx < bx + bw - 14; wx += 14)
        if (((wx * 7 + wy * 13) | 0) % 5 < 2) c.fillRect(wx, wy, 6, 8);
  }
  return skyline;
}

// Each place has its own giant boss (same rules everywhere: 3 hits, 10 points).
// [emoji, name, what it wears on its head]
const BOSSES = {
  'The Park':     ['🚶‍♂️', 'Giant Gary', '👑'],
  'The Beach':    ['🏄‍♂️', 'Surf King', '👑'],
  'The School':   ['🚶‍♂️', 'The Principal', '🎓'],
  'The Zoo':      ['🦍', 'Giant Gorilla', '👑'],
  'The Carnival': ['🤹', 'The Great Juggler', '🎩'],
  'The Mall':     ['🚶‍♀️', 'Mega Shopper', '👒'],
  'The Farm':     ['🐄', 'Big Bessie', '👑'],
  'The Moon':     ['🛸', 'Alien Mothership', '👑'],
  'The Reef':     ['🦈', 'Mega Shark', '👑'],
  'The Mountain': ['☃️', 'Giant Snowman', '🎩'],
  'The City':     ['🕺', 'Disco King', '👑'],
  'The Jungle':   ['🐊', 'Croc Boss', '👑'],
  'The Desert':   ['🦂', 'Giant Scorpion', '👑'],
  'The Harbor':   ['🦑', 'The Kraken', '🏴‍☠️'],
  'Candy Town':   ['🧁', 'Cupcake Giant', '🍒'],
  'The Haunted House': ['👻', 'Big Boo', '🎩'],
  'The Castle':   ['🐲', 'Castle Dragon', '👑'],
  'The Stadium':  ['🐻', 'Mega Mascot', '🧢'],
  'The Volcano':  ['🦖', 'Lava Rex', '🔥'],
  'The Space Station': ['🤖', 'Mega Robot', '📡'],
  'The Ice Rink': ['🐧', 'Emperor Penguin', '👑'],
  'Blossom Garden': ['🐼', 'Giant Panda', '🎋'],
  'The Museum':   ['🗿', 'Living Statue', '🎩'],
  'Cloud Kingdom': ['🧞', 'Cloud Genie', '✨'],
  'The Campsite': ['🧌', 'Forest Troll', '🍄'],
  'The Train Station': ['🧑‍✈️', 'Captain Conductor', '🎩'],
  'Wild West Town': ['🏇', 'Rodeo Rider', '🤠'],
  'The Playground': ['🧸', 'Giant Teddy', '🎀'],
  'The Water Park': ['🐋', 'Big Splash', '🕶️'],
  'Pumpkin Patch': ['🦃', 'Giant Turkey', '🎩'],
  'The Aquarium': ['🐙', 'Giant Octopus', '👑'],
  'The North Pole': ['🦌', 'Giant Reindeer', '🎄'],
  'Dino Land':    ['🦕', 'Long-Neck', '🌿'],
  'Mushroom Forest': ['🐛', 'Giant Caterpillar', '🍄'],
  'The Theater':  ['🕴️', 'Magic Man', '🎩'],
  'The Launch Pad': ['🛰️', 'Satellite Sam', '📡'],
  'The Bowling Alley': ['🏋️', 'Strongman Stan', '🎳'],
  'The Bridge':   ['🦬', 'Big Bison', '🎩'],
  'Balloon Festival': ['🦒', 'Giant Giraffe', '🎈'],
  'Twilight Town': ['🦉', 'Big Night Owl', '🌙'],
};
const bossLook = () => BOSSES[place().name] || ['🚶‍♂️', 'Giant boss', '👑'];
