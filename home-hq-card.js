// Home HQ card — a Home Assistant port of wesbos/photo-frame-dashboard.
// One card, several screens (view: today | home | chores | shopping | meals | photos | music | embed), all on a 1280x800 stage scaled to fit.
const HQ_VERSION = '1.11.0';
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/>',
  thermo: '<path d="M14 14V5a2 2 0 0 0-4 0v9a4 4 0 1 0 4 0z"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.2 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.2"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  cloud: '<path d="M7 18.5h10.2a4.3 4.3 0 0 0 .4-8.6A6.2 6.2 0 0 0 5.8 11.6 3.5 3.5 0 0 0 7 18.5z"/>',
  rain: '<path d="M7 15h10.2a4.3 4.3 0 0 0 .4-8.6A6.2 6.2 0 0 0 5.8 8.1 3.5 3.5 0 0 0 7 15z"/><path d="M8.5 18l-1 3M12.5 18l-1 3M16.5 18l-1 3"/>',
  partly: '<path d="M8.5 2.5v1.3M3.4 4.6l.9.9M1.8 9.6h1.3M13.6 4.6l-.9.9"/><path d="M5.3 12.3a4 4 0 0 1 6.9-4.4"/><path d="M9.5 20h8.3a3.6 3.6 0 0 0 .3-7.2 5.2 5.2 0 0 0-9.9 1.4A2.9 2.9 0 0 0 9.5 20z"/>',
  moon: '<path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.2 8.2 0 1 0 20 14.5z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  fog: '<path d="M4 10h16M3 14h18M6 18h12M7 6h10"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  tasks: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 12l3 3 6-6"/>',
  cart: '<path d="M3 4h2.2l2.3 11h10.8L21 8H6.5"/><circle cx="10" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  prev: '<path d="M18 5l-9 7 9 7z"/><path d="M6 5v14"/>',
  next: '<path d="M6 5l9 7-9 7z"/><path d="M18 5v14"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  vol: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  mute: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M23 9l-6 6M17 9l6 6"/>',
  speaker: '<rect x="5" y="2" width="14" height="20" rx="3"/><circle cx="12" cy="14" r="4"/><path d="M12 6h.01"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  open: '<path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M20 14v6H4V4h6"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  minus: '<path d="M5 12h14"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>',
  fan: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="6.2" rx="2.9" ry="4"/><ellipse cx="12" cy="6.2" rx="2.9" ry="4" transform="rotate(120 12 12)"/><ellipse cx="12" cy="6.2" rx="2.9" ry="4" transform="rotate(240 12 12)"/>',
  blinds: '<path d="M3 4h18M5 8h14M5 12h14M5 16h14M12 16v4"/><circle cx="12" cy="21" r=".8"/>',
  garage: '<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-9h10v9M7 15h10M7 18h10"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6z"/>',
  power: '<path d="M12 3v9"/><path d="M6.5 7a8 8 0 1 0 11 0"/>',
  back: '<path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7z"/><path d="M12 9.500l5 5M17 9.500l-5 5"/>',
  fork: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3"/><path d="M17 21v-7M17 14c-2 0-3-2-3-5s1.300-6 3-6z"/>',
  people: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6"/><path d="M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14.600c2.200.8 3.500 2.700 3.500 5.400"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
};
const COND = {
  'clear-night': ['moon', 'Clear'], sunny: ['sun', 'Sunny'], partlycloudy: ['partly', 'Partly cloudy'],
  cloudy: ['cloud', 'Overcast'], fog: ['fog', 'Fog'], rainy: ['rain', 'Rain'], pouring: ['rain', 'Pouring'],
  lightning: ['bolt', 'Storms'], 'lightning-rainy': ['bolt', 'Storms'], snowy: ['snow', 'Snow'],
  'snowy-rainy': ['snow', 'Sleet'], hail: ['snow', 'Hail'], windy: ['wind', 'Windy'], 'windy-variant': ['wind', 'Windy'], exceptional: ['cloud', 'Unusual']
};
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ROUTINES = [
  { id: 'morning', name: 'Morning', range: 'Until 11 AM', from: 0, to: 11 },
  { id: 'after', name: 'Afternoon', range: '11 AM – 5 PM', from: 11, to: 17 },
  { id: 'evening', name: 'Evening', range: '5 PM – bedtime', from: 17, to: 24 }
];
// Grocery aisles (from the original's catalog, plus keywords for things it didn't know about).
const AISLES = ['Produce', 'Bakery', 'Meat & Fish', 'Dairy & Eggs', 'Pantry', 'Frozen', 'Snacks', 'Pharmacy', 'Household', 'Clothing'];
const AISLE_WORDS = [
  ['Produce', /apple|avocado|banana|spinach|berr|broccoli|carrot|cucumber|garlic|grape|lemon|lime|onion|potato|tomato|lettuce|pepper|celery|fruit|veg|salad|herb|cilantro|melon|peach|pear|orange|squash|corn/],
  ['Bakery', /bread|bagel|croissant|sourdough|tortilla|bun|roll|muffin|cake|donut|pita/],
  ['Meat & Fish', /bacon|chicken|beef|steak|salmon|shrimp|pork|turkey|sausage|ham|fish|tuna|hot dog|deli/],
  ['Dairy & Eggs', /butter|cheddar|cheese|cream|egg|yogurt|yoghurt|milk|parmesan|sour cream/],
  ['Frozen', /frozen|ice cream|pizza|waffle|popsicle|nugget/],
  ['Snacks', /chip|cracker|chocolate|goldfish|granola|popcorn|pretzel|cookie|candy|fruit snack|snack/],
  ['Pharmacy', /benefiber|pepto|tylenol|motrin|advil|ibuprofen|vitamin|band.?aid|medicine|allergy|zyrtec|claritin|cough|antacid|tums|fiber|probiotic|sunscreen|diaper|wipes|toothbrush/],
  ['Household', /soap|detergent|pod|garbage|trash|paper towel|toilet|toothpaste|cleaner|sponge|foil|ziploc|bag|battery|batteries|bleach|lysol|tissue|kleenex|napkin/],
  ['Clothing', /tights|jammies|pajama|sock|shirt|pants|shoe|underwear|jacket|leggings/],
  ['Pantry', /bean|cereal|coffee|flour|honey|syrup|oil|sauce|peanut|rice|pasta|rigatoni|spaghetti|sugar|tea|soup|spice|salt|vinegar|oat|broth|ketchup|mustard|mayo|jam|jelly/]
];
const USUALS = ['Milk', 'Eggs', 'Bananas', 'Bread', 'Apples', 'Coffee', 'Yogurt', 'Cheese', 'Butter', 'Strawberries', 'Chicken breasts', 'Paper towels'];
const SUGGEST = ['Apples', 'Avocados', 'Bananas', 'Baby spinach', 'Blueberries', 'Broccoli', 'Carrots', 'Cucumber', 'Grapes', 'Lemons', 'Onions', 'Potatoes', 'Strawberries', 'Tomatoes', 'Bread', 'Bagels', 'Tortillas', 'Hamburger buns', 'Bacon', 'Chicken breasts', 'Chicken thighs', 'Ground beef', 'Salmon', 'Butter', 'Cheddar', 'Cream cheese', 'Eggs', 'Greek yogurt', 'Milk', 'Oat milk', 'Black beans', 'Cereal', 'Coffee', 'Flour', 'Honey', 'Olive oil', 'Pasta sauce', 'Peanut butter', 'Rice', 'Spaghetti', 'Sugar', 'Frozen peas', 'Ice cream', 'Pizza', 'Waffles', 'Chips', 'Crackers', 'Goldfish crackers', 'Granola bars', 'Popcorn', 'Dish soap', 'Dishwasher pods', 'Garbage bags', 'Laundry detergent', 'Paper towels', 'Toilet paper', 'Toothpaste'];

const icon = (n, s = 24) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hm = d => (d.getHours() % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0');
const ap = d => d.getHours() >= 12 ? 'PM' : 'AM';
const hr = d => (d.getHours() % 12 || 12) + (d.getMinutes() ? ':' + String(d.getMinutes()).padStart(2, '0') : '') + ' ' + ap(d);
const range = (a, b) => (ap(a) === ap(b) ? hm(a) : hm(a) + ' ' + ap(a)) + ' – ' + hm(b) + ' ' + ap(b);
const dayStart = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const mins = m => { m = Math.max(0, Math.round(m)); if (m < 60) return m + ' min'; const h = Math.floor(m / 60), r = m % 60; return h + ' hr' + (r ? ' ' + r + ' min' : ''); };
const hexRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const inkFor = h => { const [r, g, b] = hexRgb(h); return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#111111' : '#FFFFFF'; };
const pstyle = c => `--c:${c};--c-rgb:${hexRgb(c).join(' ')};--c-ink:${inkFor(c)}`;
const clean = t => String(t || '').replace(/^[A-Z]{1,2}\s+-\s+/, '');
const parseDate = s => { if (!s) return null; if (/^\d{4}-\d{2}-\d{2}$/.test(s)) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); } return new Date(s); };
const choreTitle = t => String(t || '').replace(/^\d+\.\s*/, '');
const choreOrder = t => { const m = /^(\d+)\./.exec(t || ''); return m ? +m[1] : 999; };
const choreDone = c => c.status === 'completed' || !!c.completed_at || !!c.completed_on;
const aisleOf = name => { const n = String(name).toLowerCase(); const hit = AISLE_WORDS.find(([, re]) => re.test(n)); return hit ? hit[0] : 'Other'; };
// Mealie text can hold Markdown or HTML and its times are free text ("45 minutes", "PT1H30M"). Show both plainly.
const plain = s => String(s == null ? '' : s).replace(/<br\s*\/?>|<\/p>/gi, '\n').replace(/<[a-z/!][^>]*>/gi, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/^\s{0,3}#{1,6}\s+/gm, '').replace(/(\*\*|__)(.+?)\1/g, '$2').replace(/&nbsp;/g, ' ').replace(/&#39;/g, '’').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const cookTime = (secs, txt) => {
  if (secs > 0) return mins(secs / 60);
  const iso = /^P(?:T(?=\d))(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?$/i.exec(String(txt || '').trim());
  return iso ? mins((+iso[1] || 0) * 60 + (+iso[2] || 0)) : String(txt || '').trim();
};
const isoDay = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);

