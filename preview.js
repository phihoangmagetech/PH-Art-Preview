(() => {
// Pixel Hoppers - Art Preview. A stand-alone page (not part of the game) for checking the art team's JSON mesh exports:
// each model on its own (size, colours, problems), the models placed in a world like the game's, and a small run to
// play with them. Files go in assets/<Set>/ and are recognised by their names (README.md). The models are drawn the way
// the game draws them (src/Script/Scene/MeshModel.ts): one colour per triangle (its first corner's), flat-shaded,
// vertex-coloured Lambert, the same ambient + sun light and the game's camera angle. The world and the run are a
// simplified copy of the game's, for looking at the art - not the game's rules.
/* global THREE */   // (lib/three.min.js, r128 as the game: a plain script, so the page also opens straight from the file)
if (window.PH_ZIPPED) return;   // (opened from inside a .zip: index.html shows how to unzip it)

// ---------------------------------------------------------------- settings (from the game where they matter)
const COLS = 9;                      // the board's columns (game: worldGrid.columns), tile centres 0..8
const HOP_SECONDS = 0.12;            // game: worldGrid.hopDurationSeconds
const OUTSIDE_SHADE = 0.58;          // ground outside the board (game: outsidePlayableAreaShade)
const VIEW_HALF_HEIGHT = 4.8;        // game: cameraTuning.orthographicHalfHeight
const CAMERA_OFFSET = [-5.45, 16.78, 18.12];   // game: cameraTuning.worldOffset
const CAMERA_CENTER_X = 4.78;        // game: cameraTuning.centerX
const CLEAR_COLOR = 0x6fbf52;        // game: sceneRenderTuning.clearColor
const SUN_POS = [-8, 20, 14];
// the game's heights (tiles): ground tops (LaneRenderer / laneRenderTuning) and where the hopper stands on each lane
// (movementSurfaceTuning). Models are placed at y = 0 as in the game: things on grass are exported standing at y = 0.3.
const GRASS_TOP = 0.3, WATER_TOP = -0.15, WAVE_Y = -0.14;
const STAND = { grass: 0.3, road: 0, rail: 0.05, pad: 0.06, log: 0.2 };
const PROP_ROLES = ['tree', 'seesaw', 'streetLamp', 'props', 'hopperProps'];
// the crossing sign's two warning lights on its front: x (either side), y, z, size - the Everyday set's (in the game
// they are set in code, src/Models/<Set>/index.ts crossingLights)
const CROSSING_LIGHTS = { x: 0.24, y: 2.05, z: 0.235, size: 0.22 };
const X_MIN = -14, X_MAX = 24;       // ground drawn from / to (tiles)
const WRAP_MIN = -10, WRAP_MAX = 19; // moving things wrap round between these
// Colors.json's light (optional, as a game map sets it): the sky colour, the ambient and sun light colours and their
// strengths. Without them: the Day map's.
const DEFAULT_LIGHT = { sky: '#6fbf52', ambient: '#ffffff', ambientIntensity: 0.5, sun: '#ffffff', sunIntensity: 0.68 };
const LIGHT_LEVELS = ['ambientIntensity', 'sunIntensity'];
const KINDS = ['Colors', 'Car', 'Truck', 'Train', 'River', 'Prop', 'Signal', 'Ground', 'Char'];
const DEFAULT_COLORS = { g1: '#86d65a', g2: '#78c84f', g3: '#5fae3e', dirt: '#8a6a4a', road: '#4b505d', line: '#ecead8',
  water: '#3a9ee8', wave: '#7fcaf6', ballast: '#9a9082', sleeper: '#7b4a2c', rail: '#4b5060' };
// colours of pieces in a Blender export (Ground-Grass...) that Colors.json does not have: the autumn leaves (the game's
// Autumn tuft colours). A Colors.json key of the same name (leafYel...) replaces them.
// the share of grass tiles drawn with the decorations of Ground-Grass (leaves, tufts); the others: only its ground
const GRASS_DECOR_CHANCE = 0.18;
const EXTRA_COLORS = { leafyel: '#e3b23c', leafred: '#c4462f', leaforg: '#d9772b', leaf: '#d9772b' };
// what each role is, for the list and for the boxes drawn when a file is missing
const ROLES = {
  colors: { title: 'Màu nền (Colors)', box: null },
  cars: { title: 'Xe con (Car-*)', box: [1.15, 0.5, 0.62, '#e5574b'], many: true },
  police: { title: 'Xe cảnh sát (Car-Police)', box: [1.15, 0.5, 0.62, '#3b5bdb'], optional: true },
  trucks: { title: 'Xe tải (Truck-*)', box: [2, 0.85, 0.72, '#f59f00'], many: true },
  trainEngine: { title: 'Đầu tàu (Train-Engine)', box: [3, 1.2, 0.9, '#c92a2a'] },
  trainCoach: { title: 'Toa tàu (Train-Coach)', box: [3, 1.1, 0.9, '#868e96'] },
  log2: { title: 'Khúc gỗ 2 ô (River-Log2)', box: [2, 0.3, 0.7, '#8a5a3b'] },
  log3: { title: 'Khúc gỗ 3 ô (River-Log3)', box: [3, 0.3, 0.7, '#8a5a3b'] },
  log4: { title: 'Khúc gỗ 4 ô (River-Log4)', box: [4, 0.3, 0.7, '#8a5a3b'] },
  pad: { title: 'Lá sen (River-Pad)', box: [0.8, 0.06, 0.8, '#2f9e44'] },
  tree: { title: 'Cây (Prop-*Tree, Prop-Pine)', box: [0.8, 1.4, 0.8, '#2b8a3e'], many: true },
  seesaw: { title: 'Bập bênh (Prop-Seesaw)', box: [0.9, 0.5, 0.4, '#e8590c'], optional: true },
  streetLamp: { title: 'Đèn đường (Prop-StreetLamp)', box: [0.15, 2, 0.15, '#495057'], optional: true },
  hopperProps: { title: 'Đồ riêng của nhân vật (Prop-*--<Nhân vật>)', box: null, many: true },
  props: { title: 'Đồ trang trí khác (Prop-*)', box: null, many: true },
  crossing: { title: 'Biển chắn tàu (Signal-*)', box: [0.2, 2.2, 0.2, '#f1f3f5'] },
  wave: { title: 'Sóng nước (Ground-Water-Wave)', box: [0.5, 0.05, 0.15, '#7fcaf6'] },
  grass: { title: 'Ô cỏ (Ground-Grass)', box: null, optional: true },
  grassAlt: { title: 'Ô cỏ xen kẽ (Ground-GrassAlt)', box: null, optional: true },
  hoppers: { title: 'Nhân vật (Char-*)', box: [0.6, 0.65, 0.6, '#40c057'], many: true },
  unknown: { title: 'Không rõ đặt ở đâu', box: null, many: true },
};

const $ = (s) => document.querySelector(s);
const ui = {
  status: $('#status'), set: $('#set'), hopper: $('#hopper'), theme: $('#theme'), list: $('#list'), side: $('#side'), info: $('#info'),
  hud: $('#hud'), overlay: $('#overlay'), canvas: $('#view'), reload: $('#reload'), pickbox: $('#pickbox'),
  pick: $('#pick'), pickInput: $('#pickInput'), tabs: [...document.querySelectorAll('[data-tab]')],
};

// ---------------------------------------------------------------- reading the files
/** every file read: { path, set, base, kind, name, role, data, problems: [{ level, text }] } */
let files = [];
/** the files of the map colour folders (makeColorFile) */
let colorFiles = [];
const COLOR_FOLDERS = ['Mau-Map-San-Co'];
let fromServer = true;
let listStamp = '';

/** The role of a file, from its name: PH-<Set>-<Kind>-<Name>.json (README.md). */
function parseName(base) {
  // (...--<Hopper>: a prop of that hopper's world)
  const [main, ownerPart] = base.split('--'), owner = ownerPart ? ownerPart.trim() : null;
  const parts = main.split(/[-_ ]+/).filter(Boolean);
  const i = parts.findIndex((p) => KINDS.some((k) => k.toLowerCase() === p.toLowerCase()));
  if (i < 0) return { kind: null, name: base, role: 'unknown', owner };
  const kind = KINDS.find((k) => k.toLowerCase() === parts[i].toLowerCase());
  const name = parts.slice(i + 1).join('-');
  const low = name.toLowerCase();
  let role = 'unknown';
  if (kind === 'Colors') role = 'colors';
  else if (kind === 'Car') role = low === 'police' ? 'police' : 'cars';
  else if (kind === 'Truck') role = 'trucks';
  else if (kind === 'Train') role = low.includes('engine') ? 'trainEngine' : 'trainCoach';
  else if (kind === 'River') { const m = /^log(\d)/.exec(low); role = m && ['2', '3', '4'].includes(m[1]) ? 'log' + m[1] : low.includes('pad') ? 'pad' : 'unknown'; }
  else if (kind === 'Prop') role = owner ? 'hopperProps' : low.includes('lamp') ? 'streetLamp' : low.includes('seesaw') ? 'seesaw' :
    /tree|pine|fir|conifer/.test(low) ? 'tree' : 'props';   // (lamp first: 'streetlamp' has 'tree' in it)
  else if (kind === 'Signal') role = 'crossing';
  else if (kind === 'Ground') role = low.includes('wave') ? 'wave' : /^grass-?alt/.test(low) ? 'grassAlt' : low.startsWith('grass') ? 'grass' : 'unknown';
  else if (kind === 'Char') role = 'hoppers';
  return { kind, name, role, owner };
}

/** Problems with a file's contents (errors: it cannot be drawn; warnings: it can, but check it). */
function check(file) {
  const out = [], d = file.data, bad = (t) => out.push({ level: 'bad', text: t }), warn = (t) => out.push({ level: 'warn', text: t });
  if (file.role === 'unknown') warn('Tên file không theo mẫu PH-<Bộ>-<Loại>-<Tên>.json nên không biết đặt vào đâu trong world (README.md).');
  if (d == null || typeof d !== 'object') { bad('Không đọc được nội dung file.'); return out; }
  if (file.role === 'colors') {
    for (const [k, v] of Object.entries(d)) {
      if (LIGHT_LEVELS.includes(k)) { if (typeof v !== 'number' || !(v >= 0 && v <= 3)) bad(`"${k}" phải là một số từ 0 đến 3 (độ sáng): ${v}`); }
      else if (typeof v !== 'string' || !/^#[0-9a-f]{6}$/i.test(v)) bad(`Màu "${k}" không phải dạng #rrggbb: ${v}`);
    }
    for (const k of Object.keys(DEFAULT_COLORS)) if (!(k in d)) warn(`Thiếu màu "${k}" (dùng màu mặc định ${DEFAULT_COLORS[k]}).`);
    return out;
  }
  if (file.blender) {
    const objs = d.objects.filter((o) => o && o.mesh);
    if (!objs.length) { bad('File Blender không có object MESH nào.'); return out; }
    for (const o of objs) {
      const V = o.mesh.vertices, F = o.mesh.faces;
      if (!Array.isArray(V) || !Array.isArray(F) || V.some((v) => !Array.isArray(v) || v.length !== 3 || v.some((n) => !Number.isFinite(n))) ||
        F.some((f) => !Array.isArray(f) || f.length < 3 || f.some((i) => !Number.isInteger(i) || i < 0 || i >= V.length))) { bad(`Object "${o.name}": vertices / faces sai.`); return out; }
      if (!colorKeyOf(o.name, {})) warn(`Object "${o.name}": tên không có màu (g1, g2, g3, dirt, leafYel, leafRed, leafOrg...) nên tô màu xám.`);
    }
    warn('File xuất kiểu Blender (objects / vertices / faces), không phải mesh JSON của game (palette / positions / colorIndex / indices); tool đọc được, game thì chưa. Màu lấy theo tên object.');
  }
  const m = meshOf(file), P = m.positions, CI = m.colorIndex, I = m.indices, pal = m.palette;
  if (!Array.isArray(pal) || !pal.length) bad('Thiếu "palette" (danh sách màu).');
  if (!Array.isArray(P) || P.length % 3) bad('"positions" phải là danh sách số, 3 số (x, y, z) mỗi đỉnh.');
  if (!Array.isArray(I) || I.length % 3) bad('"indices" phải là danh sách số, 3 số mỗi tam giác.');
  if (!Array.isArray(CI)) bad('Thiếu "colorIndex" (màu của từng đỉnh).');
  if (out.some((p) => p.level === 'bad')) return out;
  const verts = P.length / 3;
  if (CI.length !== verts) bad(`"colorIndex" có ${CI.length} số nhưng có ${verts} đỉnh (phải bằng nhau).`);
  if (I.some((v) => !Number.isInteger(v) || v < 0 || v >= verts)) bad('"indices" có số trỏ ra ngoài danh sách đỉnh.');
  if (CI.some((v) => !Number.isInteger(v) || v < 0 || v >= pal.length)) bad('"colorIndex" có số trỏ ra ngoài palette.');
  if (P.some((v) => !Number.isFinite(v))) bad('"positions" có giá trị không phải số.');
  for (const c of pal) if (typeof c !== 'string' || !/^#[0-9a-f]{6}$/i.test(c)) { bad(`Màu trong palette không phải dạng #rrggbb: ${c}`); break; }
  if (out.some((p) => p.level === 'bad')) return out;
  const b = boundsOf(m), size = [b.max[0] - b.min[0], b.max[1] - b.min[1], b.max[2] - b.min[2]];
  const floor = PROP_ROLES.includes(file.role) ? GRASS_TOP : 0;
  if (Math.abs(b.min[1] - floor) > 0.08 && !['wave', 'pad', 'log2', 'log3', 'log4', 'grass', 'grassAlt'].includes(file.role))
    warn(`Đáy model ở y = ${b.min[1].toFixed(2)}; ` + (floor ? 'đồ trên cỏ thường đứng ở y = 0.3 (mặt cỏ).' : 'thường là 0 (mặt đường).'));
  if (['cars', 'police', 'trucks', 'trainEngine', 'trainCoach', 'log2', 'log3', 'log4'].includes(file.role) && size[2] > size[0])
    warn('Model này dài theo trục z hơn trục x; xe / gỗ nằm dọc theo trục x (đầu xe hướng +x).');
  if (/^log(\d)$/.test(file.role)) {
    const n = Number(file.role[3]);
    if (Math.abs(size[0] - n) > 0.6) warn(`Khúc gỗ ${n} ô nhưng dài ${size[0].toFixed(2)} ô.`);
  }
  if (['grass', 'grassAlt'].includes(file.role) && (Math.abs(size[0] - 1) > 0.05 || Math.abs(size[2] - 1) > 0.05))
    warn(`Ô cỏ thường rộng 1 × 1 ô: file này ${size[0].toFixed(2)} × ${size[2].toFixed(2)}.`);
  if (file.role === 'hoppers' && (size[0] > 1.1 || size[2] > 1.1)) warn('Nhân vật rộng hơn 1 ô (chạm sang ô bên cạnh).');
  if (I.length / 3 > 6000) warn(`Nhiều tam giác (${I.length / 3}): trên kính nên giữ ít.`);
  return out;
}

// where the file list comes from: 'list' (Start.bat's server, made on each request) or 'list.json' (a web host:
// a static file made by build-list.mjs / build-list.ps1 before deploying)
let listUrl = null;
async function fetchList() {
  const urls = listUrl ? [listUrl] : ['list', 'list.json'];
  let last = null;
  for (const u of urls) {
    try {
      const r = await fetch(u, { cache: 'no-store' });
      if (!r.ok) throw new Error(u + ': ' + r.status);
      const list = await r.json();
      if (!Array.isArray(list)) throw new Error(u + ': not a list');
      listUrl = u;
      return list;
    } catch (e) { last = e; }
  }
  throw last;
}
const isStatic = () => listUrl === 'list.json';

async function readFromServer() {
  const list = await fetchList();
  const out = await Promise.all(list.map(async ({ path, top }) => {
    const url = (top ? '' : 'assets/') + path.split('/').map(encodeURIComponent).join('/');
    let data = null, error = null;
    try { data = JSON.parse(await (await fetch(url, { cache: 'no-store' })).text()); } catch (e) { error = e; }
    return top ? makeColorFile(path, data, error) : makeFile(path, data, error);
  }));
  return { list: JSON.stringify(list), files: out.filter((f) => !f.folder), colors: out.filter((f) => f.folder) };
}

async function readFromPicked(fileList) {
  const out = [];
  // (the folder picked: assets, or the whole preview folder with assets/ and the map colour folders in it)
  const colors = [];
  for (const f of fileList) {
    if (!f.name.toLowerCase().endsWith('.json')) continue;
    const rel = (f.webkitRelativePath || f.name).split('/');
    const picked = rel.length > 1 ? rel.shift() : '';   // (the picked folder's own name)
    let data = null, error = null;
    try { data = JSON.parse(await f.text()); } catch (e) { error = e; }
    // (a map colour folder picked on its own: its files are that folder's)
    if (COLOR_FOLDERS.includes(picked) && rel.length === 1) { colors.push(makeColorFile(picked + '/' + rel[0], data, error)); continue; }
    if (COLOR_FOLDERS.includes(rel[0]) && rel.length === 2) { colors.push(makeColorFile(rel.join('/'), data, error)); continue; }
    if (rel[0] === 'assets' && rel.length > 1) rel.shift();
    else if (rel.length > 1 && /^(lib|Mau-)/i.test(rel[0])) continue;
    out.push(makeFile(rel.join('/'), data, error));
  }
  return { files: out, colors };
}

/** A file of the map colour folder (Mau-Map-San-Co: the game's maps). */
function makeColorFile(path, data, error) {
  const [folder, name] = path.split('/'), base = name.replace(/\.json$/i, '');
  const file = { path, folder, base, set: null, data, kind: 'Colors', role: 'colors', owner: null, name: base.replace(/^PH-/i, '').replace(/-Colors$/i, ''), problems: [] };
  file.problems = error ? [{ level: 'bad', text: 'File JSON bị lỗi: ' + error.message }] : check(file);
  if (!error && !/^PH-.+-Colors$/i.test(base)) file.problems.push({ level: 'warn', text: 'Nên đặt tên dạng PH-<Tên>-Colors.json.' });
  return file;
}

function makeFile(path, data, error) {
  const segs = path.split('/'), base = segs[segs.length - 1].replace(/\.json$/i, '');
  const set = segs.length > 1 ? segs[0] : '(gốc assets)';
  const file = { path, set, base, data, ...parseName(base), problems: [], blender: !!(data && Array.isArray(data.objects)) };
  file.problems = error ? [{ level: 'bad', text: 'File JSON bị lỗi: ' + error.message }] : check(file);
  return file;
}

const drawable = (f) => f && !f.problems.some((p) => p.level === 'bad');

/** A set's models by role (the missing ones are null / empty: boxes are drawn in their place). */
function buildSet(name) {
  const mine = files.filter((f) => f.set === name && drawable(f));
  const pick = (role) => mine.find((f) => f.role === role) || null;
  const all = (role) => mine.filter((f) => f.role === role);
  const colorsFile = pick('colors');
  return {
    name, files: files.filter((f) => f.set === name),
    colors: { ...DEFAULT_COLORS, ...(theme() ? theme().colors : colorsFile ? colorsFile.data : {}) },
    cars: all('cars'), police: pick('police'), trucks: all('trucks'), trainEngine: pick('trainEngine'), trainCoach: pick('trainCoach'),
    logs: { 2: pick('log2'), 3: pick('log3'), 4: pick('log4') }, pad: pick('pad'), trees: all('tree'), seesaw: pick('seesaw'),
    streetLamp: pick('streetLamp'), props: all('props'), hopperProps: all('hopperProps'), crossing: pick('crossing'), wave: pick('wave'), hoppers: all('hoppers'),
    grass: pick('grass'), grassAlt: pick('grassAlt'),
  };
}

// ---------------------------------------------------------------- drawing models (as the game's MeshModel.addModel)
const material = new THREE.MeshLambertMaterial({ vertexColors: true });
const geometryOf = new WeakMap();

function boundsOf(data) {
  const P = data.positions, min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const v of data.indices) for (let a = 0; a < 3; a++) { const x = P[v * 3 + a]; if (x < min[a]) min[a] = x; if (x > max[a]) max[a] = x; }
  return { min, max };
}

/** The colour key of a Blender object from its name (PH_Autumn_Ground_Grass_LeafYel_B: leafyel): the last part of
 *  its name that is a colour of the map (Colors.json) or of EXTRA_COLORS. */
function colorKeyOf(name, colors) {
  const parts = String(name).split(/[-_. ]+/).reverse();
  for (const p of parts) { const k = p.toLowerCase(); if (k in DEFAULT_COLORS || k in EXTRA_COLORS || Object.keys(colors).some((c) => c.toLowerCase() === k)) return k; }
  return null;
}

/** A file's mesh in the game's format (palette / positions / colorIndex / indices). A Blender export (objects with
 *  vertices / faces, z up) is turned into one, its colours taken from its objects' names and the map's colours;
 *  opts.alt: its g1 is drawn in g2 (the checkerboard's other tile); opts.shade: darker (outside the board);
 *  opts.bare: only its ground (the pieces in g1, g2 or dirt), without what lies on it. */
function meshOf(file, opts = {}) {
  if (!file.blender) return file.data;
  const colors = opts.colors || set?.colors || DEFAULT_COLORS, alt = !!opts.alt, k = opts.shade ?? 1, bare = !!opts.bare;
  const key = JSON.stringify([colors, alt, k, bare]);
  file.meshes ??= new Map();
  let m = file.meshes.get(key);
  if (m) return m;
  const lower = Object.fromEntries(Object.entries({ ...EXTRA_COLORS, ...colors }).map(([n, v]) => [n.toLowerCase(), v]));
  const palette = [], positions = [], colorIndex = [], indices = [], at = new Map();
  const mat = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3();
  for (const o of file.data.objects) {
    if (!o || !o.mesh || !Array.isArray(o.mesh.vertices)) continue;
    let c = colorKeyOf(o.name, colors);
    if (bare && !['g1', 'g2', 'dirt'].includes(c)) continue;
    if (alt && c === 'g1') c = 'g2';
    let hex = (c && lower[c]) || '#9aa0a6';
    if (k !== 1) hex = shade(hex, k);
    if (!at.has(hex)) { at.set(hex, palette.length); palette.push(hex); }
    const ci = at.get(hex), r = o.rotation_euler || [0, 0, 0];
    q.setFromEuler(new THREE.Euler(r[0], r[1], r[2], 'XYZ'));
    mat.compose(new THREE.Vector3(...(o.location || [0, 0, 0])), q, new THREE.Vector3(...(o.scale || [1, 1, 1])));
    const base = positions.length / 3;
    for (const p of o.mesh.vertices) {
      v.set(p[0], p[1], p[2]).applyMatrix4(mat);
      positions.push(v.x, v.z, -v.y);   // (Blender: z up; the game: y up)
      colorIndex.push(ci);
    }
    for (const f of o.mesh.faces) for (let i = 1; i + 1 < f.length; i++) indices.push(base + f[0], base + f[i], base + f[i + 1]);
  }
  m = { palette, positions, colorIndex, indices };
  file.meshes.set(key, m);
  return m;
}

function meshGeometry(data) {
  let g = geometryOf.get(data);
  if (g) return g;
  const P = data.positions, I = data.indices, CI = data.colorIndex, pal = data.palette.map((h) => new THREE.Color(h));
  const pos = new Float32Array(I.length * 3), col = new Float32Array(I.length * 3);
  for (let k = 0; k < I.length; k++) {
    const v = I[k], c = pal[CI[I[k - (k % 3)]]];   // (a triangle's colour: its first corner's, as in the game)
    pos[k * 3] = P[v * 3]; pos[k * 3 + 1] = P[v * 3 + 1]; pos[k * 3 + 2] = P[v * 3 + 2];
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
  }
  g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();   // (not indexed: one normal a face - flat, as the game's)
  g.computeBoundingBox();
  geometryOf.set(data, g);
  return g;
}

const boxGeometryOf = new Map();
/** A stand-in box for a role whose file is missing: its bottom on y = 0, centred on x and z. */
function boxGeometry(role) {
  let g = boxGeometryOf.get(role);
  if (g) return g;
  const [w, h, d, hex] = ROLES[role].box;
  const b = new Boxes();
  b.add(0, h / 2, 0, w, h, d, hex);
  g = b.geometry();
  g.computeBoundingBox();
  boxGeometryOf.set(role, g);
  return g;
}

/** A model's mesh: its file's, or the role's box. mirror: flipped along x (a vehicle going the other way). */
function model(file, role, mirror = false) {
  const geo = file ? meshGeometry(meshOf(file)) : boxGeometry(role);
  const m = new THREE.Mesh(geo, material);
  if (mirror) m.scale.x = -1;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** Many boxes in one geometry (ground, rails, lines). */
class Boxes {
  constructor() { this.p = []; this.c = []; }
  add(x, y, z, w, h, d, hex) {
    const c = new THREE.Color(hex), X = [x - w / 2, x + w / 2], Y = [y - h / 2, y + h / 2], Z = [z - d / 2, z + d / 2];
    const corner = (i, j, k) => [X[i], Y[j], Z[k]];
    const faces = [
      [corner(1, 0, 1), corner(1, 0, 0), corner(1, 1, 0), corner(1, 1, 1)], [corner(0, 0, 0), corner(0, 0, 1), corner(0, 1, 1), corner(0, 1, 0)],
      [corner(0, 1, 1), corner(1, 1, 1), corner(1, 1, 0), corner(0, 1, 0)], [corner(0, 0, 0), corner(1, 0, 0), corner(1, 0, 1), corner(0, 0, 1)],
      [corner(0, 0, 1), corner(1, 0, 1), corner(1, 1, 1), corner(0, 1, 1)], [corner(1, 0, 0), corner(0, 0, 0), corner(0, 1, 0), corner(1, 1, 0)],
    ];
    for (const q of faces) for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(...q[i]); this.c.push(c.r, c.g, c.b); }
  }
  /** a mesh (the game's format) moved to x, y, z: as its triangles, one colour each (its first corner's) */
  addMesh(m, x, y, z) {
    const P = m.positions, I = m.indices, pal = m.palette.map((h) => new THREE.Color(h));
    for (let k = 0; k < I.length; k++) {
      const v = I[k], c = pal[m.colorIndex[I[k - (k % 3)]]];
      this.p.push(P[v * 3] + x, P[v * 3 + 1] + y, P[v * 3 + 2] + z); this.c.push(c.r, c.g, c.b);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    return g;
  }
  mesh() { const m = new THREE.Mesh(this.geometry(), material); m.receiveShadow = true; return m; }
}

const shade = (hex, k) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const outside = (x) => x < -0.5 || x > COLS - 0.5;

// ---------------------------------------------------------------- renderer, scene, cameras
const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const ambient = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambient);
const sun = new THREE.DirectionalLight(0xffffff, 0.68);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 80 });
sun.shadow.bias = -0.001;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 140);
const persp = new THREE.PerspectiveCamera(35, 1, 0.05, 200);

