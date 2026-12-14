// The game's world themes (src/Script/Gameplay/World/WorldConfig.ts WORLD_THEMES): ground colours, sky and light.
// Exported from the game; export again when the game's themes change.
window.PH_THEMES = [
 {
  "name": "day",
  "hoppers": [],
  "colors": {
   "g1": "#82d45c",
   "g2": "#74c451",
   "g3": "#5aa83d",
   "dirt": "#8a6a45",
   "road": "#4b505d",
   "line": "#ecead8",
   "water": "#3fa7d6",
   "wave": "#8fd8f2",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#6fbf52",
  "ambient": [
   "#ffffff",
   0.5
  ],
  "sun": [
   "#ffffff",
   0.68
  ],
  "night": false
 },
 {
  "name": "night",
  "hoppers": [
   "Azure Dart"
  ],
  "colors": {
   "g1": "#4f8a63",
   "g2": "#467e59",
   "g3": "#3a6b4b",
   "dirt": "#5a4634",
   "road": "#2e3342",
   "line": "#b7bccb",
   "water": "#24578a",
   "wave": "#5d93c4",
   "ballast": "#5d5853",
   "sleeper": "#43332a",
   "rail": "#9aa3b4"
  },
  "sky": "#0d1630",
  "ambient": [
   "#8396d8",
   0.55
  ],
  "sun": [
   "#b4c3ff",
   0.45
  ],
  "night": true
 },
 {
  "name": "autumn",
  "hoppers": [
   "Ember"
  ],
  "colors": {
   "g1": "#a88e48",
   "g2": "#9c8342",
   "g3": "#866f38",
   "dirt": "#6e4a2e",
   "road": "#524545",
   "line": "#e6cfa6",
   "water": "#4c5284",
   "wave": "#e8b070",
   "ballast": "#8c7a6a",
   "sleeper": "#553a29",
   "rail": "#cdb79e"
  },
  "sky": "#c97c52",
  "ambient": [
   "#b896b4",
   0.6
  ],
  "sun": [
   "#f0b070",
   0.7
  ],
  "night": false
 },
 {
  "name": "winter",
  "hoppers": [
   "Frosty"
  ],
  "colors": {
   "g1": "#eef3f8",
   "g2": "#e4ebf3",
   "g3": "#d3dde9",
   "dirt": "#a9b9cc",
   "road": "#5b6474",
   "line": "#ffffff",
   "water": "#86b8da",
   "wave": "#f2f8ff",
   "ballast": "#c3ccd6",
   "sleeper": "#6b5a4c",
   "rail": "#eef2f6"
  },
  "sky": "#b8cde3",
  "ambient": [
   "#e2ebff",
   0.62
  ],
  "sun": [
   "#fff6ea",
   0.6
  ],
  "night": false
 },
 {
  "name": "royal",
  "hoppers": [
   "Royal"
  ],
  "colors": {
   "g1": "#46b060",
   "g2": "#3da356",
   "g3": "#33914a",
   "dirt": "#e6dfcf",
   "road": "#3a3442",
   "line": "#e6c35c",
   "water": "#3a9ad9",
   "wave": "#ffffff",
   "ballast": "#ddd5c4",
   "sleeper": "#5a3a2a",
   "rail": "#e6c35c"
  },
  "sky": "#4a2f6b",
  "ambient": [
   "#fff3dc",
   0.55
  ],
  "sun": [
   "#ffe4ad",
   0.7
  ],
  "night": false
 },
 {
  "name": "flooded",
  "hoppers": [
   "Leafy"
  ],
  "colors": {
   "g1": "#6a9450",
   "g2": "#618a49",
   "g3": "#4f7a3e",
   "dirt": "#4d3d2a",
   "road": "#5e5045",
   "line": "#c9bf98",
   "water": "#3c7868",
   "wave": "#9ccdb4",
   "ballast": "#6e6c58",
   "sleeper": "#4a3826",
   "rail": "#8f8a76"
  },
  "sky": "#7fa58f",
  "ambient": [
   "#dcefd6",
   0.56
  ],
  "sun": [
   "#fff6dc",
   0.55
  ],
  "night": false
 },
 {
  "name": "gothic",
  "hoppers": [
   "Count Hopula"
  ],
  "colors": {
   "g1": "#4d5d51",
   "g2": "#46554a",
   "g3": "#3a483f",
   "dirt": "#4a3d33",
   "road": "#5a544c",
   "line": "#5a544c",
   "water": "#2a3f5c",
   "wave": "#6f87a6",
   "ballast": "#57524c",
   "sleeper": "#3e3028",
   "rail": "#8f939b"
  },
  "sky": "#141225",
  "ambient": [
   "#9a98c4",
   0.55
  ],
  "sun": [
   "#c9c0ea",
   0.45
  ],
  "night": true
 },
 {
  "name": "halloween",
  "hoppers": [
   "Sheet Spook"
  ],
  "colors": {
   "g1": "#56603f",
   "g2": "#4e5839",
   "g3": "#434c32",
   "dirt": "#4d3a2c",
   "road": "#383243",
   "line": "#ff8c2a",
   "water": "#3a2f5a",
   "wave": "#a78bd6",
   "ballast": "#5a5262",
   "sleeper": "#3b2a24",
   "rail": "#a59cb8"
  },
  "sky": "#2a1840",
  "ambient": [
   "#b9a2e6",
   0.58
  ],
  "sun": [
   "#ffb27a",
   0.5
  ],
  "night": true
 },
 {
  "name": "xmasnight",
  "hoppers": [],
  "colors": {
   "g1": "#b6c6ea",
   "g2": "#aabbe2",
   "g3": "#98aad6",
   "dirt": "#8094bc",
   "road": "#3c4250",
   "line": "#f3e7c9",
   "water": "#3e6a96",
   "wave": "#d9ecff",
   "ballast": "#9aa6b6",
   "sleeper": "#5a4a3e",
   "rail": "#d8dee6"
  },
  "sky": "#1c1830",
  "ambient": [
   "#ffd7aa",
   0.56
  ],
  "sun": [
   "#ffc98a",
   0.5
  ],
  "night": true
 },
 {
  "name": "paddy",
  "hoppers": [],
  "colors": {
   "g1": "#74d65a",
   "g2": "#66c84e",
   "g3": "#4fae3e",
   "dirt": "#8a6a45",
   "road": "#4b505d",
   "line": "#f2f0e0",
   "water": "#3fb0d6",
   "wave": "#9ee2f5",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#7cc95a",
  "ambient": [
   "#fffbe8",
   0.52
  ],
  "sun": [
   "#fff6d8",
   0.7
  ],
  "night": false
 },
 {
  "name": "lny",
  "hoppers": [],
  "colors": {
   "g1": "#40543c",
   "g2": "#3a4d36",
   "g3": "#2f402c",
   "dirt": "#5a3a2a",
   "road": "#3a3436",
   "line": "#f2c230",
   "water": "#2a3a5c",
   "wave": "#8fa8d6",
   "ballast": "#5a5056",
   "sleeper": "#4a2e24",
   "rail": "#c9b07a"
  },
  "sky": "#1a0f1a",
  "ambient": [
   "#ffd0a8",
   0.55
  ],
  "sun": [
   "#ffb07a",
   0.5
  ],
  "night": true
 },
 {
  "name": "vday",
  "hoppers": [],
  "colors": {
   "g1": "#b8e6a8",
   "g2": "#aedd9e",
   "g3": "#94c787",
   "dirt": "#b08a6a",
   "road": "#7a7486",
   "line": "#ffffff",
   "water": "#8fd0ea",
   "wave": "#d8f2fb",
   "ballast": "#a89aa6",
   "sleeper": "#8a6a5a",
   "rail": "#e8dce6"
  },
  "sky": "#ffd6e6",
  "ambient": [
   "#fff0f6",
   0.6
  ],
  "sun": [
   "#fff4f8",
   0.66
  ],
  "night": false
 },
 {
  "name": "easter",
  "hoppers": [],
  "colors": {
   "g1": "#8fe07a",
   "g2": "#84d470",
   "g3": "#6fbd5c",
   "dirt": "#a07a50",
   "road": "#6a6e7a",
   "line": "#ffffff",
   "water": "#5ac8f0",
   "wave": "#c8f0ff",
   "ballast": "#a0988c",
   "sleeper": "#7a5a42",
   "rail": "#dfe4ea"
  },
  "sky": "#bfeaff",
  "ambient": [
   "#ffffff",
   0.6
  ],
  "sun": [
   "#fff8e8",
   0.7
  ],
  "night": false
 },
 {
  "name": "summer",
  "hoppers": [],
  "colors": {
   "g1": "#86dc5a",
   "g2": "#79d04e",
   "g3": "#5fb83c",
   "dirt": "#a8784a",
   "road": "#5c606c",
   "line": "#ffffff",
   "water": "#2fb8e8",
   "wave": "#c4f2ff",
   "ballast": "#a89c8c",
   "sleeper": "#7a5a3e",
   "rail": "#e2e6ea"
  },
  "sky": "#8ad8ff",
  "ambient": [
   "#ffffff",
   0.62
  ],
  "sun": [
   "#fff2c8",
   0.8
  ],
  "night": false
 },
 {
  "name": "thanks",
  "hoppers": [],
  "colors": {
   "g1": "#b0a452",
   "g2": "#a39849",
   "g3": "#8c823c",
   "dirt": "#7a5232",
   "road": "#55494a",
   "line": "#f0dcb4",
   "water": "#4a6a8c",
   "wave": "#f2b080",
   "ballast": "#9c8775",
   "sleeper": "#5e3f2c",
   "rail": "#d9c9ba"
  },
  "sky": "#c8724a",
  "ambient": [
   "#ffd2a8",
   0.58
  ],
  "sun": [
   "#ffa860",
   0.62
  ],
  "night": false
 },
 {
  "name": "xmasSanta",
  "hoppers": [
   "Santa Croak"
  ],
  "colors": {
   "g1": "#b6c6ea",
   "g2": "#aabbe2",
   "g3": "#98aad6",
   "dirt": "#8094bc",
   "road": "#3c4250",
   "line": "#f3e7c9",
   "water": "#3e6a96",
   "wave": "#d9ecff",
   "ballast": "#9aa6b6",
   "sleeper": "#5a4a3e",
   "rail": "#d8dee6"
  },
  "sky": "#1c1830",
  "ambient": [
   "#ffd7aa",
   0.56
  ],
  "sun": [
   "#ffc98a",
   0.5
  ],
  "night": true
 },
 {
  "name": "elfSkin",
  "hoppers": [
   "Jingle"
  ],
  "colors": {
   "g1": "#d9b07a",
   "g2": "#cda26a",
   "g3": "#b0864f",
   "dirt": "#7a5232",
   "road": "#5e4230",
   "line": "#76543a",
   "water": "#08070d",
   "wave": "#17131f",
   "ballast": "#7a5a40",
   "sleeper": "#4a3220",
   "rail": "#c9ced6"
  },
  "sky": "#1e140e",
  "ambient": [
   "#ffe6c8",
   0.62
  ],
  "sun": [
   "#ffd9a8",
   0.62
  ],
  "night": false
 },
 {
  "name": "bearSkin",
  "hoppers": [
   "Bramble"
  ],
  "colors": {
   "g1": "#3a7a2e",
   "g2": "#347029",
   "g3": "#2a5e22",
   "dirt": "#4e3420",
   "road": "#7a5a3a",
   "line": "#6a4c30",
   "water": "#235f7a",
   "wave": "#78b0c2",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#326a29",
  "ambient": [
   "#ffffff",
   0.5
  ],
  "sun": [
   "#ffffff",
   0.76
  ],
  "night": false
 },
 {
  "name": "foxSkin",
  "hoppers": [
   "Russet"
  ],
  "colors": {
   "g1": "#a88e48",
   "g2": "#9c8342",
   "g3": "#866f38",
   "dirt": "#6e4a2e",
   "road": "#524545",
   "line": "#e6cfa6",
   "water": "#4c5284",
   "wave": "#e8b070",
   "ballast": "#8c7a6a",
   "sleeper": "#553a29",
   "rail": "#cdb79e"
  },
  "sky": "#c97c52",
  "ambient": [
   "#b896b4",
   0.6
  ],
  "sun": [
   "#f0b070",
   0.7
  ],
  "night": false
 },
 {
  "name": "seaSkin",
  "hoppers": [
   "Inky"
  ],
  "colors": {
   "g1": "#2f5a3e",
   "g2": "#2a5238",
   "g3": "#234832",
   "dirt": "#2e3a30",
   "road": "#b8a878",
   "line": "#a89a6c",
   "water": "#0b2346",
   "wave": "#2d5a8c",
   "ballast": "#3f86b0",
   "sleeper": "#2f6f98",
   "rail": "#9fd8f0"
  },
  "sky": "#0f4a72",
  "ambient": [
   "#9ccfff",
   0.6
  ],
  "sun": [
   "#d8f0ff",
   0.6
  ],
  "night": false
 },
 {
  "name": "taleSkin",
  "hoppers": [
   "Marquis Mittens"
  ],
  "colors": {
   "g1": "#5fae48",
   "g2": "#56a042",
   "g3": "#468836",
   "dirt": "#5a4630",
   "road": "#8a6a44",
   "line": "#6e5232",
   "water": "#3a9ac0",
   "wave": "#a8e0ee",
   "ballast": "#8a8274",
   "sleeper": "#5a4030",
   "rail": "#b8b4ac"
  },
  "sky": "#4f9a40",
  "ambient": [
   "#fff4e0",
   0.52
  ],
  "sun": [
   "#ffffff",
   0.72
  ],
  "night": false
 },
 {
  "name": "paddySkin",
  "hoppers": [
   "Lucky Lep"
  ],
  "colors": {
   "g1": "#74d65a",
   "g2": "#66c84e",
   "g3": "#4fae3e",
   "dirt": "#8a6a45",
   "road": "#4b505d",
   "line": "#f2f0e0",
   "water": "#3fb0d6",
   "wave": "#9ee2f5",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#7cc95a",
  "ambient": [
   "#fffbe8",
   0.52
  ],
  "sun": [
   "#fff6d8",
   0.7
  ],
  "night": false
 },
 {
  "name": "cupidSkin",
  "hoppers": [
   "Cupid Croak"
  ],
  "colors": {
   "g1": "#b8e6a8",
   "g2": "#aedd9e",
   "g3": "#94c787",
   "dirt": "#b08a6a",
   "road": "#7a7486",
   "line": "#ffffff",
   "water": "#8fd0ea",
   "wave": "#d8f2fb",
   "ballast": "#a89aa6",
   "sleeper": "#8a6a5a",
   "rail": "#e8dce6"
  },
  "sky": "#ffd6e6",
  "ambient": [
   "#fff0f6",
   0.6
  ],
  "sun": [
   "#fff4f8",
   0.66
  ],
  "night": false
 },
 {
  "name": "bunnySkin",
  "hoppers": [
   "Bunny Hop"
  ],
  "colors": {
   "g1": "#8fe07a",
   "g2": "#84d470",
   "g3": "#6fbd5c",
   "dirt": "#a07a50",
   "road": "#6a6e7a",
   "line": "#ffffff",
   "water": "#5ac8f0",
   "wave": "#c8f0ff",
   "ballast": "#a0988c",
   "sleeper": "#7a5a42",
   "rail": "#dfe4ea"
  },
  "sky": "#bfeaff",
  "ambient": [
   "#ffffff",
   0.6
  ],
  "sun": [
   "#fff8e8",
   0.7
  ],
  "night": false
 },
 {
  "name": "beachSkin",
  "hoppers": [
   "Surf Croak"
  ],
  "colors": {
   "g1": "#f4dea2",
   "g2": "#ecd493",
   "g3": "#dcc07c",
   "dirt": "#c9a66a",
   "road": "#5c606c",
   "line": "#ffffff",
   "water": "#22c4d8",
   "wave": "#d2f8ff",
   "ballast": "#c8b898",
   "sleeper": "#8a6a4a",
   "rail": "#e2e6ea"
  },
  "sky": "#7fd6ff",
  "ambient": [
   "#ffffff",
   0.62
  ],
  "sun": [
   "#fff2c8",
   0.8
  ],
  "night": false
 },
 {
  "name": "xmasDeer",
  "hoppers": [
   "Ribbit Reindeer"
  ],
  "colors": {
   "g1": "#b6c6ea",
   "g2": "#aabbe2",
   "g3": "#98aad6",
   "dirt": "#8094bc",
   "road": "#3c4250",
   "line": "#f3e7c9",
   "water": "#3e6a96",
   "wave": "#d9ecff",
   "ballast": "#9aa6b6",
   "sleeper": "#5a4a3e",
   "rail": "#d8dee6"
  },
  "sky": "#1c1830",
  "ambient": [
   "#ffd7aa",
   0.56
  ],
  "sun": [
   "#ffc98a",
   0.5
  ],
  "night": true
 },
 {
  "name": "lnySkin",
  "hoppers": [
   "Dancing Dragon"
  ],
  "colors": {
   "g1": "#40543c",
   "g2": "#3a4d36",
   "g3": "#2f402c",
   "dirt": "#5a3a2a",
   "road": "#3a3436",
   "line": "#f2c230",
   "water": "#2a3a5c",
   "wave": "#8fa8d6",
   "ballast": "#5a5056",
   "sleeper": "#4a2e24",
   "rail": "#c9b07a"
  },
  "sky": "#1a0f1a",
  "ambient": [
   "#ffd0a8",
   0.55
  ],
  "sun": [
   "#ffb07a",
   0.5
  ],
  "night": true
 },
 {
  "name": "thanksSkin",
  "hoppers": [
   "Gobble Croak"
  ],
  "colors": {
   "g1": "#b0a452",
   "g2": "#a39849",
   "g3": "#8c823c",
   "dirt": "#7a5232",
   "road": "#55494a",
   "line": "#f0dcb4",
   "water": "#565a8a",
   "wave": "#ffb070",
   "ballast": "#9c8775",
   "sleeper": "#5e3f2c",
   "rail": "#d9c9ba"
  },
  "sky": "#d06a42",
  "ambient": [
   "#e8b8b0",
   0.58
  ],
  "sun": [
   "#ffa458",
   1
  ],
  "sunPos": [
   -14,
   10,
   9
  ],
  "night": false
 },
 {
  "name": "catSkin",
  "hoppers": [
   "Pounce"
  ],
  "colors": {
   "g1": "#82d45c",
   "g2": "#74c451",
   "g3": "#5aa83d",
   "dirt": "#8a6a45",
   "road": "#4b505d",
   "line": "#ecead8",
   "water": "#3fa7d6",
   "wave": "#8fd8f2",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#6fbf52",
  "ambient": [
   "#ffffff",
   0.5
  ],
  "sun": [
   "#ffffff",
   0.68
  ],
  "night": false
 },
 {
  "name": "studentSkin",
  "hoppers": [
   "Scout"
  ],
  "colors": {
   "g1": "#82d45c",
   "g2": "#74c451",
   "g3": "#5aa83d",
   "dirt": "#8a6a45",
   "road": "#4b505d",
   "line": "#ecead8",
   "water": "#3fa7d6",
   "wave": "#8fd8f2",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#6fbf52",
  "ambient": [
   "#ffffff",
   0.5
  ],
  "sun": [
   "#ffffff",
   0.68
  ],
  "night": false
 },
 {
  "name": "city",
  "hoppers": [
   "Mr. Hopkins"
  ],
  "colors": {
   "g1": "#cfd2d8",
   "g2": "#c4c7ce",
   "g3": "#aeb2ba",
   "dirt": "#8f939b",
   "road": "#464a54",
   "line": "#f1efe4",
   "water": "#3f8fb8",
   "wave": "#a3d4ec",
   "ballast": "#8e8a84",
   "sleeper": "#5a4a3e",
   "rail": "#cfd4dc"
  },
  "sky": "#a7abb3",
  "ambient": [
   "#ffffff",
   0.5
  ],
  "sun": [
   "#ffffff",
   0.68
  ],
  "night": false
 },
 {
  "name": "raccoonSkin",
  "hoppers": [
   "Bandit"
  ],
  "colors": {
   "g1": "#46775a",
   "g2": "#3f6d52",
   "g3": "#345c45",
   "dirt": "#5a4634",
   "road": "#2a2d36",
   "line": "#c9c6b4",
   "water": "#24578a",
   "wave": "#5d93c4",
   "ballast": "#5d5853",
   "sleeper": "#43332a",
   "rail": "#9aa3b4"
  },
  "sky": "#0d1630",
  "ambient": [
   "#8396d8",
   0.55
  ],
  "sun": [
   "#b4c3ff",
   0.45
  ],
  "night": true
 },
 {
  "name": "kidSkin",
  "hoppers": [],
  "colors": {
   "g1": "#86d060",
   "g2": "#79c255",
   "g3": "#62a844",
   "dirt": "#8a6a45",
   "road": "#4a4e58",
   "line": "#ecead8",
   "water": "#3fa7d6",
   "wave": "#8fd8f2",
   "ballast": "#948a7c",
   "sleeper": "#6c503b",
   "rail": "#cfd4dc"
  },
  "sky": "#6fbf52",
  "ambient": [
   "#ffffff",
   0.5
  ],
  "sun": [
   "#ffffff",
   0.68
  ],
  "night": false
 },
 {
  "name": "flamingo",
  "hoppers": [],
  "colors": {
   "g1": "#ffe1ea",
   "g2": "#fdd5e1",
   "g3": "#f5c2d3",
   "dirt": "#a8186e",
   "road": "#5a1f4a",
   "line": "#ffd1e3",
   "water": "#c21e82",
   "wave": "#ff9cc4",
   "ballast": "#d9779e",
   "sleeper": "#7a2456",
   "rail": "#ffe0ec"
  },
  "sky": "#c21e82",
  "ambient": [
   "#ffe6f0",
   0.6
  ],
  "sun": [
   "#fff2f7",
   0.72
  ],
  "night": false
 }
];
