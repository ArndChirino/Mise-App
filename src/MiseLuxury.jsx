import { createElement as h, useState, useEffect, useCallback } from 'react';

// ── CONSTANTS ──────────────────────────────────────────────────────────────

const GOLD = '#A0721E', OBS = '#FAF7F1', PARCH = '#1E1A12';
const T = { serif:"'Lora',Georgia,serif", sans:"'DM Sans',system-ui,sans-serif" };

const LANGS = [
  {code:'nl',flag:'🇳🇱',name:'Nederlands',native:'Nederlands'},
  {code:'en',flag:'🇬🇧',name:'English',native:'English'},
  {code:'pap',flag:'🇧🇶',name:'Papiamentu',native:'Papiamentu'},
  {code:'es',flag:'🇪🇸',name:'Español',native:'Español'},
  {code:'pt',flag:'🇧🇷',name:'Português',native:'Português'},
];

const DIETS = [
  {id:'vegan',icon:'🌱',name:'Vegan',desc:'Plant-based only'},
  {id:'halal',icon:'☪️',name:'Halal',desc:'Islamic dietary law'},
  {id:'gluten',icon:'🌾',name:'Gluten-free',desc:'No gluten'},
  {id:'keto',icon:'🥑',name:'Keto',desc:'Low carbohydrate'},
  {id:'veggie',icon:'🥗',name:'Vegetarian',desc:'No meat'},
  {id:'dairy',icon:'🥛',name:'Dairy-free',desc:'No dairy products'},
];

const GOALS = [
  {id:'save',icon:'💰',name:'Save money',sub:'Budget recipes'},
  {id:'waste',icon:'♻️',name:'Zero waste',sub:'Use everything'},
  {id:'fast',icon:'⚡',name:'Cook fast',sub:'Under 20 mins'},
  {id:'eco',icon:'🌿',name:'Sustainable',sub:'Lower CO₂'},
  {id:'fit',icon:'💪',name:'Eat healthy',sub:'Balanced meals'},
  {id:'gourmet',icon:'⭐',name:'Gourmet',sub:'Impress guests'},
];

const SMART_OPTS = [
  {id:'ai',icon:'🤖',name:'AI recipe suggestions',desc:"Daily suggestions from your kitchen",on:true},
  {id:'planner',icon:'📅',name:'Meal planner AI',desc:'Auto-plan your full week',on:true},
  {id:'subs',icon:'🔄',name:'Smart substitutions',desc:'Ingredient swap suggestions',on:true},
  {id:'nutrition',icon:'🌿',name:'Nutritional insights',desc:'Poetic AI nutritional notes',on:false},
  {id:'seasonal',icon:'🌸',name:'Seasonal intelligence',desc:"Highlights what's in season now",on:true},
  {id:'voice',icon:'🎤',name:'Voice input',desc:'Speak your ingredients',on:false},
];

const RECIPES = [
  {id:1,match:100,name:'Mediterranean Shakshuka',img:'eggs tomatoes mediterranean',time:'25 min',servings:2,difficulty:'Easy',have:['Eggs','Tomatoes','Feta','Garlic','Onion'],need:[],steps:[
    {title:'Heat the oil',text:'Pour a generous measure of olive oil into a wide, heavy-bottomed pan. Place over medium heat and wait until the oil shimmers and moves fluidly.'},
    {title:'Soften the aromatics',text:'Add the diced onion and cook gently for 5–6 minutes, stirring occasionally. You are building the flavour foundation — low and slow.'},
    {title:'Build the sauce',text:'Add minced garlic for one minute, then pour in the crushed tomatoes. Season generously with salt, pepper, and smoked paprika. Let reduce 8 minutes.'},
    {title:'Crown with eggs',text:'Make four gentle wells in the thick sauce. Crack a cold egg into each. Cover and cook 6–8 minutes until whites are set, yolks molten. Crumble feta and serve at once.'},
  ],nutrition:'Rich in lycopene and protein — a dish that restores as much as it delights.'},
  {id:2,match:82,name:'Garlic & Tomato Pasta',img:'garlic pasta italian',time:'20 min',servings:2,difficulty:'Easy',have:['Garlic','Tomatoes','Olive oil'],need:['Pasta','Basil'],steps:[
    {title:'Salt the water',text:'Bring a deep pot of water to a vigorous boil. Season with sea salt until it tastes of the sea — this is your only chance to season the pasta itself.'},
    {title:'Golden garlic',text:'In a wide pan, warm olive oil over the lowest heat. Add thinly sliced garlic. Let it turn pale gold over 3–4 minutes — never brown, or bitterness enters.'},
    {title:'Sauce & simmer',text:'Crush the tomatoes into the oil with your hands. Simmer 10–12 minutes until the sauce is thick, glossy, and reduced to a deep red.'},
    {title:'Unite & serve',text:'Toss al dente pasta through the sauce. Add a splash of pasta water to marry the elements. Finish with torn basil and a drizzle of your best olive oil.'},
  ],nutrition:'High in complex carbohydrates and antioxidants — fuel for the mind and the body.'},
  {id:3,match:74,name:'Rustic Tomato Frittata',img:'frittata eggs baked',time:'18 min',servings:3,difficulty:'Easy',have:['Eggs','Onion','Feta','Olive oil'],need:['Cream'],steps:[
    {title:'Preheat grill',text:'Turn your oven grill to maximum. Place the rack close to the top. Warm olive oil in an ovenproof skillet — cast iron is ideal.'},
    {title:'Sauté the base',text:'Cook sliced onion over medium heat for 5 minutes until caramelised and sweet. Add cherry tomatoes and cook 2 minutes more.'},
    {title:'Pour the eggs',text:'Whisk 6 eggs with a touch of cream, salt, and pepper. Pour gently over the vegetables. Cook undisturbed 4 minutes until the edges are set.'},
    {title:'Finish & rest',text:'Transfer to the grill for 3–4 minutes until the top is golden and just set. Crumble feta over. Rest 2 minutes before slicing into triumphant wedges.'},
  ],nutrition:'A generous source of complete protein and calcium — strength in every golden slice.'},
];

const CAT_TEXT = {
  'Vegetables':'#86C04A','Dairy & protein':GOLD,'Pantry':'#B48264',
  'Herbs & spices':'#64B4A0','Meat & fish':'#DC6450','Other':'#A08CC8'
};

const INGS_DEFAULT = [
  {name:'Eggs',cat:'Dairy & protein'},{name:'Garlic',cat:'Vegetables'},
  {name:'Canned tomatoes',cat:'Pantry'},{name:'Feta cheese',cat:'Dairy & protein'},
  {name:'Olive oil',cat:'Pantry'},{name:'Onion',cat:'Vegetables'},
];

const MONTH_SEASONS = {0:'winter',1:'winter',2:'spring',3:'spring',4:'spring',5:'summer',6:'summer',7:'summer',8:'autumn',9:'autumn',10:'autumn',11:'winter'};
const SEASON_VIBE = {winter:'warming roots and citrus',spring:'tender greens and fresh herbs',summer:'ripe tomatoes and stone fruit',autumn:'earthy squash and wild mushrooms'};