function resize() {
  const w = ui.canvas.clientWidth, h = ui.canvas.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  persp.aspect = w / h; persp.updateProjectionMatrix();
}

/** The world and the run are drawn in a square in the middle, as the glasses' 600 x 600 screen shows the game. */
function squareView() {
  const w = ui.canvas.clientWidth, h = ui.canvas.clientHeight, side = Math.min(w, h);
  return { x: Math.floor((w - side) / 2), y: Math.floor((h - side) / 2), side };
}
addEventListener('resize', resize);

// ---------------------------------------------------------------- "Xem model": one model on a turntable
const showcase = { group: new THREE.Group(), file: null, role: null, angle: 0.6, spin: true, dist: 5, drag: null };
const grid = new THREE.GridHelper(10, 10, 0x55606d, 0x343c47);
grid.position.y = 0.001;
showcase.group.add(grid);
{ // +x (a vehicle's nose) in red, -z (a hopper's face) in blue
  const arrow = (dir, color) => new THREE.ArrowHelper(new THREE.Vector3(...dir), new THREE.Vector3(0, 0.01, 0), 1.6, color, 0.25, 0.15);
  showcase.group.add(arrow([1, 0, 0], 0xff6b6b), arrow([0, 0, -1], 0x4dabf7));
}
let showcaseModel = null;