const CSS = `
:host{display:block;position:relative;width:100%;height:var(--hq-height,calc(100vh - var(--header-height,56px)));overflow:hidden;background:#F2EEE6}
*,*::before,*::after{box-sizing:border-box}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
input{font:inherit;color:inherit}
ul{margin:0;padding:0;list-style:none}
h1,h2,p{margin:0;font-weight:inherit}
.i{flex:none;display:block}
.stage{--paper:#F2EEE6;--paper-2:#E8E2D5;--card:#FBF9F4;--ink:#111;--ink-rgb:17 17 17;--ink-2:#3B3934;--mute:#7A756B;--line:#D6CFC0;--alert:#E5261E;
 --c:var(--ink);--c-rgb:var(--ink-rgb);--c-ink:#fff;--sans:'Archivo','Roboto Condensed',Roboto,system-ui,sans-serif;--serif:'Instrument Serif','Noto Serif',Georgia,serif;--r:18px;
 position:absolute;left:50%;top:50%;width:1280px;height:800px;margin:-400px 0 0 -640px;transform-origin:50% 50%;background:var(--paper);overflow:hidden;display:grid;grid-template-columns:76px 1fr;
 font-family:var(--sans);font-size:20px;color:var(--ink);-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}
.num{font-stretch:62%;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.serif{font-family:var(--serif);font-weight:400;letter-spacing:-.01em}
.serif i,i.serif{font-style:italic}
.label{font-size:15px;font-weight:700;font-stretch:80%;letter-spacing:.09em;text-transform:uppercase;color:var(--mute);line-height:1.2;display:flex;align-items:center;gap:6px}
.label--light{color:rgba(255,255,255,.72)}.label--on{color:var(--c-ink);opacity:.8}
.rail{display:flex;flex-direction:column;padding:8px 0 12px;border-right:2px solid var(--ink);background:var(--paper);z-index:5}
.rail-item{height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:12px;font-weight:700;font-stretch:70%;letter-spacing:.07em;text-transform:uppercase;color:var(--ink-2)}
.rail-item ha-icon{--mdc-icon-size:26px}
.rail-item.is-active{background:var(--ink);color:var(--paper)}
.rail-item:active{background:var(--paper-2)}
.rail-clock{margin-top:auto;padding:10px 0;text-align:center;line-height:1}
.rail-clock b{display:block;font-size:24px;font-weight:800;font-stretch:62%;font-variant-numeric:tabular-nums}
.rail-clock span{font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--mute)}
.view{position:relative;padding:24px;overflow:hidden;min-width:0}
.view--embed{padding:16px 20px;user-select:text;-webkit-user-select:text}
.embed{height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;border-radius:var(--r)}
.embed::-webkit-scrollbar{display:none}
.embed>*{display:block;min-height:100%}
.embed.fill>*{height:100%}
.card{background:var(--card);border-radius:var(--r);padding:18px 20px;position:relative}
button.card{display:block;width:100%}
button.card:active,.h-hero:active,.h-photo:active{transform:scale(.985)}
.avatar{flex:none;display:inline-grid;place-items:center;border-radius:50%;background:var(--c);color:var(--c-ink);font-weight:900;font-stretch:70%;line-height:1;padding-top:.22em;background-size:cover;background-position:center}
.avatar--away{background-color:transparent;color:var(--c);box-shadow:inset 0 0 0 3px var(--c)}
.dots{display:inline-flex;gap:4px;align-items:center}
.dots i{width:22px;height:22px;border-radius:50%;background:var(--c)}
.pill{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:999px;background:var(--ink);color:var(--paper);font-size:16px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.btn{min-height:64px;padding:0 28px;display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:999px;border:2px solid var(--ink);font-size:18px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase}
.btn:active{transform:scale(.96)}
.btn--ghost{background:transparent}
.seg{display:inline-flex;background:var(--paper-2);border-radius:999px;padding:4px;gap:2px}
.seg button{min-height:56px;padding:0 22px;border-radius:999px;font-size:17px;font-weight:800;font-stretch:75%;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-2);white-space:nowrap;text-align:center}
.seg button.is-on{background:var(--ink);color:var(--paper)}
.seg button .num{font-size:19px;opacity:.6;margin-left:4px}
.ring-bg{fill:none;stroke:rgb(var(--c-rgb) / .18);stroke-width:6}
.ring-fg{fill:none;stroke:var(--c);stroke-width:6;stroke-linecap:round}
/* toasts + sheets */
.toasts{position:absolute;left:76px;right:0;bottom:24px;display:flex;justify-content:center;pointer-events:none;z-index:60}
.toast{pointer-events:auto;min-height:72px;max-width:760px;padding:0 10px 0 24px;display:flex;align-items:center;gap:14px;background:var(--ink);color:#fff;border-radius:20px;font-size:20px;box-shadow:0 18px 40px rgba(0,0,0,.25);transform:translateY(140%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.toast.is-in{transform:none}
.toast-msg{padding:18px 12px 18px 0}
.toast--error{background:var(--alert)}
.toast-undo{min-height:56px;padding:0 22px;margin-left:6px;display:inline-flex;align-items:center;gap:8px;border-radius:14px;background:rgba(255,255,255,.14);font-size:17px;font-weight:800;font-stretch:75%;letter-spacing:.08em;text-transform:uppercase}
.toast.no-undo{padding-right:28px}
.sheet-layer{position:absolute;inset:0;z-index:50;pointer-events:none}
.sheet-layer.is-open{pointer-events:auto}
.sheet-scrim{position:absolute;inset:0;background:rgba(17,17,17,.45);opacity:0;transition:opacity .2s}
.sheet-layer.is-open .sheet-scrim{opacity:1}
.sheet{position:absolute;left:50%;top:50%;width:720px;max-height:720px;overflow:auto;background:var(--paper);border-radius:28px;transform:translate(-50%,-44%) scale(.97);opacity:0;box-shadow:0 30px 80px rgba(0,0,0,.35);transition:transform .25s,opacity .2s}
.sheet-layer.is-open .sheet{transform:translate(-50%,-50%);opacity:1}
.sheet-x{position:absolute;right:14px;top:14px;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.08)}
.sheet-pad{padding:34px 36px 32px}
.sheet-h{font-size:52px;line-height:1;margin:6px 0 22px}
.who-row{display:flex;gap:18px;justify-content:center;flex-wrap:wrap}
.who-btn{display:flex;flex-direction:column;align-items:center;gap:10px;font-size:20px;font-weight:800;padding:8px;border-radius:18px}
.who-btn:active{background:var(--paper-2)}
/* ---------------- today */
.home{height:100%;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:184px 1fr;gap:16px}
.h-clock{grid-column:1/5;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:6px;border-bottom:3px solid var(--ink)}
.h-time{font-size:150px;line-height:.78;letter-spacing:-.035em;display:flex;align-items:flex-start}
.h-ampm{font-size:28px;font-weight:800;letter-spacing:.06em;margin:6px 0 0 10px}
.h-date{font-size:24px;margin-top:14px;font-family:var(--serif)}
.h-date b{font-family:var(--sans);font-weight:800;font-stretch:75%;text-transform:uppercase;letter-spacing:.06em;font-size:20px;margin-right:6px}
.h-weather{grid-column:5/10;border-bottom:3px solid var(--ink);padding:0 8px 6px;display:flex;flex-direction:column;justify-content:flex-end}
.h-wx-top{display:flex;align-items:center;gap:12px;flex:none}
.h-wx-temp{font-size:76px;line-height:.8;letter-spacing:-.03em}
.h-wx-meta{display:flex;flex-direction:column;font-size:17px;margin-left:4px}
.h-wx-meta b{font-weight:800;font-stretch:80%;text-transform:uppercase;letter-spacing:.06em;font-size:16px}
.h-wx-meta span{color:var(--mute);font-variant-numeric:tabular-nums;white-space:pre}
.h-wx-say{flex:none;font-family:var(--serif);font-size:22px;line-height:1.25;margin:4px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-wx-say b{font-weight:400;font-style:italic}
.h-wx-hours{display:grid;grid-template-columns:repeat(7,1fr);flex:none}
.h-hr{display:flex;flex-direction:column;align-items:center;gap:0;font-size:16px;line-height:1.15}
.h-hr-l{font-size:14px;font-weight:700;color:var(--mute);text-transform:uppercase;margin-bottom:6px}
.h-hr-i{height:24px;display:grid;place-items:center}
.h-hr b{font-weight:800;font-stretch:70%}
.h-hr.is-wet .h-hr-i{color:#1F6FEB}
.h-presence{grid-column:10/13;display:flex;flex-direction:column;justify-content:space-between;border-bottom:3px solid var(--ink);padding:2px 0 10px}
.h-who{display:flex;align-items:center;gap:10px;min-width:0;width:100%}
.h-who>span:not(.avatar){flex:1;display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
.h-who b{font-size:18px;font-weight:800;white-space:nowrap;flex:none}
.h-who small{font-size:14px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.h-main{grid-column:1/8;display:grid;grid-template-rows:232px 1fr;gap:16px;min-height:0}
.h-hero-slot{display:grid}
.h-hero{display:flex;align-items:stretch;gap:20px;width:100%;background:var(--c);color:var(--c-ink);border-radius:var(--r);padding:22px 26px;overflow:hidden;position:relative}
.h-hero-main{flex:1;display:flex;flex-direction:column;min-width:0}
.h-hero-title{font-size:72px;line-height:.95;margin:8px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-hero-title.is-long{font-size:42px;line-height:1.02;margin:6px 0 4px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.h-hero-meta{font-size:19px;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-hero-foot{margin-top:auto;display:flex;align-items:center;gap:14px;min-width:0}
.h-hero-foot .dots i{box-shadow:0 0 0 3px var(--c)}
.h-hero-count{font-size:150px;line-height:.78;letter-spacing:-.04em;text-align:right;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;flex:none}
.h-hero-count small{font-size:22px;letter-spacing:.1em;text-transform:uppercase;font-stretch:80%;margin-top:10px}
.h-hero--empty{background:var(--ink);color:var(--paper);flex-direction:column;justify-content:center}
.h-hero--empty .h-hero-title{white-space:normal;font-size:56px;line-height:1.1;overflow:visible;margin:10px 0 16px}
.h-hero--empty i{font-style:italic}
.h-lanes{display:grid;grid-template-columns:repeat(var(--lanes,4),1fr);gap:12px;min-height:0;overflow:hidden}
.h-lane{display:flex;flex-direction:column;gap:6px;min-width:0;border-top:6px solid var(--c);padding-top:10px}
.h-lane-head{display:flex;align-items:center;gap:8px;margin-bottom:4px}
.h-lane-head b{font-size:18px;font-weight:800;font-stretch:80%;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-ev{width:100%;min-width:0;overflow:hidden;display:flex;flex-direction:column;gap:1px;min-height:60px;padding:7px 12px;border-radius:12px;background:rgb(var(--c-rgb) / .12)}
.h-ev-t{font-size:16px;font-weight:800;font-stretch:70%;font-variant-numeric:tabular-nums;color:var(--ink-2)}
.h-ev-n{display:block;width:100%;font-size:18px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-ev.is-now{background:var(--c);color:var(--c-ink)}
.h-ev.is-now .h-ev-t{color:inherit;text-transform:uppercase;letter-spacing:.08em}
.h-free{font-size:21px;color:var(--mute);padding:6px 2px;line-height:1.1}
.h-free i{font-style:italic}
.h-more{min-height:36px;margin-top:auto;font-size:16px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2);padding:0 12px}
.h-side{grid-column:8/13;display:grid;grid-template-rows:1fr 142px 150px;gap:16px;min-height:0}
.h-photo{position:relative;border-radius:var(--r);overflow:hidden;background:var(--paper-2);display:block;width:100%}
.h-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
.h-photo .ph-pair{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:4px;background:var(--card)}
.h-photo .ph-pair img{position:static;object-position:50% 25%}
.h-photo img.ph-bg{filter:blur(28px) brightness(.8);transform:scale(1.15)}
.h-photo img.ph-fg{object-fit:contain;object-position:50% 50%}
.h-photo-cap{position:absolute;left:0;right:0;bottom:0;padding:40px 18px 14px;background:linear-gradient(0deg,rgba(0,0,0,.6),rgba(0,0,0,0));color:#fff;display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.h-photo-cap b{font-size:14px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.h-photo-cap span{font-family:var(--serif);font-size:20px;font-style:italic;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-chores{display:flex;flex-direction:column;gap:8px}
.h-rings{display:flex;justify-content:space-between}
.h-ring{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px}
.h-ring .num{position:absolute;top:0;left:0;width:64px;height:64px;display:grid;place-items:center;font-size:20px}
.h-ring span{font-size:14px;font-weight:700;color:var(--ink-2)}
.h-ring.is-done .ring-bg{fill:var(--c);stroke:var(--c)}
.h-ring.is-done .num{color:var(--c-ink)}
.h-ring.is-empty .num{color:var(--mute)}
.h-duo{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.h-shop,.h-status{display:flex;flex-direction:column;gap:4px;overflow:hidden}
.h-shop.card,.h-status.card{padding:14px 18px}
.h-stat{display:flex;align-items:baseline;gap:8px}
.h-stat .num{font-size:48px;line-height:.9}
.h-stat small{font-size:16px;color:var(--mute)}
.h-recent li{font-size:16px;display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;line-height:1.35}
.h-recent i{width:8px;height:8px;border-radius:50%;background:var(--ink);flex:none}
.h-st-row{display:flex;align-items:center;gap:8px;font-size:17px;line-height:1.1;min-height:30px;width:100%;text-align:left}
.h-st-row b{font-size:24px}
.h-st-row span{color:var(--ink-2);min-width:0;line-height:1.08}
.h-st-row svg{flex:none}
.h-st-row.is-warn{color:#B45F00;font-weight:800}
.h-st-row.is-warn span{color:inherit}
/* ---------------- chores */
.tasks{height:100%;display:flex;flex-direction:column}
.t-head{display:flex;align-items:center;gap:24px;margin-bottom:18px;flex:none}
.t-title{margin-right:auto}
.t-title h1{font-size:64px;line-height:.95}
.t-progress{display:flex;align-items:center;gap:12px}
.t-progress>.num{font-size:64px;line-height:.8}
.t-progress small{font-size:32px;color:var(--mute)}
.t-bar{width:120px;height:12px;border-radius:6px;background:var(--paper-2);overflow:hidden}
.t-bar i{display:block;height:100%;background:var(--ink);border-radius:6px}
.ch-lanes{flex:1;min-height:0;display:grid;grid-template-columns:repeat(var(--lanes,5),1fr);gap:12px}
.ch-lane{display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--card);border-radius:var(--r);overflow:hidden;position:relative}
.ch-head{display:flex;align-items:center;gap:8px;padding:14px 10px 14px 12px;background:var(--c);color:var(--c-ink)}
.ch-head>div:nth-child(2){display:flex;flex-direction:column;flex:1;min-width:0;line-height:1.1}
.ch-head b{font-size:19px;font-weight:800;font-stretch:62%;text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ch-head .avatar{background-color:var(--c-ink);color:var(--c)}
.ch-stars{display:inline-flex;align-items:center;gap:4px;font-size:22px}
.ch-stars .num{font-size:24px}
.ch-stars .i{fill:currentColor;stroke:none}
.ch-sub{font-size:14px;opacity:.85;font-weight:600}
.ch-ring{position:relative;width:46px;height:46px;flex:none}
.ch-ring .ring-bg{stroke:rgba(255,255,255,.3)}
.ch-ring .ring-fg{stroke:var(--c-ink)}
.ch-ring .num{position:absolute;inset:0;display:grid;place-items:center;font-size:15px}
.ch-list{flex:1;min-height:0;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:8px;scrollbar-width:none}
.ch-list::-webkit-scrollbar{display:none}
.ch{flex:none;display:flex;align-items:center;gap:10px;min-height:74px;padding:8px 10px 8px 8px;border-radius:14px;background:var(--paper);text-align:left;position:relative;width:100%}
.ch:active{transform:scale(.97)}
.ch-emoji{position:relative;width:54px;height:54px;border-radius:14px;flex:none;display:grid;place-items:center;font-size:30px;background:rgb(var(--c-rgb) / .14);box-shadow:inset 0 0 0 2px rgb(var(--c-rgb) / .35);color:var(--c)}
.ch-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.ch-text b{font-size:18px;font-weight:700;line-height:1.15;overflow-wrap:anywhere}
.ch-text small{display:inline-flex;align-items:center;gap:4px;font-size:14px;font-weight:700;color:var(--mute)}
.ch-text small .i{color:#E8A200;fill:currentColor;stroke:none}
.ch-check{position:absolute;inset:0;border-radius:14px;display:grid;place-items:center;background:var(--c);opacity:0;transform:scale(.6);transition:opacity .2s,transform .25s}
.ch-check svg{fill:none;stroke:var(--c-ink);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.ch.is-checking .ch-check,.ch.is-done .ch-check{opacity:1;transform:none}
.ch.is-checking{background:rgb(var(--c-rgb) / .16)}
.ch.is-done{background:transparent}
.ch.is-done .ch-text b{text-decoration:line-through;text-decoration-thickness:2px;color:var(--mute)}
.ch.is-done .ch-emoji{box-shadow:none}
.ch-emoji ha-icon{--mdc-icon-size:30px}
.ch.is-claimed{background:rgb(var(--c-rgb) / .10);box-shadow:inset 0 0 0 2px rgb(var(--c-rgb) / .45)}
.ch.is-claimed .ch-check{opacity:.55;transform:none}
.ch-text small.ch-wait{color:#B45F00}
.ch-text small.ch-wait .i{color:#B45F00;fill:none;stroke:currentColor}
.sheet-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
.btn--solid{background:var(--ink);color:var(--paper)}
.ch-none{font-size:22px;color:var(--mute);padding:12px 6px}
.ch-alldone{font-size:40px;text-align:center;padding:6px 0 4px;color:var(--c)}
/* ---------------- shopping */
.shop{height:100%;display:grid;grid-template-columns:1fr 440px;grid-template-rows:auto 1fr;gap:16px 24px}
.s-head{grid-column:1/-1;display:flex;align-items:center;gap:24px}
.s-head h1{font-size:64px;line-height:.95}
.s-count{margin-right:auto;font-size:22px;color:var(--mute);padding-top:22px}
.s-count .num{font-size:34px;color:var(--ink)}
.s-list{min-height:0;overflow-y:auto;padding-bottom:110px;scrollbar-width:none}
.s-list::-webkit-scrollbar{display:none}
.s-cat{margin-bottom:14px}
.s-cat-h{display:flex;justify-content:space-between;padding:6px 4px 8px;border-bottom:2px solid var(--ink);margin-bottom:4px}
.s-row{display:flex;align-items:center;min-height:76px;border-bottom:1px solid var(--line)}
.s-row.is-flash{background:rgb(255 196 92 / .45)}
.s-hit{flex:1;min-width:0;align-self:stretch;display:flex;align-items:center;gap:14px;padding:0 10px 0 4px}
.s-box{width:40px;height:40px;border-radius:12px;flex:none;display:grid;place-items:center;color:transparent;box-shadow:inset 0 0 0 3px var(--line)}
.s-name{flex:1;min-width:0;display:flex;flex-direction:column}
.s-name b{font-size:23px;font-weight:700;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s-name small{font-size:16px;color:var(--mute)}
.s-store{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:5px 9px;border-radius:6px;background:var(--ink);color:var(--paper);white-space:nowrap}
.s-row.is-checking .s-box{background:var(--ink);color:var(--paper);box-shadow:none;transform:scale(1.12)}
.s-row.is-checking .s-name b{color:var(--mute);text-decoration:line-through;text-decoration-thickness:3px}
.s-empty{font-size:48px;line-height:1.05;color:var(--mute);padding:80px 0;text-align:center}
.s-drawer{margin-top:18px;border-radius:var(--r);background:var(--paper-2);overflow:hidden}
.s-drawer-h{width:100%;min-height:68px;padding:0 22px;display:flex;align-items:center;justify-content:space-between;font-size:21px;font-weight:700}
.s-drawer-h>span:first-child{display:flex;align-items:center;gap:10px}
.s-drawer-h .num{font-size:24px}
.s-drawer-list{padding:0 12px 16px;display:flex;flex-direction:column;gap:4px}
.s-got{min-height:60px;padding:0 12px;display:flex;align-items:center;justify-content:space-between;font-size:20px;color:var(--mute);text-decoration:line-through;border-radius:12px;width:100%}
.s-got .label{text-decoration:none}
.s-got:active{background:var(--line)}
.s-clear{margin-top:8px;align-self:flex-start}
.s-side{min-height:0;display:flex;flex-direction:column;gap:18px}
.s-add{background:var(--ink);color:#fff;border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:14px}
.s-input-wrap{display:flex;align-items:center;gap:12px;height:80px;padding:0 20px;border-radius:14px;background:#fff;color:var(--ink)}
.s-input{flex:1;min-width:0;height:100%;border:0;outline:none;background:transparent;font-size:28px;font-weight:600;-webkit-user-select:text;user-select:text}
.s-input::placeholder{color:#AAA59B;font-weight:500}
.s-suggest{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}
.s-usuals{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:8px;flex:1;min-height:0}
.s-tile{display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;border-radius:14px;background:var(--card);text-align:left;min-height:64px;min-width:0}
.s-tile:active{transform:scale(.94)}
.s-tile b{font-size:19px;font-weight:800;font-stretch:75%;line-height:1.05;text-transform:uppercase;letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis}
.s-tile span{display:flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.06em}
.s-tile.is-on{background:var(--ink);color:var(--paper)}
.s-tile.is-on span{color:inherit;opacity:.85}
.s-ac{display:flex;flex-direction:column;gap:8px}
.s-ac-row{display:flex;align-items:center;gap:12px;min-height:72px;padding:0 18px 0 22px;border-radius:14px;background:var(--card);width:100%}
.s-ac-row b{flex:1;font-size:22px}
.s-ac-row--new{background:transparent;box-shadow:inset 0 0 0 2px var(--line)}
.view--photos{padding:24px 24px 0}
.photos{height:100%;display:flex;flex-direction:column}
.p-head{margin-bottom:14px}
.p-title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:520px}
.p-meta{display:flex;align-items:center;gap:12px;text-align:left}
.p-meta>.num{font-size:64px;line-height:.8}
.p-meta>span{display:flex;flex-direction:column;font-size:24px;color:var(--ink-2);line-height:1.1}
.p-meta small{display:flex;align-items:center;gap:5px;font-size:14px;font-weight:700;font-stretch:80%;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);margin-top:4px}
.p-play{min-height:64px;padding:0 26px;border-radius:999px;background:var(--ink);color:var(--paper);display:inline-flex;align-items:center;gap:10px;font-size:17px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase}
.p-play[hidden]{display:none}
.p-scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;margin:0 -24px;padding:0 24px 24px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.p-scroll::-webkit-scrollbar{display:none}
.p-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(212px,1fr));gap:8px}
.p-month{grid-column:1/-1;font-size:34px;line-height:1;margin:14px 2px 4px}
.p-month:first-child{margin-top:0}
.p-tile{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--paper-2);display:block;width:100%}
.p-tile img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .35s}
.p-tile img.is-in{opacity:1}
.p-tile:active{transform:scale(.97)}
.p-new{position:absolute;left:8px;top:8px;padding:4px 9px;border-radius:999px;background:var(--alert);color:#fff;font-size:12px;font-weight:800;font-stretch:75%;letter-spacing:.08em;text-transform:uppercase}
.p-empty{grid-column:1/-1;padding:80px 0;text-align:center;font-size:40px;display:flex;flex-direction:column;gap:10px;color:var(--ink-2)}
.p-empty small{font-family:var(--sans);font-size:18px;color:var(--mute)}
.p-viewer{position:absolute;inset:0;z-index:40;background:#0c0c0c;opacity:0;transition:opacity .25s;touch-action:none}
.p-viewer[hidden]{display:none}
.p-viewer.is-open{opacity:1}
.p-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .6s}
.p-img.is-on{opacity:1}
.p-x,.p-nav,.p-bar{transition:opacity .3s}
.p-viewer.is-bare .p-x,.p-viewer.is-bare .p-nav,.p-viewer.is-bare .p-bar,.p-viewer.is-playing .p-nav,.p-viewer.is-playing .p-x{opacity:0;pointer-events:none}
.p-x{position:absolute;right:20px;top:20px;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);color:#fff}
.p-nav{position:absolute;top:50%;margin-top:-48px;width:96px;height:96px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.12);color:#fff}
.p-nav--prev{left:24px}.p-nav--next{right:24px}
.p-bar{position:absolute;left:0;right:0;bottom:0;padding:60px 32px 26px;display:flex;align-items:flex-end;gap:20px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.6))}
.p-cap{margin-right:auto;display:flex;flex-direction:column;gap:4px}
.p-cap b{font-size:40px;line-height:1}
.p-cap span{font-size:16px;font-weight:700;font-stretch:80%;letter-spacing:.08em;text-transform:uppercase;opacity:.75}
.p-toggle{min-height:60px;padding:0 24px;border-radius:999px;background:rgba(255,255,255,.16);display:inline-flex;align-items:center;gap:10px;font-size:17px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase}
.embed iframe.ingress{display:block;width:100%;height:100%;border:0;border-radius:var(--r);background:var(--card)}
.ingress-err{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;color:var(--ink-2);padding:40px}
.ingress-err .serif{font-size:48px;color:var(--ink)}
.ingress-err small{font-size:20px;max-width:640px;line-height:1.35}
.view--music{padding:24px}
.music{height:100%;display:grid;grid-template-columns:minmax(0,1fr) 400px;grid-template-rows:minmax(0,1fr) 296px;gap:18px}
.mu-now{grid-column:1;grid-row:1;display:flex;flex-direction:column;padding:22px 26px;min-height:0;overflow:hidden}
.mu-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.mu-body{display:flex;gap:26px;min-height:0;flex:1}
.mu-left{width:228px;flex:none;display:flex;flex-direction:column;gap:12px}
.mu-art{width:228px;height:228px;flex:none;border-radius:16px;overflow:hidden;background:var(--paper-2);box-shadow:0 10px 30px rgba(0,0,0,.18)}
.mu-art img{width:100%;height:100%;object-fit:cover;display:block}
.mu-art-ph{width:100%;height:100%;display:grid;place-items:center;color:var(--mute)}
.mu-meta{flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden}
.mu-meta>*{flex-shrink:0}
.mu-title{font-size:44px;line-height:1.08;padding-bottom:.04em;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mu-artist{font-size:22px;font-weight:700;margin-top:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-artist.mu-hint{font-weight:500;color:var(--mute);margin-top:14px}
.mu-album{font-size:18px;color:var(--mute);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-prog{margin-top:auto;padding:14px 0 4px;cursor:pointer}
.mu-bar{height:8px;border-radius:4px;background:var(--paper-2);overflow:hidden}
.mu-bar i{display:block;height:100%;width:0;background:var(--ink);border-radius:4px;transition:width .9s linear}
.mu-times{display:flex;justify-content:space-between;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--mute);margin-top:6px}
.mu-ctrls{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px}
.mu-c{position:relative;width:68px;height:68px;border-radius:50%;display:grid;place-items:center;color:var(--ink)}
.mu-c:active{transform:scale(.94)}
.mu-c--sm{width:56px;height:56px;color:var(--mute)}
.mu-c--sm.is-on{color:var(--ink);background:var(--paper-2)}
.mu-c--main{width:84px;height:84px;background:var(--ink);color:var(--paper)}
.mu-c sup{position:absolute;right:12px;top:10px;font-size:12px;font-weight:900}
.mu-vol{display:flex;align-items:center;gap:8px}
.mu-vol .mu-c{width:44px;height:44px}
.mu-vol input{flex:1;min-width:0;height:36px;accent-color:var(--ink)}
.mu-vol b{width:30px;text-align:right;font-size:16px;font-variant-numeric:tabular-nums}
.mu-group{border-top:2px solid var(--line);margin-top:14px;padding-top:12px;display:flex;align-items:center;gap:14px;min-width:0}
.mu-group .label{flex:none}
.mu-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;min-width:0}
.mu-chip{flex:none;min-height:48px;padding:0 16px 0 12px;border-radius:999px;border:2px solid var(--line);display:inline-flex;align-items:center;gap:6px;font-size:16px;font-weight:700;white-space:nowrap}
.mu-chip.is-on{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.mu-side{grid-column:2;grid-row:1/3;display:flex;flex-direction:column;min-height:0}
.mu-side-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.mu-edit{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:999px;background:var(--paper-2);font-size:14px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.mu-list{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;gap:8px}
.mu-row{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 10px;border-radius:16px;background:var(--card);min-height:76px;cursor:pointer;border:2px solid transparent}
.mu-row.is-sel{border-color:var(--ink)}
.mu-row.is-off{opacity:.45}
.mu-row-art{position:relative;width:56px;height:56px;flex:none;border-radius:10px;overflow:hidden;background:var(--paper-2);display:grid;place-items:center;color:var(--mute)}
.mu-row-art img{width:100%;height:100%;object-fit:cover}
.mu-row-t{flex:1;min-width:0;display:flex;flex-direction:column}
.mu-row-t b{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-row-t small{font-size:15px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-row-pp{width:52px;height:52px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--paper-2)}
.mu-row.is-on .mu-row-pp{background:var(--ink);color:var(--paper)}
.mu-eq{position:absolute;inset:auto 0 0 0;height:22px;display:flex;align-items:flex-end;justify-content:center;gap:3px;padding-bottom:4px;background:linear-gradient(transparent,rgba(0,0,0,.55))}
.mu-eq b{width:4px;background:#fff;border-radius:2px;animation:mu-eq 1s ease-in-out infinite}
.mu-eq b:nth-child(2){animation-delay:-.4s}.mu-eq b:nth-child(3){animation-delay:-.7s}
@keyframes mu-eq{0%,100%{height:4px}50%{height:14px}}
.mu-hidden-n{align-self:center;margin-top:4px;padding:8px 16px;font-size:14px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}
.mu-lib{grid-column:1;grid-row:2;padding:16px 20px;display:flex;flex-direction:column;min-height:0}
.mu-lib-h{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
.mu-lib .seg button{min-height:48px;font-size:15px}
.mu-browse{display:inline-flex;align-items:center;gap:8px;min-height:52px;padding:0 20px;border-radius:999px;border:2px solid var(--ink);font-size:15px;font-weight:800;font-stretch:75%;letter-spacing:.06em;text-transform:uppercase}
.mu-shelf{flex:1;display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;min-height:0}
.mu-item{flex:none;width:150px;display:flex;flex-direction:column;text-align:left;gap:2px}
.mu-item-art{position:relative;width:150px;height:150px;border-radius:12px;overflow:hidden;background:var(--paper-2);margin-bottom:6px}
.mu-item-art span{position:absolute;inset:0;display:grid;place-items:center;color:var(--mute)}
.mu-item-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mu-item b{font-size:16px;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mu-item small{font-size:14px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-item:active{transform:scale(.97)}
.mu-empty{color:var(--mute);font-size:18px;padding:20px 4px}
.mu-empty.serif{font-size:40px;color:var(--ink-2);margin:auto}
.mu-ed{display:flex;flex-direction:column;gap:8px}
.mu-ed-row{display:grid;grid-template-columns:44px 1fr;grid-template-rows:auto auto;column-gap:14px;align-items:center;text-align:left;padding:12px 16px;border-radius:16px;background:var(--card);min-height:72px}
.mu-ed-box{grid-row:1/3;width:40px;height:40px;border-radius:10px;border:2px solid var(--line);display:grid;place-items:center}
.mu-ed-row.is-on .mu-ed-box{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.mu-ed-row b{font-size:20px}
.mu-ed-row small{font-size:14px;color:var(--mute)}
.mu-ed-row:not(.is-on) b{color:var(--mute)}
/* ---------------- home controls */
.view--home{padding:24px}
.hc{height:100%;display:grid;grid-template-columns:228px minmax(0,1fr) 326px;gap:22px}
.hc-nav{display:flex;flex-direction:column;gap:12px;min-height:0}
.hc-sum{flex:none;min-height:104px;padding:14px 16px;border-radius:var(--r);background:var(--card);display:flex;flex-direction:column}
.hc-sum:active{transform:scale(.97)}
.hc-sum b{font-size:44px;line-height:.95;margin-top:4px}
.hc-sum b small{font-family:var(--sans);font-size:16px;font-weight:600;font-stretch:100%;letter-spacing:0;margin-left:6px;color:var(--ink-2)}
.hc-sum.is-on{background:#FFC45C}.hc-sum.is-on .label{color:rgba(0,0,0,.6)}
.hc-rooms{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;gap:4px}
.hc-rooms::-webkit-scrollbar{display:none}
.hc-room{flex:1 0 56px;max-height:74px;padding:0 12px 0 14px;border-radius:14px;display:flex;align-items:center;gap:8px;width:100%}
.hc-room b{flex:1;min-width:0;font-size:19px;font-weight:700;line-height:1.05}
.hc-room small{flex:none;font-size:14px;font-weight:800;font-stretch:80%;letter-spacing:.04em;text-transform:uppercase;color:var(--mute)}
.hc-room small.is-lit{padding:5px 9px;border-radius:999px;background:#FFC45C;color:#111}
.hc-room small.is-warn{padding:5px 9px;border-radius:999px;background:#FF9F1C;color:#111}
.hc-room:active{background:var(--paper-2)}
.hc-room.is-sel{background:var(--ink);color:var(--paper)}
.hc-room.is-sel small:not(.is-lit):not(.is-warn){color:rgba(255,255,255,.7)}
.hc-main{display:flex;flex-direction:column;min-width:0;min-height:0}
.hc-head{flex:none;min-height:82px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;padding-bottom:12px;border-bottom:3px solid var(--ink);margin-bottom:14px}
.hc-head h1{font-size:60px;line-height:1;white-space:nowrap}
.hc-head h1.is-long{font-size:46px}
.hc-head .btn{min-height:56px;padding:0 20px;font-size:16px;flex:none;white-space:nowrap}
.hc-grid{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(132px,164px);align-content:start;gap:10px}
.hc-grid::-webkit-scrollbar{display:none}
.tile{position:relative;overflow:hidden;min-height:124px;padding:14px 16px;border-radius:18px;background:var(--card);display:flex;flex-direction:column;justify-content:space-between;touch-action:pan-y;width:100%}
.tile[data-hold],.hc-arm{touch-action:none}
.tile:active{transform:scale(.98)}
.tile-fill{position:absolute;left:0;top:0;bottom:0;width:var(--lvl,0%);background:#FFC45C}
.tile-icon,.tile-name,.tile-state{position:relative;z-index:1}
.tile-icon{color:var(--mute)}
.tile-icon ha-icon{--mdc-icon-size:28px;display:block}
.tile-name{font-size:18px;font-weight:700;line-height:1.1;margin-top:auto;padding-top:6px}
.tile-state{min-height:28px;font-size:19px;font-weight:800;margin-top:4px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile-state.num{font-size:28px;line-height:1;color:var(--ink-2)}
.tile-state small{display:block;font-family:var(--sans);font-size:13px;font-weight:700;font-stretch:100%;color:var(--mute);letter-spacing:.03em;text-transform:uppercase;margin-top:3px;overflow:hidden;text-overflow:ellipsis}
.tile.is-idle .tile-state{color:var(--mute)}
.tile.is-on{background:#FFF1D0}.tile.is-on .tile-icon{color:var(--ink)}
.tile--fan .tile-fill{background:#9FDCCB}.tile--fan.is-on{background:#DDF3EC}
.tile--blind .tile-fill{background:#BFD6F2}.tile--blind.is-on{background:#E4EEFA}
.tile--tv.is-on,.tile--switch.is-on{background:#E3DAF7}
.tile.is-warn{background:#FF9F1C}.tile.is-warn .tile-icon{color:var(--ink)}.tile.is-warn .tile-state small{color:rgba(0,0,0,.65)}
.tile.is-moving{background:repeating-linear-gradient(-45deg,#FF9F1C 0 14px,#FFB347 14px 28px)}
.tile.is-off{opacity:.5}
.tile.is-drag{transform:scale(1.02);box-shadow:0 10px 30px rgba(0,0,0,.15)}
.pend{position:absolute;right:14px;top:14px;width:10px;height:10px;border-radius:50%;background:var(--ink);z-index:2}
.hold-ring{position:absolute;right:12px;top:12px;width:40px;height:40px;transform:rotate(-90deg)}
.hold-ring circle{fill:none;stroke:currentColor;stroke-width:4;stroke-dasharray:107;stroke-dashoffset:107;stroke-linecap:round}
.is-holding .hold-ring circle{stroke-dashoffset:0;transition:stroke-dashoffset 1s linear}
.tile.is-holding{background:var(--paper-2)}
.hc-side{display:flex;flex-direction:column;gap:14px;min-height:0}
.hc-alarm,.hc-doors{flex:none;background:var(--card);border-radius:var(--r);padding:16px 18px}
.hc-alarm.is-armed{background:var(--ink);color:#fff}.hc-alarm.is-armed .label{color:rgba(255,255,255,.72)}
.hc-alarm.is-alert{background:var(--alert);color:#fff}.hc-alarm.is-alert .label{color:rgba(255,255,255,.85)}
.hc-alarm h2{font-size:38px;line-height:1;margin:6px 0 12px;display:flex;align-items:center;gap:10px}
.hc-arms{display:flex;gap:8px}
.hc-arm{position:relative;overflow:hidden;flex:1;min-height:64px;padding:0 14px;border-radius:14px;border:2px solid currentColor;text-align:left;font-size:17px;font-weight:800;font-stretch:80%;letter-spacing:.05em;text-transform:uppercase;line-height:1.1}
.hc-arm small{display:block;font-size:12px;font-weight:700;letter-spacing:.03em;opacity:.65;margin-top:2px}
.hc-arm .hold-ring{right:8px;top:10px}
.hc-arm--full{text-align:center;background:#fff;color:#111;border-color:#fff}
.hc-arm:active{transform:scale(.98)}
.hc-climate{flex:none;background:var(--ink);color:#fff;border-radius:var(--r);padding:16px 18px 18px;display:flex;flex-direction:column;gap:12px}
.th-main{display:flex;align-items:center;justify-content:space-between}
.th-btn{width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center}
.th-btn:active{transform:scale(.92);background:rgba(255,255,255,.25)}
.th-btn[disabled]{opacity:.25}
.th-set{text-align:center}
.th-set .num{font-size:96px;line-height:.82;letter-spacing:-.03em;display:block}
.th-set .num.is-range{font-size:48px;line-height:1.2}
.th-set small{font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.65}
.th-now{display:flex;align-items:center;justify-content:space-between;font-size:15px;color:rgba(255,255,255,.75)}
.th-now b{font-size:21px;color:#fff}
.th-verb{padding:6px 12px;border-radius:999px;font-size:14px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;background:rgba(255,255,255,.15);color:#fff}
.th-verb--heating{background:#E0560B}.th-verb--cooling{background:#1F6FEB}
.hc-climate .seg{display:flex;background:rgba(255,255,255,.12)}
.hc-climate .seg button{flex:1;padding:0;color:rgba(255,255,255,.8);min-height:52px;font-size:16px}
.hc-climate .seg button.is-on{background:#fff;color:#111}
.hc-doors .label{justify-content:space-between;margin-bottom:4px}
.hc-doors .label b{color:var(--ink)}
.hc-door{width:100%;min-height:48px;display:flex;align-items:center;gap:10px;font-size:18px;font-weight:700;border-top:1px solid var(--line)}
.hc-door span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hc-door small{font-size:15px;font-weight:700;color:var(--mute)}
.hc-door.is-warn small{padding:4px 10px;border-radius:999px;background:#FF9F1C;color:#111}
.hc-door:active{background:var(--paper-2)}
.sheet-p{font-size:21px;line-height:1.35;color:var(--ink-2);margin-bottom:22px}
.sheet-p b{color:var(--ink)}
.slide-confirm{position:relative;height:88px;border-radius:999px;background:var(--paper-2);overflow:hidden;touch-action:none}
.sc-label{position:absolute;inset:0;display:grid;place-items:center;font-size:20px;font-weight:800;font-stretch:80%;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2);padding-left:60px}
.sc-fill{position:absolute;left:0;top:0;bottom:0;width:88px;border-radius:999px;background:#FF9F1C}
.sc-knob{position:absolute;left:6px;top:6px;width:76px;height:76px;border-radius:50%;background:var(--ink);color:var(--paper);display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.25);touch-action:none;cursor:grab}
.hc-lights{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-height:430px;overflow-y:auto;scrollbar-width:none;margin-bottom:20px}
.hc-opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.hc-opts button{min-height:76px;padding:0 12px;border-radius:16px;background:var(--card);font-size:20px;font-weight:700;text-align:center}
.hc-opts button.is-on{background:var(--ink);color:var(--paper)}
.hc-pad{display:grid;grid-template-columns:repeat(3,112px);gap:12px;justify-content:center}
.hc-pad button{height:84px;border-radius:20px;background:var(--card);font-size:36px;font-weight:800;font-stretch:75%;display:grid;place-items:center}
.hc-pad button:active{background:var(--line)}
.hc-pad button.is-go{background:var(--ink);color:var(--paper)}
.hc-pad[data-busy] button{opacity:.4;pointer-events:none}
.hc-pin{height:46px;display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:16px;font-size:19px;color:var(--ink-2)}
.hc-pin i{width:16px;height:16px;border-radius:50%;background:var(--ink)}
.hc-pin.is-bad{color:var(--alert);font-weight:800}
/* ---------------- meals */
.view--meals{padding:24px}
.ml{height:100%;display:flex;flex-direction:column}
.ml .t-head{margin-bottom:16px}
.ml-days{color:var(--ink-2)}
.ml-note{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 18px;border-radius:999px;background:#FF9F1C;font-size:17px;font-weight:700}
.ml-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:22px}
.ml-hero{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;border-radius:var(--r);overflow:hidden;background:#FFC45C;color:var(--ink);text-align:left}
button.ml-hero:active{transform:scale(.99)}
.ml-hero .label{color:rgba(0,0,0,.65)}
.ml-hero.is-empty{background:var(--ink);color:var(--paper)}
.ml-hero.is-empty .label{color:rgba(255,255,255,.72)}
.ml-pic{flex:1 1 0;min-height:0;position:relative;background:rgba(0,0,0,.08)}
.ml-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.ml-hero-t{flex:none;display:flex;flex-direction:column;padding:26px 28px;min-height:0}
.ml-hero:not(.has-pic) .ml-hero-t{flex:1}
.ml-hero h2{font-size:76px;line-height:.98;margin:12px 0 0;padding-bottom:.06em;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.ml-hero h2.is-long{font-size:54px;line-height:1.02}
.ml-hero.has-pic h2{font-size:48px;line-height:1.02;-webkit-line-clamp:3}
.ml-hero h2 i{font-style:italic}
.ml-hero p{font-size:20px;line-height:1.35;margin-top:14px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.ml-hero.has-pic p{-webkit-line-clamp:2}
.ml-with{font-size:20px;font-weight:700;margin-top:14px;line-height:1.3}
.ml-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin-top:auto;padding-top:20px;font-size:18px;font-weight:700}
.ml-foot span{display:inline-flex;align-items:center;gap:8px}
.ml-foot .pill{margin-left:auto}
.ml-list{min-height:0;display:grid;grid-template-rows:repeat(6,minmax(0,1fr));border-top:3px solid var(--ink)}
.ml-row{display:flex;align-items:center;gap:20px;width:100%;min-width:0;min-height:0;overflow:hidden;padding:0 8px 0 4px;border-bottom:1px solid var(--line);text-align:left}
button.ml-row:active{background:var(--paper-2)}
.ml-date{flex:none;width:112px;display:flex;align-items:center;gap:12px}
.ml-date .num{font-size:52px;line-height:.9;min-width:48px;text-align:right}
.ml-what{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.ml-what b{font-size:34px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ml-what b.is-long{font-size:26px;line-height:1.08;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ml-what small{font-size:17px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ml-row.is-open .num,.ml-row.is-open .ml-what b{color:var(--mute)}
.ml-row.is-open .ml-what b{font-style:italic;font-size:28px}
.ml-time{flex:none;font-size:17px;font-weight:700;color:var(--ink-2);display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.ml-row>.i{color:var(--mute)}
.ml-state{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}
.ml-state .serif{font-size:52px;line-height:1.05}
.ml-state small{font-size:20px;color:var(--mute);max-width:640px;line-height:1.35}
.sheet.is-wide{width:1000px;max-height:744px;overflow:hidden;display:flex;flex-direction:column}
.ml-sheet{display:flex;flex-direction:column;min-height:0;padding:30px 36px 0}
.ml-sheet .sheet-h{margin:6px 60px 10px 0;font-size:48px;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;flex:none;padding-bottom:.06em}
.ml-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 60px 18px 0;flex:none}
.ml-tabs button{min-height:48px;padding:0 18px;border-radius:999px;border:2px solid var(--line);font-size:16px;font-weight:700;max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ml-tabs button.is-on{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.ml-facts{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:18px;font-weight:700;color:var(--ink-2);margin-bottom:14px;flex:none}
.ml-facts span{display:inline-flex;align-items:center;gap:8px}
.ml-scroll{min-height:0;overflow-y:auto;scrollbar-width:none;padding-bottom:32px;-webkit-overflow-scrolling:touch}
.ml-scroll::-webkit-scrollbar{display:none}
.ml-desc{font-size:20px;line-height:1.4;color:var(--ink-2);margin-bottom:18px;white-space:pre-line}
.ml-cols{display:grid;grid-template-columns:340px minmax(0,1fr);gap:34px;border-top:3px solid var(--ink);padding-top:16px}
.ml-ing li{font-size:19px;line-height:1.3;padding:9px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}
.ml-ing li.label,.ml-steps li.label{padding:16px 0 6px;border:0;font-size:15px;display:block}
.ml-steps li{display:flex;gap:16px;font-size:21px;line-height:1.4;padding:0 0 16px;overflow-wrap:anywhere;white-space:pre-line}
.ml-steps .num{flex:none;width:30px;font-size:30px;line-height:1}
.ml-wait{font-size:20px;color:var(--mute);padding:20px 0 28px}
`;

