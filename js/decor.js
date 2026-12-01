// Decoración fija de cada lugar: color de silla, tapete, objeto junto al escritorio y figurita en la pantalla.
import { paint, outline, itemSprite, CHAIR_COLORS } from "./art.js";
import { DESKS, plant } from "./world.js";

export const DECOR = {
  chair: {
    label: "Color de mi silla",
    options: Object.entries(CHAIR_COLORS).map(([id, c]) => ({ id, name: id[0].toUpperCase() + id.slice(1), swatch: c.c })),
  },
  rug: {
    label: "Tapete",
    options: [
      { id: "none", name: "Ninguno" }, { id: "rosa", name: "Rosa", swatch: "#e58fa3" }, { id: "azul", name: "Azul", swatch: "#5d86c9" },
      { id: "corazones", name: "Corazones", swatch: "#f7d6e0" }, { id: "rayas", name: "Rayas", swatch: "#f2c14e" },
      { id: "gamer", name: "Gamer", swatch: "#e8323c" }, { id: "pasto", name: "Pastito", swatch: "#6aa84f" },
    ],
  },
  side: {
    label: "Junto a mi escritorio",
    options: [
      { id: "none", name: "Nada" }, { id: "planta", name: "Planta" }, { id: "cactus", name: "Cactus" }, { id: "lampara", name: "Lámpara" },
      { id: "osito", name: "Osito" }, { id: "libros", name: "Libros" }, { id: "bocina", name: "Bocina" },
    ],
  },
  top: {
    label: "Figurita en mi pantalla",
    options: [
      { id: "none", name: "Ninguna" }, { id: "🐱", name: "Gatito" }, { id: "🦆", name: "Patito" }, { id: "🐸", name: "Ranita" },
      { id: "🦖", name: "Dino" }, { id: "👾", name: "Alien" }, { id: "🍄", name: "Hongo" }, { id: "🐧", name: "Pingüino" }, { id: "⭐", name: "Estrella" },
    ],
  },
};

// ---------- tapete (en el piso, bajo la silla) ----------
export function drawRug(g, who, id) {
  if (!id || id === "none") return;
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const x = DESKS[who].x + 14, y = 123, w = 44, h = 25;
  const frame = (border, base) => { R(x, y, w, h, border); R(x + 2, y + 2, w - 4, h - 4, base); };
  switch (id) {
    case "rosa":
      frame("#c96b82", "#e58fa3");
      for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) R(x + 5 + i * 4 + (j % 2) * 2, y + 5 + j * 4, 1, 1, "#f7c4d0");
      break;
    case "azul":
      frame("#3f64a3", "#5d86c9");
      R(x + 4, y + 5, w - 8, 1, "#8fb0e6"); R(x + 4, y + h - 6, w - 8, 1, "#8fb0e6");
      break;
    case "corazones":
      frame("#e58fa3", "#f7d6e0");
      for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
        const hx = x + 5 + i * 8 + (j % 2) * 4, hy = y + 6 + j * 8;
        R(hx, hy, 1, 1, "#ff4d7a"); R(hx + 2, hy, 1, 1, "#ff4d7a"); R(hx, hy + 1, 3, 1, "#ff4d7a"); R(hx + 1, hy + 2, 1, 1, "#ff4d7a");
      }
      break;
    case "rayas": {
      const cols = ["#f2c14e", "#e76f51", "#2a9d8f", "#f4f1ea"];
      for (let i = 0; i < h; i++) R(x, y + i, w, 1, cols[Math.floor(i / 3) % cols.length]);
      R(x, y, 1, h, "#1b1926"); R(x + w - 1, y, 1, h, "#1b1926");
      break;
    }
    case "gamer":
      frame("#e8323c", "#1f1f2a");
      R(x + 4, y + 4, w - 8, 1, "#5cf2ff"); R(x + 4, y + h - 5, w - 8, 1, "#b77cff");
      break;
    case "pasto":
      R(x + 2, y, w - 4, h, "#5a9a40"); R(x, y + 2, w, h - 4, "#5a9a40");
      for (let i = 0; i < 14; i++) R(x + 3 + ((i * 7) % (w - 6)), y + 3 + ((i * 5) % (h - 6)), 1, 2, "#8ccf6a");
      R(x + 8, y + 8, 1, 1, "#fff"); R(x + 30, y + 15, 1, 1, "#ffd166");
      break;
  }
}