function showModel(file, role) {
  showcase.file = file; showcase.role = role;
  if (showcaseModel) showcase.group.remove(showcaseModel);
  showcaseModel = null;
  if ((file && drawable(file) && file.role !== 'colors') || (!file && ROLES[role]?.box)) {
    showcaseModel = model(file, role);
    showcase.group.add(showcaseModel);
    const bb = showcaseModel.geometry.boundingBox;
    showcase.dist = Math.max(3, bb.max.distanceTo(bb.min) * 1.6);
    showcase.lookY = (bb.max.y + bb.min.y) / 2;
  }
  renderInfo(file, role);
  renderList();
}

function renderInfo(file, role) {
  if (!file) {
    const r = ROLES[role];
    ui.info.innerHTML = `<h2>${r.title}</h2><div class="row">Chưa có file này trong bộ map.</div>` +
      (r.optional ? '<div class="row">Món này không bắt buộc: bộ map không có thì world cũng không có (như trong game).</div>' :
        r.box ? '<div class="row">Trong world và lúc chạy thử, chỗ của nó là một <b>khối màu</b> tạm.</div>' : '');
    return;
  }
  const d = meshOf(file), rows = [`<div class="row">File: <b>assets/${esc(file.path)}</b></div>`,
    `<div class="row">Vai trò: <b>${ROLES[file.role]?.title ?? file.role}</b></div>`];
  if (drawable(file) && file.role !== 'colors') {
    const b = boundsOf(d), s = (a) => (b.max[a] - b.min[a]).toFixed(2);
    rows.push(`<div class="row">Đỉnh: <b>${d.positions.length / 3}</b> · Tam giác: <b>${d.indices.length / 3}</b></div>`,
      `<div class="row">Kích thước (ô): <b>${s(0)}</b> (x) × <b>${s(1)}</b> (cao) × <b>${s(2)}</b> (z)</div>`,
      `<div class="row">Từ x ${b.min[0].toFixed(2)}..${b.max[0].toFixed(2)}, y ${b.min[1].toFixed(2)}..${b.max[1].toFixed(2)}, z ${b.min[2].toFixed(2)}..${b.max[2].toFixed(2)}</div>`,
      '<div class="swatches">' + d.palette.map((h) => `<span title="${esc(h)}" style="background:${esc(h)}"></span>`).join('') + '</div>');
  }
  if (file.role === 'colors' && drawable(file))
    rows.push('<div class="swatches">' + Object.entries(d).map(([k, h]) => `<span title="${esc(k)} ${esc(h)}" style="background:${esc(h)}"></span>`).join('') + '</div>');
  const probs = file.problems.length ? file.problems.map((p) => `<li class="${p.level}">${esc(p.text)}</li>`).join('') : '<li class="ok">Không thấy lỗi.</li>';
  ui.info.innerHTML = `<h2>${esc(file.base)}</h2>${rows.join('')}<ul>${probs}</ul>` +
    (tab === 'chars' ? '<div class="row" style="margin-top:8px">← → hoặc bấm hai bên / kéo ngang: đổi nhân vật. Enter hoặc bấm giữa: chọn (dùng cho Trong world và Chạy thử). Như màn chọn nhân vật của game: cùng góc nghiêng, cỡ, khoảng cách và bệ.</div>' :
      '<div class="row" style="margin-top:8px">Lưới: 1 ô = 1 tile. Mũi tên đỏ: +x (đầu xe). Mũi tên xanh: −z (mặt nhân vật). Kéo chuột để xoay, lăn chuột để zoom.</div>');
}