// ── STYLES ─────────────────────────────────────────────────────────────────

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --obsidian: #FAF7F1;
    --obsidian2: #F2EDE3;
    --obsidian3: #EDE6D8;
    --card: #FFFFFF;
    --card2: #F7F2E8;
    --parchment: #2C2417;
    --parchment2: #4A3D28;
    --gold: #A0721E;
    --gold2: #8A5E12;
    --gold3: rgba(160,114,30,0.25);
    --gold4: rgba(160,114,30,0.08);
    --goldtext: #8A5E12;
    --text-primary: #1E1A12;
    --text-sec: rgba(44,36,23,0.62);
    --text-muted: rgba(44,36,23,0.38);
    --border: rgba(160,114,30,0.18);
    --serif: 'Lora', Georgia, serif;
    --sans: 'DM Sans', system-ui, sans-serif;
    --shadow: 0 1px 4px rgba(44,36,23,0.07), 0 4px 16px rgba(44,36,23,0.04);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { background: #EDE6D8; font-family: var(--sans); }
  ::-webkit-scrollbar { width: 0; height: 0; }

  .mise-app {
    width: 100%;
    max-width: 480px;
    min-height: 100vh;
    margin: 0 auto;
    background: var(--obsidian);
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }

  .mise-app::before {
    content: '';
    position: fixed;
    inset: 0;
    max-width: 480px;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.4;
  }

  .gold-line { height: 1px; background: var(--gold3); width: 100%; flex-shrink: 0; }

  .bnav {
    display: flex;
    background: var(--obsidian2);
    border-top: 1px solid var(--border);
    padding: 8px 0 max(14px, env(safe-area-inset-bottom));
    flex-shrink: 0;
    position: relative;
    z-index: 10;
  }
  .bnav-btn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: none; border: none; cursor: pointer; padding: 4px 0; }
  .bnav-icon { font-size: 18px; line-height: 1; }
  .bnav-lbl { font-size: 9px; font-family: var(--sans); letter-spacing: 0.5px; text-transform: uppercase; transition: color 0.2s; font-weight: 500; }
  .bnav-lbl.on { color: var(--goldtext); }
  .bnav-lbl.off { color: var(--text-muted); }

  .pill { padding: 5px 14px; border-radius: 20px; font-size: 11px; font-family: var(--sans); font-weight: 500; cursor: pointer; transition: all 0.2s; border: none; white-space: nowrap; }
  .pill.on { background: var(--gold); color: #FFF8EE; }
  .pill.off { background: var(--card); color: var(--text-sec); border: 1px solid var(--border); box-shadow: var(--shadow); }

  .ing-input { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 12px 16px; font-size: 13px; color: var(--text-primary); font-family: var(--sans); outline: none; width: 100%; transition: border-color 0.2s; box-shadow: var(--shadow); }
  .ing-input:focus { border-color: var(--gold); }
  .ing-input::placeholder { color: var(--text-muted); }

  .toggle-track { width: 38px; height: 22px; border-radius: 11px; border: none; cursor: pointer; position: relative; transition: background 0.2s; flex-shrink: 0; }
  .toggle-thumb { position: absolute; top: 3px; width: 16px; height: 16px; border-radius: 50%; transition: left 0.15s; }

  @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
  .shimmer-btn { background: linear-gradient(90deg, #8A5E12 0%, #A0721E 40%, #C9902A 50%, #A0721E 60%, #8A5E12 100%); background-size: 200%; animation: shimmer 2.5s ease infinite; color: #FFF8EE !important; }

  @keyframes sk { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.8; } }
  .skeleton { animation: sk 1.5s ease infinite; border-radius: 8px; background: var(--card2); }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  .fade-up { animation: fadeUp 0.5s ease forwards; }
  .fade-up-1 { animation: fadeUp 0.5s 0.1s ease both; }
  .fade-up-2 { animation: fadeUp 0.5s 0.2s ease both; }
  .fade-up-3 { animation: fadeUp 0.5s 0.3s ease both; }

  @keyframes dotReveal { 0%, 100% { opacity: 0.2; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1); } }

  @keyframes confettiFall { 0% { opacity: 1; transform: translateY(-20px) rotate(0deg); } 100% { opacity: 0; transform: translateY(100px) rotate(360deg); } }
  .confetti-piece { position: absolute; width: 8px; height: 8px; border-radius: 2px; animation: confettiFall 2s ease forwards; }

  @keyframes stepIn { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
  .step-in { animation: stepIn 0.3s ease forwards; }

  .recipe-card { cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: var(--shadow); }
  .recipe-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(160,114,30,0.14); }
  .recipe-card:active { transform: scale(0.98); }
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
  // Calls your Express proxy server which holds the real API key securely.
  // apiKey here is the MISE_MEMBER_SECRET token (not an Anthropic key).
  const r = await fetch('http://localhost:3001/api/claude', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-mise-token': apiKey,
    },
    body: JSON.stringify({ system, messages, max_tokens: maxTokens })
  });
  if (!r.ok) throw new Error(`Proxy error ${r.status}`);
  const d = await r.json();
  return d.content?.[0]?.text || '';
}

function unsplashUrl(q) {
  return `https://source.unsplash.com/800x600/?${encodeURIComponent(q)},food`;
}

// ── ATOMS ──────────────────────────────────────────────────────────────────

