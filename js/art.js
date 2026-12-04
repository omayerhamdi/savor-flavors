/* Savor — illustration helpers.
   Products are drawn as flat packshots so the catalogue stays consistent
   and lightweight (no photo per product). */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function label(x, y, w, h, c, letter, size) {
  const cx = x + w / 2;
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c.label}"/>
    <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="${c.accent}" stroke-width="1" opacity=".55"/>
    <text x="${cx}" y="${y + h * 0.58}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="${h * 0.42}" font-weight="600" fill="${c.body === c.label ? c.accent : c.body}">${esc(letter)}</text>
    <line x1="${cx - w * 0.22}" x2="${cx + w * 0.22}" y1="${y + h * 0.72}" y2="${y + h * 0.72}" stroke="${c.accent}" stroke-width="1.5"/>
    <text x="${cx}" y="${y + h * 0.86}" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="7.5" letter-spacing="1.2" fill="${c.accent}">${esc(size.toUpperCase())}</text>`;
}

const ground = (cx, y, rx) =>
  `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="6" fill="#1f1b16" opacity=".08"/>`;

const SHAPES = {
  bottle: (c, l, s) => `
    ${ground(100, 250, 52)}
    <rect x="86" y="10" width="28" height="26" rx="3" fill="${c.accent}"/>
    <path d="M89 36h22v34c0 10 29 16 29 40v128a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10V110c0-24 29-30 29-40z" fill="${c.body}"/>
    <path d="M70 116v118" stroke="#fff" stroke-opacity=".18" stroke-width="5" stroke-linecap="round"/>
    ${label(66, 128, 68, 84, c, l, s)}`,
  tin: (c, l, s) => `
    ${ground(100, 250, 64)}
    <rect x="44" y="38" width="112" height="208" rx="8" fill="${c.body}"/>
    <rect x="40" y="30" width="120" height="26" rx="5" fill="${c.accent}"/>
    <rect x="44" y="232" width="112" height="14" rx="4" fill="#1f1b16" opacity=".12"/>
    <path d="M54 66v156" stroke="#fff" stroke-opacity=".16" stroke-width="5" stroke-linecap="round"/>
    ${label(60, 92, 80, 104, c, l, s)}`,
  jar: (c, l, s) => `
    ${ground(100, 250, 66)}
    <rect x="52" y="52" width="96" height="30" rx="5" fill="${c.accent}"/>
    <path d="M58 82h84c8 0 14 8 14 18v136a12 12 0 0 1-12 12H56a12 12 0 0 1-12-12V100c0-10 6-18 14-18z" fill="${c.body}"/>
    <path d="M56 104v120" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>
    ${label(62, 120, 76, 88, c, l, s)}`,
  smalljar: (c, l, s) => `
    ${ground(100, 250, 50)}
    <rect x="64" y="104" width="72" height="30" rx="5" fill="${c.accent}"/>
    <path d="M68 134h64c8 0 12 6 12 14v88a12 12 0 0 1-12 12H68a12 12 0 0 1-12-12v-88c0-8 4-14 12-14z" fill="${c.body}"/>
    <path d="M66 152v80" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/>
    ${label(72, 154, 56, 76, c, l, s)}`,
  pouch: (c, l, s) => `
    ${ground(100, 250, 66)}
    <path d="M52 30h96l8 36-4 172a10 10 0 0 1-10 10H58a10 10 0 0 1-10-10L44 66z" fill="${c.body}"/>
    <path d="M52 30h96l3 14H49z" fill="#1f1b16" opacity=".18"/>
    <path d="M48 66h104" stroke="#1f1b16" stroke-opacity=".15" stroke-width="2" stroke-dasharray="3 4"/>
    <circle cx="100" cy="52" r="4" fill="${c.label}" opacity=".7"/>
    <path d="M60 84v150" stroke="#fff" stroke-opacity=".14" stroke-width="5" stroke-linecap="round"/>
    ${label(62, 110, 76, 98, c, l, s)}`,
  box: (c, l, s) => `
    ${ground(100, 250, 70)}
    <path d="M40 54l16-18h104l-16 18z" fill="${c.accent}" opacity=".85"/>
    <path d="M144 54l16-18v196l-16 16z" fill="${c.body}"/>
    <path d="M144 54l16-18v196l-16 16z" fill="#1f1b16" opacity=".14"/>
    <rect x="40" y="54" width="104" height="194" rx="3" fill="${c.body}"/>
    <rect x="52" y="168" width="80" height="54" rx="27" fill="#fbf8f2" opacity=".55"/>
    <path d="M64 195c10-10 20 10 30 0s20 10 30 0" stroke="${c.label}" stroke-width="2" fill="none" opacity=".7"/>
    ${label(50, 70, 84, 86, { ...c, body: c.label, label: "#fbf8f2" }, l, s)}`,
};

export function packshot(p, { title = false } = {}) {
  const letter = p.name.replace(/^(Bronze-cut|Oak|Bensa|Early|Aged|First|Hill)\s/, "").charAt(0);
  const draw = SHAPES[p.shape] || SHAPES.jar;
  return `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" ${
    title ? `role="img" aria-label="${esc(p.name)}, ${esc(p.size)}"` : 'aria-hidden="true" focusable="false"'
  }>${draw(p.colors, letter, p.size)}</svg>`;
}

/* Round seal for a producer: initials inside a rotating ring of text */
export function seal(producer) {
  const initials = producer.name
    .split(/\s+/)
    .filter((w) => /^[A-ZÁ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  const id = `ring-${producer.id}`;
  const ring = `${producer.place.toUpperCase()} · SINCE ${producer.since} · `;
  return `<svg class="producer__seal" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <circle cx="60" cy="60" r="58" fill="${producer.color}"/>
    <circle cx="60" cy="60" r="36" fill="none" stroke="#fbf8f2" stroke-opacity=".5"/>
    <path id="${id}" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none"/>
    <text font-family="DM Sans, sans-serif" font-size="8.2" letter-spacing="1.4" fill="#fbf8f2" opacity=".85">
      <textPath href="#${id}" textLength="285">${esc(ring)}</textPath>
    </text>
    <text x="60" y="70" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="30" font-weight="600" fill="#fbf8f2">${esc(initials)}</text>
  </svg>`;
}

/* Empty basket for empty states */
export const emptyBasket = `<svg viewBox="0 0 180 140" aria-hidden="true" focusable="false">
  <ellipse cx="90" cy="128" rx="70" ry="7" fill="#1f1b16" opacity=".07"/>
  <path d="M52 58c0-22 17-38 38-38s38 16 38 38" fill="none" stroke="#a84b29" stroke-width="4" stroke-linecap="round"/>
  <path d="M24 58h132l-14 62a8 8 0 0 1-8 6H46a8 8 0 0 1-8-6z" fill="#ebe3d5" stroke="#cfc3b0" stroke-width="2"/>
  <path d="M24 58h132" stroke="#1f1b16" stroke-width="3" stroke-linecap="round"/>
  <path d="M62 74v36M90 74v36M118 74v36" stroke="#cfc3b0" stroke-width="3" stroke-linecap="round"/>
  <path d="M132 30c6-8 16-8 20-2-6 6-14 8-20 2z" fill="#56622f"/>
  <path d="M132 30c-4 6-6 14-4 22" stroke="#56622f" stroke-width="2" fill="none"/>
</svg>`;