function updateShowcase(dt) {
  if (showcase.spin && !showcase.drag) showcase.angle += dt * 0.5;
  const y = showcase.lookY ?? 0.5, d = showcase.dist;
  persp.position.set(Math.sin(showcase.angle) * d, y + d * 0.55, Math.cos(showcase.angle) * d);
  persp.lookAt(0, y, 0);
  sun.position.set(SUN_POS[0], SUN_POS[1], SUN_POS[2]);
  sun.target.position.set(0, 0, 0);
}

// ---------------------------------------------------------------- the world (lanes), shared by "Trong world" and "Chạy thử"
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

class World {
  constructor(set, seed, hopper, play) {
    this.set = set; this.random = rng(seed);
    // the props of the hopper being played (Prop-*--<its name>): obstacles on the grass in its world. "Trong world"
    // shows every hopper's, to look at them all.
    const who = (hopper?.name || '').toLowerCase();
    this.ownProps = play ? set.hopperProps.filter((f) => who && f.owner.toLowerCase() === who) : set.hopperProps;
    this.group = new THREE.Group();
    this.lanes = new Map();
    this.plan = [];   // lane types by row
    this.built = -8;
    // the first rows: grass, then one of every lane kind, then random
    const opening = ['grass', 'grass', 'grass', 'grass', 'road', 'road', 'grass', 'river', 'river', 'grass', 'rail', 'grass', 'river-pads', 'grass', 'road', 'road', 'road'];
    opening.forEach((t, i) => { this.plan[i] = t; });
  }
  typeOf(row) {
    if (row < 0) return 'grass';
    while (this.plan.length <= row) {
      const r = this.random(), last = this.plan[this.plan.length - 1];
      const type = r < 0.3 ? 'grass' : r < 0.6 ? 'road' : r < 0.85 ? 'river' : 'rail';
      if (type === last && type !== 'road' && type !== 'river') { this.plan.push('grass'); continue; }
      const n = type === 'grass' ? 1 + Math.floor(this.random() * 2) : type === 'road' ? 1 + Math.floor(this.random() * 3) : type === 'river' ? 1 + Math.floor(this.random() * 2) : 1;
      for (let i = 0; i < n; i++) this.plan.push(type === 'river' && this.random() < 0.25 ? 'river-pads' : type);
      if (type !== 'grass') this.plan.push('grass');
    }
    return this.plan[row];
  }
  ensure(row) { while (this.built <= row) this.buildLane(this.built++); }
  drop(belowRow) {
    for (const [row, lane] of this.lanes) if (row < belowRow) { this.group.remove(lane.group); this.lanes.delete(row); }
  }
  lane(row) { return this.lanes.get(row); }