function GoldRing({ pct = 100, size = 52, stroke = 2.5 }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * (pct / 100);
  return h('svg', { width: size, height: size, style: { position: 'absolute', inset: 0, transform: 'rotate(-90deg)' } },
    h('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: 'rgba(201,168,76,0.15)', strokeWidth: stroke }),
    h('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: GOLD, strokeWidth: stroke, strokeDasharray: `${dash} ${circ}`, strokeLinecap: 'round', style: { transition: 'stroke-dasharray .6s ease' } })
  );
}

function MatchBadge({ pct }) {
  return h('div', { style: { position: 'relative', width: 52, height: 52, flexShrink: 0 } },
    h(GoldRing, { pct, size: 52, stroke: 2.5 }),
    h('div', { style: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' } },
      h('span', { style: { fontSize: 12, fontWeight: 600, color: GOLD, fontFamily: T.sans, lineHeight: 1 } }, `${pct}%`),
      h('span', { style: { fontSize: 7, color: 'rgba(201,168,76,0.6)', fontFamily: T.sans, letterSpacing: '.5px', marginTop: 1 } }, 'match')
    )
  );
}

function Toggle({ on, onChange }) {
  return h('button', { className: 'toggle-track', onClick: onChange, style: { background: on ? GOLD : 'var(--card2)', outline: 'none' } },
    h('div', { className: 'toggle-thumb', style: { left: on ? '19px' : '3px', background: on ? OBS : 'rgba(247,242,232,0.3)' } })
  );
}

function GoldBtn({ onClick, children, style = {}, disabled = false }) {
  return h('button', {
    onClick, disabled,
    style: { width: '100%', border: 'none', borderRadius: 16, padding: '15px 20px', fontSize: 14, fontWeight: 600, fontFamily: T.sans, cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.5 : 1, color: '#FFF8EE', letterSpacing: '.3px', ...style },
    className: !disabled ? 'shimmer-btn' : ''
  }, children);
}

function OutlineBtn({ onClick, children, style = {} }) {
  return h('button', {
    onClick,
    style: { background: 'transparent', border: '1px solid var(--border)', borderRadius: 14, padding: '12px 20px', fontSize: 13, fontWeight: 400, fontFamily: T.sans, cursor: 'pointer', color: 'var(--text-sec)', width: '100%', ...style }
  }, children);
}

function Skeleton({ w = '100%', h: ht = 16, style = {} }) {
  return h('div', { className: 'skeleton', style: { width: w, height: ht, ...style } });
}

function PullQuote({ text }) {
  return h('div', { style: { margin: '16px 0', padding: '16px 20px', borderLeft: `2px solid ${GOLD}`, background: 'rgba(201,168,76,0.06)', borderRadius: '0 12px 12px 0' } },
    h('p', { style: { fontFamily: T.serif, fontSize: 14, fontStyle: 'italic', color: 'rgba(247,242,232,0.7)', lineHeight: 1.7 } }, text)
  );
}

// ── LOADING SCREEN ─────────────────────────────────────────────────────────

function LoadingScreen() {
  const [dots, setDots] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDots(d => (d + 1) % 4), 600);
    return () => clearInterval(t);
  }, []);
  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, background: '#FAF7F1', minHeight: '100vh' } },
    h('div', { style: { textAlign: 'center' } },
      h('div', { style: { fontFamily: T.serif, fontSize: 42, fontStyle: 'italic', color: PARCH, fontWeight: 400, letterSpacing: '-1px', marginBottom: 8 } }, 'Mise'),
      h('div', { style: { fontFamily: T.sans, fontSize: 11, letterSpacing: '4px', textTransform: 'uppercase', color: 'rgba(160,114,30,0.7)' } },
        'en place', h('span', { style: { color: GOLD } }, '.'.repeat(dots))
      )
    ),
    h('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } },
      [0, 1, 2].map(i => h('div', { key: i, style: { width: 6, height: 6, borderRadius: '50%', background: GOLD, animation: `dotReveal 1.2s ${i * 0.2}s ease infinite`, opacity: 0.4 } }))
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

  const steps = ['Language', 'Profile', 'Diet & Goals', 'Features', 'Ready'];
  const go = d => setStep(s => s + d);
  const done = () => onComplete({ lang, name, household: parseInt(household), diets, goals, smartOptions: smart, tutorialDone: true });

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', background: '#FAF7F1', minHeight: '100vh', overflow: 'hidden' } },
    h('div', { style: { padding: '20px 24px 12px', flexShrink: 0 } },
      h('div', { style: { fontFamily: T.serif, fontSize: 22, fontStyle: 'italic', color: PARCH, marginBottom: 16, letterSpacing: '-0.5px' } }, 'Mise'),
      h('div', { style: { display: 'flex', gap: 4, marginBottom: 6 } },
        steps.map((_, i) => h('div', { key: i, style: { flex: 1, height: 2, borderRadius: 2, background: i <= step ? GOLD : 'var(--card2)', transition: 'background .3s' } }))
      ),
      h('div', { style: { display: 'flex', justifyContent: 'space-between' } },
        steps.map((s, i) => h('div', { key: i, style: { fontSize: 8, color: i === step ? GOLD : 'var(--text-muted)', fontFamily: T.sans, letterSpacing: '.5px', textTransform: 'uppercase', transition: 'color .3s' } }, s))
      )
    ),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 16 } },

      step === 0 && h('div', { className: 'fade-up', style: { display: 'flex', flexDirection: 'column', gap: 16 } },
        h('h1', { style: { fontFamily: T.serif, fontSize: 32, color: PARCH, fontWeight: 400, lineHeight: 1.2 } }, 'Choose your', h('br'), 'language'),
        h('p', { style: { fontSize: 13, color: 'var(--text-sec)', fontFamily: T.sans, lineHeight: 1.6 } }, 'The entire experience will adapt — recipes, AI responses, and interface.'),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
          LANGS.map(l => h('button', { key: l.code, onClick: () => setLang(l.code), style: { display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 16, cursor: 'pointer', background: lang === l.code ? 'rgba(201,168,76,0.12)' : 'var(--card)', border: `1px solid ${lang === l.code ? GOLD : 'var(--border)'}`, textAlign: 'left', width: '100%', transition: 'all .2s' } },
            h('span', { style: { fontSize: 26 } }, l.flag),
            h('div', {}, h('div', { style: { fontFamily: T.sans, fontSize: 14, fontWeight: 500, color: PARCH } }, l.name), h('div', { style: { fontFamily: T.sans, fontSize: 11, color: 'var(--text-muted)', marginTop: 2 } }, l.native)),
            lang === l.code && h('div', { style: { marginLeft: 'auto', color: GOLD, fontSize: 16 } }, '✓')
          ))
        ),
        h(GoldBtn, { onClick: () => go(1) }, 'Continue →')
      ),

      step === 1 && h('div', { className: 'fade-up', style: { display: 'flex', flexDirection: 'column', gap: 16 } },
        h('h1', { style: { fontFamily: T.serif, fontSize: 32, color: PARCH, fontWeight: 400, lineHeight: 1.2 } }, h('em', {}, 'Your'), ' profile'),
        h('label', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
          h('span', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600 } }, 'Your name'),
          h('input', { className: 'ing-input', placeholder: 'e.g. Amara, Luca, Diego...', value: name, onChange: e => setName(e.target.value) })
        ),
        h('div', {},
          h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Household size'),
          h('div', { style: { display: 'flex', gap: 8 } },
            ['1', '2', '3', '4', '5+'].map(n => h('button', { key: n, onClick: () => setHousehold(n), style: { flex: 1, padding: '12px 0', borderRadius: 12, border: `1px solid ${household === n ? GOLD : 'var(--border)'}`, background: household === n ? 'rgba(201,168,76,0.12)' : 'var(--card)', color: household === n ? GOLD : PARCH, fontSize: 15, fontFamily: T.sans, fontWeight: 600, cursor: 'pointer', transition: 'all .2s' } }, n))
          )
        ),
        h('div', { style: { display: 'flex', gap: 10 } },
          h(OutlineBtn, { onClick: () => go(-1) }, '← Back'),
          h(GoldBtn, { onClick: () => go(1), style: { flex: 2 } }, 'Continue →')
        )
      ),

      step === 2 && h('div', { className: 'fade-up', style: { display: 'flex', flexDirection: 'column', gap: 16 } },
        h('h1', { style: { fontFamily: T.serif, fontSize: 32, color: PARCH, fontWeight: 400, lineHeight: 1.2 } }, 'Diet &', h('br'), h('em', {}, 'goals')),
        h('div', {},
          h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Dietary preferences'),
          h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 } },
            DIETS.map(d => h('button', { key: d.id, onClick: () => setDiets(t => tog(t, d.id)), style: { padding: '12px', borderRadius: 14, border: `1px solid ${diets.includes(d.id) ? GOLD : 'var(--border)'}`, background: diets.includes(d.id) ? 'rgba(201,168,76,0.12)' : 'var(--card)', cursor: 'pointer', textAlign: 'left', transition: 'all .2s' } },
              h('div', { style: { fontSize: 20, marginBottom: 4 } }, d.icon),
              h('div', { style: { fontSize: 11, fontWeight: 600, color: PARCH, fontFamily: T.sans } }, d.name),
              h('div', { style: { fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans, marginTop: 2 } }, d.desc)
            ))
          )
        ),
        h('div', {},
          h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Cooking goals'),
          h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 } },
            GOALS.map(g => h('button', { key: g.id, onClick: () => setGoals(t => tog(t, g.id)), style: { padding: '12px', borderRadius: 14, border: `1px solid ${goals.includes(g.id) ? GOLD : 'var(--border)'}`, background: goals.includes(g.id) ? 'rgba(201,168,76,0.12)' : 'var(--card)', cursor: 'pointer', textAlign: 'center', transition: 'all .2s' } },
              h('div', { style: { fontSize: 20, marginBottom: 4 } }, g.icon),
              h('div', { style: { fontSize: 11, fontWeight: 600, color: PARCH, fontFamily: T.sans } }, g.name),
              h('div', { style: { fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans, marginTop: 2 } }, g.sub)
            ))
          )
        ),
        h('div', { style: { display: 'flex', gap: 10 } },
          h(OutlineBtn, { onClick: () => go(-1) }, '← Back'),
          h(GoldBtn, { onClick: () => go(1), style: { flex: 2 } }, 'Continue →')
        )
      ),

      step === 3 && h('div', { className: 'fade-up', style: { display: 'flex', flexDirection: 'column', gap: 16 } },
        h('h1', { style: { fontFamily: T.serif, fontSize: 32, color: PARCH, fontWeight: 400, lineHeight: 1.2 } }, 'Smart', h('br'), h('em', {}, 'features')),
        h('div', { style: { background: 'var(--card)', borderRadius: 18, border: '1px solid var(--border)', overflow: 'hidden' } },
          SMART_OPTS.map((opt, i) => h('div', { key: opt.id, style: { display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderTop: i > 0 ? '1px solid var(--border)' : 'none' } },
            h('span', { style: { fontSize: 20, width: 28, textAlign: 'center' } }, opt.icon),
            h('div', { style: { flex: 1 } },
              h('div', { style: { fontSize: 13, fontWeight: 500, color: PARCH, fontFamily: T.sans } }, opt.name),
              h('div', { style: { fontSize: 11, color: 'var(--text-muted)', fontFamily: T.sans, marginTop: 2 } }, opt.desc)
            ),
            h(Toggle, { on: smart.includes(opt.id), onChange: () => setSmart(s => tog(s, opt.id)) })
          ))
        ),
        h('div', { style: { display: 'flex', gap: 10 } },
          h(OutlineBtn, { onClick: () => go(-1) }, '← Back'),
          h(GoldBtn, { onClick: () => go(1), style: { flex: 2 } }, 'Continue →')
        )
      ),

      step === 4 && h('div', { className: 'fade-up', style: { display: 'flex', flexDirection: 'column', gap: 20 } },
        h('div', { style: { textAlign: 'center', padding: '8px 0' } },
          h('div', { style: { fontSize: 40, marginBottom: 12 } }, '✨'),
          h('h1', { style: { fontFamily: T.serif, fontSize: 36, color: PARCH, fontWeight: 400, lineHeight: 1.2, marginBottom: 8 } }, 'Your kitchen', h('br'), h('em', { style: { color: GOLD } }, 'is ready')),
          h('p', { style: { fontSize: 13, color: 'var(--text-sec)', fontFamily: T.sans, lineHeight: 1.7 } }, 'Welcome' + (name ? `, ${name}` : '') + '. Mise will find the finest recipes from whatever you have.')
        ),
        h('div', { style: { background: 'rgba(201,168,76,0.08)', borderRadius: 18, border: '1px solid var(--border)', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 } },
          [
            { icon: '🌐', label: 'Language', val: LANGS.find(l => l.code === lang)?.name || lang },
            { icon: '👤', label: 'Household', val: `${household} ${household === '1' ? 'person' : 'people'}` },
            { icon: '🥗', label: 'Diet', val: diets.length ? diets.map(d => DIETS.find(x => x.id === d)?.name).join(', ') : 'Unrestricted' },
            { icon: '🤖', label: 'Smart features', val: `${smart.length} enabled` },
          ].map(r => h('div', { key: r.label, style: { display: 'flex', alignItems: 'center', gap: 10 } },
            h('span', { style: { fontSize: 16 } }, r.icon),
            h('span', { style: { fontSize: 12, color: 'var(--text-sec)', fontFamily: T.sans, flex: 1 } }, r.label),
            h('span', { style: { fontSize: 12, fontWeight: 600, color: GOLD, fontFamily: T.sans } }, r.val)
          ))
        ),
        h(GoldBtn, { onClick: done }, 'Enter the kitchen →'),
        h(OutlineBtn, { onClick: () => go(-1) }, '← Adjust')
      )
    )
  );
}

