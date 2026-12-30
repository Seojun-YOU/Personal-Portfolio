// Copies every project that runs in the browser from its own folder into this site: node tools/sync.mjs
// The originals stay where they are. Change a project there, then run this again.
import { readFileSync as read, writeFileSync as write, copyFileSync, cpSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..'), ALL = join(SITE, '..');
const put = (to, data) => { mkdirSync(dirname(join(SITE, to)), { recursive: true }); write(join(SITE, to), data); console.log(to); };
const copy = (from, to) => { if (!existsSync(join(ALL, from))) throw new Error('missing: ' + from); mkdirSync(dirname(join(SITE, to)), { recursive: true }); copyFileSync(join(ALL, from), join(SITE, to)); console.log(to); };

// A game made of several files, built in its own folder first. The names of its files change with their contents, so the last copy goes before the new one comes.
const folder = (from, to) => { if (!existsSync(join(ALL, from, 'index.html'))) throw new Error('not built yet: ' + from); rmSync(join(SITE, to), { recursive: true, force: true }); cpSync(join(ALL, from), join(SITE, to), { recursive: true, filter: f => !f.endsWith('.DS_Store') }); console.log(to); };

folder('lemon_game/dist', 'games/cala-citra');   // npm run build in lemon_game
copy('Horror Game/index.html', 'games/twelve-past-one/index.html');
copy('Open World Game/index.html', 'games/doorward/index.html');
copy('irwol/index.html', 'games/irwol/index.html');   // node build.mjs in irwol
for (const f of ['index.html', 'tokyo-night.mp4', 'tokyo-night-still.jpg']) copy(`photoreal-shot/shots/tokyo-night/page/${f}`, `games/tokyo-night/${f}`);
copy('photoreal-shot/shots/tokyo-night/page/tokyo-night.jpg', 'images/tokyo-night.jpg');
copy('planner-2027/My 2027 planner.html', 'games/planner-2027/index.html');
for (const g of ['art', 'blade-bastion', 'pet', 'number-hack', 'infinite-castle']) put(`games/${g}/index.html`, read(join(ALL, `my_app/games/${g}/index.html`), 'utf8').replace(/images\/(games|projects)\//g, 'images/'));   // this site keeps its pictures in one folder
for (const i of ['favicon.png', 'games/blade-bastion-icon.jpg', 'games/pet-icon.jpg', 'projects/infinite-castle.jpg']) copy(`my_app/images/${i}`, `images/${i.split('/').pop()}`);

// The life planner keeps its records in a Claude account. Here it has none, so it gets the same small browser storage the 2027 planner uses.
const part = f => read(join(ALL, 'life-planner', f), 'utf8'), other = read(join(ALL, 'planner-2027/store.js'), 'utf8');
const localDb = other.slice(other.indexOf('function localDb()'), other.indexOf('function createStore')).replace("'planner-2027'", "'life-planner'");
if (!localDb.includes("'life-planner'")) throw new Error('planner-2027/store.js has changed: look at localDb');
const shim = `${localDb}globalThis.claude = { use: async n => { if (n === 'db') return localDb(); if (n === 'user') return { id: async () => 'me' }; throw { code: 'unavailable' }; } };\n`;
let page = part('index.html').replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${part('styles.css')}</style>`);
page = page.replace('<script src="logic.js"></script>', () => `<script>\n${shim}${part('logic.js')}</script>`);
for (const f of ['store.js', 'app.js']) page = page.replace(`<script src="${f}"></script>`, () => `<script>\n${part(f)}</script>`);
if (/<script src=|href="styles/.test(page)) throw new Error('life-planner/index.html has a file this script does not know');
put('games/life-planner/index.html', page);