  buildLane(row) {
    const type = this.typeOf(row), C = this.set.colors, R = this.random, z = -row, g = new THREE.Group();
    const lane = { row, type: type.startsWith('river') ? 'river' : type, group: g, movers: [], blocked: new Set(), pads: [], dir: 1, speed: 0, train: null };
    const ground = new Boxes(), tile = (x, top, h, hex) => ground.add(x, top - h / 2, z, 1, h, 1, outside(x) ? shade(hex, OUTSIDE_SHADE) : hex);
    if (lane.type === 'grass') {
      const G = this.set.grass || this.set.grassAlt;
      for (let x = X_MIN; x <= X_MAX; x++) {
        const odd = Math.abs(x + row) % 2 === 0;   // (the g2 tiles of the checkerboard)
        if (!G) { tile(x, GRASS_TOP, 0.6, odd ? C.g2 : C.g1); continue; }
        // the set's grass tile (Ground-Grass); the other tiles: Ground-GrassAlt (else Ground-Grass again), its g1 in g2
        const f = odd ? (this.set.grassAlt || G) : (this.set.grass || G);
        ground.addMesh(meshOf(f, { colors: C, alt: odd, shade: outside(x) ? OUTSIDE_SHADE : 1, bare: R() >= GRASS_DECOR_CHANCE }), x, 0, z);
      }
      const start = row >= -1 && row <= 3;
      for (let x = X_MIN; x <= X_MAX; x++) {
        const inside = !outside(x);
        const chance = row < 0 ? 0.55 : inside ? (start ? 0 : 0.16) : 0.4;
        if (R() >= chance) continue;
        if (inside && this.ownProps.length && R() < 0.3) { g.add(place(model(pickOne(this.ownProps, R), 'hopperProps'), x, 0, z)); lane.blocked.add(x); continue; }
        if (inside && this.set.seesaw && R() < 0.15) { g.add(place(model(this.set.seesaw, 'seesaw'), x, 0, z)); lane.blocked.add(x); continue; }
        g.add(place(model(pickOne(this.set.trees, R), 'tree'), x, 0, z));
        if (inside) lane.blocked.add(x);
      }
      if (row >= 0 && this.set.streetLamp && R() < 0.25) g.add(place(model(this.set.streetLamp, 'streetLamp'), R() < 0.5 ? -1 : COLS, 0, z));
      if (row >= 0 && this.set.props.length && R() < 0.35) {
        const f = this.set.props[Math.floor(R() * this.set.props.length)];
        g.add(place(model(f, 'props'), R() < 0.5 ? -2 - Math.floor(R() * 3) : COLS + 1 + Math.floor(R() * 3), 0, z));
      }
    } else if (lane.type === 'road') {
      for (let x = X_MIN; x <= X_MAX; x++) tile(x, 0, 0.6, C.road);
      if (this.typeOf(row + 1) === 'road')   // the dashed line between two road lanes
        for (let x = X_MIN; x <= X_MAX; x++) ground.add(x, 0.007, z - 0.5, 0.7, 0.014, 0.08, outside(x) ? shade(C.line, OUTSIDE_SHADE) : C.line);
      lane.dir = R() < 0.5 ? 1 : -1; lane.speed = 1.6 + R() * 2.2;
      const count = 2 + Math.floor(R() * 2), span = WRAP_MAX - WRAP_MIN;
      for (let i = 0; i < count; i++) {
        let file, role;
        if (R() < 0.3) { role = 'trucks'; file = pickOne(this.set.trucks, R); }
        else if (this.set.police && R() < 0.1) { role = 'police'; file = this.set.police; }   // (no police car in the set: none, as in the game)
        else { role = 'cars'; file = pickOne(this.set.cars, R); }
        this.addMover(lane, file, role, WRAP_MIN + (i + R() * 0.5) * span / count, 0, z);
      }
    } else if (lane.type === 'river') {
      for (let x = X_MIN; x <= X_MAX; x++) tile(x, WATER_TOP, 0.5, C.water);
      for (let i = 0; i < 7; i++) {
        const w = place(model(this.set.wave, 'wave'), X_MIN + R() * (X_MAX - X_MIN), WAVE_Y, z + (R() - 0.5) * 0.6);
        w.userData.bob = R() * 6; w.castShadow = false; g.add(w); lane.waves = (lane.waves || []).concat(w);
      }
      if (type === 'river-pads') {
        const cols = [...Array(COLS).keys()].sort(() => R() - 0.5).slice(0, 4 + Math.floor(R() * 2));
        for (const x of cols) { const p = place(model(this.set.pad, 'pad'), x, 0, z); g.add(p); lane.pads.push({ x, top: STAND.pad }); }
      } else {
        lane.dir = R() < 0.5 ? 1 : -1; lane.speed = 1 + R() * 1.3;
        const sizes = [2, 3, 4], count = 3, span = WRAP_MAX - WRAP_MIN;
        for (let i = 0; i < count; i++) {
          const n = sizes[Math.floor(R() * 3)];
          this.addMover(lane, this.set.logs[n], 'log' + n, WRAP_MIN + (i + R() * 0.3) * span / count, 0, z);
        }
      }
    } else {   // rail
      for (let x = X_MIN; x <= X_MAX; x++) {
        tile(x, 0, 0.65, C.ballast);
        for (const dx of [-0.25, 0.25]) ground.add(x + dx, 0.06, z, 0.16, 0.03, 0.8, outside(x) ? shade(C.sleeper, OUTSIDE_SHADE) : C.sleeper);
      }
      for (const dz of [-0.22, 0.22]) ground.add((X_MIN + X_MAX) / 2, 0.1, z + dz, X_MAX - X_MIN + 1, 0.08, 0.07, C.rail);
      const sign = place(model(this.set.crossing, 'crossing'), -1, 0, z + 0.48);
      g.add(sign);
      const L = this.set.crossing ? CROSSING_LIGHTS : { x: 0.12, y: 1.9, z: 0.11, size: 0.18 }, lights = [];
      for (const side of [-1, 1]) {   // its two warning lights (they blink while a train comes)
        const l = new THREE.Mesh(new THREE.BoxGeometry(L.size, L.size, 0.04), new THREE.MeshBasicMaterial({ color: 0x331111 }));
        l.position.set(-1 + side * L.x, L.y, z + 0.48 + L.z);
        g.add(l); lights.push(l);
      }
      lane.train = { wait: 2 + R() * 5, lights, cars: [] };
    }
    g.add(ground.mesh());
    this.group.add(g);
    this.lanes.set(row, lane);
  }

  addMover(lane, file, role, x, y, z) {
    const mesh = model(file, role, lane.dir < 0);
    mesh.position.set(x, y, z);
    lane.group.add(mesh);
    const bb = mesh.geometry.boundingBox, cx = (bb.min.x + bb.max.x) / 2 * (lane.dir < 0 ? -1 : 1);
    const mover = { mesh, x, cx, half: (bb.max.x - bb.min.x) / 2, top: bb.max.y + y };
    lane.movers.push(mover);
    return mover;
  }

  update(dt, time) {
    for (const lane of this.lanes.values()) {
      for (const m of lane.movers) {
        if (lane.type === 'rail') continue;
        m.x += lane.dir * lane.speed * dt;
        if (lane.dir > 0 && m.x - m.half > WRAP_MAX) m.x -= WRAP_MAX - WRAP_MIN;
        if (lane.dir < 0 && m.x + m.half < WRAP_MIN) m.x += WRAP_MAX - WRAP_MIN;
        m.mesh.position.x = m.x;
      }
      if (lane.waves) for (const w of lane.waves) w.position.y = -0.11 + Math.sin(time * 2 + w.userData.bob) * 0.015;
      if (lane.train) this.updateTrain(lane, dt, time);
    }
  }

  updateTrain(lane, dt, time) {
    const t = lane.train, R = this.random;
    if (!lane.movers.length) {
      t.wait -= dt;
      const warn = t.wait < 1.6;
      for (const [i, l] of t.lights.entries()) l.material.color.setHex(warn && Math.floor(time * 4 + i) % 2 ? 0xff2020 : 0x331111);
      if (t.wait > 0) return;
      lane.dir = R() < 0.5 ? 1 : -1; lane.speed = 18;
      const coaches = 3 + Math.floor(R() * 3);
      let x = lane.dir > 0 ? X_MIN - 2 : X_MAX + 2;
      for (let i = 0; i <= coaches; i++) {
        const m = this.addMover(lane, i ? this.set.trainCoach : this.set.trainEngine, i ? 'trainCoach' : 'trainEngine', 0, 0, -lane.row);
        x -= lane.dir * m.half;
        m.x = x - m.cx; m.mesh.position.x = m.x;
        x -= lane.dir * (m.half + 0.08);
      }
      return;
    }
    for (const [i, l] of t.lights.entries()) l.material.color.setHex(Math.floor(time * 4 + i) % 2 ? 0xff2020 : 0x331111);
    for (const m of lane.movers) { m.x += lane.dir * lane.speed * dt; m.mesh.position.x = m.x; }
    const last = lane.movers[lane.movers.length - 1];
    if ((lane.dir > 0 && last.x + last.cx - last.half > X_MAX + 2) || (lane.dir < 0 && last.x + last.cx + last.half < X_MIN - 2)) {
      for (const m of lane.movers) lane.group.remove(m.mesh);
      lane.movers = [];
      t.wait = 4 + R() * 5;
    }
  }
}

function pickOne(list, R) { return list.length ? list[Math.floor(R() * list.length)] : null; }
function place(mesh, x, y, z) { mesh.position.set(x, y, z); return mesh; }
function topOf(mesh) { return mesh.geometry.boundingBox.max.y + mesh.position.y; }