// ── BOTTOM NAV ─────────────────────────────────────────────────────────────

function BottomNav({ tab, setTab }) {
  const items = [
    { id: 'kitchen', icon: '🍳', label: 'Kitchen' },
    { id: 'recipes', icon: '📖', label: 'Recipes' },
    { id: 'saved', icon: '♡', label: 'Saved' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];
  return h('nav', { className: 'bnav' },
    items.map(it => h('button', { key: it.id, className: 'bnav-btn', onClick: () => setTab(it.id) },
      h('span', { className: 'bnav-icon' }, it.icon),
      h('span', { className: `bnav-lbl ${tab === it.id ? 'on' : 'off'}` }, it.label)
    ))
  );
}

// ── KITCHEN SCREEN ─────────────────────────────────────────────────────────

function KitchenScreen({ tab, setTab, onFind, apiKey }) {
  const [ings, setIngs] = useState(INGS_DEFAULT);
  const [input, setInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggest, setAiSuggest] = useState([]);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const month = new Date().getMonth();
  const season = MONTH_SEASONS[month];
  const seasonal = `This ${season}, explore ${SEASON_VIBE[season]}.`;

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
      const res = await callClaude(apiKey, [{ role: 'user', content: `Categorize this ingredient: "${input}". Reply with JSON only: {"category":"one of: Vegetables,Dairy & protein,Pantry,Herbs & spices,Meat & fish,Other","also":["2-3 related pantry items the person likely has"]}` }], 'You are a culinary AI. Respond only with valid JSON.', 400);
      const d = JSON.parse(res.replace(/```json|```/g, '').trim());
      add(input, d.category || 'Other');
      if (d.also) setAiSuggest(d.also.filter(s => !ings.some(i => i.name.toLowerCase() === s.toLowerCase())));
    } catch { add(input); }
    setAiLoading(false);
  };

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h('div', { style: { padding: '20px 22px 16px', flexShrink: 0 } },
      h('div', { className: 'fade-up-1', style: { fontSize: 11, color: GOLD, fontFamily: T.sans, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6 } }, greeting + ' ✦'),
      h('h1', { className: 'fade-up-2', style: { fontFamily: T.serif, fontSize: 28, color: PARCH, fontWeight: 400, lineHeight: 1.25, marginBottom: 10 } },
        "What's in your", h('br'), h('em', { style: { color: GOLD } }, 'kitchen today?')
      ),
      h('div', { className: 'fade-up-3', style: { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: 'rgba(201,168,76,0.08)', borderRadius: 10, border: '1px solid var(--gold3)' } },
        h('span', { style: { fontSize: 14 } }, season === 'spring' ? '🌸' : season === 'summer' ? '☀️' : season === 'autumn' ? '🍂' : '❄️'),
        h('span', { style: { fontSize: 11, color: 'var(--text-sec)', fontFamily: T.sans, fontStyle: 'italic', lineHeight: 1.5 } }, seasonal)
      )
    ),
    h('div', { className: 'gold-line' }),
    h('div', { style: { padding: '14px 22px 10px', flexShrink: 0 } },
      h('div', { style: { display: 'flex', gap: 8 } },
        h('input', { className: 'ing-input', placeholder: 'Type an ingredient, press Enter...', value: input, onChange: e => setInput(e.target.value), onKeyDown: e => { if (e.key === 'Enter') apiKey ? aiCategorize() : add(input); } }),
        h('button', { onClick: () => apiKey ? aiCategorize() : add(input), style: { background: GOLD, border: 'none', borderRadius: 14, padding: '0 18px', fontSize: 12, color: OBS, fontWeight: 600, fontFamily: T.sans, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 } }, aiLoading ? '…' : '+ Add')
      )
    ),
    aiSuggest.length > 0 && h('div', { style: { padding: '0 22px 10px', flexShrink: 0 } },
      h('div', { style: { fontSize: 10, color: GOLD, fontFamily: T.sans, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 } }, 'You might also have'),
      h('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } },
        aiSuggest.map(s => h('button', { key: s, onClick: () => { add(s, 'Other'); setAiSuggest(p => p.filter(x => x !== s)); }, style: { padding: '5px 12px', borderRadius: 20, background: 'rgba(201,168,76,0.1)', border: '1px dashed rgba(201,168,76,0.4)', color: GOLD, fontSize: 11, fontFamily: T.sans, cursor: 'pointer' } }, '+ ' + s))
      )
    ),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '0 22px 16px' } },
      ings.length === 0
        ? h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16, textAlign: 'center', padding: '0 30px' } },
            h('div', { style: { fontSize: 40, opacity: 0.3 } }, '🥬'),
            h('p', { style: { fontFamily: T.serif, fontSize: 20, fontStyle: 'italic', color: 'var(--text-sec)', lineHeight: 1.6 } }, 'Your kitchen is waiting', h('br'), 'to tell a story.')
          )
        : h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
            h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 } },
              h('span', { style: { fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans, letterSpacing: '1px', textTransform: 'uppercase' } }, ings.length + ' ingredient' + (ings.length !== 1 ? 's' : '')),
              h('button', { onClick: () => setIngs([]), style: { fontSize: 10, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: T.sans } }, 'Clear all')
            ),
            ings.map((ing, idx) => h('div', { key: idx, className: 'fade-up', style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)', borderLeft: `3px solid ${CAT_TEXT[ing.cat] || GOLD}` } },
              h('div', {},
                h('div', { style: { fontSize: 13, fontWeight: 500, color: PARCH, fontFamily: T.sans } }, ing.name),
                h('div', { style: { fontSize: 10, color: CAT_TEXT[ing.cat] || GOLD, marginTop: 2, fontFamily: T.sans } }, ing.cat)
              ),
              h('button', { onClick: () => setIngs(p => p.filter((_, i) => i !== idx)), style: { width: 24, height: 24, borderRadius: '50%', background: 'rgba(247,242,232,0.06)', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, '×')
            ))
          )
    ),
    ings.length > 0 && h('div', { style: { padding: '10px 22px 14px', flexShrink: 0 } },
      h(GoldBtn, { onClick: () => onFind(ings) }, `Find my recipes (${ings.length} ingredients) →`)
    ),
    h(BottomNav, { tab, setTab })
  );
}

// ── RECIPES SCREEN ─────────────────────────────────────────────────────────