class HomeHQCard extends HTMLElement {
  setConfig(config) {
    const view = config.view || 'today';
    if (view === 'embed' && !config.card && !config.ingress) throw new Error('home-hq-card: view embed needs a card (or ingress: an app slug)');
    if (view === 'photos' && !config.album) throw new Error('home-hq-card: view photos needs album (the iCloud Shared Album photos sensor)');
    if (view === 'home' && !(config.rooms || []).some(r => (r.controls || []).length)) throw new Error('home-hq-card: view home needs rooms, each with a list of controls');
    if (view === 'meals' && !config.mealie_entry) throw new Error('home-hq-card: view meals needs mealie_entry (the config entry id of the Mealie integration)');
    if (!['shopping', 'embed', 'photos', 'music', 'home', 'meals'].includes(view) && (!config.people || !config.people.length)) throw new Error('home-hq-card: define at least one entry under people');
    this._config = config;
    this._view = view;
    this._people = (config.people || []).map((p, i) => ({
      id: 'p' + i, name: p.name, person: p.person, calendars: [].concat(p.calendar || p.calendars || []),
      chores: p.chores, chores_list: p.chores_list, stars: p.stars, skylight: p.skylight || p.name,
      helper: p.choreops_helper, choreops: p.choreops_name || p.name,
      match: [].concat(p.match || []).map(r => new RegExp(r, 'i')), color: p.color || ['#2AA7DF', '#E8559A', '#14B39A', '#F2C318', '#8C6CE0', '#F27A2E'][i % 6], picture: p.picture
    }));
    this._anyone = config.anyone ? { id: 'any', name: config.anyone.name || 'Anyone', chores: config.anyone.chores, chores_list: config.anyone.chores_list, color: config.anyone.color || '#111111', anyone: true } : null;
    this._shared = (config.shared_calendars || []).map(s => (typeof s === 'string' ? { entity: s } : s));
    this._family = { name: 'Everyone', color: config.family_color || '#111111' };
    this._routines = config.routines || ROUTINES;
    this._approvers = [].concat(config.approvers || []);
    this._lists = [].concat(config.lists || (config.shopping ? [{ entity: config.shopping, name: 'Groceries' }] : [])).map(l => (typeof l === 'string' ? { entity: l, name: 'List' } : l));
    this._ui = { routine: null, store: 'all', query: '', drawer: false };
    this._optim = {};
    this._ml = { plan: null, days: [], error: null, recipes: {}, open: null };
    this._ph = { list: null, sort: 'added', idx: -1, playing: false, sig: '' };
  }
  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._init();
    if (this._child) this._child.hass = hass;
    const sig = this._watched().map(e => { const s = hass.states[e]; return s ? s.last_updated : '-'; }).join('|');
    if (sig !== this._sig) {
      const listSig = this._lists.map(l => { const s = hass.states[l.entity]; return s ? s.state + s.last_updated : '-'; }).join('|');
      this._sig = sig;
      if (listSig !== this._listSig) { this._listSig = listSig; this._fetchShopping(); }
      if (this._view === 'today' && this._config.photo_album) { const a = hass.states[this._config.photo_album], tSig = a ? a.state + '|' + a.attributes.newest_id : '-'; if (tSig !== this._tileSig) { this._tileSig = tSig; this._fetchTilePhotos(); } }
      if (this._view === 'photos') { const a = hass.states[this._config.album], aSig = a ? a.state + '|' + a.attributes.newest_id : '-'; if (aSig !== this._ph.sig) { this._ph.sig = aSig; this._fetchPhotos(); } }
      this._paint();
    }
  }
  _watched() {
    const c = this._config, ids = [c.weather, c.photo, c.lock, c.climate, c.album, c.photo_album];
    this._lists.forEach(l => ids.push(l.entity));
    if (this._view === 'music' && this._hass) ids.push(...this._muAll());
    if (this._view === 'home') ids.push(...this._hcIds());
    this._lanes().forEach(p => {
      ids.push(p.person, p.chores, p.stars, p.helper);
      const h = p.helper && this._hass && this._hass.states[p.helper];
      ((h && h.attributes.chores) || []).forEach(c => ids.push(c.eid));
    });
    return ids.filter(Boolean);
  }
  _lanes() { return this._anyone ? [...this._people, this._anyone] : this._people; }
  _init() {
    if (!document.getElementById('home-hq-fonts')) {
      const l = document.createElement('link');
      l.id = 'home-hq-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Instrument+Serif:ital@0;1&display=swap';
      document.head.appendChild(l);
    }
    const root = this.attachShadow({ mode: 'open' });
    const here = (location && location.pathname) || '';
    const rail = (this._config.nav || []).map(n => {
      const on = n.active != null ? n.active : (n.path && (here === n.path || here.startsWith(n.path + '/')));
      return `<button class="rail-item${on ? ' is-active' : ''}" data-nav="${esc(n.path || '')}"><ha-icon icon="${esc(n.icon || 'mdi:circle')}"></ha-icon><span>${esc(n.label || '')}</span></button>`;
    }).join('');
    root.innerHTML = `<style>${CSS}</style><div class="stage"><nav class="rail">${rail || `<button class="rail-item is-active">${icon('home', 26)}<span>Today</span></button>`}<div class="rail-clock"></div></nav>
      <main class="view"></main><div class="toasts"></div><div class="sheet-layer"></div></div>`;
    this._root = root;
    this._$ = s => root.querySelector(s);
    this._$$ = s => Array.from(root.querySelectorAll(s));
    this._mount();
    root.addEventListener('click', e => this._onClick(e));
    this._events = []; this._hourly = []; this._daily = []; this._shop = [];
    this._ro = new ResizeObserver(() => this._fit());
    this._ro.observe(this);
    window.addEventListener('resize', () => this._fit());
    setTimeout(() => this._fit(), 300);
  }
  _mount() {
    const v = this._$('.view');
    if (this._view === 'embed') { v.classList.add('view--embed'); v.innerHTML = `<div class="embed${this._config.fill ? ' fill' : ''}"></div>`; this._mountEmbed(); return; }
    if (this._view === 'chores') { v.innerHTML = '<div class="tasks"></div>'; return; }
    if (this._view === 'photos') { this._mountPhotos(v); return; }
    if (this._view === 'music') { this._mountMusic(v); return; }
    if (this._view === 'home') { this._hcInit(); this._mountHome(v); return; }
    if (this._view === 'meals') { this._mountMeals(v); return; }
    if (this._view === 'shopping') {
      v.innerHTML = `<div class="shop"><header class="s-head"><div><div class="label">Shared list</div><h1 class="serif">Shopping</h1></div><div class="s-count"></div><div class="seg s-stores"></div></header>
        <div class="s-list"></div><aside class="s-side"><div class="s-add"><label class="s-input-wrap">${icon('plus', 30)}<input class="s-input" placeholder="Add an item…" autocomplete="off" enterkeyhint="done"></label></div><div class="s-suggest"></div></aside></div>`;
      const input = this._$('.s-input');
      input.addEventListener('input', () => { this._ui.query = input.value; this._paintSuggest(); });
      input.addEventListener('keydown', e => { if (e.key === 'Enter' && input.value.trim()) { this._addItem(input.value); input.blur(); } });
      return;
    }
    v.innerHTML = `<div class="home" style="--lanes:${this._people.length}">
        <div class="h-clock"></div><div class="h-weather"></div><div class="h-presence"></div>
        <div class="h-main"><div class="h-hero-slot"></div><div class="h-lanes"></div></div>
        <div class="h-side"><button class="h-photo" ${this._config.photo_album ? `data-nav="${esc(this._config.photos_path || '')}"` : `data-info="${esc(this._config.photo || '')}"`}></button>
          <button class="h-chores card" data-nav="${esc(this._config.chores_path || '')}"></button>
          <div class="h-duo"><button class="h-shop card" data-nav="${esc(this._config.shopping_path || '')}"></button><div class="h-status card"></div></div>
        </div></div>`;
  }
  // Host any other Lovelace card inside the stage, so every screen shares the same rail, scale and palette.
  async _mountEmbed() {
    const box = this._$('.embed');
    if (this._config.ingress) return this._mountIngress(box);
    try {
      const helpers = await window.loadCardHelpers();
      const build = () => {
        const el = helpers.createCardElement(this._config.card);
        this._unscale(el, box);
        el.addEventListener('ll-rebuild', ev => { ev.stopPropagation(); build(); }, { once: true });
        if (this._hass) el.hass = this._hass;
        box.innerHTML = ''; box.appendChild(el); this._child = el;
      };
      build();
    } catch (err) { box.innerHTML = `<div class="s-empty serif">Couldn’t load this screen</div>`; console.warn('home-hq-card: embed failed', err); }
  }
  // An app's own web UI (e.g. Music Assistant), the way HA's sidebar panel shows it: open an ingress session,
  // set its cookie, iframe the app and keep the session alive. Supervisor only allows this for admin users.
  async _mountIngress(box) {
    for (let i = 0; i < 50 && !this._hass; i++) await new Promise(r => setTimeout(r, 100));
    const slug = this._config.ingress, ws = (endpoint, method, data) => this._hass.callWS({ type: 'supervisor/api', endpoint, method, ...(data ? { data } : {}) });
    try {
      const info = await ws(`/addons/${slug}/info`, 'get');
      const { session } = await ws('/ingress/session', 'post');
      document.cookie = `ingress_session=${session};path=/api/hassio_ingress/;SameSite=Strict${location.protocol === 'https:' ? ';Secure' : ''}`;
      box.innerHTML = `<iframe class="ingress" src="${esc(info.ingress_url)}" allow="autoplay; fullscreen; clipboard-write" title="${esc(info.name || slug)}"></iframe>`;
      clearInterval(this._ingT);
      this._ingT = setInterval(() => ws('/ingress/validate_session', 'post', { session }).catch(() => {}), 60000);
    } catch (err) {
      console.warn('home-hq-card: ingress failed', err);
      box.innerHTML = `<div class="ingress-err"><span class="serif">This needs an admin account</span><small>Home Assistant only lets admin users open an app's own screen. Sign this display in as an admin, or use the Music screen.</small></div>`;
    }
  }
  // Cards that size themselves from window measurements (e.g. Daylight Calendar's compact_height) see the
  // stage's zoomed screen pixels. Translate their "space below me" into stage pixels so they fit without scrolling.
  _unscale(el, box) {
    const orig = el.getCompactMaxHeight;
    if (typeof orig !== 'function') return;
    el.getCompactMaxHeight = (top = null) => {
      if (orig.call(el, top) == null) return null;
      const b = box.getBoundingClientRect();
      const t = Math.max(top != null ? top : el.getBoundingClientRect().top, b.top);
      return Math.max(180, Math.floor((b.bottom - t) / (this._scale || 1)) - 4);
    };
  }
  connectedCallback() {
    this._tick = setInterval(() => { this._minute(); if (this._view === 'home') this._hcIdle(); }, 15000);
    this._slow = setInterval(() => this._fetchAll(), (this._config && this._config.refresh_minutes || 5) * 60000);
    if (this._config && this._config.photo_album) { clearInterval(this._tileT); this._tileT = setInterval(() => this._nextTilePhoto(), Math.max(5, this._config.photo_seconds || 30) * 1000); }
    if (this._hass) { this._fetchAll(); this._fit(); }
    else setTimeout(() => this._hass && this._fetchAll(), 500);
  }
  disconnectedCallback() { if (this._view === 'home') this._hcLeave(); if (this._ml && this._ml.close) this._ml.close(); clearInterval(this._tick); clearInterval(this._slow); clearInterval(this._tileT); clearInterval(this._muT); clearInterval(this._ingT); if (this._ph) { clearTimeout(this._ph.timer); this._ph.playing = false; } }
  // Fill from the card's top edge to the bottom of the window, whether or not HA's header is showing.
  _fitHeight() {
    if (this._config && this._config.height) { this.style.height = this._config.height; return; }
    const h = Math.max(300, Math.round(window.innerHeight - this.getBoundingClientRect().top));
    if (Math.abs(this.offsetHeight - h) > 1) this.style.height = h + 'px';
  }
  _fit() {
    this._fitHeight();
    const st = this._$ && this._$('.stage'); if (!st) return;
    const w = this.clientWidth, h = this.clientHeight; if (!w || !h) return;
    // Designed at 1280x800. Wider screens (e.g. 16:9) widen the stage to their aspect instead of pillarboxing.
    const sw = Math.max(1280, Math.round(800 * w / h));
    st.style.width = sw + 'px'; st.style.marginLeft = (-sw / 2) + 'px';
    const scale = Math.min(w / sw, h / 800);
    st.style.transform = `scale(${scale})`;
    // Let a hosted card re-measure once the zoom settles.
    if (this._child && this._scale && Math.abs(scale - this._scale) > 0.001) setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
    this._scale = scale;
  }
  _minute() {
    const n = new Date(), k = n.getHours() * 60 + n.getMinutes();
    if (k === this._lastMin) return;
    this._lastMin = k;
    // A new day needs new dates, and an unreachable Mealie is worth another try before the next refresh.
    if (this._view === 'meals' && (this._ml.error || this._ml.from !== isoDay(n))) this._fetchMeals();
    this._paint();
  }
  async _ws(domain, service, entity_id, service_data) {
    const r = await this._hass.callWS({ type: 'call_service', domain, service, service_data: service_data || {}, target: { entity_id }, return_response: true });
    return r.response || {};
  }
  _call(domain, service, data, target) { return this._hass.callService(domain, service, data || {}, target); }
  _fetchAll() {
    if (!this._hass) return;
    if (this._view === 'today') { this._fetchEvents(); this._fetchWeather(); }
    if (this._view === 'photos') { this._fetchPhotos(); return; }
    if (this._view === 'music') { this._fetchMusicLib(); return; }
    if (this._view === 'home') return;
    if (this._view === 'meals') { this._fetchMeals(); return; }
    this._fetchShopping();
  }
  async _fetchEvents() {
    const cals = new Set(); this._people.forEach(p => p.calendars.forEach(c => cals.add(c))); this._shared.forEach(s => cals.add(s.entity));
    if (!cals.size) return;
    const start = dayStart(new Date()), end = addDays(start, 2);
    try {
      const res = await this._ws('calendar', 'get_events', [...cals], { start_date_time: start.toISOString(), end_date_time: end.toISOString() });
      const list = [];
      Object.keys(res).forEach(cal => {
        const personal = this._people.some(p => p.calendars.includes(cal));
        (res[cal].events || []).forEach(ev => {
          const allDay = /^\d{4}-\d{2}-\d{2}$/.test(ev.start), title = (ev.summary || '').trim();
          list.push({ title, start: parseDate(ev.start), end: parseDate(ev.end), loc: (ev.location || '').replace(/\n/g, ', '), allDay, cal, personal, people: this._whoFor(cal, title) });
        });
      });
      // Merge duplicates across calendars (same title + start). A personal calendar's attribution beats a shared one.
      const m = new Map();
      list.forEach(e => {
        const k = e.title.toLowerCase() + '|' + +e.start, x = m.get(k);
        if (!x) { m.set(k, { ...e, people: [...e.people] }); return; }
        if (e.personal && !x.personal) { x.people = [...e.people]; x.personal = true; x.cal = e.cal; }
        else if (e.personal === x.personal) e.people.forEach(p => x.people.includes(p) || x.people.push(p));
      });
      this._events = [...m.values()];
      this._paint();
    } catch (err) { console.warn('home-hq-card: calendar fetch failed', err); }
  }
  _whoFor(cal, title) {
    const ids = this._people.filter(p => p.calendars.includes(cal)).map(p => p.id);
    const sh = this._shared.find(s => s.entity === cal);
    if (sh && !ids.length) {
      // Shared calendar: attribute by the person's title patterns first, else to the calendar's people.
      const hit = this._people.filter(p => p.match.some(r => r.test(title))).map(p => p.id);
      if (hit.length) return hit;
      if (!sh.people || sh.people === 'all') return this._people.map(p => p.id);
      [].concat(sh.people).forEach(n => { const p = this._people.find(x => x.name === n); if (p && !ids.includes(p.id)) ids.push(p.id); });
    }
    return ids;
  }
  async _fetchWeather() {
    const w = this._config.weather; if (!w) return;
    try {
      const h = await this._ws('weather', 'get_forecasts', w, { type: 'hourly' });
      this._hourly = ((h[w] || {}).forecast || []);
      const d = await this._ws('weather', 'get_forecasts', w, { type: 'daily' });
      this._daily = ((d[w] || {}).forecast || []);
      this._paint();
    } catch (err) { console.warn('home-hq-card: weather fetch failed', err); }
  }
  async _fetchShopping() {
    if (!this._lists.length || !this._hass) return;
    const wantDone = this._view === 'shopping';
    try {
      const ids = this._lists.map(l => l.entity);
      const r = await this._ws('todo', 'get_items', ids, wantDone ? {} : { status: ['needs_action'] });
      const items = [];
      this._lists.forEach((l, li) => ((r[l.entity] || {}).items || []).forEach(it => items.push({
        uid: it.uid, name: it.summary, list: l.entity, li, done: it.status === 'completed', note: it.description || '', aisle: aisleOf(it.summary)
      })));
      this._shop = items;
      this._paint();
    } catch (err) { console.warn('home-hq-card: todo fetch failed', err); }
  }
  // ---------------------------------------------------------------- helpers
  _person(id) { return this._people.find(p => p.id === id); }
  _isFamily(e) { return e.people.length >= this._people.length && this._people.length > 1; }
  _color(e) { return this._isFamily(e) ? this._family.color : ((this._person(e.people[0]) || this._family).color); }
  _timedOn(day, pid) {
    const s = dayStart(day), e = addDays(s, 1);
    return this._events.filter(ev => !ev.allDay && ev.start < e && ev.end > s && (!pid || ev.people.includes(pid))).sort((a, b) => a.start - b.start || b.end - a.end);
  }
  _avatar(p, size, away) {
    if (p.anyone) return `<span class="avatar" style="${pstyle(p.color)};width:${size}px;height:${size}px;font-size:${Math.round(size * .46)}px">★</span>`;
    const st = this._hass.states[p.person], pic = p.picture || (st && st.attributes.entity_picture);
    const bg = pic && !away ? `;background-image:url('${pic}')` : '';
    return `<span class="avatar${away ? ' avatar--away' : ''}" style="${pstyle(p.color)};width:${size}px;height:${size}px;font-size:${Math.round(size * .46)}px${bg}">${bg ? '' : esc(p.name[0])}</span>`;
  }
  _ring(done, total, size) {
    const r = size / 2 - 5, c = 2 * Math.PI * r, f = total ? done / total : 0, h = size / 2;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${h}" cy="${h}" r="${r}" class="ring-bg"/>${f > 0 ? `<circle cx="${h}" cy="${h}" r="${r}" class="ring-fg" stroke-dasharray="${c * f} ${c}" transform="rotate(-90 ${h} ${h})"/>` : ''}</svg>`;
  }
  _routineNow() { const h = new Date().getHours(); return this._routines.find(r => h >= r.from && h < r.to) || this._routines[0]; }
  _routineOf(t) { if (!t) return null; const h = +String(t).slice(0, 2); const r = this._routines.find(x => h >= x.from && h < x.to); return r ? r.id : null; }
  // Today's chores for a lane, with any just-tapped results layered on top until Skylight catches up.
  // ChoreOps: the per-person dashboard helper lists chore status sensors; keep today's (or anything already claimed/done).
  _choreopsList(p) {
    const h = this._hass.states[p.helper], today = dayStart(new Date()), tomorrow = addDays(today, 1);
    return ((h && h.attributes.chores) || []).map(x => {
      const s = this._hass.states[x.eid]; if (!s) return null;
      const a = s.attributes, due = a.due_date ? new Date(a.due_date) : null, st = s.state;
      const dueToday = due && due >= today && due < tomorrow;
      if (!(x.primary_group === 'today' || dueToday || st === 'claimed' || st === 'completed' || st === 'approved')) return null;
      const d = String(a.description || '').trim();
      return {
        id: x.eid, name: a.chore_name || x.name, summary: a.chore_name || x.name, icon: a.icon,
        emoji: d && d.length <= 8 && !/[a-z0-9]/i.test(d) ? d : null,
        start_time: due ? String(due.getHours()).padStart(2, '0') + ':' + String(due.getMinutes()).padStart(2, '0') : null,
        reward_points: a.default_points ? Math.round(a.default_points) : null,
        status: st === 'completed' || st === 'approved' ? 'completed' : st, claimed: st === 'claimed', choreops: true
      };
    }).filter(Boolean);
  }
  _choresFor(p, routineId) {
    const s = p.chores && this._hass.states[p.chores];
    const list = p.helper ? this._choreopsList(p) : ((s && s.attributes.chores) || []);
    return list.filter(c => !routineId || !this._routineOf(c.start_time) || this._routineOf(c.start_time) === routineId).map(c => {
      const real = choreDone(c), o = this._optim[c.id];
      if (o && o.done === real && (o.claimed == null || o.claimed === !!c.claimed)) delete this._optim[c.id];
      const live = o && Date.now() - o.at < 90000;
      const claimed = live && o.claimed != null ? o.claimed : !!c.claimed;
      return { ...c, done: live ? o.done : real, claimed, pending: !!(live && o.pending) };
    }).sort((a, b) => (a.done - b.done) || String(a.start_time || '99').localeCompare(String(b.start_time || '99')) || choreOrder(a.summary) - choreOrder(b.summary) || String(a.summary).localeCompare(String(b.summary)));
  }
  _stars(p) { const s = p.stars && this._hass.states[p.stars]; return s && !isNaN(parseFloat(s.state)) ? Math.round(parseFloat(s.state)) : null; }
  _agoText(d, n) {
    const days = Math.floor((n - d) / 864e5), yrs = n.getFullYear() - d.getFullYear();
    if (d.getMonth() === n.getMonth() && d.getDate() === n.getDate() && yrs > 0) return `On this day · ${yrs} year${yrs > 1 ? 's' : ''} ago`;
    if (days < 1) return 'Today'; if (days < 2) return 'Yesterday'; if (days < 30) return days + ' days ago';
    if (days < 365) { const m = Math.round(days / 30); return m < 2 ? 'Last month' : m + ' months ago'; }
    const y = Math.floor(days / 365); return y + ' year' + (y > 1 ? 's' : '') + ' ago';
  }
  // Today's photo tile rotates through the shared album: photos from this day in past years first, then a shuffle.
  async _fetchTilePhotos() {
    if (!this._hass || this._tileLoading) return;
    this._tileLoading = true;
    try {
      const r = await this._hass.callWS({ type: 'call_service', domain: 'icloud_shared_album', service: 'get_photos', service_data: { entity_id: this._config.photo_album }, return_response: true });
      const album = Object.values((r.response || {}).albums || {})[0], list = album ? (album.photos || []).slice() : [];
      for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
      const n = new Date(), onThisDay = p => { const d = p.taken && new Date(p.taken); return d && d.getMonth() === n.getMonth() && d.getDate() === n.getDate() && d.getFullYear() < n.getFullYear(); };
      this._tile = this._buildSlides([...list.filter(onThisDay), ...list.filter(p => !onThisDay(p))]);
      this._tileIdx = 0;
      await this._settleSlide(0); this._paint(); this._settleSlide(1);
    } catch (err) { console.warn('home-hq-card: photo tile fetch failed', err); }
    finally { this._tileLoading = false; }
  }
  // Wide tile, mostly portrait photos: pair portraits side by side, show a lone portrait whole over a blurred copy,
  // and let landscapes fill. Order is kept; a portrait waits for the next portrait in line to pair with.
  _buildSlides(list) {
    const portrait = p => p.w && p.h && p.h > p.w * 1.05, used = new Set(), slides = [];
    list.forEach((p, i) => {
      if (used.has(i)) return; used.add(i);
      if (!portrait(p)) return slides.push({ kind: 'wide', photos: [p] });
      const j = list.findIndex((q, k) => k > i && !used.has(k) && portrait(q));
      if (j > 0) { used.add(j); slides.push({ kind: 'pair', photos: [p, list[j]] }); }
      else slides.push({ kind: 'solo', photos: [p] });
    });
    return slides;
  }
  async _nextTilePhoto() {
    if (!this._tile || this._tile.length < 2 || this._view !== 'today') return;
    this._tileIdx = ((this._tileIdx || 0) + 1) % this._tile.length;
    await this._settleSlide(this._tileIdx);
    this._paint();
    this._settleSlide((this._tileIdx + 1) % this._tile.length);
  }
  // Apple's width/height ignore the photo's rotation flag, so a sideways-stored portrait looks landscape.
  // Load each photo before it's shown (which also preloads it) and regroup the rest if its real shape differs.
  _probe(p) {
    if (p._probed) return Promise.resolve(false);
    return new Promise(res => {
      const im = new Image(), done = changed => { p._probed = true; res(changed); };
      im.onload = () => { const was = p.h > p.w * 1.05; if (im.naturalWidth && im.naturalHeight) { p.w = im.naturalWidth; p.h = im.naturalHeight; } done((p.h > p.w * 1.05) !== was); };
      im.onerror = () => done(false);
      im.src = p.full;
    });
  }
  async _settleSlide(i) {
    const sl = this._tile && this._tile[i]; if (!sl) return;
    const changed = (await Promise.all(sl.photos.map(p => this._probe(p)))).some(Boolean);
    if (changed) this._tile = [...this._tile.slice(0, i), ...this._buildSlides(this._tile.slice(i).flatMap(x => x.photos))];
  }
  // ---------------------------------------------------------------- photos screen (iCloud Shared Album)
  _mountPhotos(v) {
    v.classList.add('view--photos');
    v.innerHTML = `<div class="photos"><header class="t-head p-head"><div class="t-title"><div class="label">Shared album</div><h1 class="serif p-title">Photos</h1></div>
        <button class="p-meta" data-pv="refresh"></button><div class="seg p-sort"></div><button class="p-play" data-pv="slideshow">${icon('play', 24)}<span>Slideshow</span></button></header>
      <div class="p-scroll"><div class="p-grid"><div class="p-empty serif">Loading photos…</div></div></div></div>
      <div class="p-viewer" hidden><img class="p-img" alt=""><img class="p-img p-img--next" alt="">
        <button class="p-x" data-pv="close" aria-label="Close">${icon('x', 30)}</button>
        <button class="p-nav p-nav--prev" data-pv="prev" aria-label="Previous">${icon('left', 40)}</button>
        <button class="p-nav p-nav--next" data-pv="next" aria-label="Next">${icon('right', 40)}</button>
        <div class="p-bar"><div class="p-cap"></div><button class="p-toggle" data-pv="toggle"></button></div></div>`;
    this._root.addEventListener('load', e => { if (e.target.tagName === 'IMG' && e.target.closest('.p-tile')) e.target.classList.add('is-in'); }, true);
    const vw = this._$('.p-viewer');
    vw.addEventListener('pointerdown', e => { this._ph.x0 = e.clientX; this._ph.y0 = e.clientY; });
    vw.addEventListener('pointerup', e => {
      if (this._ph.x0 == null) return;
      const dx = e.clientX - this._ph.x0, dy = e.clientY - this._ph.y0; this._ph.x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { e.stopPropagation(); this._photoAct(dx < 0 ? 'next' : 'prev'); this._ph.swiped = true; }
      else if (dy > 120 && Math.abs(dy) > Math.abs(dx)) { this._ph.swiped = true; this._photoAct('close'); }
    });
    vw.addEventListener('click', e => {
      if (this._ph.swiped) { this._ph.swiped = false; e.stopPropagation(); return; }
      if (!e.target.closest('button')) { e.stopPropagation(); if (this._ph.playing) this._photoAct('toggle'); else vw.classList.toggle('is-bare'); }
    }, true);
    this._ph.keys = e => {
      if (this._ph.idx < 0) return;
      if (e.key === 'ArrowRight') this._photoAct('next'); else if (e.key === 'ArrowLeft') this._photoAct('prev'); else if (e.key === 'Escape') this._photoAct('close');
    };
    window.addEventListener('keydown', this._ph.keys);
  }
  async _fetchPhotos() {
    if (!this._hass || this._ph.loading) return;
    this._ph.loading = true;
    try {
      const r = await this._hass.callWS({ type: 'call_service', domain: 'icloud_shared_album', service: 'get_photos', service_data: { entity_id: this._config.album }, return_response: true });
      const album = Object.values((r.response || {}).albums || {})[0];
      if (!album) throw new Error('album not found');
      const prev = this._ph.list, curId = this._ph.idx >= 0 && this._ph.order ? this._ph.order[this._ph.idx].id : null;
      this._ph.list = album.photos || []; this._ph.title = album.title; this._ph.fetched = album.fetched ? new Date(album.fetched) : null; this._ph.error = null;
      const sig = this._ph.list.map(p => p.id).join(',');
      if (!prev || sig !== this._ph.listSig) {
        this._ph.listSig = sig;
        this._paintPhotoGrid();
        if (curId) { const i = this._ph.order.findIndex(p => p.id === curId); this._ph.idx = i; if (i < 0) this._photoAct('close'); else this._showPhoto(false); }
      }
    } catch (err) {
      this._ph.error = err && err.message ? err.message : String(err);
      if (!this._ph.list) this._$('.p-grid').innerHTML = `<div class="p-empty"><span class="serif">Couldn’t load the album</span><small>${esc(this._ph.error)}</small></div>`;
      console.warn('home-hq-card: photos fetch failed', err);
    } finally { this._ph.loading = false; this._paintPhotoHead(); }
  }
  _photoOrder() {
    const list = (this._ph.list || []).slice();
    const when = p => (this._ph.sort === 'taken' ? p.taken || p.added : p.added || p.taken) || 0;
    return list.sort((a, b) => when(b) - when(a));
  }
  _paintPhotoGrid() {
    const grid = this._$('.p-grid'); if (!grid || !this._ph.list) return;
    const order = this._ph.order = this._photoOrder();
    if (!order.length) { grid.innerHTML = `<div class="p-empty"><span class="serif">No photos yet</span><small>Add some to the shared album from an iPhone.</small></div>`; return; }
    const now = Date.now(); let month = '', html = '';
    order.forEach((p, i) => {
      if (this._ph.sort === 'taken') {
        const d = p.taken ? new Date(p.taken) : null, m = d ? MONTHS[d.getMonth()] + ' ' + d.getFullYear() : 'Undated';
        if (m !== month) { month = m; html += `<h2 class="p-month serif">${esc(m)}</h2>`; }
      }
      const fresh = p.added && now - p.added < 3 * 864e5;
      html += `<button class="p-tile" data-ph="${i}"><img src="${esc(p.thumb)}" loading="lazy" decoding="async" alt="">${fresh ? '<b class="p-new">New</b>' : ''}</button>`;
    });
    grid.innerHTML = html;
  }
  _paintPhotoHead() {
    const $ = this._$; if (!$('.p-title')) return;
    const list = this._ph.list;
    $('.p-title').textContent = this._config.title || this._ph.title || 'Photos';
    const ago = this._ph.fetched ? Math.round((Date.now() - this._ph.fetched) / 60000) : null;
    $('.p-meta').innerHTML = list ? `<b class="num">${list.length}</b><span>photo${list.length === 1 ? '' : 's'}<small>${icon('refresh', 16)}${ago == null ? '' : ago < 1 ? 'Checked just now' : `Checked ${ago} min ago`}</small></span>` : '';
    $('.p-sort').innerHTML = [['added', 'Recently added'], ['taken', 'By date']].map(([k, l]) => `<button class="${this._ph.sort === k ? 'is-on' : ''}" data-psort="${k}">${l}</button>`).join('');
    $('.p-play').hidden = !(list && list.length);
  }
  _openPhoto(i) {
    if (!this._ph.order || !this._ph.order[i]) return;
    this._ph.idx = i;
    const vw = this._$('.p-viewer'); vw.hidden = false; vw.classList.remove('is-bare');
    requestAnimationFrame(() => vw.classList.add('is-open'));
    this._showPhoto(true);
  }
  _showPhoto(fresh) {
    const order = this._ph.order, i = this._ph.idx, p = order && order[i]; if (!p) return;
    const imgs = this._$$('.p-img'), cur = imgs.find(im => im.classList.contains('is-on')), next = imgs.find(im => im !== cur) || imgs[0];
    const swap = () => { next.classList.add('is-on'); if (cur && cur !== next) cur.classList.remove('is-on'); };
    if (fresh) imgs.forEach(im => im.classList.remove('is-on'));
    next.onload = swap; next.onerror = swap;
    next.src = p.full;
    if (next.complete && next.naturalWidth) swap();
    // Warm the neighbours so swiping feels instant.
    [order[i + 1], order[i - 1]].forEach(n => { if (n) { const im = new Image(); im.decoding = 'async'; im.src = n.full; } });
    const d = p.taken ? new Date(p.taken) : p.added ? new Date(p.added) : null;
    const added = p.added && p.taken ? new Date(p.added) : null;
    this._$('.p-cap').innerHTML = `<b class="serif">${d ? `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}` : 'Photo'}</b>
      <span>${i + 1} of ${order.length}${added ? ` · added ${MONTHS[added.getMonth()].slice(0, 3)} ${added.getDate()}` : ''}</span>`;
    this._$('.p-toggle').innerHTML = this._ph.playing ? `${icon('pause', 22)}Pause` : `${icon('play', 22)}Play`;
    this._$('.p-viewer').classList.toggle('is-playing', this._ph.playing);
    const tile = this._root.querySelector(`.p-tile[data-ph="${i}"]`);
    if (tile && tile.scrollIntoView) tile.scrollIntoView({ block: 'nearest' });
  }
  _photoAct(a) {
    const n = this._ph.order ? this._ph.order.length : 0;
    clearTimeout(this._ph.timer);
    if (a === 'refresh') { this._call('homeassistant', 'update_entity', { entity_id: this._config.album }).catch(err => this._fail('check for new photos', err)); this._toast('Checking iCloud for new photos…', { icon: 'refresh', ms: 2500 }); return; }
    if (a === 'slideshow') { if (!n) return; this._ph.playing = true; this._openPhoto(0); this._ph.timer = setTimeout(() => this._photoAct('auto'), (this._config.slideshow_seconds || 8) * 1000); return; }
    if (a === 'close') {
      this._ph.playing = false; this._ph.idx = -1;
      const vw = this._$('.p-viewer'); vw.classList.remove('is-open'); setTimeout(() => { if (this._ph.idx < 0) vw.hidden = true; }, 250);
      return;
    }
    if (!n || this._ph.idx < 0) return;
    if (a === 'toggle') this._ph.playing = !this._ph.playing;
    if (a === 'next') this._ph.idx = (this._ph.idx + 1) % n;
    if (a === 'prev') this._ph.idx = (this._ph.idx - 1 + n) % n;
    if (a === 'auto') this._ph.idx = (this._ph.idx + 1) % n;
    this._showPhoto(false);
    if (this._ph.playing) this._ph.timer = setTimeout(() => this._photoAct('auto'), (this._config.slideshow_seconds || 8) * 1000);
  }
  // ---------------------------------------------------------------- music screen (Music Assistant)
  _muInit() {
    if (this._mu) return;
    this._mu = { sel: null, hidden: new Set([].concat(this._config.hidden || [])), lib: {}, tab: 'recent', loaded: false };
    const key = 'home_hq_music_hidden';
    try { const v = localStorage.getItem(key); if (v) this._mu.hidden = new Set(JSON.parse(v)); } catch (e) { /* storage unavailable */ }
    // Per-HA-user copy so the choice follows the kiosk user, not just this browser.
    if (this._hass) this._hass.callWS({ type: 'frontend/get_user_data', key }).then(r => {
      if (r && Array.isArray(r.value)) { this._mu.hidden = new Set(r.value); this._paint(); }
    }).catch(() => {});
  }
  _muSaveHidden() {
    const v = [...this._mu.hidden], key = 'home_hq_music_hidden';
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage unavailable */ }
    this._hass.callWS({ type: 'frontend/set_user_data', key, value: v }).catch(() => {});
  }
  _muAll() {
    const c = this._config, h = this._hass, ents = h.entities || {};
    const ids = c.players ? c.players.map(p => typeof p === 'string' ? p : p.entity)
      : Object.keys(h.states).filter(id => id.startsWith('media_player.') && ((ents[id] && ents[id].platform === 'music_assistant') || h.states[id].attributes.mass_player_type));
    return ids.filter(id => h.states[id]);
  }
  _muVisible() { return this._muAll().filter(id => !this._mu.hidden.has(id)); }
  _muName(id) {
    const c = this._config, named = (c.names || {})[id] || ((c.players || []).find(p => p && p.entity === id) || {}).name;
    if (named) return named;
    let s = (this._hass.states[id] && this._hass.states[id].attributes.friendly_name) || id;
    s = s.replace(/\s*\((AirPlay|MA|Cast|Sendspin)\)\s*$/i, '').trim();
    const w = s.split(/\s+/), half = w.length / 2;
    if (w.length % 2 === 0 && w.slice(0, half).join(' ').replace(/[’']/g, "'") === w.slice(half).join(' ').replace(/[’']/g, "'")) s = w.slice(0, half).join(' ');
    return s;
  }
  _muLeader(id) { const g = (this._hass.states[id] || { attributes: {} }).attributes.group_members || []; return g.length > 1 ? g[0] : id; }
  _muMembers(id) { const s = this._hass.states[this._muLeader(id)]; const g = (s && s.attributes.group_members) || []; return g.length > 1 ? g : [id]; }
  _muSel() {
    const vis = this._muVisible().filter(id => this._hass.states[id].state !== 'unavailable');
    if (this._mu.sel && vis.includes(this._mu.sel)) return this._mu.sel;
    const playing = vis.find(id => this._hass.states[id].state === 'playing');
    return (this._mu.sel = playing || vis[0] || null);
  }
  _muPos(s) {
    const a = s.attributes; if (a.media_position == null) return null;
    let p = a.media_position;
    if (s.state === 'playing' && a.media_position_updated_at) p += (Date.now() - new Date(a.media_position_updated_at)) / 1000;
    return Math.max(0, Math.min(p, a.media_duration || p));
  }
  _mountMusic(v) {
    this._muInit();
    v.classList.add('view--music');
    v.innerHTML = `<div class="music">
      <section class="mu-now card"></section>
      <section class="mu-side"><div class="mu-side-h"><div class="label">Speakers</div><button class="mu-edit" data-mu="edit">${icon('edit', 18)}Show / hide</button></div><div class="mu-list"></div></section>
      <section class="mu-lib card"><div class="mu-lib-h"><div class="seg mu-tabs"></div><button class="mu-browse" data-mu="browse">${icon('open', 20)}Browse library</button></div><div class="mu-shelf"></div></section></div>`;
    v.addEventListener('pointerdown', e => { if (e.target.closest('.mu-vol input')) this._muDrag = true; });
    window.addEventListener('pointerup', () => { if (this._muDrag) setTimeout(() => { this._muDrag = false; }, 400); });
    v.addEventListener('input', e => { const r = e.target.closest('.mu-vol input'); if (r) this._$('.mu-vol b').textContent = r.value; });
    v.addEventListener('change', e => { const r = e.target.closest('input[data-mu-vol]'); if (r) this._muVolume(r.dataset.muVol, r.value / 100); });
    clearInterval(this._muT); this._muT = setInterval(() => this._muProgress(), 1000);
    this._fetchMusicLib();
  }
  async _fetchMusicLib() {
    const entry = this._config.ma_entry; if (!this._hass || !entry || this._muLibBusy) return;
    if (this._muLibAt && Date.now() - this._muLibAt < 60000) return;
    this._muLibBusy = true; this._muLibAt = Date.now();
    const get = async (media_type, extra) => {
      try {
        const r = await this._hass.callWS({ type: 'call_service', domain: 'music_assistant', service: 'get_library', service_data: { config_entry_id: entry, media_type, limit: 12, ...extra }, return_response: true });
        return ((r.response || {}).items || []);
      } catch (e) { console.warn('home-hq-card: MA library', media_type, e); return []; }
    };
    const [rp, ra, fp, fa, fr] = await Promise.all([
      get('playlist', { order_by: 'last_played_desc' }), get('album', { order_by: 'last_played_desc' }),
      get('playlist', { favorite: true }), get('album', { favorite: true }), get('radio', { favorite: true })]);
    const mix = (a, b) => { const out = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) out.push(a[i]); if (b[i]) out.push(b[i]); } return out; };
    this._mu.lib = { recent: mix(rp, ra).slice(0, 12), fav: [...fp, ...fa, ...fr].slice(0, 16) };
    this._mu.loaded = true; this._muLibBusy = false;
    this._paintMusicShelf();
  }
  _paintMusic() {
    if (!this._$('.music')) return;
    const h = this._hass, sel = this._muSel();
    // Speaker list
    const vis = this._muVisible();
    const rows = vis.map(id => {
      const s = h.states[id], a = s.attributes, off = s.state === 'unavailable', on = s.state === 'playing';
      const lead = this._muLeader(id), grouped = lead !== id ? ` · with ${esc(this._muName(lead))}` : (this._muMembers(id).length > 1 ? ` · +${this._muMembers(id).length - 1}` : '');
      const line = off ? 'Offline' : a.media_title ? `${esc(a.media_title)}${a.media_artist ? ' · ' + esc(a.media_artist) : ''}` : (s.state === 'paused' ? 'Paused' : 'Idle');
      const art = a.entity_picture && !off ? `<img src="${esc(a.entity_picture)}" alt="">` : icon('speaker', 26);
      return `<div class="mu-row${id === sel ? ' is-sel' : ''}${off ? ' is-off' : ''}${on ? ' is-on' : ''}" data-mu-sel="${esc(id)}">
        <div class="mu-row-art">${art}${on ? '<i class="mu-eq"><b></b><b></b><b></b></i>' : ''}</div>
        <div class="mu-row-t"><b>${esc(this._muName(id))}${grouped}</b><small>${line}</small></div>
        ${off ? '' : `<button class="mu-row-pp" data-mu-pp="${esc(id)}" aria-label="Play or pause">${icon(on ? 'pause' : 'play', 22)}</button>`}</div>`;
    }).join('');
    const hiddenN = this._muAll().length - vis.length;
    const listHtml = (rows || '<div class="mu-empty">No speakers shown. Tap Show / hide.</div>') + (hiddenN ? `<button class="mu-hidden-n" data-mu="edit">${hiddenN} hidden</button>` : '');
    if (listHtml !== this._muListHtml) { this._muListHtml = listHtml; this._$('.mu-list').innerHTML = listHtml; }
    // Now playing
    const now = this._$('.mu-now');
    if (!sel) { now.innerHTML = `<div class="mu-empty serif">No speakers available</div>`; this._muNowHtml = ''; return; }
    if (this._muDrag) return;
    const s = h.states[sel], a = s.attributes, members = this._muMembers(sel), playing = s.state === 'playing';
    const vol = a.volume_level != null ? Math.round(a.volume_level * 100) : null;
    const others = vis.filter(id => id !== sel && h.states[id].state !== 'unavailable');
    const rep = a.repeat || 'off';
    const nowHtml = `<div class="mu-head"><div class="label">${playing ? 'Now playing' : s.state === 'paused' ? 'Paused' : 'Ready'} · ${esc(this._muName(sel))}${members.length > 1 ? ` + ${members.length - 1} more` : ''}</div></div>
      <div class="mu-body">
        <div class="mu-left"><div class="mu-art">${a.entity_picture ? `<img src="${esc(a.entity_picture)}" alt="">` : `<div class="mu-art-ph">${icon('music', 72)}</div>`}</div>
          ${vol == null ? '' : `<div class="mu-vol"><button class="mu-c mu-c--sm${a.is_volume_muted ? ' is-on' : ''}" data-mu-act="mute">${icon(a.is_volume_muted ? 'mute' : 'vol', 22)}</button><input type="range" min="0" max="100" value="${vol}" data-mu-vol="${esc(sel)}"><b>${vol}</b></div>`}</div>
        <div class="mu-meta">
          <h1 class="serif mu-title">${esc(a.media_title || 'Nothing playing')}</h1>
          <div class="mu-artist${a.media_title ? '' : ' mu-hint'}">${esc(a.media_artist || (a.media_title ? '' : 'Pick something below'))}</div>
          ${a.media_album_name ? `<div class="mu-album">${esc(a.media_album_name)}</div>` : ''}
          <div class="mu-prog" data-mu-seek="${esc(sel)}"><div class="mu-bar"><i></i></div><div class="mu-times"><span class="mu-t0"></span><span class="mu-t1"></span></div></div>
          <div class="mu-ctrls">
            <button class="mu-c mu-c--sm${a.shuffle ? ' is-on' : ''}" data-mu-act="shuffle" aria-label="Shuffle">${icon('shuffle', 26)}</button>
            <button class="mu-c" data-mu-act="prev" aria-label="Previous">${icon('prev', 34)}</button>
            <button class="mu-c mu-c--main" data-mu-act="playpause" aria-label="Play or pause">${icon(playing ? 'pause' : 'play', 40)}</button>
            <button class="mu-c" data-mu-act="next" aria-label="Next">${icon('next', 34)}</button>
            <button class="mu-c mu-c--sm${rep !== 'off' ? ' is-on' : ''}" data-mu-act="repeat" aria-label="Repeat">${icon('repeat', 26)}${rep === 'one' ? '<sup>1</sup>' : ''}</button>
          </div>
        </div></div>
      ${others.length ? `<div class="mu-group"><div class="label">Also play on</div><div class="mu-chips">${others.map(id => `<button class="mu-chip${members.includes(id) ? ' is-on' : ''}" data-mu-join="${esc(id)}">${members.includes(id) ? icon('check', 18) : icon('plus', 18)}${esc(this._muName(id))}</button>`).join('')}</div></div>` : ''}`;
    if (nowHtml !== this._muNowHtml) { this._muNowHtml = nowHtml; now.innerHTML = nowHtml; }
    this._muProgress();
    if (!this._$('.mu-tabs').innerHTML) this._paintMusicShelf();
  }
  _paintMusicShelf() {
    const tabs = this._$('.mu-tabs'), shelf = this._$('.mu-shelf'); if (!tabs) return;
    tabs.innerHTML = [['recent', 'Recently played'], ['fav', 'Favorites']].map(([k, l]) => `<button class="${this._mu.tab === k ? 'is-on' : ''}" data-mu-tab="${k}">${l}</button>`).join('');
    if (!this._config.ma_entry) { shelf.innerHTML = '<div class="mu-empty">Set ma_entry to show your library</div>'; return; }
    if (!this._mu.loaded) { shelf.innerHTML = '<div class="mu-empty">Loading…</div>'; return; }
    const items = this._mu.lib[this._mu.tab] || [];
    shelf.innerHTML = items.length ? items.map((it, i) => {
      const who = it.artists && it.artists.length ? it.artists.map(x => x.name).join(', ') : ({ playlist: 'Playlist', radio: 'Radio', album: 'Album' }[it.media_type] || '');
      const img = it.image && /^https:/.test(it.image) ? `<img src="${esc(it.image)}" alt="" loading="lazy" onerror="this.remove()">` : '';
      return `<button class="mu-item" data-mu-play="${i}"><div class="mu-item-art"><span>${icon(it.media_type === 'radio' ? 'vol' : 'music', 34)}</span>${img}</div><b>${esc(it.name)}</b><small>${esc(who)}</small></button>`;
    }).join('') : `<div class="mu-empty">${this._mu.tab === 'fav' ? 'No favorites yet. Heart albums or playlists in Music Assistant.' : 'Nothing played yet'}</div>`;
  }
  _muProgress() {
    if (this._view !== 'music' || !this._hass) return;
    const sel = this._mu && this._mu.sel, s = sel && this._hass.states[sel], bar = this._$('.mu-bar i'); if (!s || !bar) return;
    const pos = this._muPos(s), dur = s.attributes.media_duration, f = t => t == null ? '' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    bar.style.width = pos != null && dur ? `${Math.min(100, pos / dur * 100)}%` : '0%';
    this._$('.mu-t0').textContent = f(pos); this._$('.mu-t1').textContent = dur ? f(dur) : '';
  }
  _muVolume(id, v) { this._call('media_player', 'volume_set', { entity_id: id, volume_level: Math.max(0, Math.min(1, v)) }).catch(e => this._fail('change the volume', e)); }
  async _muClick(t) {
    let x;
    const sel = this._mu.sel;
    if ((x = t.closest('[data-mu-pp]'))) return this._call('media_player', 'media_play_pause', { entity_id: x.dataset.muPp }).catch(e => this._fail('play or pause', e));
    if ((x = t.closest('[data-mu-sel]'))) { this._mu.sel = x.dataset.muSel; return this._paintMusic(); }
    if ((x = t.closest('[data-mu-tab]'))) { this._mu.tab = x.dataset.muTab; return this._paintMusicShelf(); }
    if ((x = t.closest('[data-mu-seek]'))) {
      const s = this._hass.states[sel], dur = s && s.attributes.media_duration, bar = x.querySelector('.mu-bar').getBoundingClientRect();
      if (!dur || !bar.width) return;
      // getBoundingClientRect is in screen pixels, so the ratio is scale-independent.
      const pos = Math.max(0, Math.min(1, (this._lastX - bar.left) / bar.width)) * dur;
      return this._call('media_player', 'media_seek', { entity_id: sel, seek_position: Math.round(pos) }).catch(e => this._fail('seek', e));
    }
    if ((x = t.closest('[data-mu-act]'))) {
      const s = this._hass.states[sel], a = s ? s.attributes : {}, act = x.dataset.muAct;
      const map = { playpause: ['media_play_pause', {}], prev: ['media_previous_track', {}], next: ['media_next_track', {}],
        shuffle: ['shuffle_set', { shuffle: !a.shuffle }], repeat: ['repeat_set', { repeat: { off: 'all', all: 'one', one: 'off' }[a.repeat || 'off'] }],
        mute: ['volume_mute', { is_volume_muted: !a.is_volume_muted }] };
      const [svc, data] = map[act] || []; if (!svc) return;
      return this._call('media_player', svc, { entity_id: sel, ...data }).catch(e => this._fail(act === 'playpause' ? 'play or pause' : act, e));
    }
    if ((x = t.closest('[data-mu-join]'))) {
      const id = x.dataset.muJoin, lead = this._muLeader(sel), inGroup = this._muMembers(sel).includes(id);
      try {
        if (inGroup) await this._call('media_player', 'unjoin', { entity_id: id });
        else await this._call('media_player', 'join', { entity_id: lead, group_members: [id] });
        this._toast(inGroup ? `${esc(this._muName(id))} left the group` : `Now also playing on ${esc(this._muName(id))}`, { icon: 'vol', ms: 2500 });
      } catch (e) { this._fail(inGroup ? 'remove that speaker' : 'add that speaker', e); }
      return;
    }
    if ((x = t.closest('[data-mu-play]'))) {
      const it = (this._mu.lib[this._mu.tab] || [])[+x.dataset.muPlay]; if (!it || !sel) return;
      try {
        await this._call('music_assistant', 'play_media', { entity_id: sel, media_id: it.uri, media_type: it.media_type, enqueue: 'replace' });
        this._toast(`Playing ${esc(it.name)} on ${esc(this._muName(sel))}`, { icon: 'music', ms: 3000 });
      } catch (e) { this._fail('start that', e); }
      return;
    }
    if ((x = t.closest('[data-mu="browse"]'))) { const p = this._config.browse_path; if (p) { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed')); } return; }
    if ((x = t.closest('[data-mu="edit"]'))) return this._muEdit();
  }
  _muEdit() {
    const rows = () => this._muAll().map(id => {
      const s = this._hass.states[id], shown = !this._mu.hidden.has(id);
      return `<button class="mu-ed-row${shown ? ' is-on' : ''}" data-mu-tog="${esc(id)}"><span class="mu-ed-box">${shown ? icon('check', 22) : ''}</span><b>${esc(this._muName(id))}</b><small>${s.state === 'unavailable' ? 'Offline' : esc(s.attributes.friendly_name || '')}</small></button>`;
    }).join('');
    this._sheet(`<div class="sheet-pad"><div class="label">Music</div><h2 class="serif sheet-h">Speakers to show</h2><div class="mu-ed">${rows()}</div></div>`, () => {});
    const box = this._$('.mu-ed');
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-mu-tog]'); if (!b) return;
      e.stopPropagation();
      const id = b.dataset.muTog; this._mu.hidden.has(id) ? this._mu.hidden.delete(id) : this._mu.hidden.add(id);
      this._muSaveHidden(); box.innerHTML = rows(); this._paintMusic();
    });
  }
  // ---------------------------------------------------------------- home controls (view: home)
  // Rooms down the left, the chosen room's controls in the middle, whole-house things on the right.
  // Lights, fans and blinds: tap to toggle, drag sideways to set. Unlocking, arming and routines: hold.
  // Garage doors: slide to confirm. Disarming: the alarm's own code when it asks for one, otherwise slide.
  _hcInit() {
    if (this._hc) return;
    const h = this._hass, kinds = { light: 'light', switch: 'switch', fan: 'fan', lock: 'lock', media_player: 'tv', select: 'select', input_select: 'select', script: 'run', scene: 'run', button: 'run', input_button: 'run', input_boolean: 'switch' };
    const rooms = (this._config.rooms || []).map((r, ri) => ({
      id: 'r' + ri, name: r.name || 'Room', devs: (r.controls || []).map((c, ci) => {
        if (typeof c === 'string') c = { entity: c };
        const ids = [].concat(c.entity), dom = String(ids[0]).split('.')[0], s = h.states[ids[0]];
        const garage = dom === 'cover' && s && ['garage', 'gate', 'door'].includes(s.attributes.device_class);
        const type = c.type || (dom === 'cover' ? (garage ? 'garage' : 'blind') : kinds[dom] || 'switch');
        return { id: `r${ri}c${ci}`, room: 'r' + ri, ids, type, cfg: c, name: c.name || (s && s.attributes.friendly_name) || ids[0] };
      })
    }));
    const first = rooms.find(r => r.name === this._config.default_room) || rooms[0];
    this._hc = { rooms, devs: [].concat(...rooms.map(r => r.devs)), first: first.id, room: first.id, opt: {}, last: {}, temp: null, pin: '', bad: 0 };
  }
  _hcIds() {
    const c = this._config;
    return [c.alarm, c.climate, ...[].concat(...(c.rooms || []).map(r => [].concat(...(r.controls || []).map(x => typeof x === 'string' ? [x] : [].concat(x.entity)))))].filter(Boolean);
  }
  // One control's current picture: real states, with any just-sent change laid on top until the device catches up.
  _hcRead(def) {
    const h = this._hass, c = def.cfg, all = def.ids.map(id => h.states[id]), live = all.filter(s => s && s.state !== 'unavailable'), s = live[0], a = s ? s.attributes : {};
    const d = { ...def, offline: !live.length && !(c.asleep_when_unavailable && all.some(Boolean)), state: s ? s.state : 'off', on: live.some(x => x.state === 'on'), slide: false };
    if (d.type === 'light' || d.type === 'switch') {
      const lit = live.filter(x => x.state === 'on'), dims = live.filter(x => (x.attributes.supported_color_modes || []).some(m => m !== 'onoff'));
      d.slide = d.type === 'light' && c.dim !== false && dims.length > 0;
      const lv = lit.filter(x => x.attributes.brightness != null).map(x => x.attributes.brightness / 2.55);
      d.level = !d.on ? 0 : lv.length ? Math.max(1, Math.round(lv.reduce((p, q) => p + q, 0) / lv.length)) : 100;
    }
    if (d.type === 'fan') { d.step = a.percentage_step || 100; d.level = d.on ? Math.round(a.percentage != null ? a.percentage : 100) : 0; d.slide = c.dim !== false && a.percentage != null && d.step < 100; }
    if (d.type === 'blind') { const ps = live.map(x => x.attributes.current_position).filter(p => p != null); d.level = ps.length ? Math.round(ps.reduce((p, q) => p + q, 0) / ps.length) : (d.state === 'closed' ? 0 : 100); d.on = d.level > 0; d.slide = ps.length > 0; }
    if (d.type === 'tv') { d.on = !!s && !['off', 'standby', 'unknown'].includes(s.state); d.sub = d.on ? (a.app_name || a.source || '') : ''; }
    const o = this._hc.opt[def.id];
    if (o) {
      if (o.met(d)) { o.ok = true; delete this._hc.opt[def.id]; }
      else if (Date.now() > o.until) delete this._hc.opt[def.id];
      else { Object.assign(d, o.patch); d.pend = true; }
    }
    d.secure = d.type === 'lock' ? d.state === 'locked' : d.type === 'garage' ? d.state === 'closed' : true;
    return d;
  }
  _hcDev(id) { const def = this._hc.devs.find(x => x.id === id); return def && this._hcRead(def); }
  _hcCount(devs) { return devs.filter(d => d.type === 'light' && d.on).length; }
  // Call services once per domain, so a tile can hold several entities.
  _hcSend(ids, service, data) {
    const by = {}; ids.forEach(id => { const k = id.split('.')[0]; (by[k] = by[k] || []).push(id); });
    return Promise.all(Object.keys(by).map(k => this._call(k, service, { entity_id: by[k], ...(data || {}) })));
  }
  // Show the change at once, send it, and say so if the device never follows.
  _hcSet(d, patch, met, ms, send, quiet) {
    const opt = this._hc.opt, o = { patch, met, until: Date.now() + ms };
    if (opt[d.id]) opt[d.id].ok = true; // a newer change replaces the one still waiting
    opt[d.id] = o;
    this._paint();
    send().catch(e => { if (o.ok) return; o.ok = true; if (opt[d.id] === o) delete opt[d.id]; this._paint(); this._fail(`change ${esc(d.name)}`, e); });
    setTimeout(() => {
      if (o.ok) return;
      if (opt[d.id] === o) delete opt[d.id];
      this._paint();
      if (!quiet && !met(this._hcDev(d.id))) this._toast(`<b>${esc(d.name)}</b> hasn’t answered. It may be offline.`, { tone: 'error', icon: 'bolt' });
    }, ms + 50);
  }
  _hcOnOff(d, on) {
    const c = d.cfg, act = on ? c.on_action : c.off_action, slow = d.type === 'tv';
    const send = () => act ? this._call(act.split('.')[0], act.startsWith('script.') || act.startsWith('scene.') ? 'turn_on' : act.split('.')[1], act.startsWith('script.') || act.startsWith('scene.') ? { entity_id: act } : { entity_id: d.ids }) : this._hcSend(d.ids, on ? 'turn_on' : 'turn_off');
    const patch = { on, state: on ? 'on' : 'off' };
    if (d.type === 'light' || d.type === 'fan') { if (!on) patch.level = 0; else patch.level = this._hc.last[d.id] || 100; }
    this._hcSet(d, patch, x => x.on === on, slow ? (act ? 75000 : 20000) : 6000, send);
  }
  _hcLevel(d, lvl) {
    if (d.type === 'blind') return this._hcSet(d, { level: lvl, on: lvl > 0 }, x => Math.abs(x.level - lvl) <= 3, 40000, () => this._hcSend(d.ids, 'set_cover_position', { position: lvl }), true);
    if (!lvl) return this._hcOnOff(d, false);
    const near = x => x.on && Math.abs(x.level - lvl) <= (d.type === 'fan' ? d.step / 2 : 2);
    if (d.type === 'fan') return this._hcSet(d, { level: lvl, on: true }, near, 6000, () => this._hcSend(d.ids, 'set_percentage', { percentage: lvl }), true);
    this._hcSet(d, { level: lvl, on: true }, near, 6000, () => this._hcSend(d.ids, 'turn_on', { brightness_pct: lvl }), true);
  }
  _hcTap(d) {
    if (d.offline) return this._toast(`<b>${esc(d.name)}</b> is offline right now`, { icon: 'bolt', ms: 3000 });
    if (d.type === 'blind') {
      const open = d.level > 0 ? 0 : 100;
      return this._hcSet(d, { level: open, on: open > 0 }, x => Math.abs(x.level - open) <= 3, 40000, () => this._hcSend(d.ids, open ? 'open_cover' : 'close_cover'), true);
    }
    if (d.type === 'garage') return this._hcGarage(d);
    if (d.type === 'select') return this._hcSelect(d);
    if (d.type === 'lock') { if (d.pend) return; return this._hcSet(d, { state: 'locking' }, x => x.state === 'locked', 20000, () => this._hcSend(d.ids, 'lock')); }
    this._hcOnOff(d, !d.on);
  }
  // A one-second hold finished.
  _hcHeld(key, d) {
    if (key.startsWith('arm:')) return this._hcArm(key.slice(4));
    if (!d) return;
    if (d.type === 'lock') return this._hcSet(d, { state: 'unlocking' }, x => x.state === 'unlocked' || x.state === 'open', 20000, () => this._hcSend(d.ids, 'unlock'));
    if (d.type === 'run') {
      const id = d.ids[0], dom = id.split('.')[0];
      this._call(dom, dom === 'button' || dom === 'input_button' ? 'press' : 'turn_on', { entity_id: id })
        .then(() => this._toast(`<b>${esc(d.name)}</b> started`, { icon: 'check', ms: 3500 })).catch(e => this._fail(`start ${esc(d.name)}`, e));
    }
  }
  _hcHint(key, d) {
    if (key.startsWith('arm:')) return 'Hold for a second to arm';
    return d.type === 'lock' ? `Hold for a second to unlock <b>${esc(d.name)}</b>` : `Hold for a second to start <b>${esc(d.name)}</b>`;
  }
  _hcTile(d) {
    const ring = '<svg class="hold-ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/></svg>';
    let cls = '', st = '', num = false, ic = { light: 'bulb', switch: 'power', fan: 'fan', blind: 'blinds', lock: d.state === 'unlocked' || d.state === 'open' ? 'unlock' : 'lock', garage: 'garage', tv: 'tv', select: 'star', run: 'play' }[d.type], hold = '';
    if (d.type === 'light' || d.type === 'fan') {
      num = d.slide && d.on; st = !d.on ? 'Off' : !d.slide ? 'On' : d.type === 'fan' ? `Speed ${Math.max(1, Math.round(d.level / d.step))}` : d.level + '%';
      cls = d.on ? ' is-on' : ' is-idle';
    } else if (d.type === 'blind') { num = d.on && d.level < 100; st = d.level === 0 ? 'Closed' : d.level >= 100 ? 'Open' : d.level + '%'; cls = d.on ? ' is-on' : ' is-idle'; }
    else if (d.type === 'switch') { st = d.on ? 'On' : 'Off'; cls = d.on ? ' is-on' : ' is-idle'; }
    else if (d.type === 'tv') { st = (d.on ? 'On' : 'Off') + (d.sub ? `<small>${esc(d.sub)}</small>` : ''); cls = d.on ? ' is-on' : ' is-idle'; }
    else if (d.type === 'select') { st = esc(d.state); }
    else if (d.type === 'run') { hold = 'run'; st = d.on ? 'Running…' : '<small>Hold to start</small>'; }
    else if (d.type === 'lock') {
      const lab = { locked: 'Locked', unlocked: 'Unlocked', open: 'Open', locking: 'Locking…', unlocking: 'Unlocking…', jammed: 'Jammed' }[d.state] || 'No status';
      const can = !['unlocked', 'open', 'locking', 'unlocking'].includes(d.state);
      if (can) hold = 'unlock';
      st = lab + (can ? '<small>Hold to unlock</small>' : /ing$/.test(d.state) ? '' : '<small>Tap to lock</small>');
      cls = ['unlocked', 'open', 'jammed'].includes(d.state) ? ' is-warn' : '';
    } else if (d.type === 'garage') {
      const lab = { closed: 'Closed', open: 'Open', opening: 'Opening…', closing: 'Closing…' }[d.state] || 'No status';
      st = lab + (d.state === 'closed' ? '<small>Tap to open</small>' : d.state === 'open' ? '<small>Tap to close</small>' : '');
      cls = d.state === 'closed' ? '' : /ing$/.test(d.state) ? ' is-moving' : d.state === 'open' ? ' is-warn' : '';
    }
    if (d.offline) { st = 'Offline'; num = false; cls = ' is-off'; hold = ''; }
    const slide = ['light', 'fan', 'blind'].includes(d.type) && !d.offline;
    return `<button class="tile tile--${d.type}${cls}" data-dev="${d.id}"${hold ? ` data-hold="${hold}"` : ''}${slide ? ` style="--lvl:${d.on ? d.level : 0}%"` : ''}>${slide ? '<span class="tile-fill"></span>' : ''}${hold ? ring : d.pend ? '<i class="pend"></i>' : ''}<span class="tile-icon">${d.cfg.icon ? (ICONS[d.cfg.icon] ? icon(d.cfg.icon, 28) : `<ha-icon icon="${esc(d.cfg.icon)}"></ha-icon>`) : icon(ic, 28)}</span><span class="tile-name">${esc(d.name)}</span><span class="tile-state${num ? ' num' : ''}">${st}</span></button>`;
  }
  _mountHome(v) {
    v.classList.add('view--home');
    v.innerHTML = `<div class="hc"><nav class="hc-nav"><button class="hc-sum" data-hc="lights"></button><div class="hc-rooms"></div></nav>
      <section class="hc-main"><header class="hc-head"></header><div class="hc-grid"></div></section>
      <aside class="hc-side">${this._config.alarm ? '<div class="hc-alarm"></div>' : ''}${this._config.climate ? '<div class="hc-climate"></div>' : ''}<div class="hc-doors"></div></aside></div>`;
    const st = this._$('.stage');
    st.addEventListener('pointerdown', e => this._hcDown(e));
    st.addEventListener('pointermove', e => this._hcMove(e));
    st.addEventListener('pointerup', e => this._hcUp(e));
    st.addEventListener('pointercancel', e => this._hcCancel(e));
    st.addEventListener('contextmenu', e => e.preventDefault());
  }
  _hcHtml(sel, html) { const el = this._$(sel); if (el && el._h !== html) { el._h = html; el.innerHTML = html; } }
  _paintHome() {
    if (!this._hc || !this._$('.hc')) return;
    const hc = this._hc, devs = hc.devs.map(x => this._hcRead(x));
    devs.forEach(d => { if ((d.type === 'light' || d.type === 'fan') && d.on && !d.pend) hc.last[d.id] = d.level; });
    // The alarm code sheet closes itself once somebody else has disarmed.
    if (hc.padFor === 'disarm' && (this._hcAlarm() || {}).state === 'disarmed' && !hc.busy) this._hcClosePad();
    if (hc.g && !hc.g.arm) return; // never redraw under a finger
    const lit = this._hcCount(devs), litRooms = hc.rooms.filter(r => this._hcCount(devs.filter(d => d.room === r.id))).length;
    const sum = this._$('.hc-sum');
    sum.classList.toggle('is-on', lit > 0);
    this._hcHtml('.hc-sum', `<span class="label">Lights</span><b class="num">${lit || 'All off'}${lit ? `<small>on in ${litRooms} room${litRooms === 1 ? '' : 's'}</small>` : ''}</b>`);
    this._hcHtml('.hc-rooms', hc.rooms.map(r => {
      const list = devs.filter(d => d.room === r.id), n = this._hcCount(list), open = list.filter(d => !d.offline && !d.secure && !['unknown', 'unavailable'].includes(d.state));
      const tag = open.length ? `<small class="is-warn">${open.some(d => d.type === 'garage') ? 'Open' : 'Unlocked'}</small>` : n ? `<small class="is-lit">${n} on</small>` : '';
      return `<button class="hc-room${r.id === hc.room ? ' is-sel' : ''}" data-hc="room" data-room="${r.id}"><b>${esc(r.name)}</b>${tag}</button>`;
    }).join(''));
    const room = hc.rooms.find(r => r.id === hc.room), here = devs.filter(d => d.room === hc.room), on = this._hcCount(here);
    this._hcHtml('.hc-head', `<div><div class="label">Home controls</div><h1 class="serif${room.name.length > 14 ? ' is-long' : ''}">${esc(room.name)}</h1></div>${on ? `<button class="btn" data-hc="room-off">${icon('bulb', 22)}Lights off</button>` : ''}`);
    const grid = this._$('.hc-grid');
    if (grid._room !== hc.room) { grid._room = hc.room; grid.innerHTML = here.map(d => this._hcTile(d)).join(''); grid.scrollTop = 0; }
    this._$$('[data-dev]').forEach(el => {
      const d = devs.find(x => x.id === el.dataset.dev), html = this._hcTile(d);
      if (el._h === html) return;
      const t = document.createElement('div'); t.innerHTML = html; t.firstChild._h = html; el.replaceWith(t.firstChild);
    });
    if (this._config.alarm && !hc.g) this._paintAlarm();
    if (this._config.climate) this._paintClimate();
    const doors = devs.filter(d => (d.type === 'lock' || d.type === 'garage') && d.cfg.door !== false), bad = doors.filter(d => !d.secure);
    const word = { locked: 'Locked', unlocked: 'Unlocked', closed: 'Closed', open: 'Open', jammed: 'Jammed', opening: 'Opening…', closing: 'Closing…', locking: 'Locking…', unlocking: 'Unlocking…' };
    this._$('.hc-doors').style.display = doors.length ? '' : 'none';
    this._hcHtml('.hc-doors', `<div class="label">Doors<b>${bad.length ? '' : 'All secure'}</b></div>${doors.map(d => `<button class="hc-door${d.secure || d.offline || !word[d.state] ? '' : ' is-warn'}" data-hc="room" data-room="${d.room}">${icon(d.type === 'garage' ? 'garage' : d.secure ? 'lock' : 'unlock', 24)}<span>${esc(d.name)}</span><small>${d.offline ? 'Offline' : word[d.state] || 'No status'}</small></button>`).join('')}`);
  }
  _hcAlarm() { return this._hass.states[this._config.alarm]; }
  _paintAlarm() {
    const s = this._hcAlarm(), box = this._$('.hc-alarm'); if (!box) return;
    const st = s ? s.state : 'unavailable', f = s ? s.attributes.supported_features || 0 : 0, armed = /^armed|^arming$/.test(st), alert = st === 'triggered' || st === 'pending';
    box.classList.toggle('is-armed', armed); box.classList.toggle('is-alert', alert);
    const name = { disarmed: 'Disarmed', armed_home: 'Armed, home', armed_away: 'Armed, away', armed_night: 'Armed, night', armed_vacation: 'Armed, vacation', armed_custom_bypass: 'Armed', arming: 'Arming…', disarming: 'Disarming…', pending: 'Disarm now', triggered: 'Alarm!' }[st] || 'Offline';
    const ring = '<svg class="hold-ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/></svg>';
    const modes = [['home', 'Home', 1], ['away', 'Away', 2], ['night', 'Night', 4]].filter(m => f & m[2]);
    const btns = st === 'disarmed' ? modes.map(m => `<button class="hc-arm" data-hold="arm:${m[0]}">${m[1]}<small>Hold to arm</small>${ring}</button>`).join('')
      : armed || alert ? '<button class="hc-arm hc-arm--full" data-hc="disarm">Disarm</button>' : '';
    this._hcHtml('.hc-alarm', `<div class="label">Alarm</div><h2 class="serif">${icon('shield', 32)}${name}</h2>${btns ? `<div class="hc-arms">${btns}</div>` : ''}`);
  }
  _hcArm(mode) {
    const s = this._hcAlarm(); if (!s || s.state !== 'disarmed') return;
    if (s.attributes.code_arm_required && s.attributes.code_format) return this._hcPad('arm:' + mode);
    this._call('alarm_control_panel', 'alarm_arm_' + mode, { entity_id: this._config.alarm }).then(() => {
      setTimeout(() => { const n = this._hcAlarm(); this._toast(n && n.state === 'disarmed' ? 'The alarm did not arm. A door may be open.' : n && n.state === 'arming' ? 'Alarm arming. Time to head out.' : 'Alarm armed', { icon: 'shield', ms: 5000, tone: n && n.state === 'disarmed' ? 'error' : '' }); }, 2500);
    }).catch(e => this._fail('arm the alarm', e));
  }
  _hcDisarm() {
    const s = this._hcAlarm(); if (!s) return;
    if (!s.attributes.code_format) return this._hcSlide({ label: 'Alarm', title: 'Disarm the alarm?', text: 'Slide all the way across to turn it off.', go: 'disarm', icon: 'shield', done: () => this._call('alarm_control_panel', 'alarm_disarm', { entity_id: this._config.alarm }).catch(e => this._fail('disarm the alarm', e)) });
    // A text code needs a real keyboard, so hand that case to Home Assistant's own dialog.
    if (s.attributes.code_format !== 'number') return this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: this._config.alarm } }));
    this._hcPad('disarm');
  }
  // Number pad. The code lives only in memory while the sheet is open, and Home Assistant's alarm decides if it is right.
  _hcPad(what) {
    const hc = this._hc; hc.pin = ''; hc.busy = false;
    const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-hc="key" data-k="${n}" class="num">${n}</button>`).join('');
    hc.close = this._sheet(`<div class="sheet-pad"><div class="label">Alarm</div><h2 class="serif sheet-h">Enter the code to ${what === 'disarm' ? 'disarm' : 'arm'}</h2><div class="hc-pin"></div>
      <div class="hc-pad">${keys}<button data-hc="key" data-k="back" aria-label="Delete">${icon('back', 32)}</button><button data-hc="key" data-k="0" class="num">0</button><button data-hc="key" data-k="go" class="is-go" aria-label="Done">${icon('check', 36)}</button></div></div>`, () => {}, () => { hc.pin = ''; hc.padFor = null; hc.close = null; clearTimeout(hc.padT); });
    hc.padFor = what; this._hcPinDots();
  }
  _hcClosePad() { const c = this._hc.close; if (c) c(); }
  _hcPinDots(msg) {
    const hc = this._hc, el = this._$('.hc-pin'); if (!el) return;
    el.classList.toggle('is-bad', !!msg);
    el.innerHTML = msg || (hc.pin ? '<i></i>'.repeat(hc.pin.length) : 'Tap your code, then the check mark');
    clearTimeout(hc.padT); hc.padT = setTimeout(() => this._hcClosePad(), 30000);
  }
  async _hcKey(k) {
    const hc = this._hc; if (hc.busy || !hc.padFor) return;
    if (hc.lockout && Date.now() < hc.lockout) return this._hcPinDots('Too many tries. Wait a minute.');
    if (k === 'back') hc.pin = hc.pin.slice(0, -1);
    else if (k !== 'go') { if (hc.pin.length < 12) hc.pin += k; }
    else if (hc.pin) {
      const what = hc.padFor, code = hc.pin, pad = this._$('.hc-pad'), want = () => { const s = (this._hcAlarm() || {}).state; return what === 'disarm' ? s === 'disarmed' : s !== 'disarmed'; };
      hc.pin = ''; hc.busy = true; if (pad) pad.dataset.busy = '1';
      this._hcPinDots(); this._$('.hc-pin').textContent = 'Checking…';
      try { await this._hass.callService('alarm_control_panel', what === 'disarm' ? 'alarm_disarm' : 'alarm_arm_' + what.slice(4), { entity_id: this._config.alarm, code }, undefined, false); } catch (e) { /* a wrong code can come back as an error; the state below decides */ }
      for (let i = 0; i < 16 && !want(); i++) await new Promise(r => setTimeout(r, 250));
      hc.busy = false; if (pad) delete pad.dataset.busy;
      if (want()) { hc.bad = 0; this._hcClosePad(); return this._toast(what === 'disarm' ? 'Alarm disarmed' : 'Alarm arming', { icon: 'shield', ms: 3500 }); }
      if (++hc.bad >= 5) { hc.bad = 0; hc.lockout = Date.now() + 60000; }
      return this._hcPinDots('That code didn’t work');
    }
    this._hcPinDots();
  }
  _paintClimate() {
    const s = this._hass.states[this._config.climate], hc = this._hc, box = this._$('.hc-climate'); if (!box) return;
    if (!s || s.state === 'unavailable') return this._hcHtml('.hc-climate', '<div class="label label--light">Climate</div><h2 class="serif" style="font-size:38px">Offline</h2>');
    const a = s.attributes, t = this._hcTarget(s), off = s.state === 'off' || !t;
    const verb = off ? 'Off' : { cooling: 'Cooling', heating: 'Heating', preheating: 'Heating', idle: 'Holding', fan: 'Fan', drying: 'Drying' }[a.hvac_action] || 'On';
    const f = x => String(Math.round(x * 10) / 10), lab = { heat: 'Heat', cool: 'Cool', heat_cool: 'Auto', auto: 'Auto', off: 'Off' };
    const modes = ['heat', 'cool', 'heat_cool', 'auto', 'off'].filter(m => (a.hvac_modes || []).includes(m)).filter((m, i, l) => !(m === 'auto' && l.includes('heat_cool')));
    this._hcHtml('.hc-climate', `<div class="label label--light">Climate</div>
      <div class="th-main"><button class="th-btn" data-hc="temp" data-by="-1" aria-label="Cooler"${off ? ' disabled' : ''}>${icon('minus', 34)}</button>
      <div class="th-set"><span class="num${t && t.low != null ? ' is-range' : ''}">${off ? 'Off' : t.low != null ? `${f(t.low)}–${f(t.high)}°` : f(t.temperature) + '°'}</span><small>${off ? 'System' : 'Set to'}</small></div>
      <button class="th-btn" data-hc="temp" data-by="1" aria-label="Warmer"${off ? ' disabled' : ''}>${icon('plus', 34)}</button></div>
      <div class="th-now"><span><b class="num">${a.current_temperature != null ? f(a.current_temperature) + '°' : '–'}</b> inside</span><span class="th-verb th-verb--${verb.toLowerCase()}">${verb}</span>${a.current_humidity != null ? `<span><b class="num">${Math.round(a.current_humidity)}%</b> humid</span>` : ''}</div>
      <div class="seg">${modes.map(m => `<button class="${s.state === m ? 'is-on' : ''}" data-hc="mode" data-m="${m}">${lab[m]}</button>`).join('')}</div>`);
  }
  _hcTarget(s) {
    const a = s.attributes, real = a.temperature != null ? { temperature: a.temperature } : a.target_temp_low != null ? { low: a.target_temp_low, high: a.target_temp_high } : null, p = this._hc.temp;
    if (!p) return real;
    if (Date.now() > p.until || (real && p.sent && JSON.stringify(real) === JSON.stringify(p.t))) { this._hc.temp = null; return real; }
    return p.t;
  }
  _hcTemp(by) {
    const s = this._hass.states[this._config.climate], hc = this._hc, t = s && this._hcTarget(s); if (!t || s.state === 'off') return;
    const a = s.attributes, step = (a.target_temp_step || 1) * by, lo = a.min_temp != null ? a.min_temp : -Infinity, hi = a.max_temp != null ? a.max_temp : Infinity, n = {};
    if ((t.low != null ? t.low : t.temperature) + step < lo || (t.high != null ? t.high : t.temperature) + step > hi) return;
    Object.keys(t).forEach(k => { n[k] = t[k] + step; });
    clearTimeout(hc.tempT);
    const p = hc.temp = { t: n, until: Date.now() + 9000 };
    this._paintClimate();
    // Wait for the taps to stop, then send one change.
    hc.tempT = setTimeout(() => {
      p.sent = true;
      this._call('climate', 'set_temperature', n.low != null ? { entity_id: this._config.climate, target_temp_low: n.low, target_temp_high: n.high } : { entity_id: this._config.climate, temperature: n.temperature })
        .catch(e => { hc.temp = null; this._paint(); this._fail('set the temperature', e); });
      setTimeout(() => this._paint(), 8500);
    }, 900);
  }
  _hcMode(m) {
    const s = this._hass.states[this._config.climate], was = s && s.state; if (!s || was === m) return;
    this._hc.temp = null; clearTimeout(this._hc.tempT);
    const set = x => this._call('climate', 'set_hvac_mode', { entity_id: this._config.climate, hvac_mode: x }).catch(e => this._fail('change the thermostat', e));
    set(m); this._toast(`Thermostat set to <b>${{ heat: 'Heat', cool: 'Cool', off: 'Off' }[m] || 'Auto'}</b>`, { icon: 'thermo', ms: 7000, undo: () => set(was) });
  }
  _hcGarage(d) {
    if (d.pend || /ing$/.test(d.state)) return this._toast(`<b>${esc(d.name)}</b> is moving`, { icon: 'garage', ms: 2500 });
    if (!['open', 'closed'].includes(d.state)) return this._toast(`<b>${esc(d.name)}</b> has no status right now`, { icon: 'garage', ms: 3000 });
    const open = d.state === 'closed', al = this._config.alarm && this._hcAlarm(), armed = al && /^armed/.test(al.state);
    this._hcSlide({
      label: `${esc(d.name)} · ${open ? 'closed' : 'open'} now`, title: open ? 'Open the garage?' : 'Close the garage?', go: open ? 'open' : 'close', icon: 'garage',
      text: (armed && open ? '<b>The alarm is armed.</b> Disarm it first, or opening this door may set it off. ' : '') + (open ? 'Make sure the driveway is clear.' : 'Make sure nothing is under the door.'),
      done: () => {
        const now = this._hcDev(d.id);
        if (now.state !== d.state) return this._toast(`<b>${esc(d.name)}</b> already moved`, { icon: 'garage', ms: 3000 });
        this._hcSet(d, { state: open ? 'opening' : 'closing' }, x => (open ? ['opening', 'open'] : ['closing', 'closed']).includes(x.state), 15000, () => this._hcSend(d.ids, open ? 'open_cover' : 'close_cover'));
      }
    });
  }
  _hcSlide(o) {
    this._hc.close = this._sheet(`<div class="sheet-pad"><div class="label">${o.label}</div><h2 class="serif sheet-h">${o.title}</h2><p class="sheet-p">${o.text}</p>
      <div class="slide-confirm"><span class="sc-label">Slide to ${o.go}</span><span class="sc-fill"></span><span class="sc-knob">${icon(o.icon, 30)}</span></div></div>`, () => {}, () => { this._hc.close = null; });
    const track = this._$('.slide-confirm'), knob = this._$('.sc-knob'), fill = this._$('.sc-fill'), close = this._hc.close;
    let sx = null, x = 0, max = 1;
    const put = v => { x = v; knob.style.transform = v ? `translateX(${v}px)` : ''; fill.style.width = v ? (v + 82) + 'px' : ''; };
    knob.addEventListener('pointerdown', e => { sx = e.clientX; max = track.clientWidth - 88; try { knob.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ } });
    knob.addEventListener('pointermove', e => { if (sx != null) put(Math.max(0, Math.min(max, (e.clientX - sx) / (this._scale || 1)))); });
    knob.addEventListener('pointercancel', () => { sx = null; put(0); });
    knob.addEventListener('pointerup', () => { if (sx == null) return; sx = null; if (x >= max - 6) { close(); o.done(); } else put(0); });
  }
  _hcSelect(d) {
    const s = this._hass.states[d.ids[0]], opts = (s && s.attributes.options) || [];
    this._hc.close = this._sheet(`<div class="sheet-pad"><div class="label">${esc(this._hc.rooms.find(r => r.id === d.room).name)}</div><h2 class="serif sheet-h">${esc(d.name)}</h2><div class="hc-opts">${opts.map((o, i) => `<button class="${o === d.state ? 'is-on' : ''}" data-pick="${i}">${esc(o)}</button>`).join('')}</div></div>`, i => {
      const o = opts[+i]; this._hcSet(d, { state: o }, x => x.state === o, 6000, () => this._hcSend(d.ids, 'select_option', { option: o }));
    }, () => { this._hc.close = null; });
  }
  _hcLights() {
    const on = this._hc.devs.map(x => this._hcRead(x)).filter(d => d.type === 'light' && d.on);
    if (!on.length) return this._toast('Every light is already off', { icon: 'bulb', ms: 2500 });
    const named = on.map(d => { const r = this._hc.rooms.find(x => x.id === d.room).name; return `<div><div class="label" style="margin:0 0 6px 4px">${esc(r)}</div>${this._hcTile(d)}</div>`; }).join('');
    this._hc.close = this._sheet(`<div class="sheet-pad"><div class="label">Lights that are on</div><h2 class="serif sheet-h">Lights</h2><div class="hc-lights">${named}</div><button class="btn btn--solid" data-hc="all-off">Turn everything off</button></div>`, () => {}, () => { this._hc.close = null; });
  }
  _hcAllOff(list) {
    const on = list.filter(d => d.type === 'light' && d.on && !d.offline); if (!on.length) return;
    const lv = on.map(d => [d, d.level]);
    on.forEach(d => { this._hc.opt[d.id] = { patch: { on: false, level: 0, state: 'off' }, met: x => !x.on, until: Date.now() + 6000 }; });
    this._paint(); setTimeout(() => this._paint(), 6100);
    // Leave out members of a group that were off already, so undo cannot light them.
    const lit = [].concat(...on.map(d => d.ids.filter(id => (this._hass.states[id] || {}).state === 'on')));
    this._hcSend(lit, 'turn_off').catch(e => { on.forEach(d => delete this._hc.opt[d.id]); this._paint(); this._fail('turn the lights off', e); });
    this._toast(`Turned off ${on.length} light${on.length === 1 ? '' : 's'}`, {
      icon: 'bulb', ms: 8000, undo: () => lv.forEach(([d, l]) => {
        const ids = d.ids.filter(id => lit.includes(id));
        this._hcSet(d, { on: true, level: l, state: 'on' }, x => x.on, 6000, () => this._hcSend(ids, 'turn_on', d.slide ? { brightness_pct: l } : {}));
      })
    });
  }
  _hcClick(t) {
    const k = t.dataset.hc, hc = this._hc;
    if (k === 'room') { hc.room = t.dataset.room; return this._paint(); }
    if (k === 'lights') return this._hcLights();
    if (k === 'all-off') { this._hcClosePad(); return this._hcAllOff(hc.devs.map(x => this._hcRead(x))); }
    if (k === 'room-off') return this._hcAllOff(hc.devs.filter(d => d.room === hc.room).map(x => this._hcRead(x)));
    if (k === 'disarm') return this._hcDisarm();
    if (k === 'key') return this._hcKey(t.dataset.k);
    if (k === 'temp') return this._hcTemp(+t.dataset.by);
    if (k === 'mode') return this._hcMode(t.dataset.m);
  }
  // ---- one finger at a time: tap, drag or hold
  _hcDown(e) {
    this._hc.at = Date.now();
    if (e.button || e.isPrimary === false) return;
    if (this._hc.g) this._hcEnd();
    const hold = e.target.closest('[data-hold]'), tile = e.target.closest('[data-dev]'), el = hold || tile;
    if (!el) return;
    const d = tile && this._hcDev(tile.dataset.dev), g = this._hc.g = { el, d, pid: e.pointerId, x: e.clientX, y: e.clientY, w: el.getBoundingClientRect().width || 1, hold: hold && hold.dataset.hold, arm: !tile };
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
    if (g.hold) {
      el.classList.add('is-holding');
      g.t = setTimeout(() => { this._hcEnd(); this._hc.held = { id: d && d.id, at: Date.now() }; this._hcHeld(g.hold, d); }, 1000);
    }
  }
  _hcMove(e) {
    const g = this._hc.g; if (!g || g.pid !== e.pointerId) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y, k = this._scale || 1;
    if (g.hold) { if (Math.abs(dx) > 60 * k || Math.abs(dy) > 60 * k) { this._hcEnd(); this._toast(this._hcHint(g.hold, g.d), { icon: 'clock', ms: 2200 }); } return; }
    if (!g.d || !g.d.slide || g.d.offline) return;
    if (!g.drag && Math.abs(dx) > 10 * k && Math.abs(dx) > Math.abs(dy)) { g.drag = true; g.el.classList.add('is-drag'); }
    if (!g.drag) return;
    let l = Math.max(0, Math.min(100, Math.round((g.d.on ? g.d.level : 0) + dx / g.w * 100)));
    if (g.d.type === 'fan') l = Math.min(100, Math.round(Math.round(l / g.d.step) * g.d.step));
    g.lvl = l;
    // Same markup as a painted tile, so the number under the finger is what gets sent.
    const t = document.createElement('div'); t.innerHTML = this._hcTile({ ...g.d, on: l > 0, level: l, pend: false });
    g.el.style.setProperty('--lvl', l + '%'); g.el.className = t.firstChild.className + ' is-drag';
    const st = g.el.querySelector('.tile-state'), nt = t.querySelector('.tile-state'); st.className = nt.className; st.innerHTML = nt.innerHTML;
  }
  _hcUp(e) {
    const g = this._hc.g; if (!g || g.pid !== e.pointerId) return;
    const still = Math.abs(e.clientX - g.x) < 20 * (this._scale || 1) && Math.abs(e.clientY - g.y) < 20 * (this._scale || 1);
    this._hcEnd();
    if (g.hold) return this._toast(this._hcHint(g.hold, g.d), { icon: 'clock', ms: 2200 });
    if (g.drag) return this._hcLevel(g.d, g.lvl);
    // Straight after a hold, a bounce on the same tile must not undo it.
    const h = this._hc.held;
    if (still && g.d && !(h && h.id === g.d.id && Date.now() - h.at < 800)) this._hcTap(this._hcDev(g.d.id));
  }
  _hcCancel(e) { const g = this._hc.g; if (g && g.pid === e.pointerId) this._hcEnd(); }
  _hcEnd() {
    const g = this._hc && this._hc.g; if (!g) return;
    clearTimeout(g.t); g.el.classList.remove('is-holding', 'is-drag'); g.el._h = null; this._hc.g = null; this._paint();
  }
  // Back to the first room when nobody has touched the screen for a while.
  _hcIdle() {
    const hc = this._hc, wait = (this._config.reset_minutes != null ? this._config.reset_minutes : 3) * 60000;
    if (!hc || !wait || !hc.at || Date.now() - hc.at < wait) return;
    hc.at = 0; this._hcClosePad();
    if (hc.room !== hc.first) { hc.room = hc.first; this._paint(); }
  }
  _hcLeave() { if (!this._hc) return; this._hcEnd(); this._hcClosePad(); this._hc.pin = ''; this._hc.room = this._hc.first; this._paint(); }
  // ---------------------------------------------------------------- toasts + sheets
  // ---------------------------------------------------------------- meals screen (Mealie meal plan)
  _mountMeals(v) {
    v.classList.add('view--meals');
    v.innerHTML = '<div class="ml"><header class="t-head"></header><div class="ml-body"></div></div>';
    // A recipe photo that won't load leaves the plain tile behind.
    this._root.addEventListener('error', e => { const pic = e.target.closest && e.target.closest('.ml-pic'); if (!pic) return; this._ml.noPic = e.target.getAttribute('src'); this._paint(); }, true);
  }
  async _fetchMeals() {
    if (!this._hass || this._ml.loading) return;
    this._ml.loading = true;
    const from = dayStart(new Date()), start = isoDay(from), end = isoDay(addDays(from, 6));
    try {
      const r = await this._hass.callWS({ type: 'call_service', domain: 'mealie', service: 'get_mealplan', service_data: { config_entry_id: this._config.mealie_entry, start_date: start, end_date: end }, return_response: true });
      this._ml.plan = ((r.response || {}).mealplan || []).map(m => this._mlEntry(m));
      this._ml.from = start; this._ml.error = null; this._ml.recipes = {};
    } catch (err) {
      this._ml.error = (err && err.message) || String(err);
      console.warn('home-hq-card: meal plan fetch failed', err);
    } finally { this._ml.loading = false; this._paint(); }
  }
  // A plan entry is a recipe, or a note with a title and some text.
  _mlEntry(m) {
    const r = m.recipe;
    return {
      id: String(m.mealplan_id), type: m.entry_type, date: String(m.mealplan_date).slice(0, 10), recipe: r ? r.recipe_id : null,
      name: plain(r ? r.name : m.title || m.description) || 'Something', text: plain(r ? r.description : m.title ? m.description : ''),
      time: r ? cookTime(r.total_time_seconds, r.total_time) : '', serves: r && r.recipe_servings > 0 ? +(+r.recipe_servings).toFixed(1) : 0,
      pic: r && r.image && this._config.mealie_url ? `${String(this._config.mealie_url).replace(/\/+$/, '')}/api/media/recipes/${encodeURIComponent(r.recipe_id)}/images/min-original.webp?version=${encodeURIComponent(r.image)}` : ''
    };
  }
  _mlDays(n) {
    const plan = this._ml.plan || [];
    return Array.from({ length: 7 }, (_, i) => {
      const d = addDays(dayStart(n), i), all = plan.filter(e => e.date === isoDay(d)), of = (...t) => t.flatMap(k => all.filter(e => e.type === k));
      const dinner = of('dinner');
      // Only a day with something more to read opens: a recipe, or a note with text.
      return { d, i, dinner, all: [...dinner, ...of('side', 'dessert', 'drink', 'breakfast', 'lunch', 'snack')], tap: all.some(e => e.recipe || e.text), sides: of('side', 'dessert', 'drink'), other: of('breakfast', 'lunch', 'snack') };
    });
  }
  _mlExtras(x) {
    const names = l => l.map(e => e.name).join(', ');
    return [x.sides.length ? (x.dinner.length ? 'With ' : '') + names(x.sides) : '', ...x.other.map(e => cap1(e.type) + ': ' + e.name)].filter(Boolean);
  }
  _paintMeals() {
    if (!this._$('.ml-body')) return;
    const n = new Date(), ml = this._ml, days = ml.days = this._mlDays(n), a = days[0].d, b = days[6].d, set = days.filter(x => x.dinner.length).length;
    const mon = d => MONTHS[d.getMonth()].slice(0, 3);
    this._hcHtml('.ml .t-head', `<div class="t-title"><div class="label ml-days">${mon(a)} ${a.getDate()} – ${a.getMonth() === b.getMonth() ? '' : mon(b) + ' '}${b.getDate()}</div><h1 class="serif">Meals</h1></div>
      ${ml.plan && ml.error ? `<div class="ml-note">${icon('bolt', 20)}Can’t reach Mealie, so this may be out of date</div>` : ''}
      ${ml.plan ? `<div class="t-progress"><b class="num">${set}<small>/7</small></b><span class="label">dinners<br>planned</span></div>` : ''}`);
    if (!ml.plan) {
      return this._hcHtml('.ml-body', ml.error ? `<div class="ml-state" style="grid-column:1/-1"><span class="serif">Can’t reach Mealie</span><small>${esc(ml.error)}</small><button class="btn" data-ml="retry">${icon('refresh', 22)}Try again</button></div>`
        : '<div class="ml-state" style="grid-column:1/-1"><span class="serif">Loading the week…</span></div>');
    }
    this._hcHtml('.ml-body', this._mlHero(days, set) + `<div class="ml-list">${days.slice(1).map(x => this._mlRow(x)).join('')}</div>`);
  }
  _mlHero(days, set) {
    const x = days[0], main = x.dinner[0], extras = this._mlExtras(x), label = `Tonight · ${DAYS[x.d.getDay()]}`;
    if (!main) {
      const next = days.find(y => y.dinner.length), head = set ? 'Nothing planned<br><i>for tonight.</i>' : 'Nothing planned yet.<br><i>What sounds good?</i>';
      const say = next ? `Next up is <b>${esc(next.dinner[0].name)}</b> ${next.i === 1 ? 'tomorrow' : 'on ' + DAYS[next.d.getDay()]}.` : 'Dinners you plan in Mealie show up here.';
      const tag = x.tap ? 'button' : 'div';
      return `<${tag} class="ml-hero is-empty"${x.tap ? ' data-ml="0"' : ''}><div class="ml-hero-t"><div class="label">${label}</div><h2 class="serif is-long">${head}</h2><p>${say}</p>${extras.map(t => `<div class="ml-with">${esc(t)}</div>`).join('')}</div></${tag}>`;
    }
    const tag = x.tap ? 'button' : 'div', name = x.dinner.map(e => e.name).join(' + '), pic = main.pic && main.pic !== this._ml.noPic ? main.pic : '';
    const foot = `${main.time ? `<span>${icon('clock', 22)}${esc(main.time)}</span>` : ''}${main.serves ? `<span>${icon('people', 22)}Serves ${main.serves}</span>` : ''}${x.all.some(e => e.recipe) ? `<span class="pill">${icon('fork', 20)}Recipe</span>` : ''}`;
    return `<${tag} class="ml-hero${pic ? ' has-pic' : ''}"${x.tap ? ' data-ml="0"' : ''}>${pic ? `<div class="ml-pic"><img src="${esc(pic)}" alt=""></div>` : ''}<div class="ml-hero-t"><div class="label">${label}</div><h2 class="serif${name.length > 24 ? ' is-long' : ''}">${esc(name)}</h2>
      ${main.text ? `<p>${esc(main.text)}</p>` : ''}${extras.map(t => `<div class="ml-with">${esc(t)}</div>`).join('')}${foot ? `<div class="ml-foot">${foot}</div>` : ''}</div></${tag}>`;
  }
  _mlRow(x) {
    const main = x.dinner[0], tag = x.tap ? 'button' : 'div', extras = this._mlExtras(x), name = x.dinner.map(e => e.name).join(' + ') || 'Nothing planned';
    const sub = extras.length ? extras.join(' · ') : main && main.text ? main.text.split('\n')[0] : '';
    return `<${tag} class="ml-row${main ? '' : ' is-open'}"${x.tap ? ` data-ml="${x.i}"` : ''}><span class="ml-date"><b class="num">${x.d.getDate()}</b><span class="label">${DAYS[x.d.getDay()].slice(0, 3)}</span></span>
      <span class="ml-what"><b class="serif${name.length > 30 ? ' is-long' : ''}">${esc(name)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${main && main.time ? `<span class="ml-time">${icon('clock', 18)}${esc(main.time)}</span>` : ''}${x.tap ? icon('right', 24) : ''}</${tag}>`;
  }
  _mlClick(t) {
    const k = t.dataset.ml;
    if (k === 'retry') { this._ml.error = null; this._paint(); return this._fetchMeals(); }
    const day = this._ml.days[+k]; if (!day || !day.tap) return;
    const o = this._ml.open = { day, id: day.all[0].id };
    this._ml.close = this._sheet('<div class="ml-sheet"></div>', () => {}, () => { if (this._ml.open === o) this._ml.open = null; });
    this._$('.sheet').classList.add('is-wide');
    this._$('.ml-sheet').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b && this._ml.open === o) { o.id = b.dataset.tab; this._mlShow(o); } });
    this._mlShow(o);
  }
  async _mlShow(o) {
    const e = o.day.all.find(m => m.id === o.id), cache = this._ml.recipes; let rec = e.recipe && cache[e.recipe], err = null;
    this._mlSheet(o, e, rec, null);
    if (!e.recipe || rec) return;
    try {
      const r = await this._hass.callWS({ type: 'call_service', domain: 'mealie', service: 'get_recipe', service_data: { config_entry_id: this._config.mealie_entry, recipe_id: e.recipe }, return_response: true });
      rec = (r.response || {}).recipe;
      if (!rec) throw new Error('Mealie sent no recipe'); cache[e.recipe] = rec;
    } catch (x) { err = (x && x.message) || String(x); console.warn('home-hq-card: recipe fetch failed', x); }
    // Only draw it if this sheet is still open on the same dish.
    if (this._ml.open === o && o.id === e.id) this._mlSheet(o, e, rec, err);
  }
  _mlSheet(o, e, rec, err) {
    const el = this._$('.ml-sheet'); if (!el) return;
    const when = o.day.i === 0 ? (e.type === 'dinner' ? 'Tonight' : 'Today') : DAYS[o.day.d.getDay()], facts = [];
    if (e.time) facts.push([icon('clock', 22), e.time]);
    if (e.serves) facts.push([icon('people', 22), 'Serves ' + e.serves]);
    let body = '';
    if (rec) {
      const ing = (rec.ingredients || []).map(g => (g.title ? `<li class="label">${esc(plain(g.title))}</li>` : '') + (plain(g.display || g.note) ? `<li>${esc(plain(g.display || g.note))}</li>` : '')).join('');
      let k = 0;
      const steps = (rec.instructions || []).map(s => { const t = plain(s.text); return (s.title ? `<li class="label">${esc(plain(s.title))}</li>` : '') + (t ? `<li><b class="num">${++k}</b><span>${esc(t)}</span></li>` : ''); }).join('');
      body = `<div class="ml-cols"><div><div class="label">Ingredients</div><ul class="ml-ing">${ing || '<li>None listed</li>'}</ul></div><div><div class="label" style="margin-bottom:14px">Steps</div><ul class="ml-steps">${steps || '<li>None listed</li>'}</ul></div></div>`;
    } else if (err) body = `<div class="ml-wait">Couldn’t open the recipe · ${esc(err)}</div>`;
    else if (e.recipe) body = '<div class="ml-wait">Opening the recipe…</div>';
    else if (!e.text) body = '<div class="ml-wait">No recipe attached to this one.</div>';
    el.innerHTML = `${o.day.all.length > 1 ? `<div class="ml-tabs">${o.day.all.map(m => `<button class="${m.id === e.id ? 'is-on' : ''}" data-tab="${esc(m.id)}">${esc(m.name)}</button>`).join('')}</div>` : ''}
      <div class="label">${esc(when)} · ${esc(cap1(e.type))}</div><h2 class="sheet-h serif">${esc(e.name)}</h2>${facts.length ? `<div class="ml-facts">${facts.map(([i, t]) => `<span>${i}${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="ml-scroll">${e.text ? `<p class="ml-desc">${esc(e.text)}</p>` : ''}${body}</div>`;
  }
  _toast(html, opts = {}) {
    const box = this._$('.toasts'); if (!box) return;
    clearTimeout(this._toastT);
    box.innerHTML = `<div class="toast${opts.tone === 'error' ? ' toast--error' : ''}${opts.undo ? '' : ' no-undo'}">${opts.icon ? icon(opts.icon, 26) : ''}<span class="toast-msg">${html}</span>${opts.undo ? `<button class="toast-undo">${icon('undo', 22)}Undo</button>` : ''}</div>`;
    const t = box.firstChild;
    requestAnimationFrame(() => t.classList.add('is-in'));
    const kill = () => { t.classList.remove('is-in'); setTimeout(() => t.remove(), 400); };
    this._toastT = setTimeout(kill, opts.ms || 5000);
    if (opts.undo) t.querySelector('.toast-undo').addEventListener('click', e => { e.stopPropagation(); clearTimeout(this._toastT); kill(); opts.undo(); });
  }
  _sheet(html, onPick, onClose) {
    const layer = this._$('.sheet-layer');
    layer.innerHTML = `<div class="sheet-scrim"></div><div class="sheet"><button class="sheet-x" aria-label="Close">${icon('x', 28)}</button>${html}</div>`;
    requestAnimationFrame(() => layer.classList.add('is-open'));
    const mine = layer.querySelector('.sheet');
    let gone = false;
    const close = () => { if (gone) return; gone = true; layer.classList.remove('is-open'); setTimeout(() => { if (mine.isConnected) layer.innerHTML = ''; }, 250); if (onClose) onClose(); };
    layer.querySelector('.sheet-scrim').onclick = close;
    layer.querySelector('.sheet-x').onclick = close;
    layer.querySelector('.sheet').addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) { close(); onPick(b.dataset.pick); } });
    return close;
  }
  _fail(what, err) {
    console.warn('home-hq-card:', what, err);
    this._toast(`Couldn’t ${what}${err && err.message ? ' · ' + esc(err.message) : ''}`, { tone: 'error', icon: 'bolt', ms: 6000 });
  }
  // ---------------------------------------------------------------- clicks
  _onClick(e) {
    const t = e.target;
    const nav = t.closest('[data-nav]');
    if (nav && nav.dataset.nav) { history.pushState(null, '', nav.dataset.nav); window.dispatchEvent(new CustomEvent('location-changed')); return; }
    let x;
    this._lastX = e.clientX;
    if (this._view === 'music' && t.closest('.music')) return this._muClick(t);
    if (this._view === 'home' && (x = t.closest('[data-hc]'))) return this._hcClick(x);
    if (this._view === 'meals' && (x = t.closest('[data-ml]'))) return this._mlClick(x);
    if ((x = t.closest('[data-ph]'))) return this._openPhoto(+x.dataset.ph);
    if ((x = t.closest('[data-pv]'))) return this._photoAct(x.dataset.pv);
    if ((x = t.closest('[data-psort]'))) { this._ph.sort = x.dataset.psort; this._paintPhotoGrid(); return this._paintPhotoHead(); }
    if ((x = t.closest('[data-routine]'))) { this._ui.routine = x.dataset.routine === this._routineNow().id ? null : x.dataset.routine; return this._paint(); }
    if ((x = t.closest('[data-ch]'))) return this._tapChore(x.dataset.lane, x.dataset.ch);
    if ((x = t.closest('[data-check]'))) return this._checkItem(x.dataset.check);
    if ((x = t.closest('[data-add]'))) return this._addItem(x.dataset.add);
    if ((x = t.closest('[data-store]'))) { this._ui.store = x.dataset.store; return this._paint(); }
    if ((x = t.closest('[data-drawer]'))) { this._ui.drawer = !this._ui.drawer; return this._paintList(); }
    if ((x = t.closest('[data-revive]'))) return this._reviveItem(x.dataset.revive);
    if ((x = t.closest('[data-clear]'))) return this._clearChecked();
    const info = t.closest('[data-info]');
    if (info && info.dataset.info) this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: info.dataset.info } }));
  }
  // ---------------------------------------------------------------- render
  _paint() {
    if (!this._$ || !this._hass) return;
    const n = new Date();
    this._$('.rail-clock').innerHTML = `<b>${hm(n)}</b><span>${ap(n)}</span>`;
    if (this._view === 'embed') return;
    if (this._view === 'photos') return this._paintPhotoHead();
    if (this._view === 'music') return this._paintMusic();
    if (this._view === 'home') return this._paintHome();
    if (this._view === 'meals') return this._paintMeals();
    if (this._view === 'chores') return this._paintChores();
    if (this._view === 'shopping') { this._paintShopHead(); this._paintList(); this._paintSuggest(); return; }
    const $ = this._$;
    $('.h-clock').innerHTML = `<div class="h-time num">${hm(n)}<span class="h-ampm">${ap(n)}</span></div><div class="h-date"><b>${DAYS[n.getDay()]}</b> ${MONTHS[n.getMonth()]} ${n.getDate()}</div>`;
    $('.h-weather').innerHTML = this._weather(n);
    $('.h-presence').innerHTML = this._presence();
    $('.h-hero-slot').innerHTML = this._hero(n);
    $('.h-lanes').innerHTML = this._todayLanes(n);
    const ph = this._photo(n); if (ph !== this._photoHtml) { this._photoHtml = ph; $('.h-photo').innerHTML = ph; }
    $('.h-chores').innerHTML = this._todayChores();
    $('.h-shop').innerHTML = this._todayShopping();
    $('.h-status').innerHTML = this._status();
  }
  _weather(n) {
    const w = this._hass.states[this._config.weather]; if (!w) return '';
    const [ic, label] = COND[w.state] || ['cloud', w.state];
    const today = this._daily[0] || {};
    const hours = this._hourly.filter(h => new Date(h.datetime) >= addDays(n, 0) - 3600000).slice(0, 7);
    const ts = hours.map(h => h.temperature), tmin = Math.min(...ts), tmax = Math.max(...ts);
    const wetIdx = hours.findIndex(h => (h.precipitation_probability || 0) >= 50 || /rain|pour|lightning/.test(h.condition));
    const nowWet = /rain|pour|lightning/.test(w.state);
    let say, advice;
    if (nowWet) { const stop = hours.findIndex(h => !/rain|pour|lightning/.test(h.condition)); say = stop > 0 ? 'Rain until ' + hr(new Date(hours[stop].datetime)) : 'Rain on and off'; advice = 'Umbrella weather'; }
    else if (wetIdx > -1) { say = 'Rain from ' + hr(new Date(hours[wetIdx].datetime)); advice = 'Grab a rain jacket'; }
    else { const hot = (today.temperature || w.attributes.temperature) >= 88; say = hot ? 'Hot and dry' : 'Dry for now'; advice = hot ? 'Stay hydrated' : 'Light layers'; }
    const strip = hours.map((h, i) => {
      const d = new Date(h.datetime), lift = tmax === tmin ? 0 : Math.round((h.temperature - tmin) / (tmax - tmin) * 5);
      const hc = (COND[h.condition] || ['cloud'])[0];
      return `<div class="h-hr${(h.precipitation_probability || 0) >= 50 ? ' is-wet' : ''}"><span class="h-hr-l">${i === 0 ? 'Now' : (d.getHours() % 12 || 12) + ap(d)[0]}</span><span class="h-hr-i" style="transform:translateY(${-lift}px)">${icon(hc, 22)}</span><b>${Math.round(h.temperature)}°</b></div>`;
    }).join('');
    const hi = today.temperature != null ? Math.round(today.temperature) : '–', lo = today.templow != null ? Math.round(today.templow) : '–';
    return `<div class="h-wx-top"><span>${icon(ic, 52)}</span><span class="h-wx-temp num">${Math.round(w.attributes.temperature)}°</span><span class="h-wx-meta"><b>${esc(label)}</b><span>H ${hi}°  L ${lo}°</span></span></div>
      <div class="h-wx-say"><b>${say}.</b> ${advice}.</div><div class="h-wx-hours">${strip}</div>`;
  }
  _presence() {
    return this._people.map(p => {
      const s = this._hass.states[p.person];
      let sub = '', home = false;
      if (s) {
        home = s.state === 'home';
        if (home) sub = 'Home';
        else if (s.state === 'not_home') sub = 'Away';
        else if (s.state === 'unknown' || s.state === 'unavailable') sub = '';
        else sub = s.state.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      }
      return `<button class="h-who" data-info="${esc(p.person || '')}" style="${pstyle(p.color)}">${this._avatar(p, 36, s && !home && sub)}<span><b>${esc(p.name)}</b><small>${esc(sub)}</small></span></button>`;
    }).join('');
  }
  _hero(n) {
    const next = this._timedOn(n).filter(e => e.start > n)[0];
    if (!next) {
      const tom = this._timedOn(addDays(n, 1))[0];
      return `<div class="h-hero h-hero--empty"><div class="label label--light">Rest of today</div><div class="h-hero-title serif">Nothing else scheduled.<br><i>Enjoy the quiet.</i></div>${tom ? `<div class="h-hero-meta">Tomorrow starts with <b>${esc(clean(tom.title))}</b> at ${hm(tom.start)} ${ap(tom.start)}</div>` : ''}</div>`;
    }
    const m = (next.start - n) / 60000, c = this._color(next);
    const who = this._isFamily(next) ? 'Everyone' : next.people.map(id => this._person(id).name).join(' + ');
    const big = m < 100 ? `<div class="h-hero-count num">${Math.round(m)}<small>min</small></div>` : `<div class="h-hero-count num">${hm(next.start)}<small>${ap(next.start)}</small></div>`;
    const dots = next.people.length > 1 ? `<span class="dots">${next.people.map(id => `<i style="${pstyle(this._person(id).color)}"></i>`).join('')}</span>` : '';
    const pill = m < 100 ? `<span class="pill">${icon('clock', 20)}Starts in ${mins(m)}</span>` : (next.loc ? `<span class="pill">${icon('pin', 20)}${esc(next.loc.split(',')[0])}</span>` : '');
    return `<button class="h-hero" data-info="${esc(next.cal)}" style="${pstyle(c)}"><div class="h-hero-main"><div class="label label--on">Next up · ${esc(who)}</div><div class="h-hero-title serif${clean(next.title).length > 15 ? ' is-long' : ''}">${esc(clean(next.title))}</div>
      <div class="h-hero-meta">${range(next.start, next.end)}${next.loc ? ' · ' + esc(next.loc.split(',')[0]) : ''}</div><div class="h-hero-foot">${dots}${pill}</div></div>${big}</button>`;
  }
  _todayLanes(n) {
    const max = this._config.lane_items || 3;
    return this._people.map(p => {
      const list = this._timedOn(n, p.id).filter(e => e.end > n), shown = list.slice(0, max), more = list.length - shown.length;
      const allDay = this._events.filter(e => e.allDay && e.people.includes(p.id) && e.start <= n && e.end > n);
      const rows = shown.map(e => {
        const cur = e.start <= n;
        return `<button class="h-ev${cur ? ' is-now' : ''}" data-info="${esc(e.cal)}"><span class="h-ev-t">${cur ? 'Now' : hm(e.start)}</span><span class="h-ev-n">${esc(clean(e.title))}</span></button>`;
      }).join('');
      const empty = `<div class="h-free serif"><i>Free</i> the rest of the day${allDay.length ? '<br><small style="font-size:16px">' + esc(allDay[0].title) + '</small>' : ''}</div>`;
      return `<div class="h-lane" style="${pstyle(p.color)}"><div class="h-lane-head">${this._avatar(p, 30)}<b>${esc(p.name)}</b></div>${list.length ? rows : empty}${more > 0 ? `<div class="h-more">+${more} more</div>` : ''}</div>`;
    }).join('');
  }
  _photo(n) {
    if (this._config.photo_album) {
      const sl = this._tile && this._tile[this._tileIdx || 0]; if (!sl) return '';
      const p = sl.photos[0], when = p.taken || p.added, d = when ? new Date(when) : null;
      const pics = sl.kind === 'pair' ? `<div class="ph-pair">${sl.photos.map(q => `<img src="${esc(q.full)}" alt="">`).join('')}</div>`
        : sl.kind === 'solo' ? `<img class="ph-bg" src="${esc(p.thumb || p.full)}" alt=""><img class="ph-fg" src="${esc(p.full)}" alt="">`
        : `<img src="${esc(p.full)}" alt="">`;
      return `${pics}<div class="h-photo-cap"><b>${esc(d ? this._agoText(d, n) : 'Family photos')}</b><span>${esc(d ? MONTHS[d.getMonth()] + ' ' + d.getFullYear() : '')}</span></div>`;
    }
    const s = this._hass.states[this._config.photo]; if (!s || !s.attributes.entity_picture) return '';
    const created = s.attributes.created_at ? new Date(s.attributes.created_at) : null;
    let kicker = 'Latest photo';
    if (created) {
      const days = Math.floor((n - created) / 864e5), yrs = n.getFullYear() - created.getFullYear();
      const sameDay = created.getMonth() === n.getMonth() && created.getDate() === n.getDate();
      kicker = sameDay && yrs > 0 ? `On this day · ${yrs} year${yrs > 1 ? 's' : ''} ago` : days < 1 ? 'Today' : days < 2 ? 'Yesterday' : days < 30 ? days + ' days ago' : days < 365 ? (Math.round(days / 30) < 2 ? 'Last month' : Math.round(days / 30) + ' months ago') : Math.floor(days / 365) + ' year' + (days >= 730 ? 's' : '') + ' ago';
    }
    const cap = s.attributes.caption || (created ? MONTHS[created.getMonth()] + ' ' + created.getFullYear() : '');
    return `<img src="${s.attributes.entity_picture}" alt=""><div class="h-photo-cap"><b>${esc(kicker)}</b><span>${esc(cap)}</span></div>`;
  }
  _todayChores() {
    const r = this._routineNow();
    const rings = this._people.map(p => {
      if (!p.chores && !p.helper) return '';
      const mine = this._choresFor(p, r.id), total = mine.length, done = mine.filter(c => c.done || c.claimed).length;
      const cls = total && done === total ? ' is-done' : !total ? ' is-empty' : '';
      return `<div class="h-ring${cls}" style="${pstyle(p.color)}">${this._ring(done, total, 64)}<b class="num">${!total ? '–' : done === total ? '✓' : done + '/' + total}</b><span>${esc(p.name)}</span></div>`;
    }).join('');
    return `<div class="label">Chores · ${esc(r.name)}</div><div class="h-rings">${rings}</div>`;
  }
  _todayShopping() {
    const items = this._shop.filter(i => !i.done), recent = items.slice(-2).reverse();
    return `<div class="label">Shopping</div><div class="h-stat"><span class="num">${items.length}</span><small>items to get</small></div><ul class="h-recent">${recent.map(g => `<li><i></i>${esc(g.name)}</li>`).join('')}</ul>`;
  }
  _status() {
    const h = this._hass, c = this._config, ex = [].concat(c.lights_exclude || []);
    const lights = Object.keys(h.states).filter(id => id.startsWith('light.') && h.states[id].state === 'on' && !ex.some(x => id.includes(x)) && !(h.states[id].attributes.entity_id)).length;
    const lock = h.states[c.lock], locked = !lock || lock.state === 'locked';
    const lockName = lock ? (lock.attributes.friendly_name || 'Door') : '';
    const clim = h.states[c.climate];
    const temp = clim ? clim.attributes.current_temperature : null;
    return `<div class="label">Home</div>
      <div class="h-st-row">${icon('bulb', 24)}<b class="num">${lights}</b><span>lights on</span></div>
      <button class="h-st-row${locked ? '' : ' is-warn'}" data-info="${esc(c.lock || '')}">${icon(locked ? 'lock' : 'unlock', 24)}<span>${locked ? 'All locked' : esc(lockName) + ' ' + esc(lock.state)}</span></button>
      ${temp != null ? `<button class="h-st-row" data-info="${esc(c.climate)}">${icon('thermo', 24)}<b class="num">${Math.round(temp)}°</b><span>inside</span></button>` : ''}`;
  }
  // ---------------------------------------------------------------- chores screen
  _paintChores() {
    const now = this._routineNow(), r = this._routines.find(x => x.id === this._ui.routine) || now;
    const lanes = this._lanes().filter(p => p.chores || p.helper);
    const per = lanes.map(p => ({ p, list: this._choresFor(p, r.id) }));
    const all = per.flatMap(x => x.list), done = all.filter(c => c.done || c.claimed).length;
    const laneHTML = per.map(({ p, list }) => {
      const d = list.filter(c => c.done || c.claimed).length, complete = list.length && d === list.length, stars = this._stars(p);
      const sub = stars != null ? `<span class="ch-stars">${icon('star', 18)}<span class="num">${stars}</span></span>` : `<span class="ch-sub">${p.anyone ? 'Up for grabs' : list.length ? d + ' of ' + list.length : 'Nothing'}</span>`;
      const rows = list.map(c => {
        const pts = c.claimed && !c.done ? `<small class="ch-wait">${icon('clock', 14)}Waiting for approval</small>` : c.reward_points ? `<small>${icon('star', 14)}${c.reward_points}</small>` : '';
        const glyph = c.emoji ? esc(c.emoji) : c.icon ? `<ha-icon icon="${esc(c.icon)}"></ha-icon>` : icon('tasks', 28);
        return `<button class="ch${c.done ? ' is-done' : ''}${c.claimed && !c.done ? ' is-claimed' : ''}${c.pending ? ' is-checking' : ''}" data-lane="${p.id}" data-ch="${esc(c.id)}">
          <span class="ch-emoji">${glyph}<span class="ch-check"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span></span>
          <span class="ch-text"><b>${esc(choreTitle(c.summary))}</b>${pts}</span></button>`;
      }).join('');
      return `<section class="ch-lane" style="${pstyle(p.color)}"><header class="ch-head">${this._avatar(p, 42)}<div><b>${esc(p.name)}</b>${sub}</div>
        <div class="ch-ring">${this._ring(d, list.length || 1, 46)}<span class="num">${complete ? '✓' : list.length ? d + '/' + list.length : '–'}</span></div></header>
        <div class="ch-list">${list.length ? rows : `<div class="ch-none serif"><i>Nothing this ${esc(r.name.toLowerCase())}</i></div>`}${complete ? '<div class="ch-alldone serif">All done<i>!</i></div>' : ''}</div></section>`;
    }).join('');
    const scroll = this._$$('.ch-list').map(l => l.scrollTop);
    this._$('.tasks').innerHTML = `<header class="t-head"><div class="t-title"><div class="label">${r.id === now.id ? 'Right now · ' : ''}${esc(r.range)}</div><h1 class="serif">${esc(r.name)}</h1></div>
      <div class="seg">${this._routines.map(x => `<button class="${x.id === r.id ? 'is-on' : ''}" data-routine="${x.id}">${esc(x.name)}</button>`).join('')}</div>
      <div class="t-progress"><span class="num">${done}<small>/${all.length}</small></span><div class="t-bar"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></div><span class="label">done</span></div></header>
      <div class="ch-lanes" style="--lanes:${lanes.length}">${laneHTML}</div>`;
    this._$$('.ch-list').forEach((l, i) => { if (scroll[i]) l.scrollTop = scroll[i]; });
  }
  _tapChore(laneId, choreId) {
    const p = this._lanes().find(x => x.id === laneId); if (!p) return;
    const c = this._choresFor(p, null).find(x => x.id === choreId); if (!c || c.pending) return;
    if (c.choreops) return this._tapChoreOps(p, c);
    if (c.done) return this._undoChore(p, c);
    if (p.anyone || c.up_for_grabs) {
      const html = `<div class="sheet-pad"><div class="label">${c.emoji ? esc(c.emoji) + ' ' : ''}${esc(choreTitle(c.summary))}</div><h2 class="serif sheet-h">Who did it?</h2>
        <div class="who-row">${this._people.map(x => `<button class="who-btn" data-pick="${x.id}" style="${pstyle(x.color)}">${this._avatar(x, 88)}<span>${esc(x.name)}</span></button>`).join('')}</div></div>`;
      return this._sheet(html, pid => this._completeChore(p, c, this._person(pid)));
    }
    this._completeChore(p, c, null);
  }
  async _completeChore(p, c, by) {
    const who = by ? by.skylight : (c.assignee || p.skylight);
    this._optim[c.id] = { done: true, pending: true, at: Date.now() };
    this._paint();
    try {
      await this._call('skylight', 'complete_chore', { chore_id: c.id, assignee: who });
      this._optim[c.id] = { done: true, at: Date.now() };
      this._paint();
      const pts = c.reward_points ? ` · +${c.reward_points}★ ${esc(by ? by.name : p.name)}` : '';
      this._toast(`<b>${esc(choreTitle(c.summary))}</b> done${pts}`, { icon: 'check', undo: () => this._undoChore(p, c) });
    } catch (err) {
      delete this._optim[c.id]; this._paint(); this._fail('complete that chore', err);
    }
  }
  // ---- ChoreOps flow: tap = claim (waits for a parent); a claimed chore can be approved or sent back.
  _tapChoreOps(p, c) {
    const title = esc(choreTitle(c.summary));
    if (c.done) return this._toast(`<b>${title}</b> is already approved for today`, { icon: 'check', ms: 3000 });
    if (!c.claimed) return this._choreAction(p, c, 'claim_chore', { claimed: true, done: false });
    const ap = this._approvers;
    const html = `<div class="sheet-pad"><div class="label">${c.emoji ? esc(c.emoji) + ' ' : ''}${esc(p.name)} · waiting for approval</div><h2 class="serif sheet-h">${title}</h2>
      <div class="sheet-acts">${ap.map(a => `<button class="btn btn--solid" data-pick="approve:${esc(a)}">${icon('check', 22)}Approve as ${esc(a)}</button>`).join('')}
      <button class="btn btn--ghost" data-pick="undo">${icon('undo', 22)}Not done yet</button></div></div>`;
    this._sheet(html, pick => {
      if (pick === 'undo') return this._choreAction(p, c, 'disapprove_chore', { claimed: false, done: false });
      this._choreAction(p, c, 'approve_chore', { claimed: false, done: true }, pick.slice(8));
    });
  }
  async _choreAction(p, c, svc, next, approver) {
    const title = esc(choreTitle(c.summary)), data = { user_name: p.choreops, chore_name: c.name };
    if (svc !== 'claim_chore') data.approver_name = approver || this._approvers[0];
    if (svc !== 'claim_chore' && !data.approver_name) return this._toast('Add approvers to the card config to approve or undo here', { tone: 'error', icon: 'bolt' });
    this._optim[c.id] = { ...next, pending: true, at: Date.now() };
    this._paint();
    try {
      await this._call('choreops', svc, data);
      this._optim[c.id] = { ...next, at: Date.now() };
      this._paint();
      if (svc === 'claim_chore') this._toast(`<b>${title}</b> done · waiting for a parent to approve`, { icon: 'check', undo: () => this._choreAction(p, { ...c, claimed: true }, 'disapprove_chore', { claimed: false, done: false }) });
      else if (svc === 'approve_chore') this._toast(`<b>${title}</b> approved${c.reward_points ? ` · +${c.reward_points}★ ${esc(p.name)}` : ''}`, { icon: 'star', ms: 3500 });
      else this._toast(`<b>${title}</b> is back on the list`, { icon: 'undo', ms: 3000 });
    } catch (err) {
      delete this._optim[c.id]; this._paint();
      this._fail(svc === 'claim_chore' ? 'mark that done' : svc === 'approve_chore' ? 'approve that chore' : 'undo that chore', err);
    }
  }
  async _undoChore(p, c) {
    if (!p.chores_list) return this._toast('Undo this one on the Skylight frame', { icon: 'undo', ms: 3500 });
    this._optim[c.id] = { done: false, at: Date.now() };
    this._paint();
    try { await this._call('todo', 'update_item', { item: c.id, status: 'needs_action' }, { entity_id: p.chores_list }); }
    catch (err) { delete this._optim[c.id]; this._paint(); this._fail('undo that chore', err); }
  }
  // ---------------------------------------------------------------- shopping screen
  _openItems() { return this._shop.filter(g => !g.done && (this._ui.store === 'all' || g.list === this._ui.store)); }
  _doneItems() { return this._shop.filter(g => g.done && (this._ui.store === 'all' || g.list === this._ui.store)); }
  _findItem(name, done) { const n = name.trim().toLowerCase(); return this._shop.find(g => g.done === done && g.name.trim().toLowerCase() === n); }
  _paintShopHead() {
    const open = this._shop.filter(g => !g.done), cnt = this._$('.s-count'), st = this._$('.s-stores');
    if (!cnt) return;
    cnt.innerHTML = `<span class="num">${this._openItems().length}</span> to get`;
    st.innerHTML = this._lists.length > 1 ? [{ entity: 'all', name: 'All' }].concat(this._lists).map(l => {
      const n = l.entity === 'all' ? open.length : open.filter(g => g.list === l.entity).length;
      return `<button class="${this._ui.store === l.entity ? 'is-on' : ''}" data-store="${esc(l.entity)}">${esc(l.name)} <span class="num">${n}</span></button>`;
    }).join('') : '';
  }
  _paintList() {
    const el = this._$('.s-list'); if (!el) return;
    const items = this._openItems(), done = this._doneItems(), multi = this._lists.length > 1;
    const groups = AISLES.concat(['Other']).map(a => ({ a, items: items.filter(g => g.aisle === a).sort((x, y) => x.name.localeCompare(y.name)) })).filter(x => x.items.length);
    const row = g => `<div class="s-row${this._optim[g.uid] ? ' is-checking' : ''}" data-id="${esc(g.uid)}"><button class="s-hit" data-check="${esc(g.uid)}"><span class="s-box">${icon('check', 22)}</span>
      <span class="s-name"><b>${esc(g.name)}</b>${g.note ? `<small>${esc(g.note)}</small>` : ''}</span>${multi && this._ui.store === 'all' && g.li > 0 ? `<span class="s-store">${esc(this._lists[g.li].short || this._lists[g.li].name)}</span>` : ''}</button></div>`;
    const st = el.scrollTop;
    el.innerHTML = (items.length ? groups.map(gr => `<div class="s-cat"><div class="s-cat-h"><span class="label">${esc(gr.a)}</span><span class="label">${gr.items.length}</span></div>${gr.items.map(row).join('')}</div>`).join('')
      : '<div class="s-empty serif">All stocked up.<br><i>Nothing left to buy.</i></div>') +
      (done.length ? `<div class="s-drawer"><button class="s-drawer-h" data-drawer><span>${icon('check', 22)} Got it <b class="num">(${done.length})</b></span><span class="label">${this._ui.drawer ? 'Hide' : 'Show'}</span></button>` +
        (this._ui.drawer ? `<div class="s-drawer-list">${done.slice(0, 40).map(g => `<button class="s-got" data-revive="${esc(g.uid)}">${esc(g.name)}<span class="label">Add back</span></button>`).join('')}<button class="btn btn--ghost s-clear" data-clear>Clear ${done.length} checked items</button></div>` : '') + '</div>' : '');
    el.scrollTop = st;
  }
  _usuals() {
    const seen = new Set(), out = [];
    const push = n => { const k = n.trim().toLowerCase(); if (k && !seen.has(k)) { seen.add(k); out.push(n.trim()); } };
    [].concat(this._config.usuals || []).forEach(push);
    this._shop.filter(g => g.done).slice(-24).reverse().forEach(g => push(g.name));
    USUALS.forEach(push);
    return out.slice(0, 12);
  }
  _paintSuggest() {
    const el = this._$('.s-suggest'); if (!el) return;
    const q = this._ui.query.trim().toLowerCase();
    if (q) {
      const pool = [...new Set(this._usuals().concat(this._shop.map(g => g.name), SUGGEST))];
      const matches = pool.filter(n => n.toLowerCase().startsWith(q)).concat(pool.filter(n => n.toLowerCase().indexOf(q) > 0)).slice(0, 5);
      const exact = matches.some(m => m.toLowerCase() === q);
      el.innerHTML = '<div class="label">Suggestions</div><div class="s-ac">' + matches.map(m => {
        const on = this._findItem(m, false);
        return `<button class="s-ac-row" data-add="${esc(m)}"><b>${esc(m)}</b><span class="label">${on ? 'On list' : esc(aisleOf(m))}</span>${icon('plus', 26)}</button>`;
      }).join('') + (exact ? '' : `<button class="s-ac-row s-ac-row--new" data-add="${esc(this._ui.query.trim())}"><b>Add “${esc(this._ui.query.trim())}”</b><span class="label">${esc(aisleOf(q))}</span>${icon('plus', 26)}</button>`) + '</div>';
      return;
    }
    el.innerHTML = '<div class="label">Usuals · tap to add</div><div class="s-usuals">' + this._usuals().map(n => {
      const on = this._findItem(n, false);
      return `<button class="s-tile${on ? ' is-on' : ''}" data-add="${esc(n)}"><b>${esc(n)}</b><span>${on ? icon('check', 16) + 'On list' : esc(aisleOf(n))}</span></button>`;
    }).join('') + '</div>';
  }
  _targetList() { return this._ui.store !== 'all' ? this._ui.store : (this._lists[0] || {}).entity; }
  async _addItem(raw) {
    const name = cap1(String(raw).trim()); if (!name) return;
    const input = this._$('.s-input'); this._ui.query = ''; if (input) input.value = '';
    const open = this._findItem(name, false);
    if (open) { this._paintSuggest(); this._flash(open.uid); return this._toast(`<b>${esc(open.name)}</b> is already on the list`, { icon: 'cart', ms: 2500 }); }
    const old = this._findItem(name, true);
    if (old) return this._reviveItem(old.uid);
    const list = this._targetList(); if (!list) return;
    const tmp = { uid: 'tmp-' + Date.now(), name, list, li: this._lists.findIndex(l => l.entity === list), done: false, note: '', aisle: aisleOf(name) };
    this._shop.push(tmp); this._paint(); this._flash(tmp.uid);
    try {
      await this._call('todo', 'add_item', { item: name }, { entity_id: list });
      this._toast(`Added <b>${esc(name)}</b> to ${esc(tmp.aisle)}`, { icon: 'cart', ms: 3000 });
      setTimeout(() => this._fetchShopping(), 800);
    } catch (err) { this._shop = this._shop.filter(g => g !== tmp); this._paint(); this._fail('add that item', err); }
  }
  async _checkItem(uid) {
    const g = this._shop.find(x => x.uid === uid); if (!g || String(uid).startsWith('tmp-')) return;
    if (this._optim[uid]) return;
    this._optim[uid] = true; this._paintList();
    try {
      await this._call('todo', 'update_item', { item: uid, status: 'completed' }, { entity_id: g.list });
      setTimeout(() => { delete this._optim[uid]; g.done = true; this._paint(); }, 900);
      this._toast(`<b>${esc(g.name)}</b> checked off`, { icon: 'check', undo: () => this._reviveItem(uid) });
    } catch (err) { delete this._optim[uid]; this._paintList(); this._fail('check that off', err); }
  }
  async _reviveItem(uid) {
    const g = this._shop.find(x => x.uid === uid); if (!g) return;
    g.done = false; delete this._optim[uid]; this._paint(); this._flash(uid);
    try {
      await this._call('todo', 'update_item', { item: uid, status: 'needs_action' }, { entity_id: g.list });
      this._toast(`Added back <b>${esc(g.name)}</b>`, { icon: 'cart', ms: 2500 });
    } catch (err) { g.done = true; this._paint(); this._fail('add that back', err); }
  }
  async _clearChecked() {
    const lists = [...new Set(this._doneItems().map(g => g.list))], n = this._doneItems().length;
    try {
      await Promise.all(lists.map(l => this._call('todo', 'remove_completed_items', {}, { entity_id: l })));
      this._shop = this._shop.filter(g => !(g.done && lists.includes(g.list)));
      this._ui.drawer = false; this._paint();
      this._toast(`Cleared ${n} checked item${n === 1 ? '' : 's'}`, { icon: 'check', ms: 3000 });
    } catch (err) { this._fail('clear checked items', err); }
  }
  _flash(uid) {
    setTimeout(() => {
      const r = this._root.querySelector(`.s-row[data-id="${CSS_ESC(uid)}"]`);
      if (!r) return;
      r.classList.add('is-flash'); if (r.scrollIntoView) r.scrollIntoView({ block: 'nearest' });
      setTimeout(() => r.classList.remove('is-flash'), 1200);
    }, 30);
  }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 12 }; }
}
const CSS_ESC = s => String(s).replace(/["\\]/g, '\\$&');
if (!customElements.get('home-hq-card')) customElements.define('home-hq-card', HomeHQCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'home-hq-card', name: 'Home HQ', description: 'Family wall dashboard screens (Today, Home controls, Chores, Shopping, Photos, Music) inspired by wesbos/photo-frame-dashboard' });
console.info('%c HOME-HQ-CARD %c ' + HQ_VERSION, 'background:#111;color:#F2EEE6;font-weight:700', 'color:#111');