// ---------------------------------------------------------------- the hopper and the run
class Run {
  constructor(set, hopperFile, play) {
    this.play = play;
    this.world = new World(set, play ? (Math.random() * 1e9) | 0 : 12345, hopperFile, play);
    this.hopper = model(hopperFile, 'hoppers');
    this.body = new THREE.Group(); this.body.add(this.hopper);
    this.world.group.add(this.body);
    this.row = 0; this.x = 4; this.y = GRASS_TOP; this.best = 0; this.hop = null; this.queued = null; this.dead = null; this.facing = 0;
    this.camRow = play ? 0 : 4; this.camZ = this.camRow; this.zoom = 1;   // (Trong world: opens on the lanes ahead)
    this.world.ensure(this.row + 22);
    this.place();
  }
  laneAt(row) { this.world.ensure(row + 22); return this.world.lane(row); }
  move(dx, drow) {
    if (this.dead || !this.play) return;
    if (this.hop) { this.queued = [dx, drow]; return; }
    this.facing = drow > 0 ? 0 : drow < 0 ? Math.PI : dx < 0 ? Math.PI / 2 : -Math.PI / 2;
    const row = this.row + drow;
    if (row < 0) return;
    const lane = this.laneAt(row);
    let x = this.x + dx;
    if (drow && lane.type !== 'river') x = Math.round(x);
    if (x < -0.01 || x > COLS - 0.99) return;
    if (lane.type === 'grass' && lane.blocked.has(Math.round(x))) return;
    this.hop = { t: 0, fromX: this.x, fromRow: this.row, fromY: this.y, toX: x, toRow: row };
  }
  support(lane) {   // what holds the hopper up on a river lane (a log or a pad), or null
    for (const p of lane.pads) if (Math.abs(p.x - this.x) < 0.45) return { top: p.top, carried: false };
    for (const m of lane.movers) if (Math.abs(m.x + m.cx - this.x) < m.half + 0.1) return { top: STAND.log, carried: true };
    return null;
  }
  die(how) {
    if (this.dead) return;
    this.dead = how;
    if (how === 'hit') { this.hopper.scale.set(1.25, 0.25, 1.25); }
    const text = { hit: 'Bị đụng!', drown: 'Rơi xuống nước!', off: 'Trôi ra khỏi màn!' }[how];
    ui.overlay.innerHTML = `<div>${text}<br><b>${this.best}</b> bước<br><small>Enter / Space để chơi lại</small></div>`;
  }
  update(dt, time) {
    this.world.update(dt, time);
    if (this.play && !this.dead) {
      if (this.hop) {
        const h = this.hop;
        h.t += dt;
        const p = Math.min(1, h.t / HOP_SECONDS);
        this.x = h.fromX + (h.toX - h.fromX) * p;
        this.row = p < 0.5 ? h.fromRow : h.toRow;
        const from = this.standY(h.fromRow), to = this.standY(h.toRow);
        this.y = from + (to - from) * p + Math.sin(Math.PI * p) * 0.45;
        if (p >= 1) {
          this.hop = null; this.row = h.toRow; this.x = h.toX; this.y = this.standY(this.row);
          if (this.row > this.best) this.best = this.row;
          const lane = this.laneAt(this.row);
          if (lane.type === 'river') { const s = this.support(lane); if (!s) this.die('drown'); else this.y = s.top; }
          if (this.queued && !this.dead) { const q = this.queued; this.queued = null; this.move(q[0], q[1]); }
        }
      } else {
        const lane = this.laneAt(this.row);
        if (lane.type === 'river') {
          const s = this.support(lane);
          if (!s) this.die('drown');
          else { this.y = s.top; if (s.carried) this.x += lane.dir * lane.speed * dt; if (this.x < -0.5 || this.x > COLS - 0.5) this.die('off'); }
        }
      }
      const lane = this.laneAt(Math.round(-this.zNow()));
      if (lane && (lane.type === 'road' || lane.type === 'rail') && this.y < 0.35)
        for (const m of lane.movers) if (Math.abs(m.x + m.cx - this.x) < m.half + 0.28) { this.die('hit'); break; }
    }
    if (this.dead === 'drown') this.y -= dt * 1.5;
    this.place();
    // the camera: follows the hopper in a run; in "Trong world" it is moved by hand
    const target = this.play ? Math.max(this.row, this.camRow) : this.camRow;
    this.camZ += (target - this.camZ) * Math.min(1, dt * 6);
    if (this.play) this.camRow = Math.max(this.camRow, this.row - 1);
    this.world.ensure(Math.ceil(this.camZ) + 22);
    this.world.drop(Math.floor(this.camZ) - 10);
    ui.hud.innerHTML = this.play ? `<div class="big">${this.best}</div>bước · ←↑→↓ / WASD để nhảy` :
      'Kéo chuột lên / xuống để đi dọc world · lăn chuột để zoom';
  }
  standY(row) {
    const lane = this.laneAt(row);
    if (!lane) return 0;
    if (lane.type === 'river') return lane.pads.length ? STAND.pad : STAND.log;
    return STAND[lane.type] ?? 0;
  }
  zNow() { const h = this.hop; return h ? -(h.fromRow + (h.toRow - h.fromRow) * Math.min(1, h.t / HOP_SECONDS)) : -this.row; }
  place() {
    this.body.position.set(this.x, this.y, this.zNow());
    this.body.rotation.y += (this.facing - this.body.rotation.y) * 0.5;
  }
  camera() {
    const hh = VIEW_HALF_HEIGHT / this.zoom, hw = hh;   // (square: squareView)
    Object.assign(ortho, { left: -hw, right: hw, top: hh, bottom: -hh });
    ortho.updateProjectionMatrix();
    const tx = CAMERA_CENTER_X - 0.78, tz = -this.camZ - 1.5;
    ortho.position.set(tx + CAMERA_OFFSET[0], CAMERA_OFFSET[1], tz + CAMERA_OFFSET[2]);
    ortho.lookAt(tx, 0, tz);
    const at = theme()?.sunPos || SUN_POS;
    sun.position.set(tx + at[0], at[1], tz + at[2]);
    sun.target.position.set(tx, 0, tz);
  }
  dispose() { scene.remove(this.world.group); }
}

// ---------------------------------------------------------------- the page
let tab = 'model', setName = null, set = null, run = null, themeChosenFor = undefined;

// ---------------------------------------------------------------- "Chọn nhân vật": the game's character select carousel
// As the game's (src/Script/UI/MenuStage.ts, menuAnimationTuning in Config/GameConfig.ts, MENU_LAYOUT in UI/MenuManager.ts):
// a white room, each hopper on a pedestal, tilted toward the camera, the one in the middle bigger, bobbing and turning
// side to side, the others smaller and further back; the chosen one's pedestal is gold. "Kiểu bị khóa": every hopper
// but the chosen one (in the game the chosen one is always owned) as the game shows one not unlocked yet - all one grey
// (the game's LOCKED_TONE: every colour replaced, flat-shaded as ever), no bob, a padlock under the front of its pedestal.
const CAROUSEL = {
  half: 5, gap: 2.9, y: 0.65, tilt: 0.38, hopperScale: 1.05,   // (MENU_LAYOUT; the game's hopper scale: playerVisualTuning.baseScale)
  baseScale: 1.95, falloff: 0.55, focus: 2, visible: 2.8, follow: 10,
  bobFrequency: 2.4, bobAmplitude: 0.22, spinFrequency: 1.6, spinAmplitude: 0.6, spinFollow: 8,
  floorTop: 0.38, wall: '#f1f3ee', floor: '#e4e8e1', pedestal: '#2f7584', chosen: '#ffcf3d', light: 0.62,
  lockedTone: '#7d9196', lockY: -0.36, lockForward: 0.75, lockBobFrequency: 2, lockBobAmplitude: 0.05,   // (MenuStage LOCKED_TONE, menuAnimationTuning)
};
const carUi = { box: $('#carUi'), name: $('#carUi .name'), sub: $('#carUi .sub'), all: $('#allSets'), allWrap: $('#allSetsWrap'),
  locked: $('#lockedLook'), lockedWrap: $('#lockedWrap') };
const car = { scene: new THREE.Scene(), camera: new THREE.OrthographicCamera(-CAROUSEL.half, CAROUSEL.half, CAROUSEL.half, -CAROUSEL.half, 0.1, 100),
  group: new THREE.Group(), items: [], cursor: 0, pos: 0, chosen: null, drag: 0 };
{
  const H = CAROUSEL.half;
  car.camera.position.set(0, 0, 20); car.camera.lookAt(0, 0, 0);
  const sunLight = new THREE.DirectionalLight(0xffffff, CAROUSEL.light);
  sunLight.position.set(-4, 8, 10);
  car.scene.add(new THREE.AmbientLight(0xffffff, CAROUSEL.light), sunLight, car.group);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2 * H, 2 * H), new THREE.MeshBasicMaterial({ color: CAROUSEL.wall }));
  wall.position.z = -5;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * H, H + CAROUSEL.floorTop), new THREE.MeshBasicMaterial({ color: CAROUSEL.floor }));
  floor.position.set(0, -(H + CAROUSEL.floorTop) / 2 + CAROUSEL.floorTop, -4.9);
  car.scene.add(wall, floor);
}
const pedestalGeometry = new THREE.CylinderGeometry(0.6, 0.68, 0.16, 28);
const pedestalMaterial = new THREE.MeshLambertMaterial({ color: CAROUSEL.pedestal });
const pedestalChosen = new THREE.MeshLambertMaterial({ color: CAROUSEL.chosen });
/** The padlock (MenuStage.padlock): the body, the shackle's two legs and top bar, the keyhole. */
const padlockGeometry = (() => {
  const b = new Boxes(), BAR = 0.07, BRONZE = '#b98a0e';
  b.add(0, 0, 0, 0.38, 0.3, 0.14, '#e8b525');
  b.add(-0.12, 0.22, 0, BAR, 0.16, BAR, BRONZE); b.add(0.12, 0.22, 0, BAR, 0.16, BAR, BRONZE); b.add(0, 0.3, 0, 0.31, BAR, BAR, BRONZE);
  b.add(0, 0.02, 0.075, 0.07, 0.12, 0.02, '#5a4300');
  return b.geometry();
})();
/** geometry -> the same in the locked tone (made once per geometry) */
const lockedGeometryOf = new WeakMap();
function lockedGeometry(geometry) {
  let g = lockedGeometryOf.get(geometry);
  if (g) return g;
  g = geometry.clone();
  const c = new THREE.Color(CAROUSEL.lockedTone), colors = g.getAttribute('color');
  for (let i = 0; i < colors.count; i++) colors.setXYZ(i, c.r, c.g, c.b);
  lockedGeometryOf.set(geometry, g);
  return g;
}

/** The hoppers in the carousel: the set's, or every set's (Mọi bộ map). */
function carouselHoppers() {
  if (!carUi.all.checked) return set?.hoppers ?? [];
  return files.filter((f) => f.role === 'hoppers' && drawable(f)).sort((a, b) => a.set.localeCompare(b.set) || a.base.localeCompare(b.base));
}

function buildCarousel() {
  car.group.clear();
  car.items = [];
  const list = carouselHoppers();
  const colorsOf = new Map();
  for (const file of list) {
    if (!colorsOf.has(file.set)) colorsOf.set(file.set, file.set === setName && set ? set.colors : buildSet(file.set).colors);
    const holder = new THREE.Group(), spin = new THREE.Group();
    holder.rotation.x = CAROUSEL.tilt;
    holder.add(spin);
    const geometry = meshGeometry(meshOf(file, { colors: colorsOf.get(file.set) }));
    const hopper = new THREE.Mesh(geometry, material);
    hopper.scale.setScalar(CAROUSEL.hopperScale);
    hopper.rotation.y = Math.PI;   // (its face, -z, to the camera)
    const ped = new THREE.Mesh(pedestalGeometry, pedestalMaterial);
    ped.position.y = -0.08;
    spin.add(hopper, ped);
    const lock = new THREE.Mesh(padlockGeometry, material);
    lock.position.set(0, CAROUSEL.lockY, CAROUSEL.lockForward);   // (under the platform, in front)
    holder.add(lock);
    car.group.add(holder);
    car.items.push({ file, holder, spin, ped, hopper, geometry, lock, locked: null });
  }
  if (!list.length) { ui.overlay.innerHTML = '<div>Bộ map này chưa có nhân vật (Char-*).</div>'; return; }
  const chosen = hopperFile();
  car.chosen = chosen;
  const at = Math.max(0, list.indexOf(chosen));
  car.cursor = at; car.pos = at;
  carouselText();
}