function RecipesScreen({ tab, setTab, ings, onSelect, apiKey }) {
  const [filter, setFilter] = useState('all');
  const [aiRecipes, setAiRecipes] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);

  const filters = [['all', 'All'], ['quick', 'Quick'], ['veg', 'Vegetarian'], ['keto', 'Keto'], ['ai', '✨ AI-Gen']];
  const displayed = filter === 'ai' ? aiRecipes : filter === 'veg' ? RECIPES.filter(r => !r.need?.length) : filter === 'quick' ? RECIPES.filter(r => parseInt(r.time) < 25) : RECIPES;

  const genAiRecipe = async () => {
    if (!apiKey || aiLoading) return;
    setAiLoading(true);
    try {
      const ingNames = (ings || INGS_DEFAULT).map(i => i.name).join(', ');
      const season = SEASON_VIBE[MONTH_SEASONS[new Date().getMonth()]];
      const res = await callClaude(apiKey, [{ role: 'user', content: `Create a unique recipe using: ${ingNames}. Season: ${season}. Reply JSON only: {"name":"","time":"X min","difficulty":"Easy/Medium","servings":2,"searchQuery":"2-3 word query","steps":[{"title":"","text":""}],"nutrition":"2-line poetic insight","match":${Math.floor(70 + Math.random() * 30)}}` }], 'You are a Michelin-starred chef AI. Reply only with valid JSON.', 600);
      const d = JSON.parse(res.replace(/```json|```/g, '').trim());
      setAiRecipes(prev => [{ ...d, id: Date.now(), have: (ings || INGS_DEFAULT).map(i => i.name).slice(0, 4), need: [], img: d.searchQuery, isAI: true }, ...prev]);
      setFilter('ai');
    } catch (e) { console.error(e); }
    setAiLoading(false);
  };

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h('div', { style: { padding: '20px 22px 10px', flexShrink: 0 } },
      h('div', { style: { fontSize: 11, color: 'var(--text-muted)', fontFamily: T.sans, letterSpacing: '1px', marginBottom: 4 } }, displayed.length + ' match' + (displayed.length !== 1 ? 'es' : '') + ' found'),
      h('h1', { style: { fontFamily: T.serif, fontSize: 28, color: PARCH, fontWeight: 400, lineHeight: 1.2 } }, 'Recipes', h('br'), h('em', { style: { color: GOLD } }, 'for you'))
    ),
    h('div', { style: { display: 'flex', gap: 6, padding: '0 22px 12px', overflowX: 'auto', flexShrink: 0 } },
      filters.map(([id, lbl]) => h('button', { key: id, className: `pill ${filter === id ? 'on' : 'off'}`, onClick: () => setFilter(id) }, lbl))
    ),
    h('div', { className: 'gold-line' }),
    apiKey && h('div', { style: { padding: '12px 22px 4px', flexShrink: 0 } },
      h('button', { onClick: genAiRecipe, disabled: aiLoading, style: { width: '100%', padding: '12px', borderRadius: 14, border: '1px dashed rgba(201,168,76,0.5)', background: aiLoading ? 'rgba(201,168,76,0.06)' : 'transparent', color: aiLoading ? 'var(--text-muted)' : GOLD, fontSize: 12, fontFamily: T.sans, cursor: aiLoading ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 } },
        aiLoading ? 'Generating your recipe...' : '✨ Generate AI recipe from my ingredients'
      )
    ),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '10px 22px 16px', display: 'flex', flexDirection: 'column', gap: 12 } },
      aiLoading && [0, 1].map(i => h('div', { key: i, className: 'skeleton', style: { height: 220, borderRadius: 18, animationDelay: `${i * 0.2}s` } })),
      displayed.length === 0 && !aiLoading && h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 0', gap: 12, textAlign: 'center' } },
        h('div', { style: { fontSize: 32, opacity: 0.3 } }, '📖'),
        h('p', { style: { fontFamily: T.serif, fontSize: 18, fontStyle: 'italic', color: 'var(--text-sec)', lineHeight: 1.7 } }, 'No recipes here yet.', h('br'), 'Generate one with AI ✨')
      ),
      displayed.map(r => h('div', { key: r.id, className: 'recipe-card', onClick: () => onSelect(r), style: { borderRadius: 20, overflow: 'hidden', background: 'var(--card)', border: '1px solid var(--border)' } },
        h('div', { style: { height: 180, position: 'relative', overflow: 'hidden' } },
          h('img', { src: unsplashUrl(r.img || r.name), alt: r.name, style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } }),
          h('div', { style: { position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 40%,rgba(12,11,9,.9) 100%)' } }),
          r.isAI && h('div', { style: { position: 'absolute', top: 10, left: 10, background: 'rgba(201,168,76,0.9)', borderRadius: 20, padding: '3px 10px', fontSize: 9, color: OBS, fontWeight: 600, letterSpacing: '1px' } }, '✨ AI GENERATED'),
          h('div', { style: { position: 'absolute', top: 10, right: 10 } }, h(MatchBadge, { pct: r.match })),
          h('div', { style: { position: 'absolute', bottom: 12, left: 14, right: 60 } },
            h('h2', { style: { fontFamily: T.serif, fontSize: 18, color: PARCH, fontWeight: 400, lineHeight: 1.3 } }, r.name),
            h('div', { style: { display: 'flex', gap: 12, marginTop: 4 } },
              h('span', { style: { fontSize: 10, color: 'rgba(247,242,232,0.6)', fontFamily: T.sans } }, '⏱ ' + r.time),
              h('span', { style: { fontSize: 10, color: 'rgba(247,242,232,0.6)', fontFamily: T.sans } }, '👤 ' + r.servings),
              h('span', { style: { fontSize: 10, color: 'rgba(247,242,232,0.6)', fontFamily: T.sans } }, '★ ' + r.difficulty)
            )
          )
        ),
        h('div', { style: { padding: '10px 14px 14px', display: 'flex', gap: 5, flexWrap: 'wrap' } },
          (r.have || []).slice(0, 4).map(i => h('span', { key: i, style: { fontSize: 10, padding: '3px 10px', borderRadius: 20, background: 'rgba(86,180,74,0.15)', color: '#86C04A', fontFamily: T.sans, border: '1px solid rgba(86,180,74,0.2)' } }, '✓ ' + i)),
          (r.need || []).slice(0, 2).map(i => h('span', { key: i, style: { fontSize: 10, padding: '3px 10px', borderRadius: 20, background: 'rgba(220,100,80,0.12)', color: '#DC9080', fontFamily: T.sans, border: '1px solid rgba(220,100,80,0.2)' } }, '+ ' + i))
        )
      ))
    ),
    h(BottomNav, { tab, setTab })
  );
}

// ── RECIPE DETAIL ──────────────────────────────────────────────────────────

