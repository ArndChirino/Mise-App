import { createElement as h, useState, useEffect, useCallback } from 'react';

// ── CONSTANTS ──────────────────────────────────────────────────────────────

const LANGS = [
  {code:'nl',flag:'NL',name:'Nederlands',native:'Nederlands'},
  {code:'en',flag:'EN',name:'English',native:'English'},
  {code:'pap',flag:'PAP',name:'Papiamentu',native:'Papiamentu'},
  {code:'es',flag:'ES',name:'Español',native:'Español'},
  {code:'pt',flag:'PT',name:'Português',native:'Português'},
];

const DIETS = [
  {id:'vegan',icon:'[V]',name:'Vegan',desc:'Plant-based only'},
  {id:'halal',icon:'[H]',name:'Halal',desc:'Islamic dietary law'},
  {id:'gluten',icon:'[G]',name:'Gluten-free',desc:'No gluten'},
  {id:'keto',icon:'[K]',name:'Keto',desc:'Low carbohydrate'},
  {id:'veggie',icon:'[VG]',name:'Vegetarian',desc:'No meat'},
  {id:'dairy',icon:'[D]',name:'Dairy-free',desc:'No dairy products'},
];

const GOALS = [
  {id:'save',icon:'[$]',name:'Save money',sub:'Budget recipes'},
  {id:'waste',icon:'[R]',name:'Zero waste',sub:'Use everything'},
  {id:'fast',icon:'[!]',name:'Cook fast',sub:'Under 20 mins'},
  {id:'eco',icon:'[E]',name:'Sustainable',sub:'Lower CO2'},
  {id:'fit',icon:'[F]',name:'Eat healthy',sub:'Balanced meals'},
  {id:'gourmet',icon:'[*]',name:'Gourmet',sub:'Impress guests'},
];

const SMART_OPTS = [
  {id:'ai',icon:'[AI]',name:'AI recipe suggestions',desc:"Daily suggestions from your kitchen",on:true},
  {id:'planner',icon:'[P]',name:'Meal planner AI',desc:'Auto-plan your full week',on:true},
  {id:'subs',icon:'[S]',name:'Smart substitutions',desc:'Ingredient swap suggestions',on:true},
  {id:'nutrition',icon:'[N]',name:'Nutritional insights',desc:'Nutritional notes on each dish',on:false},
  {id:'seasonal',icon:'[SE]',name:'Seasonal intelligence',desc:"Highlights what's in season now",on:true},
  {id:'voice',icon:'[V]',name:'Voice input',desc:'Speak your ingredients',on:false},
];

const RECIPES = [
  {id:1,match:100,name:'Mediterranean Shakshuka',img:'eggs tomatoes mediterranean',time:'25 min',servings:2,difficulty:'Easy',have:['Eggs','Tomatoes','Feta','Garlic','Onion'],need:[],steps:[
    {title:'Heat the oil',text:'Pour a generous measure of olive oil into a wide, heavy-bottomed pan. Place over medium heat and wait until the oil shimmers and moves fluidly.'},
    {title:'Soften the aromatics',text:'Add the diced onion and cook gently for 5-6 minutes, stirring occasionally. You are building the flavour foundation - low and slow.'},
    {title:'Build the sauce',text:'Add minced garlic for one minute, then pour in the crushed tomatoes. Season generously with salt, pepper, and smoked paprika. Let reduce 8 minutes.'},
    {title:'Crown with eggs',text:'Make four gentle wells in the thick sauce. Crack a cold egg into each. Cover and cook 6-8 minutes until whites are set, yolks molten. Crumble feta and serve at once.'},
  ],nutrition:'Rich in lycopene and protein.'},
  {id:2,match:82,name:'Garlic & Tomato Pasta',img:'garlic pasta italian',time:'20 min',servings:2,difficulty:'Easy',have:['Garlic','Tomatoes','Olive oil'],need:['Pasta','Basil'],steps:[
    {title:'Salt the water',text:'Bring a deep pot of water to a vigorous boil. Season with sea salt until it tastes of the sea.'},
    {title:'Golden garlic',text:'In a wide pan, warm olive oil over the lowest heat. Add thinly sliced garlic. Let it turn pale gold over 3-4 minutes.'},
    {title:'Sauce & simmer',text:'Crush the tomatoes into the oil with your hands. Simmer 10-12 minutes until the sauce is thick, glossy, and reduced to a deep red.'},
    {title:'Unite & serve',text:'Toss al dente pasta through the sauce. Finish with torn basil and a drizzle of your best olive oil.'},
  ],nutrition:'High in complex carbohydrates and antioxidants.'},
  {id:3,match:74,name:'Rustic Tomato Frittata',img:'frittata eggs baked',time:'18 min',servings:3,difficulty:'Easy',have:['Eggs','Onion','Feta','Olive oil'],need:['Cream'],steps:[
    {title:'Preheat grill',text:'Turn your oven grill to maximum. Place the rack close to the top. Warm olive oil in an ovenproof skillet.'},
    {title:'Saute the base',text:'Cook sliced onion over medium heat for 5 minutes until caramelised and sweet.'},
    {title:'Pour the eggs',text:'Whisk 6 eggs with a touch of cream, salt, and pepper. Pour gently over the vegetables.'},
    {title:'Finish & rest',text:'Transfer to the grill for 3-4 minutes until the top is golden and just set. Crumble feta over. Rest 2 minutes before slicing.'},
  ],nutrition:'A generous source of complete protein and calcium.'},
];

const CAT_COLOR = {
  'Vegetables':'#008000','Dairy & protein':'#000080','Pantry':'#800000',
  'Herbs & spices':'#008080','Meat & fish':'#800000','Other':'#808000'
};

const INGS_DEFAULT = [
  {name:'Eggs',cat:'Dairy & protein'},{name:'Garlic',cat:'Vegetables'},
  {name:'Canned tomatoes',cat:'Pantry'},{name:'Feta cheese',cat:'Dairy & protein'},
  {name:'Olive oil',cat:'Pantry'},{name:'Onion',cat:'Vegetables'},
];

const MONTH_SEASONS = {0:'winter',1:'winter',2:'spring',3:'spring',4:'spring',5:'summer',6:'summer',7:'summer',8:'autumn',9:'autumn',10:'autumn',11:'winter'};
const SEASON_VIBE = {winter:'warming roots and citrus',spring:'tender greens and fresh herbs',summer:'ripe tomatoes and stone fruit',autumn:'earthy squash and wild mushrooms'};

// ── WIN2K THEME TOKENS ─────────────────────────────────────────────────────

const W = {
  gray:    '#D4D0C8',   // classic Windows silver
  gray2:   '#ECE9D8',   // lighter area
  gray3:   '#ACA899',   // dark gray shadow
  white:   '#FFFFFF',
  black:   '#000000',
  blue:    '#0A246A',   // title bar dark
  blue2:   '#3A6EA5',   // title bar light
  blueHL:  '#316AC5',   // selection / highlight
  text:    '#000000',
  textSec: '#444444',
  textMut: '#808080',
  red:     '#CC0000',
  font:    "'Tahoma','Arial',sans-serif",
};

// ── WIN2K CSS ──────────────────────────────────────────────────────────────

const CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #3A6EA5; font-family: 'Tahoma','Arial',sans-serif; }

  .mise-app {
    width: 100%;
    max-width: 480px;
    min-height: 100vh;
    margin: 0 auto;
    background: #ECE9D8;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    border-left: 1px solid #ACA899;
    border-right: 1px solid #ACA899;
  }

  /* Title bar */
  .win-titlebar {
    background: linear-gradient(to right, #0A246A, #3A6EA5);
    color: #FFFFFF;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    font-weight: bold;
    padding: 3px 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    user-select: none;
    flex-shrink: 0;
  }
  .win-titlebar-left { display: flex; align-items: center; gap: 4px; }
  .win-titlebar-icon { width: 14px; height: 14px; background: #FFD700; border: 1px solid #C0A000; font-size: 8px; display: flex; align-items: center; justify-content: center; color: #000; flex-shrink: 0; }
  .win-titlebar-btns { display: flex; gap: 2px; }
  .win-titlebar-btn { width: 17px; height: 15px; background: #D4D0C8; border-top: 1px solid #FFFFFF; border-left: 1px solid #FFFFFF; border-bottom: 1px solid #707070; border-right: 1px solid #707070; font-size: 9px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #000; font-family: 'Tahoma','Arial',sans-serif; font-weight: bold; flex-shrink: 0; }
  .win-titlebar-btn:active { border-top: 1px solid #707070; border-left: 1px solid #707070; border-bottom: 1px solid #FFFFFF; border-right: 1px solid #FFFFFF; }

  /* Menu bar */
  .win-menubar {
    background: #D4D0C8;
    border-bottom: 1px solid #ACA899;
    display: flex;
    align-items: center;
    padding: 1px 2px;
    flex-shrink: 0;
  }
  .win-menu-item { font-size: 11px; padding: 2px 6px; cursor: pointer; font-family: 'Tahoma','Arial',sans-serif; color: #000; border: 1px solid transparent; }
  .win-menu-item:hover { background: #316AC5; color: #fff; }
  .win-menu-sep { width: 1px; height: 16px; background: #ACA899; margin: 0 2px; }

  /* Toolbar */
  .win-toolbar {
    background: #D4D0C8;
    border-bottom: 2px solid #ACA899;
    display: flex;
    align-items: center;
    padding: 2px 4px;
    gap: 2px;
    flex-shrink: 0;
  }
  .win-toolbar-btn {
    padding: 2px 8px;
    background: #D4D0C8;
    border-top: 1px solid #FFFFFF;
    border-left: 1px solid #FFFFFF;
    border-bottom: 1px solid #707070;
    border-right: 1px solid #707070;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    cursor: pointer;
    white-space: nowrap;
    color: #000;
    display: flex; align-items: center; gap: 4px;
  }
  .win-toolbar-btn:active, .win-toolbar-btn.active {
    border-top: 1px solid #707070;
    border-left: 1px solid #707070;
    border-bottom: 1px solid #FFFFFF;
    border-right: 1px solid #FFFFFF;
    background: #C8C4BC;
  }
  .win-toolbar-sep { width: 1px; height: 22px; background: #ACA899; margin: 0 2px; border-right: 1px solid #fff; }

  /* Panel / group box */
  .win-panel {
    background: #ECE9D8;
    border: 2px solid;
    border-color: #FFFFFF #ACA899 #ACA899 #FFFFFF;
    padding: 8px;
  }
  .win-panel-inset {
    background: #FFFFFF;
    border: 2px solid;
    border-color: #ACA899 #FFFFFF #FFFFFF #ACA899;
    padding: 6px;
  }
  .win-groupbox {
    border: 1px solid #ACA899;
    border-top: 2px solid #ACA899;
    padding: 10px 8px 8px;
    margin-top: 10px;
    position: relative;
  }
  .win-groupbox-label {
    position: absolute;
    top: -9px;
    left: 8px;
    background: #ECE9D8;
    padding: 0 4px;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    font-weight: bold;
  }

  /* Inputs */
  .win-input {
    background: #FFFFFF;
    border-top: 2px solid #ACA899;
    border-left: 2px solid #ACA899;
    border-bottom: 1px solid #FFFFFF;
    border-right: 1px solid #FFFFFF;
    padding: 3px 6px;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    color: #000;
    outline: none;
    width: 100%;
  }
  .win-input:focus { outline: 1px dotted #316AC5; outline-offset: -2px; }

  /* Buttons */
  .win-btn {
    background: #D4D0C8;
    border-top: 1px solid #FFFFFF;
    border-left: 1px solid #FFFFFF;
    border-bottom: 2px solid #ACA899;
    border-right: 2px solid #ACA899;
    padding: 4px 14px;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    cursor: pointer;
    color: #000;
    min-width: 70px;
    text-align: center;
    outline: none;
    white-space: nowrap;
  }
  .win-btn:active {
    border-top: 2px solid #ACA899;
    border-left: 2px solid #ACA899;
    border-bottom: 1px solid #FFFFFF;
    border-right: 1px solid #FFFFFF;
  }
  .win-btn:focus { outline: 1px dotted #000; outline-offset: -4px; }
  .win-btn-default {
    background: #D4D0C8;
    border-top: 2px solid #FFFFFF;
    border-left: 2px solid #FFFFFF;
    border-bottom: 2px solid #ACA899;
    border-right: 2px solid #ACA899;
    outline: 2px solid #000;
    outline-offset: -4px;
    padding: 4px 14px;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    cursor: pointer;
    color: #000;
    min-width: 90px;
    text-align: center;
    font-weight: bold;
  }
  .win-btn-default:active {
    border-top: 2px solid #ACA899;
    border-left: 2px solid #ACA899;
    border-bottom: 2px solid #FFFFFF;
    border-right: 2px solid #FFFFFF;
  }

  /* Listbox / listview rows */
  .win-listrow {
    display: flex;
    align-items: center;
    padding: 3px 6px;
    font-size: 11px;
    font-family: 'Tahoma','Arial',sans-serif;
    border-bottom: 1px solid #E8E4DA;
    cursor: default;
  }
  .win-listrow:hover { background: #316AC5; color: #fff; }
  .win-listrow.selected { background: #316AC5; color: #fff; }

  /* Tabs */
  .win-tabs { display: flex; border-bottom: 2px solid #ACA899; background: #D4D0C8; flex-shrink: 0; }
  .win-tab { padding: 4px 12px; font-size: 11px; font-family: 'Tahoma','Arial',sans-serif; cursor: pointer; border: 1px solid #ACA899; border-bottom: none; background: #BEB8AA; color: #444; margin-right: 2px; margin-top: 2px; }
  .win-tab.on { background: #ECE9D8; color: #000; border-bottom: 2px solid #ECE9D8; font-weight: bold; margin-top: 0; }

  /* Status bar */
  .win-statusbar {
    background: #D4D0C8;
    border-top: 2px solid #FFFFFF;
    display: flex;
    align-items: center;
    padding: 2px 4px;
    gap: 2px;
    flex-shrink: 0;
  }
  .win-status-pane {
    border-top: 1px solid #ACA899;
    border-left: 1px solid #ACA899;
    border-bottom: 1px solid #FFFFFF;
    border-right: 1px solid #FFFFFF;
    padding: 1px 6px;
    font-size: 10px;
    font-family: 'Tahoma','Arial',sans-serif;
    color: #000;
    flex: 1;
  }

  /* Progress bar */
  .win-progress-track {
    background: #FFFFFF;
    border-top: 1px solid #ACA899;
    border-left: 1px solid #ACA899;
    border-bottom: 1px solid #FFFFFF;
    border-right: 1px solid #FFFFFF;
    height: 12px;
    overflow: hidden;
  }
  .win-progress-fill {
    height: 100%;
    background: #316AC5;
    transition: width 0.4s ease;
    display: flex;
  }
  .win-progress-block { width: 8px; height: 100%; background: #316AC5; margin-right: 2px; }

  /* Checkbox / radio */
  .win-checkbox { width: 13px; height: 13px; appearance: none; -webkit-appearance: none; border-top: 1px solid #ACA899; border-left: 1px solid #ACA899; border-bottom: 1px solid #FFFFFF; border-right: 1px solid #FFFFFF; background: #FFFFFF; cursor: pointer; flex-shrink: 0; position: relative; }
  .win-checkbox:checked::after { content: '✓'; position: absolute; top: -2px; left: 1px; font-size: 11px; font-weight: bold; color: #000; }

  /* Toggle (checkbox styled) */
  .win-toggle { display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 11px; font-family: 'Tahoma','Arial',sans-serif; }

  /* Scrollable content area */
  .win-content { flex: 1; overflow-y: auto; padding: 8px; }
  .win-content::-webkit-scrollbar { width: 16px; }
  .win-content::-webkit-scrollbar-track { background: #D4D0C8; border-left: 1px solid #ACA899; }
  .win-content::-webkit-scrollbar-thumb { background: #D4D0C8; border-top: 1px solid #FFFFFF; border-left: 1px solid #FFFFFF; border-bottom: 1px solid #707070; border-right: 1px solid #707070; min-height: 20px; }
  .win-content::-webkit-scrollbar-button { background: #D4D0C8; border-top: 1px solid #FFFFFF; border-left: 1px solid #FFFFFF; border-bottom: 1px solid #707070; border-right: 1px solid #707070; height: 16px; width: 16px; }

  /* Taskbar */
  .win-taskbar {
    background: linear-gradient(to bottom, #245EDC 0%, #1F3E9F 4%, #245EDC 6%, #2B5BD5 40%, #1A47C1 100%);
    border-top: 1px solid #6698FF;
    display: flex;
    align-items: stretch;
    padding: 2px;
    gap: 2px;
    flex-shrink: 0;
    min-height: 34px;
  }
  .win-start-btn {
    background: linear-gradient(to bottom, #3DA52D 0%, #349120 50%, #3EA52D 100%);
    border-top: 1px solid #76C94A;
    border-left: 1px solid #76C94A;
    border-bottom: 1px solid #1D5C0F;
    border-right: 1px solid #1D5C0F;
    border-radius: 0 11px 11px 0;
    padding: 2px 10px 2px 6px;
    font-size: 12px;
    font-weight: bold;
    color: #FFFFFF;
    font-family: 'Tahoma','Arial',sans-serif;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    text-shadow: 1px 1px 1px #000;
    flex-shrink: 0;
  }
  .win-taskbar-btn {
    flex: 1;
    background: linear-gradient(to bottom, #2253C8 0%, #1B44A8 100%);
    border: 1px solid #1A3D96;
    border-top: 1px solid #4D7FD8;
    border-radius: 2px;
    padding: 2px 6px;
    font-size: 10px;
    font-family: 'Tahoma','Arial',sans-serif;
    color: #FFFFFF;
    cursor: pointer;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    text-align: left;
    display: flex; align-items: center; gap: 4px;
  }
  .win-taskbar-btn.active {
    background: linear-gradient(to bottom, #1B44A8 0%, #2253C8 100%);
    border-top: 1px solid #1A3D96;
    box-shadow: inset 1px 1px 2px rgba(0,0,0,0.4);
    font-weight: bold;
  }
  .win-tray {
    background: #1230A0;
    border-left: 1px solid #0E228A;
    padding: 2px 6px;
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 9px;
    color: #fff;
    font-family: 'Tahoma','Arial',sans-serif;
    flex-shrink: 0;
    border-radius: 0 2px 2px 0;
  }

  /* Misc */
  .win-label { font-size: 11px; font-family: 'Tahoma','Arial',sans-serif; color: #000; }
  .win-section-title { font-size: 11px; font-family: 'Tahoma','Arial',sans-serif; font-weight: bold; color: #000; margin-bottom: 4px; padding-bottom: 2px; border-bottom: 1px solid #ACA899; }
  .win-pill-on { background: #316AC5; color: #fff; border: 1px solid #1A3D96; padding: 2px 8px; font-size: 10px; font-family: 'Tahoma','Arial',sans-serif; cursor: pointer; }
  .win-pill-off { background: #D4D0C8; color: #000; border-top: 1px solid #fff; border-left: 1px solid #fff; border-bottom: 1px solid #ACA899; border-right: 1px solid #ACA899; padding: 2px 8px; font-size: 10px; font-family: 'Tahoma','Arial',sans-serif; cursor: pointer; }
  .win-badge { background: #316AC5; color: #fff; font-size: 9px; font-family: 'Tahoma','Arial',sans-serif; padding: 1px 5px; border: 1px solid #0A246A; }

  @keyframes marquee { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
  .win-marquee { overflow: hidden; }
  .win-marquee span { display: inline-block; animation: marquee 14s linear infinite; white-space: nowrap; font-size: 10px; font-family: 'Tahoma','Arial',sans-serif; color: #316AC5; }

  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  .win-cursor { animation: blink 1s step-end infinite; }

  .win-hr { height: 0; border: none; border-top: 1px solid #ACA899; border-bottom: 1px solid #fff; margin: 4px 0; }
  .win-icon-sm { width: 16px; height: 16px; object-fit: contain; image-rendering: pixelated; flex-shrink: 0; }
`;

// ── HELPERS ────────────────────────────────────────────────────────────────

const tog = (arr, val) => arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

function useLocalStorage(key, def) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : def; } catch { return def; }
  });
  const set = useCallback(x => {
    try { localStorage.setItem(key, JSON.stringify(x)); } catch {}
    setV(x);
  }, [key]);
  return [v, set];
}

async function callClaude(apiKey, messages, system = '', maxTokens = 1000) {
  const r = await fetch('http://localhost:3001/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-mise-token': apiKey },
    body: JSON.stringify({ system, messages, max_tokens: maxTokens })
  });
  if (!r.ok) throw new Error(`Proxy error ${r.status}`);
  const d = await r.json();
  return d.content?.[0]?.text || '';
}

function unsplashUrl(q) {
  return `https://source.unsplash.com/800x600/?${encodeURIComponent(q)},food`;
}

function useTime() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i); }, []);
  return t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── WIN2K ATOMS ────────────────────────────────────────────────────────────

function WinTitleBar({ title, icon = '[M]' }) {
  return h('div', { className: 'win-titlebar' },
    h('div', { className: 'win-titlebar-left' },
      h('div', { className: 'win-titlebar-icon' }, icon),
      h('span', {}, title)
    ),
    h('div', { className: 'win-titlebar-btns' },
      h('div', { className: 'win-titlebar-btn' }, '_'),
      h('div', { className: 'win-titlebar-btn' }, '[]'),
      h('div', { className: 'win-titlebar-btn', style: { background: '#C84040' } }, 'X'),
    )
  );
}

function WinMenuBar({ items = [] }) {
  return h('div', { className: 'win-menubar' },
    ...items.map((item, i) => h('span', { key: i, className: 'win-menu-item' }, item))
  );
}

function WinToolbar({ children }) {
  return h('div', { className: 'win-toolbar' }, children);
}

function WinBtn({ children, onClick, disabled = false, primary = false, style = {} }) {
  return h('button', {
    onClick, disabled,
    className: primary ? 'win-btn-default' : 'win-btn',
    style: { opacity: disabled ? 0.5 : 1, cursor: disabled ? 'default' : 'pointer', ...style }
  }, children);
}

function WinToggle({ on, onChange, label }) {
  return h('label', { className: 'win-toggle', onClick: onChange },
    h('input', { type: 'checkbox', className: 'win-checkbox', checked: on, onChange: () => {}, readOnly: true }),
    h('span', {}, label)
  );
}

function WinProgressBar({ pct = 0 }) {
  const blocks = Math.floor((pct / 100) * 12);
  return h('div', { className: 'win-progress-track' },
    h('div', { className: 'win-progress-fill', style: { width: `${pct}%` } },
      Array.from({ length: blocks }, (_, i) => h('div', { key: i, className: 'win-progress-block' }))
    )
  );
}

function WinStatusBar({ left = '', right = '', time = '' }) {
  return h('div', { className: 'win-statusbar' },
    h('div', { className: 'win-status-pane', style: { flex: 2 } }, left),
    h('div', { className: 'win-status-pane', style: { flex: 1 } }, right),
    h('div', { className: 'win-status-pane', style: { flex: 'none', minWidth: 50, textAlign: 'right' } }, time)
  );
}

// ── TASKBAR (BOTTOM NAV WIN2K) ─────────────────────────────────────────────

function WinTaskbar({ tab, setTab }) {
  const time = useTime();
  const items = [
    { id: 'kitchen', icon: '[K]', label: 'Kitchen' },
    { id: 'recipes', icon: '[R]', label: 'Recipes' },
    { id: 'saved',   icon: '[S]', label: 'Saved'   },
    { id: 'profile', icon: '[P]', label: 'Profile' },
  ];
  return h('div', { className: 'win-taskbar' },
    h('button', { className: 'win-start-btn' }, h('span', {}, 'M'), 'Mise'),
    h('div', { className: 'win-toolbar-sep', style: { background: 'rgba(255,255,255,0.3)', borderColor: 'transparent', margin: '0 2px' } }),
    ...items.map(it => h('button', {
      key: it.id,
      className: `win-taskbar-btn ${tab === it.id ? 'active' : ''}`,
      onClick: () => setTab(it.id)
    }, h('span', { style: { fontSize: 9 } }, it.icon), it.label)),
    h('div', { className: 'win-tray' }, '[]', time)
  );
}

// ── LOADING SCREEN ─────────────────────────────────────────────────────────

function LoadingScreen() {
  const [pct, setPct] = useState(0);
  const [msg, setMsg] = useState('Loading Mise Kitchen...');
  useEffect(() => {
    const msgs = ['Loading Mise Kitchen...', 'Detecting ingredients...', 'Connecting to recipe database...', 'Initializing AI engine...', 'Starting application...'];
    let p = 0;
    const t = setInterval(() => {
      p = Math.min(p + 7, 100);
      setPct(p);
      setMsg(msgs[Math.floor(p / 25)] || msgs[msgs.length - 1]);
      if (p >= 100) clearInterval(t);
    }, 120);
    return () => clearInterval(t);
  }, []);

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', background: '#ECE9D8', minHeight: '100vh', justifyContent: 'center', alignItems: 'center', padding: 24 } },
    h('div', { style: { width: '100%', maxWidth: 360 } },
      // Window chrome
      h('div', { className: 'win-titlebar', style: { marginBottom: 0 } },
        h('div', { className: 'win-titlebar-left' },
          h('div', { className: 'win-titlebar-icon' }, '[M]'),
          h('span', {}, 'Mise en Place - Loading')
        ),
        h('div', { className: 'win-titlebar-btns' })
      ),
      h('div', { className: 'win-panel', style: { padding: 20, display: 'flex', flexDirection: 'column', gap: 14 } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 } },
          h('div', { style: { width: 48, height: 48, background: '#316AC5', border: '2px solid #0A246A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: 18, fontFamily: W.font } }, 'M'),
          h('div', {},
            h('div', { style: { fontWeight: 'bold', fontSize: 16, fontFamily: W.font } }, 'Mise en Place 1.0'),
            h('div', { style: { fontSize: 11, color: '#444', fontFamily: W.font } }, 'Kitchen AI Assistant for Windows')
          )
        ),
        h('div', { style: { fontFamily: W.font, fontSize: 11, marginBottom: 4 } }, msg, h('span', { className: 'win-cursor' }, '_')),
        h(WinProgressBar, { pct }),
        h('div', { style: { fontSize: 10, color: '#444', fontFamily: W.font } }, 'Copyright (C) 2000 Mise Corporation. All rights reserved.')
      )
    )
  );
}

// ── ONBOARDING ─────────────────────────────────────────────────────────────

function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState('en');
  const [name, setName] = useState('');
  const [household, setHousehold] = useState('2');
  const [diets, setDiets] = useState([]);
  const [goals, setGoals] = useState([]);
  const [smart, setSmart] = useState(SMART_OPTS.filter(o => o.on).map(o => o.id));

  const steps = ['Language', 'Profile', 'Diet', 'Features', 'Finish'];
  const go = d => setStep(s => Math.max(0, Math.min(steps.length - 1, s + d)));
  const done = () => onComplete({ lang, name, household: parseInt(household), diets, goals, smartOptions: smart, tutorialDone: true });

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', background: '#ECE9D8', minHeight: '100vh' } },
    // Wizard title bar
    h(WinTitleBar, { title: 'Mise Setup Wizard - Step ' + (step + 1) + ' of ' + steps.length }),
    h(WinMenuBar, { items: ['File', 'Edit', 'View', 'Help'] }),

    // Wizard tab progress
    h('div', { style: { background: '#D4D0C8', borderBottom: '2px solid #ACA899', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 8 } },
      steps.map((s, i) => h('div', { key: i, style: { display: 'flex', alignItems: 'center', gap: 2 } },
        h('span', { style: { fontSize: 10, fontFamily: W.font, color: i === step ? '#316AC5' : i < step ? '#000' : '#888', fontWeight: i === step ? 'bold' : 'normal' } }, (i < step ? '[x]' : i === step ? '[>]' : '[ ]') + ' ' + s),
        i < steps.length - 1 && h('span', { style: { fontSize: 10, color: '#ACA899', marginLeft: 2 } }, '>')
      ))
    ),

    // Blue sidebar + content layout
    h('div', { style: { display: 'flex', flex: 1, overflow: 'hidden' } },
      // Left sidebar (classic wizard blue panel)
      h('div', { style: { width: 120, background: 'linear-gradient(to bottom, #0A246A 0%, #3A6EA5 100%)', padding: '16px 10px', display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0 } },
        h('div', { style: { width: 60, height: 60, background: '#FFD700', border: '2px solid #C0A000', margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontFamily: W.font, fontWeight: 'bold', color: '#0A246A' } }, 'M'),
        h('div', { style: { color: '#fff', fontSize: 11, fontFamily: W.font, lineHeight: 1.6 } }, 'Setup will guide you through configuring Mise.'),
        h('div', { style: { marginTop: 'auto', color: 'rgba(255,255,255,0.5)', fontSize: 9, fontFamily: W.font } }, 'Mise en Place(TM)')
      ),

      // Right content
      h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
        h('div', { style: { flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 } },

          step === 0 && h('div', {},
            h('div', { className: 'win-section-title' }, 'Select Language'),
            h('p', { style: { fontSize: 11, fontFamily: W.font, marginBottom: 8, color: '#444' } }, 'Choose the language for your Mise experience. This affects all recipes and AI responses.'),
            h('div', { className: 'win-panel-inset', style: { height: 180, overflowY: 'auto' } },
              LANGS.map(l => h('div', { key: l.code, className: `win-listrow ${lang === l.code ? 'selected' : ''}`, onClick: () => setLang(l.code) },
                h('span', { style: { width: 28, fontSize: 10, fontFamily: W.font, fontWeight: 'bold', flexShrink: 0 } }, l.flag),
                h('span', { style: { fontSize: 11, fontFamily: W.font } }, l.name)
              ))
            )
          ),

          step === 1 && h('div', {},
            h('div', { className: 'win-section-title' }, 'User Profile'),
            h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 11, fontFamily: W.font } },
              h('tbody', {},
                h('tr', {},
                  h('td', { style: { padding: '4px 8px 4px 0', width: 100 } }, h('label', { className: 'win-label' }, 'Your name:')),
                  h('td', { style: { padding: '4px 0' } }, h('input', { className: 'win-input', placeholder: 'e.g. Amara, Luca, Diego...', value: name, onChange: e => setName(e.target.value) }))
                ),
                h('tr', {},
                  h('td', { style: { padding: '4px 8px 4px 0', verticalAlign: 'top', paddingTop: 8 } }, h('label', { className: 'win-label' }, 'Household:')),
                  h('td', { style: { padding: '4px 0' } },
                    h('div', { style: { display: 'flex', gap: 4 } },
                      ['1', '2', '3', '4', '5+'].map(n => h('button', {
                        key: n, onClick: () => setHousehold(n),
                        className: household === n ? 'win-btn-default' : 'win-btn',
                        style: { minWidth: 36, padding: '3px 4px' }
                      }, n))
                    )
                  )
                )
              )
            )
          ),

          step === 2 && h('div', {},
            h('div', { className: 'win-section-title' }, 'Dietary Preferences & Goals'),
            h('div', { className: 'win-groupbox', style: { marginTop: 6 } },
              h('div', { className: 'win-groupbox-label' }, 'Dietary restrictions'),
              h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 } },
                DIETS.map(d => h('label', { key: d.id, style: { display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer', fontSize: 11, fontFamily: W.font, padding: '2px 0' } },
                  h('input', { type: 'checkbox', className: 'win-checkbox', checked: diets.includes(d.id), onChange: () => setDiets(t => tog(t, d.id)) }),
                  h('span', {}, d.name)
                ))
              )
            ),
            h('div', { className: 'win-groupbox' },
              h('div', { className: 'win-groupbox-label' }, 'Cooking goals'),
              h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 } },
                GOALS.map(g => h('label', { key: g.id, style: { display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer', fontSize: 11, fontFamily: W.font, padding: '2px 0' } },
                  h('input', { type: 'checkbox', className: 'win-checkbox', checked: goals.includes(g.id), onChange: () => setGoals(t => tog(t, g.id)) }),
                  h('span', {}, g.name, h('span', { style: { color: '#888', marginLeft: 2 } }, '- ' + g.sub))
                ))
              )
            )
          ),

          step === 3 && h('div', {},
            h('div', { className: 'win-section-title' }, 'Smart Features Configuration'),
            h('p', { style: { fontSize: 11, fontFamily: W.font, marginBottom: 8, color: '#444' } }, 'Configure which AI features to enable:'),
            h('div', { className: 'win-panel-inset', style: { padding: 0 } },
              SMART_OPTS.map((opt, i) => h('div', { key: opt.id, style: { display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', borderBottom: i < SMART_OPTS.length - 1 ? '1px solid #E8E4DA' : 'none', background: smart.includes(opt.id) ? 'rgba(49,106,197,0.07)' : '#fff' } },
                h('input', { type: 'checkbox', className: 'win-checkbox', checked: smart.includes(opt.id), onChange: () => setSmart(s => tog(s, opt.id)) }),
                h('div', { style: { flex: 1 } },
                  h('div', { style: { fontSize: 11, fontFamily: W.font, fontWeight: 'bold' } }, opt.name),
                  h('div', { style: { fontSize: 10, color: '#666', fontFamily: W.font } }, opt.desc)
                ),
                h('span', { style: { fontSize: 9, fontFamily: W.font, color: smart.includes(opt.id) ? '#316AC5' : '#888' } }, smart.includes(opt.id) ? '[ON]' : '[OFF]')
              ))
            )
          ),

          step === 4 && h('div', {},
            h('div', { className: 'win-section-title' }, 'Setup Complete'),
            h('div', { style: { display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 } },
              h('div', { style: { width: 32, height: 32, background: '#316AC5', border: '2px solid #0A246A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 16, flexShrink: 0 } }, '!'),
              h('div', {},
                h('p', { style: { fontSize: 11, fontFamily: W.font, marginBottom: 6 } }, 'Setup has finished configuring Mise en Place' + (name ? ` for ${name}` : '') + '. Click "Finish" to start the application.'),
              )
            ),
            h('div', { className: 'win-panel-inset', style: { marginBottom: 8 } },
              [
                { label: 'Language', val: LANGS.find(l => l.code === lang)?.name || lang },
                { label: 'Household', val: `${household} ${household === '1' ? 'person' : 'people'}` },
                { label: 'Diet', val: diets.length ? diets.map(d => DIETS.find(x => x.id === d)?.name).join(', ') : 'Unrestricted' },
                { label: 'Smart features', val: `${smart.length} of ${SMART_OPTS.length} enabled` },
              ].map(r => h('div', { key: r.label, style: { display: 'flex', padding: '2px 4px', fontSize: 11, fontFamily: W.font, borderBottom: '1px solid #eee' } },
                h('span', { style: { width: 110, color: '#444', flexShrink: 0 } }, r.label + ':'),
                h('span', { style: { fontWeight: 'bold' } }, r.val)
              ))
            )
          )
        ),

        // Wizard nav buttons
        h('div', { style: { borderTop: '2px solid #ACA899', background: '#D4D0C8', padding: '8px 12px', display: 'flex', justifyContent: 'flex-end', gap: 6 } },
          step > 0 && h(WinBtn, { onClick: () => go(-1) }, '< Back'),
          step < steps.length - 1
            ? h(WinBtn, { onClick: () => go(1), primary: true }, 'Next >')
            : h(WinBtn, { onClick: done, primary: true }, 'Finish'),
          h(WinBtn, { onClick: () => {} }, 'Cancel')
        )
      )
    )
  );
}

// ── KITCHEN SCREEN ─────────────────────────────────────────────────────────

function KitchenScreen({ tab, setTab, onFind, apiKey }) {
  const [ings, setIngs] = useState(INGS_DEFAULT);
  const [input, setInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggest, setAiSuggest] = useState([]);
  const time = useTime();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const month = new Date().getMonth();
  const season = MONTH_SEASONS[month];
  const seasonal = `This ${season}: ${SEASON_VIBE[season]}.`;

  const add = (name, cat = 'Other') => {
    if (!name.trim()) return;
    if (ings.some(i => i.name.toLowerCase() === name.toLowerCase())) return;
    setIngs(prev => [...prev, { name: name.trim(), cat }]);
    setInput('');
  };

  const aiCategorize = async () => {
    if (!input.trim() || !apiKey) { add(input); return; }
    setAiLoading(true);
    try {
      const res = await callClaude(apiKey, [{ role: 'user', content: `Categorize this ingredient: "${input}". Reply with JSON only: {"category":"one of: Vegetables,Dairy & protein,Pantry,Herbs & spices,Meat & fish,Other","also":["2-3 related pantry items"]}` }], 'You are a culinary AI. Respond only with valid JSON.', 400);
      const d = JSON.parse(res.replace(/```json|```/g, '').trim());
      add(input, d.category || 'Other');
      if (d.also) setAiSuggest(d.also.filter(s => !ings.some(i => i.name.toLowerCase() === s.toLowerCase())));
    } catch { add(input); }
    setAiLoading(false);
  };

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - My Kitchen', icon: '[K]' }),
    h(WinMenuBar, { items: ['File', 'Edit', 'View', 'Ingredients', 'Tools', 'Help'] }),
    h(WinToolbar, {},
      h('button', { className: 'win-toolbar-btn', onClick: () => onFind(ings), disabled: ings.length === 0 }, '[>] Find Recipes'),
      h('div', { className: 'win-toolbar-sep' }),
      h('button', { className: 'win-toolbar-btn', onClick: () => setIngs([]) }, '[X] Clear All'),
      h('button', { className: 'win-toolbar-btn', onClick: () => setIngs(INGS_DEFAULT) }, '[R] Reset'),
      h('div', { className: 'win-toolbar-sep' }),
      h('span', { style: { fontSize: 10, fontFamily: W.font, color: '#316AC5', padding: '0 4px' } }, greeting + ' | ' + seasonal)
    ),

    // Address bar style
    h('div', { style: { background: '#D4D0C8', borderBottom: '1px solid #ACA899', display: 'flex', alignItems: 'center', gap: 4, padding: '3px 6px' } },
      h('span', { style: { fontSize: 10, fontFamily: W.font, flexShrink: 0 } }, 'Add Ingredient:'),
      h('input', {
        className: 'win-input', style: { flex: 1 },
        placeholder: 'Type ingredient name and press Enter...',
        value: input,
        onChange: e => setInput(e.target.value),
        onKeyDown: e => { if (e.key === 'Enter') apiKey ? aiCategorize() : add(input); }
      }),
      h('button', { className: 'win-toolbar-btn active', onClick: () => apiKey ? aiCategorize() : add(input), style: { flexShrink: 0 } }, aiLoading ? 'Working...' : 'Add')
    ),

    // AI suggestions
    aiSuggest.length > 0 && h('div', { style: { background: '#FFFFD0', border: '1px solid #CCC800', padding: '3px 8px', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 } },
      h('span', { style: { fontSize: 10, fontFamily: W.font, color: '#666' } }, '[AI] You might also have:'),
      aiSuggest.map(s => h('button', { key: s, onClick: () => { add(s, 'Other'); setAiSuggest(p => p.filter(x => x !== s)); }, className: 'win-toolbar-btn', style: { padding: '1px 6px', fontSize: 10 } }, '+ ' + s))
    ),

    // Ingredient list header
    h('div', { style: { background: '#316AC5', color: '#fff', display: 'flex', padding: '2px 6px', fontSize: 10, fontFamily: W.font, flexShrink: 0 } },
      h('span', { style: { flex: 2 } }, 'Name'),
      h('span', { style: { flex: 2 } }, 'Category'),
      h('span', { style: { flex: 'none', width: 50, textAlign: 'center' } }, 'Remove')
    ),

    // Ingredient list
    h('div', { className: 'win-content', style: { padding: 0 } },
      ings.length === 0
        ? h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flexDirection: 'column', gap: 8 } },
            h('div', { style: { fontSize: 32 } }, '[?]'),
            h('p', { style: { fontFamily: W.font, fontSize: 11, color: '#444', textAlign: 'center' } }, 'No ingredients added yet.', h('br'), 'Type an ingredient above to get started.')
          )
        : ings.map((ing, idx) => h('div', { key: idx, className: 'win-listrow', style: { display: 'flex', alignItems: 'center' } },
            h('span', { style: { flex: 2, fontSize: 11, fontFamily: W.font } }, ing.name),
            h('span', { style: { flex: 2, fontSize: 10, color: CAT_COLOR[ing.cat] || '#000080', fontFamily: W.font } }, ing.cat),
            h('button', { onClick: () => setIngs(p => p.filter((_, i) => i !== idx)), style: { flex: 'none', width: 50, textAlign: 'center', background: 'none', border: 'none', cursor: 'pointer', fontSize: 10, fontFamily: W.font, color: '#C84040' } }, 'Remove')
          ))
    ),

    h(WinStatusBar, {
      left: ings.length + ' ingredient(s) in kitchen',
      right: ings.length > 0 ? 'Ready to search' : 'Add ingredients',
      time
    }),
    h(WinTaskbar, { tab, setTab })
  );
}

// ── RECIPES SCREEN ─────────────────────────────────────────────────────────

function RecipesScreen({ tab, setTab, ings, onSelect, apiKey }) {
  const [filter, setFilter] = useState('all');
  const [aiRecipes, setAiRecipes] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const time = useTime();

  const filters = [['all', 'All Recipes'], ['quick', 'Quick (<25m)'], ['veg', 'Vegetarian'], ['keto', 'Keto'], ['ai', 'AI Generated']];
  const displayed = filter === 'ai' ? aiRecipes : filter === 'veg' ? RECIPES.filter(r => !r.need?.length) : filter === 'quick' ? RECIPES.filter(r => parseInt(r.time) < 25) : RECIPES;

  const genAiRecipe = async () => {
    if (!apiKey || aiLoading) return;
    setAiLoading(true);
    try {
      const ingNames = (ings || INGS_DEFAULT).map(i => i.name).join(', ');
      const season = SEASON_VIBE[MONTH_SEASONS[new Date().getMonth()]];
      const res = await callClaude(apiKey, [{ role: 'user', content: `Create a unique recipe using: ${ingNames}. Season: ${season}. Reply JSON only: {"name":"","time":"X min","difficulty":"Easy/Medium","servings":2,"searchQuery":"2-3 word query","steps":[{"title":"","text":""}],"nutrition":"1-line insight","match":${Math.floor(70 + Math.random() * 30)}}` }], 'You are a chef AI. Reply only with valid JSON.', 600);
      const d = JSON.parse(res.replace(/```json|```/g, '').trim());
      setAiRecipes(prev => [{ ...d, id: Date.now(), have: (ings || INGS_DEFAULT).map(i => i.name).slice(0, 4), need: [], img: d.searchQuery, isAI: true }, ...prev]);
      setFilter('ai');
    } catch(e) { console.error(e); }
    setAiLoading(false);
  };

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - Recipe Browser', icon: '[R]' }),
    h(WinMenuBar, { items: ['File', 'Edit', 'View', 'Filter', 'Help'] }),
    h(WinToolbar, {},
      apiKey && h('button', { className: 'win-toolbar-btn', onClick: genAiRecipe, disabled: aiLoading }, aiLoading ? '[...] Generating...' : '[AI] Generate Recipe'),
      h('div', { className: 'win-toolbar-sep' }),
      ...filters.map(([id, lbl]) => h('button', { key: id, className: `win-toolbar-btn ${filter === id ? 'active' : ''}`, onClick: () => setFilter(id) }, lbl))
    ),

    // Column headers
    h('div', { style: { background: '#D4D0C8', display: 'flex', padding: '0', fontSize: 10, fontFamily: W.font, flexShrink: 0, borderBottom: '2px solid #ACA899' } },
      [['Name', 3], ['Time', 1], ['Difficulty', 1], ['Match%', 1]].map(([lbl, flex]) =>
        h('div', { key: lbl, style: { flex, padding: '3px 6px', borderRight: '1px solid #ACA899', fontWeight: 'bold', cursor: 'pointer' }, className: 'win-label' }, lbl, ' ', h('span', { style: { color: '#888' } }, ''))
      )
    ),

    // Recipe list
    h('div', { className: 'win-content', style: { padding: 0, background: '#fff' } },
      aiLoading && h('div', { style: { padding: 12, fontFamily: W.font, fontSize: 11, color: '#316AC5' } }, '[...] Searching recipe database...', h('br'), h(WinProgressBar, { pct: 65 })),
      displayed.length === 0 && !aiLoading && h('div', { style: { padding: 20, textAlign: 'center', fontFamily: W.font, fontSize: 11, color: '#444' } }, 'No recipes found for current filter.', h('br'), apiKey && 'Click "Generate Recipe" to create one with AI.'),
      displayed.map((r, idx) => h('div', { key: r.id,
        onClick: () => onSelect(r),
        style: { display: 'flex', alignItems: 'center', padding: '3px 0', borderBottom: '1px solid #E8E4DA', cursor: 'pointer', background: idx % 2 === 0 ? '#fff' : '#F5F4F0' },
        className: 'win-listrow',
      },
        h('div', { style: { flex: 3, display: 'flex', alignItems: 'center', gap: 6, padding: '0 6px' } },
          r.isAI && h('span', { className: 'win-badge', style: { fontSize: 8, padding: '1px 3px', background: '#9B59B6', borderColor: '#7D3C98', flexShrink: 0 } }, 'AI'),
          h('span', { style: { fontFamily: W.font, fontSize: 11 } }, r.name)
        ),
        h('div', { style: { flex: 1, padding: '0 6px', fontSize: 10, fontFamily: W.font } }, r.time),
        h('div', { style: { flex: 1, padding: '0 6px', fontSize: 10, fontFamily: W.font } }, r.difficulty || 'Easy'),
        h('div', { style: { flex: 1, padding: '0 6px', fontSize: 11, fontFamily: W.font, color: r.match >= 90 ? '#008000' : r.match >= 70 ? '#316AC5' : '#888', fontWeight: 'bold' } }, r.match + '%')
      ))
    ),

    h(WinStatusBar, { left: displayed.length + ' recipe(s) found', right: ings ? ings.length + ' ingredient(s)' : '', time }),
    h(WinTaskbar, { tab, setTab })
  );
}

// ── RECIPE DETAIL ──────────────────────────────────────────────────────────

function RecipeDetail({ recipe, onCook, onBack, setTab, tab, apiKey }) {
  const [subs, setSubs] = useState('');
  const [subsLoading, setSubsLoading] = useState(false);
  const [savedLocal, setSavedLocal] = useState(false);
  const [activePane, setActivePane] = useState('overview');
  const time = useTime();
  const missing = recipe.need || [];

  useEffect(() => {
    if (missing.length && apiKey) {
      setSubsLoading(true);
      callClaude(apiKey, [{ role: 'user', content: `For "${recipe.name}", suggest substitutions for: ${missing.join(', ')}. 2-3 sentences.` }], 'You are a chef AI. Be brief.', 400)
        .then(r => setSubs(r)).catch(() => {}).finally(() => setSubsLoading(false));
    }
  }, []);

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: `Recipe: ${recipe.name}`, icon: '[R]' }),
    h(WinMenuBar, { items: ['File', 'Edit', 'View', 'Recipe', 'Help'] }),
    h(WinToolbar, {},
      h('button', { className: 'win-toolbar-btn', onClick: onBack }, '[<] Back to Recipes'),
      h('div', { className: 'win-toolbar-sep' }),
      h('button', { className: 'win-toolbar-btn', onClick: onCook }, '[>] Start Cooking'),
      h('div', { className: 'win-toolbar-sep' }),
      h('button', { className: 'win-toolbar-btn', onClick: () => setSavedLocal(p => !p) }, savedLocal ? '[v] Saved' : '[ ] Save Recipe')
    ),

    // Recipe header panel
    h('div', { style: { background: '#D4D0C8', borderBottom: '2px solid #ACA899', padding: '6px 10px', display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 } },
      h('div', { style: { flex: 1 } },
        h('div', { style: { fontWeight: 'bold', fontSize: 13, fontFamily: W.font } }, recipe.name,
          recipe.isAI && h('span', { className: 'win-badge', style: { marginLeft: 6 } }, 'AI GENERATED')
        ),
        h('div', { style: { fontSize: 10, fontFamily: W.font, color: '#444', marginTop: 2 } }, 'Time: ' + recipe.time + '  |  Difficulty: ' + (recipe.difficulty || 'Easy') + '  |  Servings: ' + (recipe.servings || 2))
      ),
      h('div', { style: { textAlign: 'right' } },
        h('div', { style: { fontSize: 11, fontFamily: W.font, color: '#444' } }, 'Match'),
        h('div', { style: { fontSize: 24, fontWeight: 'bold', fontFamily: W.font, color: recipe.match >= 90 ? '#008000' : '#316AC5' } }, recipe.match + '%')
      )
    ),

    // Tabs
    h('div', { className: 'win-tabs' },
      ['overview', 'ingredients', 'steps', 'nutrition'].map(pane =>
        h('div', { key: pane, className: `win-tab ${activePane === pane ? 'on' : ''}`, onClick: () => setActivePane(pane) },
          pane.charAt(0).toUpperCase() + pane.slice(1)
        )
      )
    ),

    h('div', { className: 'win-content' },
      activePane === 'overview' && h('div', {},
        h('div', { className: 'win-panel-inset', style: { marginBottom: 8, padding: '4px 8px' } },
          h('div', { style: { fontSize: 10, fontFamily: W.font, color: '#444', fontStyle: 'italic' } }, recipe.nutrition || 'Select the Ingredients or Steps tabs for more detail.')
        ),
        h('div', { className: 'win-section-title' }, 'Ingredients at a glance'),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 10 } },
          (recipe.have || []).map(i => h('span', { key: i, style: { fontSize: 10, fontFamily: W.font, padding: '2px 6px', background: '#E0F0E0', border: '1px solid #6CB46C', color: '#006000' } }, '[v] ' + i)),
          (recipe.need || []).map(i => h('span', { key: i, style: { fontSize: 10, fontFamily: W.font, padding: '2px 6px', background: '#F0E0E0', border: '1px solid #C48080', color: '#800000' } }, '[+] ' + i))
        ),
        missing.length > 0 && h('div', {},
          h('div', { className: 'win-section-title' }, 'Smart Substitutions'),
          h('div', { className: 'win-panel-inset' },
            subsLoading ? h('span', { style: { fontSize: 11, fontFamily: W.font, color: '#316AC5' } }, '[...] Querying AI...') :
            subs ? h('p', { style: { fontSize: 11, fontFamily: W.font, lineHeight: 1.6 } }, subs) :
            !apiKey && h('p', { style: { fontSize: 10, fontFamily: W.font, color: '#888' } }, 'Add API key in Profile to get AI substitution suggestions.')
          )
        )
      ),
      activePane === 'ingredients' && h('div', {},
        h('div', { className: 'win-section-title' }, 'Ingredients'),
        h('div', { className: 'win-panel-inset', style: { padding: 0 } },
          [...(recipe.have || []).map(i => ({ name: i, have: true })), ...(recipe.need || []).map(i => ({ name: i, have: false }))].map((item, i) =>
            h('div', { key: i, className: 'win-listrow', style: { gap: 8 } },
              h('span', { style: { width: 14, flexShrink: 0, color: item.have ? '#008000' : '#C84040' } }, item.have ? '[v]' : '[ ]'),
              h('span', { style: { fontFamily: W.font, fontSize: 11 } }, item.name),
              !item.have && h('span', { style: { marginLeft: 'auto', fontSize: 9, color: '#888', fontFamily: W.font } }, '(need to buy)')
            )
          )
        )
      ),
      activePane === 'steps' && h('div', {},
        h('div', { className: 'win-section-title' }, 'Cooking Steps'),
        (recipe.steps || []).map((s, i) => h('div', { key: i, style: { marginBottom: 8 } },
          h('div', { style: { display: 'flex', gap: 6, alignItems: 'baseline', marginBottom: 3 } },
            h('span', { className: 'win-badge' }, 'Step ' + (i + 1)),
            h('span', { style: { fontWeight: 'bold', fontSize: 11, fontFamily: W.font } }, s.title || '')
          ),
          h('div', { className: 'win-panel-inset', style: { fontSize: 11, fontFamily: W.font, lineHeight: 1.6 } }, s.text || '')
        ))
      ),
      activePane === 'nutrition' && h('div', {},
        h('div', { className: 'win-section-title' }, 'Nutritional Notes'),
        h('div', { className: 'win-panel-inset' },
          h('p', { style: { fontSize: 11, fontFamily: W.font, lineHeight: 1.6 } }, recipe.nutrition || 'No nutritional data available.')
        )
      )
    ),

    h('div', { style: { padding: '6px 8px', background: '#D4D0C8', borderTop: '2px solid #fff', display: 'flex', justifyContent: 'flex-end', gap: 6, flexShrink: 0 } },
      h(WinBtn, { onClick: onCook, primary: true }, 'Start Cooking >'),
      h(WinBtn, { onClick: onBack }, 'Back')
    ),
    h(WinStatusBar, { left: recipe.name, right: 'Match: ' + recipe.match + '%', time }),
    h(WinTaskbar, { tab, setTab })
  );
}

// ── COOKING SCREEN ─────────────────────────────────────────────────────────

function CookingScreen({ recipe, onBack }) {
  const [step, setStep] = useState(0);
  const [ticks, setTicks] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const time = useTime();
  const steps = recipe.steps || [];
  const s = steps[step] || {};
  const isLast = step === steps.length - 1;
  const pct = Math.round(((step + (finished ? 1 : 0)) / steps.length) * 100);

  useEffect(() => {
    if (!timerRunning || ticks <= 0) return;
    const t = setTimeout(() => setTicks(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timerRunning, ticks]);

  if (finished) return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - Cooking Complete!', icon: '[!]' }),
    h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, background: '#ECE9D8' } },
      h('div', { style: { width: 64, height: 64, background: '#008000', border: '2px solid #005000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 32, fontWeight: 'bold' } }, 'OK'),
      h('div', { style: { fontWeight: 'bold', fontSize: 15, fontFamily: W.font } }, 'Cooking Complete!'),
      h('div', { className: 'win-panel-inset', style: { maxWidth: 300, textAlign: 'center' } },
        h('p', { style: { fontSize: 11, fontFamily: W.font, lineHeight: 1.6 } }, 'You have successfully completed "' + recipe.name + '". Enjoy your meal!')
      ),
      h(WinBtn, { onClick: onBack, primary: true }, 'Back to Recipes')
    )
  );

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: `Cooking: ${recipe.name} - Step ${step + 1}/${steps.length}`, icon: '[K]' }),
    h(WinMenuBar, { items: ['File', 'View', 'Timer', 'Help'] }),
    h(WinToolbar, {},
      h('button', { className: 'win-toolbar-btn', onClick: onBack }, '[<] Exit'),
      h('div', { className: 'win-toolbar-sep' }),
      h('span', { style: { fontSize: 10, fontFamily: W.font, padding: '0 4px' } }, 'Progress:'),
      h('div', { style: { flex: 1, maxWidth: 120 } }, h(WinProgressBar, { pct })),
      h('span', { style: { fontSize: 10, fontFamily: W.font, padding: '0 4px' } }, pct + '%')
    ),

    h('div', { style: { background: '#D4D0C8', borderBottom: '2px solid #ACA899', padding: '4px 8px', flexShrink: 0 } },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        h('span', { className: 'win-badge' }, 'STEP ' + (step + 1) + ' OF ' + steps.length),
        timerRunning && ticks > 0 && h('span', { style: { fontFamily: W.font, fontSize: 12, fontWeight: 'bold', color: '#C84040' } }, '[TIMER] ' + Math.floor(ticks / 60) + ':' + String(ticks % 60).padStart(2, '0'))
      )
    ),

    h('div', { className: 'win-content', key: step },
      h('div', { className: 'win-section-title' }, s.title || ''),
      h('div', { className: 'win-panel-inset', style: { marginBottom: 12, fontSize: 12, fontFamily: W.font, lineHeight: 1.7, minHeight: 80 } }, s.text || ''),
      h('div', { className: 'win-groupbox' },
        h('div', { className: 'win-groupbox-label' }, 'Set Timer'),
        h('div', { style: { display: 'flex', gap: 4 } },
          [5, 10, 15, 20].map(m => h('button', { key: m, className: 'win-toolbar-btn', onClick: () => { setTicks(m * 60); setTimerRunning(true); } }, m + ' min')),
          timerRunning && h('button', { className: 'win-toolbar-btn', onClick: () => { setTimerRunning(false); setTicks(0); } }, '[X] Stop Timer')
        )
      )
    ),

    h('div', { style: { padding: '6px 8px', background: '#D4D0C8', borderTop: '2px solid #fff', display: 'flex', justifyContent: 'space-between', gap: 6, flexShrink: 0 } },
      h(WinBtn, { onClick: () => setStep(p => Math.max(0, p - 1)), disabled: step === 0 }, '< Previous'),
      h('div', { style: { display: 'flex', gap: 6 } },
        h(WinBtn, { onClick: () => isLast ? setFinished(true) : setStep(p => p + 1), primary: true }, isLast ? 'Finish Cooking' : 'Next Step >')
      )
    ),
    h(WinStatusBar, { left: recipe.name, right: 'Step ' + (step + 1) + ' of ' + steps.length, time })
  );
}

// ── SAVED SCREEN ───────────────────────────────────────────────────────────

function SavedScreen({ tab, setTab, isMember, onUpgrade }) {
  const [saved, setSaved] = useLocalStorage('mise_saved', []);
  const time = useTime();
  const recent = RECIPES.slice(0, 2);

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - Saved Recipes', icon: '[S]' }),
    h(WinMenuBar, { items: ['File', 'Edit', 'View', 'Collection', 'Help'] }),
    h(WinToolbar, {},
      saved.length > 0 && h('button', { className: 'win-toolbar-btn', onClick: () => setSaved([]) }, '[X] Clear Collection'),
      !isMember && h('button', { className: 'win-btn-default', onClick: onUpgrade, style: { marginLeft: 'auto', padding: '2px 12px' } }, '[!] Upgrade to Member')
    ),

    // Membership info bar
    !isMember && h('div', { style: { background: '#FFFFD0', border: '1px solid #CCC800', borderLeft: '3px solid #CCC800', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, fontFamily: W.font, flexShrink: 0 } },
      h('span', { style: { fontWeight: 'bold', color: '#886600' } }, '[!] Mise Member:'),
      h('span', { style: { color: '#665500' } }, 'Unlock AI features, unlimited saves, and meal planning for $4.99/mo.'),
      h('button', { className: 'win-btn', onClick: onUpgrade, style: { marginLeft: 'auto', padding: '1px 8px', fontSize: 10 } }, 'Learn More')
    ),

    h('div', { className: 'win-content', style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      // Saved collection
      h('div', {},
        h('div', { className: 'win-section-title' }, 'My Recipe Collection (' + saved.length + ' saved)'),
        saved.length === 0
          ? h('div', { className: 'win-panel-inset', style: { padding: '12px', textAlign: 'center' } },
              h('p', { style: { fontSize: 11, fontFamily: W.font, color: '#666', lineHeight: 1.6 } }, 'No recipes saved yet.', h('br'), 'Tap the heart/save button on any recipe to add it here.')
            )
          : h('div', { className: 'win-panel-inset', style: { padding: 0 } },
              saved.map(r => h('div', { key: r.id, className: 'win-listrow', style: { gap: 8 } },
                h('span', { style: { flex: 2, fontFamily: W.font, fontSize: 11 } }, r.name),
                h('span', { style: { flex: 1, fontSize: 10, fontFamily: W.font, color: '#666' } }, r.time),
                h('button', { onClick: () => setSaved(p => p.filter(x => x.id !== r.id)), style: { background: 'none', border: 'none', cursor: 'pointer', fontSize: 10, fontFamily: W.font, color: '#C84040' } }, '[Remove]')
              ))
            )
      ),

      // Try these next
      h('div', {},
        h('div', { className: 'win-section-title' }, 'Suggested Recipes'),
        h('div', { className: 'win-panel-inset', style: { padding: 0 } },
          recent.map(r => h('div', { key: r.id, className: 'win-listrow', style: { gap: 8 } },
            h('span', { style: { flex: 2, fontFamily: W.font, fontSize: 11 } }, r.name),
            h('span', { style: { flex: 1, fontSize: 10, fontFamily: W.font, color: '#666' } }, r.time + ' | ' + (r.difficulty || 'Easy')),
            h('span', { style: { flex: 'none', fontSize: 10, fontFamily: W.font, color: r.match >= 90 ? '#008000' : '#316AC5', fontWeight: 'bold' } }, r.match + '% match')
          ))
        )
      )
    ),

    h(WinStatusBar, { left: saved.length + ' recipe(s) saved', right: isMember ? 'Member' : 'Free account', time }),
    h(WinTaskbar, { tab, setTab })
  );
}

// ── PROFILE SCREEN ─────────────────────────────────────────────────────────

function ProfileScreen({ tab, setTab, profile, onUpdate, onReset, isMember, onUpgrade }) {
  const time = useTime();

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - User Profile', icon: '[P]' }),
    h(WinMenuBar, { items: ['File', 'Edit', 'View', 'Settings', 'Help'] }),
    h(WinToolbar, {},
      h('button', { className: 'win-toolbar-btn', onClick: () => { if (window.confirm('Reset your profile? This will restart the setup wizard.')) onReset(); } }, '[!] Reset Profile'),
      h('div', { className: 'win-toolbar-sep' }),
      !isMember && h('button', { className: 'win-btn-default', onClick: onUpgrade, style: { padding: '2px 12px' } }, '[*] Upgrade Account')
    ),

    h('div', { className: 'win-content', style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      // User info
      h('div', { className: 'win-groupbox', style: { marginTop: 2 } },
        h('div', { className: 'win-groupbox-label' }, 'User Account'),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 } },
          h('div', { style: { width: 40, height: 40, background: '#316AC5', border: '2px solid #0A246A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: 18, fontFamily: W.font, flexShrink: 0 } }, profile?.name ? profile.name[0].toUpperCase() : 'M'),
          h('div', {},
            h('div', { style: { fontWeight: 'bold', fontSize: 13, fontFamily: W.font } }, profile?.name || 'Chef'),
            h('div', { style: { fontSize: 10, color: '#444', fontFamily: W.font } }, isMember ? '[Member] Mise en Place Pro' : '[Free] Basic Account'),
            h('div', { style: { fontSize: 10, color: '#666', fontFamily: W.font } }, 'Household: ' + (profile?.household || '?') + ' | Diets: ' + (profile?.diets?.length || 0))
          )
        ),
        h('div', { className: 'win-section-title', style: { marginBottom: 4 } }, 'Membership'),
        isMember
          ? h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', background: '#E0F0E0', border: '1px solid #6CB46C' } },
              h('span', { style: { color: '#008000', fontWeight: 'bold', fontSize: 11, fontFamily: W.font } }, '[v] Mise Member Active'),
              h('span', { style: { fontSize: 10, color: '#444', fontFamily: W.font } }, '- All AI features enabled - $4.99/mo')
            )
          : h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', background: '#F0F0E8', border: '1px solid #CCC890', justifyContent: 'space-between' } },
              h('div', {},
                h('div', { style: { fontWeight: 'bold', fontSize: 11, fontFamily: W.font } }, 'No active membership'),
                h('div', { style: { fontSize: 10, color: '#666', fontFamily: W.font } }, 'Join for $4.99/mo to unlock all AI features')
              ),
              h(WinBtn, { onClick: onUpgrade, primary: true }, 'Upgrade >')
            )
      ),

      // Language
      h('div', { className: 'win-groupbox' },
        h('div', { className: 'win-groupbox-label' }, 'Language'),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 4 } },
          LANGS.map(l => h('button', { key: l.code, className: profile?.lang === l.code ? 'win-pill-on' : 'win-pill-off', onClick: () => onUpdate({ lang: l.code }) }, l.flag + ' ' + l.name))
        )
      ),

      // Smart features
      h('div', { className: 'win-groupbox' },
        h('div', { className: 'win-groupbox-label' }, 'Smart Features'),
        h('div', { className: 'win-panel-inset', style: { padding: 0 } },
          SMART_OPTS.map((opt, i) => {
            const active = (profile?.smartOptions || []).includes(opt.id);
            return h('div', { key: opt.id, style: { display: 'flex', alignItems: 'center', gap: 8, padding: '4px 8px', borderBottom: i < SMART_OPTS.length - 1 ? '1px solid #E8E4DA' : 'none', background: active ? 'rgba(49,106,197,0.05)' : '#fff' } },
              h('input', { type: 'checkbox', className: 'win-checkbox', checked: active, onChange: () => onUpdate({ smartOptions: tog(profile?.smartOptions || [], opt.id) }) }),
              h('div', { style: { flex: 1 } },
                h('div', { style: { fontSize: 11, fontFamily: W.font, fontWeight: 'bold' } }, opt.name),
                h('div', { style: { fontSize: 10, color: '#666', fontFamily: W.font } }, opt.desc)
              ),
              h('span', { style: { fontSize: 9, color: active ? '#316AC5' : '#888', fontFamily: W.font } }, active ? 'Enabled' : 'Disabled')
            );
          })
        )
      )
    ),

    h(WinStatusBar, { left: (profile?.name || 'Chef') + ' - ' + (isMember ? 'Member' : 'Free Account'), right: (profile?.diets?.length || 0) + ' dietary prefs', time }),
    h(WinTaskbar, { tab, setTab })
  );
}

// ── MEMBERSHIP SCREEN ──────────────────────────────────────────────────────

function MembershipScreen({ onBack, onJoin, isMember }) {
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const time = useTime();

  const handleJoin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setJoined(true); setTimeout(() => onJoin(), 1800); }, 2000);
  };

  const perks = [
    { label: 'AI recipe generation', desc: 'Create recipes from exactly what you have' },
    { label: 'Smart substitutions', desc: 'Never be stuck on a missing ingredient' },
    { label: 'Weekly meal planner', desc: 'Your full week planned automatically' },
    { label: 'Nutritional insights', desc: 'Detailed notes on every dish' },
    { label: 'Unlimited saves', desc: 'Build your personal recipe library' },
    { label: 'All 5 languages', desc: 'Full AI responses in your language' },
  ];

  if (joined) return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - Welcome, Member!', icon: '[*]' }),
    h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 } },
      h('div', { style: { width: 64, height: 64, background: '#316AC5', border: '2px solid #0A246A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 28, fontWeight: 'bold' } }, '[M]'),
      h('div', { style: { fontWeight: 'bold', fontSize: 14, fontFamily: W.font } }, 'Welcome to Mise!'),
      h('div', { className: 'win-panel-inset', style: { maxWidth: 300, textAlign: 'center' } },
        h('p', { style: { fontSize: 11, fontFamily: W.font, lineHeight: 1.6 } }, 'Your membership is now active. Every feature is yours. Your kitchen just got smarter.')
      )
    )
  );

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h(WinTitleBar, { title: 'Mise en Place - Upgrade to Member', icon: '[*]' }),
    h(WinMenuBar, { items: ['File', 'View', 'Help'] }),
    h(WinToolbar, {},
      h('button', { className: 'win-toolbar-btn', onClick: onBack }, '[<] Back')
    ),

    h('div', { className: 'win-content', style: { display: 'flex', flexDirection: 'column', gap: 10 } },
      // Price box
      h('div', { className: 'win-groupbox', style: { marginTop: 2 } },
        h('div', { className: 'win-groupbox-label' }, 'Mise Member Subscription'),
        h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 6 } },
          h('span', { style: { fontSize: 32, fontWeight: 'bold', fontFamily: W.font, color: '#316AC5' } }, '$4.99'),
          h('span', { style: { fontSize: 12, fontFamily: W.font, color: '#444' } }, '/ month')
        ),
        h('p', { style: { fontSize: 11, fontFamily: W.font, color: '#444', marginBottom: 8 } }, 'Less than a coffee. Cancel any time from your profile. No hidden fees.'),
        h('div', { className: 'win-hr' }),
        h('div', { style: { fontSize: 10, fontFamily: W.font, color: '#666', marginTop: 4 } }, '* Secure payment * Cancel any time * No hidden fees')
      ),

      // Perks list
      h('div', { className: 'win-groupbox' },
        h('div', { className: 'win-groupbox-label' }, 'Included Features'),
        h('div', { className: 'win-panel-inset', style: { padding: 0 } },
          perks.map((p, i) => h('div', { key: p.label, className: 'win-listrow', style: { gap: 8, borderBottom: i < perks.length - 1 ? '1px solid #eee' : 'none' } },
            h('span', { style: { color: '#316AC5', fontWeight: 'bold', fontSize: 11, flexShrink: 0 } }, '[v]'),
            h('div', {},
              h('span', { style: { fontWeight: 'bold', fontSize: 11, fontFamily: W.font } }, p.label, ' - '),
              h('span', { style: { fontSize: 10, color: '#444', fontFamily: W.font } }, p.desc)
            )
          ))
        )
      ),

      // Testimonial
      h('div', { className: 'win-panel-inset', style: { fontStyle: 'italic', fontSize: 11, fontFamily: W.font, color: '#444', lineHeight: 1.6 } },
        '"Mise turned the random stuff in my fridge into actual meals I wanted to cook. Worth every cent."'
      )
    ),

    h('div', { style: { padding: '6px 8px', background: '#D4D0C8', borderTop: '2px solid #fff', display: 'flex', justifyContent: 'center', gap: 8, flexShrink: 0 } },
      isMember
        ? h('div', { style: { textAlign: 'center', padding: '8px', background: '#E0F0E0', border: '1px solid #6CB46C', fontSize: 12, fontFamily: W.font, color: '#008000', fontWeight: 'bold' } }, '[v] You are already a Mise Member')
        : h(WinBtn, { onClick: handleJoin, disabled: loading, primary: true }, loading ? 'Processing payment...' : 'Join for $4.99 / month'),
      h(WinBtn, { onClick: onBack }, 'Cancel')
    ),
    h(WinStatusBar, { left: isMember ? 'Member account active' : 'Upgrade to unlock AI features', time })
  );
}