function carouselStep(d) {
  const n = car.items.length;
  if (!n) return;
  car.cursor = (car.cursor + d + n) % n;
  carouselText();
}

/** The hopper in the middle is chosen: the one "Trong world" and "Chạy thử" use (its set picked if it is another's). */
function carouselChoose() {
  const item = car.items[car.cursor];
  if (!item) return;
  if (item.file.set !== setName) { setName = item.file.set; ui.set.value = setName; set = buildSet(setName); fillSelects(); applyLight(); }
  ui.hopper.value = item.file.path;
  car.chosen = item.file;
  carouselText();
}

function carouselText() {
  const item = car.items[car.cursor];
  if (!item) return;
  const f = item.file;
  carUi.name.textContent = f.name || f.base;
  carUi.sub.innerHTML = (carUi.all.checked ? esc(f.set) + ' · ' : '') + (f === car.chosen ? '<b>Đang chọn</b>' : (carUi.locked.checked ? 'Bị khóa · ' : '') + 'Enter / bấm giữa màn hình: chọn');
  renderInfo(f, 'hoppers');
}

function updateCarousel(dt, time) {
  const n = car.items.length;
  if (!n) return;
  const wrap = (v) => v - n * Math.round(v / n);
  car.pos += wrap(car.cursor - car.pos) * Math.min(1, dt * CAROUSEL.follow);
  car.pos = ((car.pos % n) + n) % n;
  car.items.forEach((item, i) => {
    const offset = wrap(i - car.pos), distance = Math.min(Math.abs(offset), CAROUSEL.focus), focused = i === car.cursor;
    const locked = carUi.locked.checked && item.file !== car.chosen;
    if (item.locked !== locked) { item.locked = locked; item.hopper.geometry = locked ? lockedGeometry(item.geometry) : item.geometry; }
    item.lock.visible = locked;
    if (locked) item.lock.position.y = CAROUSEL.lockY + Math.sin(time * CAROUSEL.lockBobFrequency + i) * CAROUSEL.lockBobAmplitude;
    item.holder.visible = Math.abs(offset) < CAROUSEL.visible;
    item.holder.position.set(offset * CAROUSEL.gap, CAROUSEL.y + (focused && !locked ? Math.abs(Math.sin(time * CAROUSEL.bobFrequency)) * CAROUSEL.bobAmplitude : 0), -distance);
    item.holder.scale.setScalar(CAROUSEL.baseScale - distance * CAROUSEL.falloff);
    const turn = focused ? Math.sin(time * CAROUSEL.spinFrequency) * CAROUSEL.spinAmplitude : 0;
    item.spin.rotation.y += (turn - item.spin.rotation.y) * Math.min(1, dt * CAROUSEL.spinFollow);
    item.ped.material = item.file === car.chosen ? pedestalChosen : pedestalMaterial;
  });
}

/** The page's text over the square view, scaled with it. */
function placeCarouselUi(v) {
  const s = carUi.box.style;
  s.left = v.x + 'px'; s.top = v.y + 'px'; s.width = s.height = v.side + 'px';
  s.setProperty('--k', String(v.side / 600));
}

carUi.all.addEventListener('change', () => { carUi.all.blur(); if (tab === 'chars') setTab('chars'); });
carUi.locked.addEventListener('change', () => { carUi.locked.blur(); carouselText(); });   // (blur: the arrow keys turn the carousel again)
document.querySelector('#carUi .chev.l').addEventListener('click', () => carouselStep(-1));
document.querySelector('#carUi .chev.r').addEventListener('click', () => carouselStep(1));

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

function renderList() {
  ui.side.classList.toggle('hide', tab !== 'model');
  if (tab !== 'model' || !set) return;
  const byRole = new Map();
  for (const f of set.files) { const k = f.role in ROLES ? f.role : 'unknown'; if (!byRole.has(k)) byRole.set(k, []); byRole.get(k).push(f); }
  let html = '';
  for (const [role, r] of Object.entries(ROLES)) {
    const list = byRole.get(role) || [];
    if (!list.length && (role === 'unknown' || role === 'props')) continue;
    html += `<h3>${esc(r.title)}</h3>`;
    if (!list.length) html += `<div class="item${showcase.role === role && !showcase.file ? ' on' : ''}" data-missing="${role}"><span class="dot none"></span>Chưa có file${r.optional ? ' (không bắt buộc: world không có món này)' : r.box ? ' (dùng khối màu tạm)' : ''}</div>`;
    for (const f of list) {
      const lvl = f.problems.some((p) => p.level === 'bad') ? 'bad' : f.problems.length ? 'warn' : '';
      html += `<div class="item${showcase.file === f ? ' on' : ''}" data-path="${esc(f.path)}"><span class="dot ${lvl}"></span>${esc(f.base)}</div>`;
    }
  }
  ui.list.innerHTML = html;
}

ui.list.addEventListener('click', (e) => {
  const item = e.target.closest('.item');
  if (!item) return;
  if (item.dataset.missing) showModel(null, item.dataset.missing);
  else { const f = files.find((x) => x.path === item.dataset.path); showModel(f, f.role); }
});

function fillSelects() {
  const names = [...new Set(files.map((f) => f.set))].sort();
  if (!names.includes(setName)) setName = names.includes('Everyday') && names.length === 1 ? 'Everyday' : names[0] ?? null;
  fillThemes();
  if (setName !== themeChosenFor) {   // (a set picked: its colours - its Colors.json, else the game's map of its name)
    themeChosenFor = setName;
    const own = files.some((f) => f.set === setName && f.role === 'colors' && drawable(f));
    const same = mapChoices().find((c) => c.group === 'game' && c.name.toLowerCase() === String(setName).toLowerCase());
    ui.theme.value = !own && same ? same.id : '';
    applyLight();
  }
  ui.set.innerHTML = names.map((n) => `<option${n === setName ? ' selected' : ''}>${esc(n)}</option>`).join('');
  set = setName ? buildSet(setName) : null;
  const before = ui.hopper.value;
  ui.hopper.innerHTML = (set?.hoppers.length ? set.hoppers.map((f) => `<option value="${esc(f.path)}">${esc(f.name || f.base)}</option>`).join('') : '<option value="">(khối tạm)</option>');
  if ([...ui.hopper.options].some((o) => o.value === before)) ui.hopper.value = before;
}

function hopperFile() { return set?.hoppers.find((f) => f.path === ui.hopper.value) || set?.hoppers[0] || null; }

function setTab(next) {
  tab = next;
  ui.tabs.forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
  if (run) { run.dispose(); run = null; }
  scene.remove(showcase.group);
  ui.overlay.innerHTML = ''; ui.hud.innerHTML = '';
  carUi.box.classList.toggle('hide', tab !== 'chars');
  carUi.allWrap.classList.toggle('hide', tab !== 'chars');
  carUi.lockedWrap.classList.toggle('hide', tab !== 'chars');
  document.querySelector('.stagewrap').classList.toggle('chars', tab === 'chars');
  if (tab === 'chars') {
    buildCarousel();
  } else if (tab === 'model') {
    scene.add(showcase.group);
    scene.background = new THREE.Color(0x20262f);
    const keep = showcase.file && files.includes(showcase.file) ? showcase.file : null;
    const first = keep || set?.files.find((f) => drawable(f) && f.role !== 'colors') || null;
    showModel(first, first ? first.role : 'cars');
  } else {
    ui.info.innerHTML = colorFileInfo();
    scene.background = new THREE.Color(light().sky || CLEAR_COLOR);
    if (set) { run = new Run(set, hopperFile(), tab === 'run'); scene.add(run.world.group); }
  }
  renderList();
  resize();
}

/** In the world and the run: what is wrong in the map colour file picked (nothing when it is fine). */
function colorFileInfo() {
  const f = theme()?.file;
  if (!f || !f.problems.length) return '';
  return `<h2>Màu map: ${esc(f.path)}</h2><div class="row">Mục sai thì dùng màu / độ sáng mặc định.</div><ul>` +
    f.problems.map((p) => `<li class="${p.level}">${esc(p.text)}</li>`).join('') + '</ul>';
}

function refresh() {
  // a hopper's prop (Prop-*--<Hopper>) whose hopper is not in its set
  for (const f of files) {
    if (f.role !== 'hopperProps' || f.problems.some((p) => p.crossCheck)) continue;
    const names = files.filter((h) => h.set === f.set && h.role === 'hoppers').map((h) => h.name.toLowerCase());
    if (!names.includes(f.owner.toLowerCase())) f.problems.push({ level: 'warn', crossCheck: true, text: `Không có nhân vật "${f.owner}" (Char-${f.owner}) trong bộ này, nên món này không hiện trong world.` });
  }
  geometryCleanup();
  fillSelects();
  const bad = files.filter((f) => f.problems.some((p) => p.level === 'bad')).length;
  const warn = files.filter((f) => !f.problems.some((p) => p.level === 'bad') && f.problems.length).length;
  const colorBad = colorFiles.filter((f) => f.problems.some((p) => p.level === 'bad')).length;
  ui.status.textContent = `${files.length} file · ${bad} lỗi · ${warn} cần xem` + (colorBad ? ` · ${colorBad} file màu map lỗi` : '') +
    (fromServer ? (isStatic() ? ' · bản web' : ' · tự cập nhật khi file đổi') : '');
  applyLight();
  setTab(tab);
}

function geometryCleanup() { boxGeometryOf.clear(); }