function RecipeDetail({ recipe, onCook, onBack, setTab, tab, apiKey }) {
  const [subs, setSubs] = useState('');
  const [subsLoading, setSubsLoading] = useState(false);
  const [savedLocal, setSavedLocal] = useState(false);
  const missing = recipe.need || [];

  useEffect(() => {
    if (missing.length && apiKey) {
      setSubsLoading(true);
      callClaude(apiKey, [{ role: 'user', content: `For "${recipe.name}", suggest elegant substitutions for: ${missing.join(', ')}. 2-3 sentence poetic culinary response.` }], 'You are a Michelin-starred chef. Be elegant and brief.', 400)
        .then(r => setSubs(r))
        .catch(() => {})
        .finally(() => setSubsLoading(false));
    }
  }, []);

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h('div', { style: { height: 260, position: 'relative', flexShrink: 0 } },
      h('img', { src: unsplashUrl(recipe.img || recipe.name), alt: recipe.name, style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } }),
      h('div', { style: { position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(12,11,9,.3) 0%,rgba(12,11,9,.8) 100%)' } }),
      h('button', { onClick: onBack, style: { position: 'absolute', top: 16, left: 16, background: 'rgba(247,242,232,0.15)', border: '1px solid rgba(247,242,232,0.2)', borderRadius: 10, padding: '6px 14px', color: PARCH, fontSize: 11, cursor: 'pointer', fontFamily: T.sans } }, '← Recipes'),
      h('button', { onClick: () => setSavedLocal(p => !p), style: { position: 'absolute', top: 16, right: 16, background: 'rgba(247,242,232,0.15)', border: '1px solid rgba(247,242,232,0.2)', borderRadius: 10, padding: '6px 14px', color: savedLocal ? GOLD : PARCH, fontSize: 16, cursor: 'pointer' } }, savedLocal ? '♥' : '♡'),
      h('div', { style: { position: 'absolute', bottom: 20, left: 20, right: 20 } },
        recipe.isAI && h('div', { style: { display: 'inline-flex', background: 'rgba(201,168,76,0.9)', borderRadius: 20, padding: '3px 10px', fontSize: 9, color: OBS, fontWeight: 600, marginBottom: 8 } }, '✨ AI GENERATED'),
        h('h1', { style: { fontFamily: T.serif, fontSize: 26, color: PARCH, fontWeight: 400, lineHeight: 1.2, marginBottom: 6 } }, recipe.name),
        h('div', { style: { display: 'flex', gap: 14 } },
          h('span', { style: { fontSize: 11, color: 'rgba(247,242,232,0.65)', fontFamily: T.sans } }, '⏱ ' + recipe.time),
          h('span', { style: { fontSize: 11, color: 'rgba(247,242,232,0.65)', fontFamily: T.sans } }, '👤 ' + (recipe.servings || 2) + ' servings'),
          h('span', { style: { fontSize: 11, color: 'rgba(247,242,232,0.65)', fontFamily: T.sans } }, '★ ' + (recipe.difficulty || 'Easy'))
        )
      )
    ),
    h('div', { style: { display: 'flex', background: 'var(--card)', borderBottom: '1px solid var(--border)', flexShrink: 0 } },
      [{ l: 'Match', v: (recipe.match || 100) + '%' }, { l: 'Time', v: recipe.time }, { l: 'Level', v: recipe.difficulty || 'Easy' }].map(({ l, v }, i) =>
        h('div', { key: l, style: { flex: 1, padding: '12px', textAlign: 'center', borderLeft: i > 0 ? '1px solid var(--border)' : 'none' } },
          h('div', { style: { fontSize: 15, fontWeight: 600, color: GOLD, fontFamily: T.sans } }, v),
          h('div', { style: { fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.7px', marginTop: 2, fontFamily: T.sans } }, l)
        )
      )
    ),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '20px 22px 16px' } },
      recipe.nutrition && h(PullQuote, { text: recipe.nutrition }),
      h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 12 } }, 'Ingredients'),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 } },
        (recipe.have || []).map(i => h('span', { key: i, style: { fontSize: 11, padding: '5px 12px', borderRadius: 20, background: 'rgba(86,180,74,0.15)', color: '#86C04A', fontFamily: T.sans, border: '1px solid rgba(86,180,74,0.2)' } }, '✓ ' + i)),
        (recipe.need || []).map(i => h('span', { key: i, style: { fontSize: 11, padding: '5px 12px', borderRadius: 20, background: 'rgba(220,100,80,0.12)', color: '#DC9080', fontFamily: T.sans, border: '1px solid rgba(220,100,80,0.2)' } }, '+ ' + i))
      ),
      missing.length > 0 && h('div', { style: { marginBottom: 20 } },
        h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Smart substitutions'),
        subsLoading
          ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, h(Skeleton, { h: 14 }), h(Skeleton, { w: '80%', h: 14 }))
          : subs
          ? h('div', { style: { padding: '14px 16px', background: 'rgba(201,168,76,0.06)', borderRadius: 14, border: '1px solid var(--border)' } },
              h('p', { style: { fontSize: 12, color: 'var(--text-sec)', fontFamily: T.sans, lineHeight: 1.75 } }, subs)
            )
          : !apiKey && h('p', { style: { fontSize: 11, color: 'var(--text-muted)', fontFamily: T.sans, fontStyle: 'italic' } }, 'Add your API key in Profile to get AI substitution suggestions.')
      ),
      h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 12 } }, 'Steps'),
      (recipe.steps || []).map((s, i) => h('div', { key: i, style: { display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start' } },
        h('div', { style: { width: 26, height: 26, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, color: GOLD, flexShrink: 0, marginTop: 2, fontFamily: T.sans } }, i + 1),
        h('div', {},
          h('div', { style: { fontSize: 14, fontFamily: T.serif, color: PARCH, lineHeight: 1.4, marginBottom: 3 } }, s.title || ''),
          s.text && h('div', { style: { fontSize: 11, color: 'var(--text-muted)', fontFamily: T.sans, lineHeight: 1.6 } }, s.text?.slice(0, 80) + '...')
        )
      ))
    ),
    h('div', { style: { padding: '12px 22px 16px', flexShrink: 0 } },
      h(GoldBtn, { onClick: onCook }, 'Start cooking →')
    ),
    h(BottomNav, { tab, setTab })
  );
}

// ── COOKING SCREEN ─────────────────────────────────────────────────────────