// ── APP ROOT ───────────────────────────────────────────────────────────────

export default function MiseApp() {
  const [profile, setProfile] = useLocalStorage('mise_profile_v2', null);
  const [isMember, setIsMember] = useLocalStorage('mise_member', false);
  const [tab, setTab] = useState('kitchen');
  const [recipe, setRecipe] = useState(null);
  const [view, setView] = useState('list');
  const [cooking, setCooking] = useState(false);
  const [ings, setIngs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMembership, setShowMembership] = useState(false);

  const apiKey = isMember ? (process.env.REACT_APP_MISE_TOKEN || 'mise-member-token') : '';

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => { clearTimeout(timer); };
  }, []);

  const switchTab = t => { setTab(t); setRecipe(null); setView('list'); setCooking(false); setShowMembership(false); };

  if (loading) return h('div', { className: 'mise-app' }, h(LoadingScreen));
  if (!profile) return h('div', { className: 'mise-app' }, h(OnboardingScreen, { onComplete: p => setProfile({ ...p, tutorialDone: true }) }));

  if (showMembership) return h('div', { className: 'mise-app' },
    h(MembershipScreen, { isMember, onBack: () => setShowMembership(false), onJoin: () => { setIsMember(true); setShowMembership(false); } })
  );

  return h('div', { className: 'mise-app' },
    cooking && recipe
      ? h(CookingScreen, { recipe, onBack: () => { setCooking(false); setView('detail'); } })
      : tab === 'recipes' && recipe && view === 'detail'
      ? h(RecipeDetail, { recipe, onBack: () => { setRecipe(null); setView('list'); }, onCook: () => setCooking(true), tab, setTab: switchTab, apiKey })
      : tab === 'recipes'
      ? h(RecipesScreen, { tab, setTab: switchTab, ings, onSelect: r => { setRecipe(r); setView('detail'); }, apiKey })
      : tab === 'saved'
      ? h(SavedScreen, { tab, setTab: switchTab, isMember, onUpgrade: () => setShowMembership(true) })
      : tab === 'profile'
      ? h(ProfileScreen, { tab, setTab: switchTab, profile, onUpdate: u => setProfile(p => ({ ...p, ...u })), onReset: () => setProfile(null), isMember, onUpgrade: () => setShowMembership(true) })
      : h(KitchenScreen, { tab, setTab: switchTab, onFind: i => { setIngs(i); switchTab('recipes'); }, apiKey })
  );
}