// only the newest read is used: an older one that ends later must not put back files that changed since
let loadCount = 0, loading = false;
async function load() {
  const mine = ++loadCount;
  loading = true;
  try {
    const read = await readFromServer();
    if (mine !== loadCount) return;
    files = read.files; colorFiles = read.colors; listStamp = read.list;
    fromServer = true;
    ui.pickbox.classList.remove('on');
  } catch (e) {
    if (mine !== loadCount) return;
    if (!files.length) { fromServer = false; ui.pickbox.classList.add('on'); ui.status.textContent = 'Chưa đọc được thư mục assets'; }
    return; // a read that failed midway (a file being saved): the next check reads again
  } finally {
    if (mine === loadCount) loading = false;
  }
  refresh();
}

// the files changed on disk (an export saved again): read them again (only through Start.bat's server)
// (on a web host: list.json checked now and then, so a new deploy shows without reloading the page)
let lastCheck = 0;
setInterval(async () => {
  if (!fromServer || loading) return;
  if (isStatic() && Date.now() - lastCheck < 30000) return;
  lastCheck = Date.now();
  try {
    const list = await fetchList();
    if (JSON.stringify(list) !== listStamp) load();
  } catch (e) { /* the server was closed */ }
}, 1500);

ui.reload.addEventListener('click', () => { if (fromServer) load(); else ui.pickInput.click(); });
ui.pick.addEventListener('click', () => ui.pickInput.click());
ui.pickInput.addEventListener('change', async () => {
  const read = await readFromPicked(ui.pickInput.files);
  // (only a colour folder picked: the models read before stay; only assets picked: the colours read before stay)
  if (read.files.length || !files.length) files = read.files;
  if (read.colors.length) colorFiles = read.colors;
  ui.pickbox.classList.remove('on');
  refresh();
});
// ---------------------------------------------------------------- map colours ("Màu map")
// Mau-Map-San-Co/: one file per map of the game (themes.js stands in when that folder was not read), each a flat
// Colors.json: ground colours + sky + light.
const THEMES = window.PH_THEMES || [];
const LIGHT_KEYS = Object.keys(DEFAULT_LIGHT);

/** A colour file as a map's colours: only its valid values (a wrong one keeps the default). */
function fromColorFile(f, meta) {
  const d = f.data && typeof f.data === 'object' ? f.data : {}, colors = {}, L = { ...DEFAULT_LIGHT };
  for (const [k, v] of Object.entries(d)) {
    if (LIGHT_LEVELS.includes(k)) { if (typeof v === 'number' && v >= 0 && v <= 3) L[k] = v; }
    else if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) (LIGHT_KEYS.includes(k) ? L : colors)[k] = v;
  }
  return { colors, light: L, sunPos: meta?.sunPos, file: f };
}
function fromTheme(t) {
  return { colors: t.colors, light: { sky: t.sky, ambient: t.ambient[0], ambientIntensity: t.ambient[1], sun: t.sun[0], sunIntensity: t.sun[1] }, sunPos: t.sunPos, file: null };
}

/** the choices of "Màu map": { id, group: 'game', name, label, get() } */
function mapChoices() {
  const out = [], game = colorFiles.filter((f) => f.folder === 'Mau-Map-San-Co');
  const about = (t) => (t?.hoppers.length ? ' – ' + t.hoppers.join(', ') : '') + (t?.night ? ' (đêm)' : '');
  const mark = (f) => (f.problems.some((p) => p.level === 'bad') ? ' ✖ lỗi' : f.problems.length ? ' ⚠ cần xem' : '');
  if (game.length) {
    for (const f of game) {
      const t = THEMES.find((x) => x.name.toLowerCase() === f.name.toLowerCase());
      out.push({ id: 'game:' + f.path, group: 'game', name: f.name, label: f.name + about(t) + mark(f), get: () => fromColorFile(f, t) });
    }
  } else {
    for (const t of THEMES) out.push({ id: 'game:' + t.name, group: 'game', name: t.name, label: t.name + about(t), get: () => fromTheme(t) });
  }
  return out;
}

/** the map colours picked in "Màu map" (null: the set's own Colors.json) */
function theme() { return mapChoices().find((c) => c.id === ui.theme.value)?.get() || null; }

function fillThemes() {
  const before = ui.theme.value, all = mapChoices();
  const group = (g, title) => {
    const list = all.filter((c) => c.group === g);
    return `<optgroup label="${esc(title)}">` + (list.length ? list.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join('')
      : '<option disabled>(chưa có file)</option>') + '</optgroup>';
  };
  ui.theme.innerHTML = '<option value="">Theo bộ map (Colors.json trong assets)</option>' + group('game', 'Màu map sẵn có (Mau-Map-San-Co)');
  ui.theme.value = all.some((c) => c.id === before) ? before : '';
}
fillThemes();
/** The light: the theme's (as the game sets it), else the Day world's. */
function applyLight() {
  const L = light();
  ambient.color.set(L.ambient); ambient.intensity = L.ambientIntensity;
  sun.color.set(L.sun); sun.intensity = L.sunIntensity;
}
/** The sky and the light: the picked map's, else the set's Colors.json's (sky, ambient, sun...), else the Day map's. */
function light() {
  const t = theme();
  if (t) return t.light;
  const own = set?.colors || {}, out = { ...DEFAULT_LIGHT };
  for (const k of Object.keys(DEFAULT_LIGHT)) if (own[k] !== undefined) out[k] = own[k];
  return out;
}
ui.theme.addEventListener('change', () => { applyLight(); if (setName) set = buildSet(setName); setTab(tab); });
ui.set.addEventListener('change', () => { setName = ui.set.value; set = buildSet(setName); fillSelects(); applyLight(); setTab(tab); });
ui.hopper.addEventListener('change', () => setTab(tab));
ui.tabs.forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));

addEventListener('keydown', (e) => {
  if (tab === 'chars' && !(e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement)) {
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { e.preventDefault(); carouselStep(-1); }
    else if (k === 'arrowright' || k === 'd') { e.preventDefault(); carouselStep(1); }
    else if (k === 'enter' || k === ' ') { e.preventDefault(); carouselChoose(); }
    return;
  }
  if (tab !== 'run' || !run) return;
  const k = e.key.toLowerCase();
  const moves = { arrowup: [0, 1], w: [0, 1], arrowdown: [0, -1], s: [0, -1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
  if (moves[k]) { e.preventDefault(); if (!e.repeat) run.move(...moves[k]); }
  if ((k === 'enter' || k === ' ') && run.dead) { e.preventDefault(); setTab('run'); }
});

// mouse: turn the model (Xem model), move along the world (Trong world); wheel: zoom
ui.canvas.addEventListener('pointerdown', (e) => { showcase.drag = { x: e.clientX, y: e.clientY, x0: e.clientX }; car.drag = 0; ui.canvas.setPointerCapture(e.pointerId); });
ui.canvas.addEventListener('pointermove', (e) => {
  const d = showcase.drag;
  if (!d) return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y;
  d.x = e.clientX; d.y = e.clientY;
  if (tab === 'model') { showcase.angle -= dx * 0.01; showcase.spin = false; }
  else if (tab === 'chars') {   // (dragged sideways: one hopper per 70 px, as a swipe)
    car.drag += dx;
    while (Math.abs(car.drag) >= 70) { carouselStep(car.drag > 0 ? -1 : 1); car.drag -= Math.sign(car.drag) * 70; }
  }
  else if (run && !run.play) run.camRow = Math.max(-4, run.camRow - dy * 0.03);   // (dragged up: further ahead)
});
addEventListener('pointerup', (e) => {
  const d = showcase.drag;
  showcase.drag = null;
  if (tab !== 'chars' || !d || Math.abs(e.clientX - d.x0) > 6) return;
  // a click: in the middle third of the square chooses, on either side steps that way
  const r = ui.canvas.getBoundingClientRect(), v = squareView(), x = (e.clientX - r.left - v.x) / v.side;
  if (x < 0 || x > 1) return;
  if (x < 1 / 3) carouselStep(-1); else if (x > 2 / 3) carouselStep(1); else carouselChoose();
});
ui.canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const k = Math.exp(-e.deltaY * 0.001);
  if (tab === 'model') showcase.dist = Math.min(40, Math.max(1, showcase.dist / k));
  else if (run) run.zoom = Math.min(3, Math.max(0.4, run.zoom * k));
}, { passive: false });

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000), time = now / 1000;
  last = now;
  if (tab === 'model') { updateShowcase(dt); renderer.render(scene, persp); }
  else if (tab === 'chars') {
    const v = squareView(), w = ui.canvas.clientWidth, h = ui.canvas.clientHeight;
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.setClearColor(0x0d1015, 1); renderer.clear();
    renderer.setScissorTest(true); renderer.setViewport(v.x, v.y, v.side, v.side); renderer.setScissor(v.x, v.y, v.side, v.side);
    updateCarousel(dt, time);
    renderer.render(car.scene, car.camera);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h);
    placeCarouselUi(v);
  }
  else {
    const v = squareView(), w = ui.canvas.clientWidth, h = ui.canvas.clientHeight;
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.setClearColor(0x0d1015, 1); renderer.clear();
    renderer.setScissorTest(true); renderer.setViewport(v.x, v.y, v.side, v.side); renderer.setScissor(v.x, v.y, v.side, v.side);
    if (run) { run.update(dt, time); run.camera(); }
    renderer.render(scene, ortho);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h);
  }
  requestAnimationFrame(frame);
}
resize();
load();
requestAnimationFrame(frame);
})();