function CookingScreen({ recipe, onBack }) {
  const [step, setStep] = useState(0);
  const [ticks, setTicks] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const steps = recipe.steps || [];
  const s = steps[step] || {};
  const isLast = step === steps.length - 1;

  useEffect(() => {
    if (!timerRunning || ticks <= 0) return;
    const t = setTimeout(() => setTicks(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timerRunning, ticks]);

  const finish = () => {
    setFinished(true);
    setConfetti(Array.from({ length: 30 }, (_, i) => ({ id: i, x: Math.random() * 100, delay: Math.random(), color: [GOLD, '#F0D080', '#C9A84C', '#E8C860', '#FFF0A0'][Math.floor(Math.random() * 5)] })));
  };

  if (finished) return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: 40, position: 'relative', overflow: 'hidden' } },
    confetti.map(c => h('div', { key: c.id, className: 'confetti-piece', style: { left: c.x + '%', background: c.color, animationDelay: c.delay + 's', top: 0 } })),
    h('div', { style: { fontSize: 64, marginBottom: 8 } }, '🎉'),
    h('h1', { style: { fontFamily: T.serif, fontSize: 36, color: PARCH, fontWeight: 400, textAlign: 'center', lineHeight: 1.3 } }, 'Bon', h('br'), h('em', { style: { color: GOLD } }, 'appétit!')),
    h('p', { style: { fontSize: 14, color: 'var(--text-sec)', fontFamily: T.sans, textAlign: 'center', lineHeight: 1.7 } }, 'You\'ve completed ' + recipe.name + '. Another small act of artistry, beautifully executed.'),
    h(GoldBtn, { onClick: onBack, style: { marginTop: 8 } }, 'Back to recipes')
  );

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h('div', { style: { height: 200, position: 'relative', flexShrink: 0 } },
      h('img', { src: unsplashUrl(recipe.img || recipe.name), alt: recipe.name, style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } }),
      h('div', { style: { position: 'absolute', inset: 0, background: 'rgba(12,11,9,.6)' } }),
      h('div', { style: { position: 'absolute', top: 14, left: 14, right: 14, display: 'flex', alignItems: 'center', gap: 10 } },
        h('button', { onClick: onBack, style: { background: 'rgba(247,242,232,0.15)', border: '1px solid rgba(247,242,232,0.2)', borderRadius: 10, padding: '6px 14px', color: PARCH, fontSize: 11, cursor: 'pointer', fontFamily: T.sans } }, '← Exit'),
        h('span', { style: { fontSize: 12, color: 'rgba(247,242,232,0.7)', fontFamily: T.sans, flex: 1 } }, recipe.name)
      ),
      h('div', { style: { position: 'absolute', bottom: 16, left: 20, right: 20 } },
        h('div', { style: { fontSize: 11, color: 'rgba(247,242,232,0.5)', fontFamily: T.sans, marginBottom: 6 } }, `Step ${step + 1} of ${steps.length} — ${s.title || ''}`),
        h('div', { style: { height: 2, background: 'rgba(247,242,232,0.15)', borderRadius: 2, overflow: 'hidden' } },
          h('div', { style: { height: '100%', width: `${((step + 1) / steps.length) * 100}%`, background: GOLD, transition: 'width .4s ease', borderRadius: 2 } })
        )
      )
    ),
    h('div', { className: 'step-in', key: step, style: { flex: 1, overflowY: 'auto', padding: '24px 24px 16px' } },
      h('div', { style: { fontSize: 10, color: GOLD, textTransform: 'uppercase', letterSpacing: '2px', fontFamily: T.sans, fontWeight: 600, marginBottom: 12 } }, `Step ${step + 1}`),
      h('h2', { style: { fontFamily: T.serif, fontSize: 24, color: PARCH, fontWeight: 400, lineHeight: 1.4, marginBottom: 16 } }, s.title || ''),
      h('p', { style: { fontFamily: T.serif, fontSize: 18, color: 'rgba(247,242,232,0.8)', lineHeight: 1.8, fontWeight: 400 } }, s.text || ''),
      h('div', { style: { marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' } },
        [5, 10, 15, 20].map(m => h('button', { key: m, onClick: () => { setTicks(m * 60); setTimerRunning(true); }, style: { padding: '6px 14px', borderRadius: 20, border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--text-sec)', fontSize: 11, fontFamily: T.sans, cursor: 'pointer' } }, `⏱ ${m}m`)),
        timerRunning && h('button', { onClick: () => { setTimerRunning(false); setTicks(0); }, style: { padding: '6px 14px', borderRadius: 20, border: `1px solid ${GOLD}`, background: 'rgba(201,168,76,0.1)', color: GOLD, fontSize: 11, fontFamily: T.sans, cursor: 'pointer' } }, ticks > 0 ? `${Math.floor(ticks / 60)}:${String(ticks % 60).padStart(2, '0')} ✕` : 'Done!')
      )
    ),
    h('div', { style: { display: 'flex', gap: 10, padding: '12px 22px 20px', flexShrink: 0 } },
      h('button', { onClick: () => setStep(p => Math.max(0, p - 1)), disabled: step === 0, style: { flex: 1, padding: '14px', borderRadius: 14, border: '1px solid var(--border)', background: 'var(--card)', color: step === 0 ? 'var(--text-muted)' : PARCH, fontSize: 13, fontFamily: T.sans, cursor: step === 0 ? 'default' : 'pointer', opacity: step === 0 ? 0.4 : 1 } }, '← Prev'),
      h('button', { onClick: () => isLast ? finish() : setStep(p => p + 1), style: { flex: 2, padding: '14px', borderRadius: 14, border: 'none', background: isLast ? GOLD : 'rgba(201,168,76,0.15)', color: isLast ? OBS : GOLD, fontSize: 13, fontFamily: T.sans, fontWeight: isLast ? 700 : 500, cursor: 'pointer' } }, isLast ? '✓ Finish!' : 'Next step →')
    )
  );
}

// ── SAVED SCREEN ───────────────────────────────────────────────────────────

function SavedScreen({ tab, setTab, isMember, onUpgrade }) {
  const [saved, setSaved] = useLocalStorage('mise_saved', []);
  const recent = RECIPES.slice(0, 2);

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h('div', { style: { padding: '20px 22px 12px', flexShrink: 0 } },
      h('h1', { style: { fontFamily: T.serif, fontSize: 28, color: PARCH, fontWeight: 400, lineHeight: 1.2, marginBottom: 4 } }, 'Saved'),
      h('div', { style: { fontSize: 12, color: 'var(--text-muted)', fontFamily: T.sans } }, 'Your personal recipe collection')
    ),
    h('div', { className: 'gold-line' }),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '16px 22px 20px', display: 'flex', flexDirection: 'column', gap: 20 } },

      // Membership banner if not a member
      !isMember && h('div', { onClick: onUpgrade, style: { cursor: 'pointer', borderRadius: 18, overflow: 'hidden', background: 'linear-gradient(135deg, rgba(201,168,76,0.18) 0%, rgba(201,168,76,0.06) 100%)', border: '1px solid rgba(201,168,76,0.35)', padding: '18px 20px', position: 'relative' } },
        h('div', { style: { position: 'absolute', top: 0, right: 0, width: 120, height: 120, background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)', borderRadius: '50%', transform: 'translate(30px,-30px)' } }),
        h('div', { style: { fontSize: 10, color: GOLD, fontFamily: T.sans, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6 } }, 'Mise Member'),
        h('p', { style: { fontFamily: T.serif, fontSize: 17, color: PARCH, fontWeight: 400, lineHeight: 1.5, marginBottom: 12 } }, 'Unlock AI features, saved collections and meal planning.'),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 6 } },
          h('span', { style: { fontSize: 13, fontWeight: 700, color: GOLD, fontFamily: T.sans } }, '$4.99 / month'),
          h('span', { style: { fontSize: 11, color: 'var(--text-sec)', fontFamily: T.sans } }, '— cancel any time')
        ),
        h('div', { style: { marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6, background: GOLD, borderRadius: 10, padding: '8px 16px' } },
          h('span', { style: { fontSize: 12, fontWeight: 700, color: OBS, fontFamily: T.sans } }, 'Become a member →')
        )
      ),

      // Saved recipes list
      saved.length > 0
        ? h('div', {},
            h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 12 } }, 'Your collection'),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
              saved.map(r => h('div', { key: r.id, style: { display: 'flex', gap: 12, padding: '12px 14px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)', alignItems: 'center' } },
                h('img', { src: unsplashUrl(r.img || r.name), alt: r.name, style: { width: 52, height: 52, borderRadius: 10, objectFit: 'cover', flexShrink: 0 } }),
                h('div', { style: { flex: 1, minWidth: 0 } },
                  h('div', { style: { fontFamily: T.serif, fontSize: 14, color: PARCH, fontWeight: 400, lineHeight: 1.3, marginBottom: 3 } }, r.name),
                  h('div', { style: { fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans } }, r.time + ' · ' + (r.difficulty || 'Easy'))
                ),
                h('button', { onClick: () => setSaved(p => p.filter(x => x.id !== r.id)), style: { color: GOLD, background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', lineHeight: 1 } }, '♥')
              ))
            )
          )
        : h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '12px 0 4px', textAlign: 'center' } },
            h('div', { style: { fontSize: 36, opacity: 0.2 } }, '♡'),
            h('p', { style: { fontFamily: T.serif, fontSize: 16, fontStyle: 'italic', color: 'var(--text-sec)', lineHeight: 1.7 } }, 'Your collection is', h('br'), 'an empty canvas.'),
            h('p', { style: { fontSize: 11, color: 'var(--text-muted)', fontFamily: T.sans } }, 'Tap ♡ on any recipe to save it here.')
          ),

      // Recently viewed
      h('div', {},
        h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 12 } }, 'Try these next'),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
          recent.map(r => h('div', { key: r.id, style: { borderRadius: 16, overflow: 'hidden', background: 'var(--card)', border: '1px solid var(--border)', position: 'relative' } },
            h('div', { style: { height: 100, position: 'relative' } },
              h('img', { src: unsplashUrl(r.img || r.name), alt: r.name, style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } }),
              h('div', { style: { position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(12,11,9,0.85) 0%, transparent 60%)' } }),
              h('div', { style: { position: 'absolute', inset: 0, padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4 } },
                h('div', { style: { fontFamily: T.serif, fontSize: 15, color: PARCH, fontWeight: 400, lineHeight: 1.3 } }, r.name),
                h('div', { style: { fontSize: 10, color: 'rgba(247,242,232,0.5)', fontFamily: T.sans } }, r.time + ' · ' + (r.difficulty || 'Easy')),
                h('div', { style: { fontSize: 10, color: GOLD, fontFamily: T.sans, fontWeight: 600 } }, r.match + '% match')
              )
            )
          ))
        )
      )
    ),
    h(BottomNav, { tab, setTab })
  );
}

// ── PROFILE SCREEN ─────────────────────────────────────────────────────────