// ---------- objeto junto al escritorio ----------
const sideCache = new Map();
function sideSprite(id) {
  if (sideCache.has(id)) return sideCache.get(id);
  let raw;
  const P = (w, h, fn) => paint(w + 2, h + 2, (R0) => fn((a, b, c, d, col) => R0(a + 1, b + 1, c, d, col)));
  switch (id) {
    case "planta": raw = P(16, 30, (R) => plant(R, 16, 30)); break;
    case "cactus":
      raw = P(14, 28, (R) => {
        R(3, 18, 8, 10, "#c56b4a"); R(3, 18, 8, 2, "#d9825f");
        R(5, 2, 4, 16, "#3f9a4a"); R(6, 2, 1, 15, "#6cc46a"); R(1, 7, 3, 2, "#3f9a4a"); R(1, 4, 2, 4, "#3f9a4a");
        R(10, 9, 3, 2, "#3f9a4a"); R(11, 5, 2, 5, "#3f9a4a"); R(6, 0, 2, 2, "#ff8fb8");
      });
      break;
    case "lampara":
      raw = P(10, 32, (R) => { R(0, 0, 10, 7, "#ffe6a8"); R(1, 0, 8, 1, "#fff7dc"); R(4, 7, 2, 22, "#3d3a4c"); R(1, 29, 8, 3, "#3d3a4c"); });
      break;
    case "osito":
      raw = P(14, 16, (R) => {
        const B = "#a8703f", Bl = "#d9a066";
        R(1, 0, 3, 3, B); R(10, 0, 3, 3, B); R(2, 1, 10, 7, B); R(5, 4, 4, 3, Bl); R(6, 4, 2, 1, "#2b1d1a");
        R(4, 3, 1, 1, "#2b1d1a"); R(9, 3, 1, 1, "#2b1d1a"); R(1, 8, 12, 7, B); R(4, 9, 6, 5, Bl); R(0, 9, 2, 4, B); R(12, 9, 2, 4, B);
        R(1, 14, 4, 2, B); R(9, 14, 4, 2, B); R(5, 8, 4, 1, "#e8323c");
      });
      break;
    case "libros":
      raw = P(14, 14, (R) => {
        [["#5276b3", 0, 12], ["#e8323c", 1, 10], ["#5cc46a", 0, 13], ["#ffd166", 2, 9], ["#b77cff", 1, 11]].forEach(([c, x, w], i) => {
          R(x, 12 - i * 3, w, 3, c); R(x, 12 - i * 3, w, 1, "rgba(255,255,255,.35)");
        });
      });
      break;
    case "bocina":
      raw = P(10, 18, (R) => {
        R(0, 0, 10, 18, "#2b2e3d"); R(1, 1, 8, 1, "#4d5364");
        R(2, 3, 6, 5, "#16161d"); R(3, 4, 4, 3, "#4d5364"); R(4, 5, 2, 1, "#8a91a3");
        R(1, 10, 8, 7, "#16161d"); R(2, 11, 6, 5, "#4d5364"); R(4, 13, 2, 1, "#8a91a3");
      });
      break;
    default: raw = null;
  }
  const img = raw ? outline(raw) : null;
  sideCache.set(id, img);
  return img;
}

// Posición del objeto: a un costado del escritorio (José a la izquierda, ella a la derecha)
export function sideDrawable(who, id) {
  const img = sideSprite(id);
  if (!img) return null;
  const base = 120;
  const x = who === "yo" ? DESKS.yo.x - 3 - img.width + 1 : DESKS.ella.x + DESKS.ella.w + 2;
  return { base, draw: (g) => g.drawImage(img, x, base - img.height + 1), light: id === "lampara" ? { x: x + img.width / 2, y: base - img.height + 5 } : null };
}

// Figurita encima del monitor / laptop
export function drawTop(g, who, id) {
  if (!id || id === "none") return;
  const pos = who === "yo" ? [DESKS.yo.x + 12, 70] : [DESKS.ella.x + 22, 75];
  g.drawImage(itemSprite(id), pos[0], pos[1]);
}