function ProfileScreen({ tab, setTab, profile, onUpdate, onReset, isMember, onUpgrade }) {
  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
    h('div', { style: { padding: '20px 22px 12px', flexShrink: 0 } },
      h('h1', { style: { fontFamily: T.serif, fontSize: 28, color: PARCH, fontWeight: 400, lineHeight: 1.2 } },
        h('em', { style: { color: GOLD } }, (profile?.name || 'Your') + "'s"), ' profile'
      )
    ),
    h('div', { className: 'gold-line' }),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '16px 22px 20px', display: 'flex', flexDirection: 'column', gap: 20 } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 16, padding: '16px', background: 'var(--card)', borderRadius: 18, border: '1px solid var(--border)' } },
        h('div', { style: { width: 56, height: 56, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', border: `1px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontFamily: T.serif, color: GOLD } }, profile?.name ? profile.name[0].toUpperCase() : 'M'),
        h('div', {},
          h('div', { style: { fontFamily: T.serif, fontSize: 20, color: PARCH, fontWeight: 400 } }, profile?.name || 'Chef'),
          h('div', { style: { fontSize: 11, color: GOLD, fontFamily: T.sans, marginTop: 2 } }, profile?.diets?.length ? profile.diets.join(', ') : 'No restrictions')
        )
      ),

      // Membership card
      h('div', {},
        h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Membership'),
        isMember
          ? h('div', { style: { background: 'linear-gradient(135deg, rgba(201,168,76,0.2) 0%, rgba(201,168,76,0.06) 100%)', borderRadius: 16, border: '1px solid rgba(201,168,76,0.4)', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 } },
              h('div', { style: { width: 40, height: 40, borderRadius: '50%', background: 'rgba(201,168,76,0.2)', border: `1px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 } }, '✦'),
              h('div', {},
                h('div', { style: { fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: GOLD, marginBottom: 2 } }, 'Mise Member'),
                h('div', { style: { fontSize: 11, color: 'var(--text-sec)', fontFamily: T.sans } }, 'All AI features active · $4.99/mo')
              )
            )
          : h('div', { onClick: onUpgrade, style: { cursor: 'pointer', background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 } },
              h('div', { style: { flex: 1 } },
                h('div', { style: { fontFamily: T.sans, fontSize: 13, fontWeight: 600, color: PARCH, marginBottom: 2 } }, 'No active membership'),
                h('div', { style: { fontSize: 11, color: 'var(--text-muted)', fontFamily: T.sans } }, 'Join for $4.99/mo to unlock AI features')
              ),
              h('div', { style: { background: GOLD, borderRadius: 10, padding: '7px 14px', fontSize: 11, fontWeight: 700, color: OBS, fontFamily: T.sans, flexShrink: 0 } }, 'Join →')
            )
      ),
      h('div', {},
        h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Language'),
        h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
          LANGS.map(l => h('button', { key: l.code, onClick: () => onUpdate({ lang: l.code }), style: { padding: '10px 14px', borderRadius: 12, border: `1px solid ${profile?.lang === l.code ? GOLD : 'var(--border)'}`, background: profile?.lang === l.code ? 'rgba(201,168,76,0.12)' : 'var(--card)', cursor: 'pointer', transition: 'all .2s', display: 'flex', alignItems: 'center', gap: 6 } },
            h('span', { style: { fontSize: 18 } }, l.flag),
            h('span', { style: { fontSize: 11, color: profile?.lang === l.code ? GOLD : PARCH, fontFamily: T.sans } }, l.code.toUpperCase())
          ))
        )
      ),
      h('div', {},
        h('div', { style: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: T.sans, fontWeight: 600, marginBottom: 10 } }, 'Smart features'),
        h('div', { style: { background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)', overflow: 'hidden' } },
          SMART_OPTS.map((opt, i) => {
            const active = (profile?.smartOptions || []).includes(opt.id);
            return h('div', { key: opt.id, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '13px 16px', borderTop: i > 0 ? '1px solid var(--border)' : 'none' } },
              h('span', { style: { fontSize: 18, width: 24, textAlign: 'center' } }, opt.icon),
              h('div', { style: { flex: 1 } },
                h('div', { style: { fontSize: 12, fontWeight: 500, color: PARCH, fontFamily: T.sans } }, opt.name),
                h('div', { style: { fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans, marginTop: 2 } }, opt.desc)
              ),
              h(Toggle, { on: active, onChange: () => onUpdate({ smartOptions: tog(profile?.smartOptions || [], opt.id) }) })
            );
          })
        )
      ),
      h('button', { onClick: () => { if (window.confirm('Reset your profile? This will restart onboarding.')) onReset(); }, style: { background: 'transparent', border: '1px solid rgba(220,100,80,0.3)', borderRadius: 14, padding: '12px', fontSize: 12, color: 'rgba(220,100,80,0.6)', cursor: 'pointer', fontFamily: T.sans, width: '100%' } }, 'Reset profile')
    ),
    h(BottomNav, { tab, setTab })
  );
}

// ── MEMBERSHIP SCREEN ──────────────────────────────────────────────────────

function MembershipScreen({ onBack, onJoin, isMember }) {
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    setLoading(true);
    // Simulate Stripe checkout / payment flow
    setTimeout(() => {
      setLoading(false);
      setJoined(true);
      setTimeout(() => onJoin(), 1800);
    }, 2000);
  };

  const perks = [
    { icon: '✨', title: 'AI recipe generation', desc: 'Create recipes from exactly what you have' },
    { icon: '🔄', title: 'Smart substitutions', desc: 'Never be stuck on a missing ingredient' },
    { icon: '📅', title: 'Weekly meal planner', desc: 'Your full week planned automatically' },
    { icon: '🌿', title: 'Nutritional insights', desc: 'Poetic, meaningful notes on every dish' },
    { icon: '♡', title: 'Unlimited saves', desc: 'Build your personal recipe library' },
    { icon: '🌐', title: 'All 5 languages', desc: 'Full AI responses in your language' },
  ];

  if (joined) return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: 40, background: '#FAF7F1' } },
    h('div', { style: { fontSize: 56 } }, '✦'),
    h('h1', { style: { fontFamily: T.serif, fontSize: 34, color: PARCH, fontWeight: 400, textAlign: 'center', lineHeight: 1.3 } }, 'Welcome to', h('br'), h('em', { style: { color: GOLD } }, 'Mise')),
    h('p', { style: { fontSize: 13, color: 'var(--text-sec)', fontFamily: T.sans, textAlign: 'center', lineHeight: 1.7 } }, 'Every feature is now yours. Your kitchen just got a great deal smarter.')
  );

  return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#FAF7F1' } },
    // Header with back
    h('div', { style: { padding: '20px 22px 0', flexShrink: 0 } },
      h('button', { onClick: onBack, style: { background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: 12, fontFamily: T.sans, cursor: 'pointer', padding: '4px 0', marginBottom: 20 } }, '← Back'),
      h('div', { style: { fontSize: 10, color: GOLD, fontFamily: T.sans, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 8 } }, 'Mise Member'),
      h('h1', { style: { fontFamily: T.serif, fontSize: 34, color: PARCH, fontWeight: 400, lineHeight: 1.2, marginBottom: 10 } }, 'Your kitchen,', h('br'), h('em', { style: { color: GOLD } }, 'fully alive')),
      h('p', { style: { fontSize: 13, color: 'var(--text-sec)', fontFamily: T.sans, lineHeight: 1.7, marginBottom: 20 } }, 'One membership. Everything works. No API keys, no setup, no tiers.')
    ),
    h('div', { className: 'gold-line' }),
    h('div', { style: { flex: 1, overflowY: 'auto', padding: '20px 22px 0' } },

      // Price block
      h('div', { style: { borderRadius: 20, background: 'linear-gradient(135deg, rgba(201,168,76,0.18) 0%, rgba(201,168,76,0.05) 100%)', border: '1px solid rgba(201,168,76,0.35)', padding: '22px 24px', marginBottom: 20, position: 'relative', overflow: 'hidden' } },
        h('div', { style: { position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)' } }),
        h('div', { style: { display: 'flex', alignItems: 'flex-end', gap: 6, marginBottom: 6 } },
          h('span', { style: { fontFamily: T.serif, fontSize: 44, color: PARCH, lineHeight: 1, fontWeight: 400 } }, '$4'),
          h('span', { style: { fontFamily: T.serif, fontSize: 24, color: PARCH, lineHeight: 1.6, fontWeight: 400 } }, '.99'),
          h('span', { style: { fontSize: 13, color: 'var(--text-sec)', fontFamily: T.sans, marginBottom: 6 } }, '/ month')
        ),
        h('div', { style: { fontSize: 11, color: 'var(--text-sec)', fontFamily: T.sans, lineHeight: 1.6 } }, 'Less than a coffee. Cancel any time from your profile.')
      ),

      // Perks list
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 } },
        perks.map(p => h('div', { key: p.title, style: { display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)' } },
          h('span', { style: { fontSize: 20, width: 28, textAlign: 'center', flexShrink: 0 } }, p.icon),
          h('div', {},
            h('div', { style: { fontSize: 12, fontWeight: 500, color: PARCH, fontFamily: T.sans } }, p.title),
            h('div', { style: { fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans, marginTop: 2 } }, p.desc)
          ),
          h('div', { style: { marginLeft: 'auto', color: GOLD, fontSize: 13, flexShrink: 0 } }, '✓')
        ))
      ),

      // Social proof note
      h('div', { style: { padding: '14px 18px', background: 'rgba(201,168,76,0.06)', borderRadius: 14, border: '1px solid var(--border)', marginBottom: 24 } },
        h('p', { style: { fontFamily: T.serif, fontSize: 13, fontStyle: 'italic', color: 'var(--text-sec)', lineHeight: 1.75 } }, '"Mise turned the random stuff in my fridge into actual meals I wanted to cook. Worth every cent."')
      )
    ),

    // CTA sticky bottom
    h('div', { style: { padding: '16px 22px 28px', flexShrink: 0, borderTop: '1px solid var(--border)', background: '#FAF7F1' } },
      isMember
        ? h('div', { style: { textAlign: 'center', padding: '14px', borderRadius: 16, background: 'rgba(86,180,74,0.1)', border: '1px solid rgba(86,180,74,0.25)' } },
            h('span', { style: { fontSize: 13, color: '#86C04A', fontFamily: T.sans, fontWeight: 600 } }, '✓ You are already a Mise Member')
          )
        : h(GoldBtn, { onClick: handleJoin, disabled: loading }, loading ? 'Setting up your membership...' : 'Join for $4.99 / month →')
      ,
      h('div', { style: { textAlign: 'center', marginTop: 10, fontSize: 10, color: 'var(--text-muted)', fontFamily: T.sans } }, 'Secure payment · Cancel any time · No hidden fees')
    )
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

  // Members get the proxy token — this matches MISE_MEMBER_SECRET in your .env
  // In production, fetch this from your backend after Stripe confirms payment.
  const apiKey = isMember ? (process.env.REACT_APP_MISE_TOKEN || 'mise-member-token') : '';

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    const timer = setTimeout(() => setLoading(false), 1800);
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
