// Writes the app icon, splash and title bar art (#170) into Resources/. Run from anywhere: node tools/appicon/export.cjs
//   Resources/AppIcon/appicon.svg and appiconfg.svg   Android, iOS and Mac icon: cream background and the head-and-wings layer
//   Resources/AppIcon/Windows/appicon.svg             Windows icon: unplated head and wings, transparent (kept named appicon so no generated name changes)
//   Resources/Splash/splash.svg                       the waving winged Cub, transparent, drawn on the splash colour
//   Resources/Images/titlebar_icon.svg                the Windows art again, for the title bar (TitleBar.Icon, 16x16)
// Same shapes as Cub in tools/cub/generate_cub.py, plus the wings; the fit constants were measured once (getBBox) and are fixed here.
const fs = require("fs");
const path = require("path");

const BG = "#FFF1DA";
const BODY = "#F9C87B", LIMB = "#F2B968", EAR = "#E8A857", CREAM = "#FCEBCB", BROWN = "#8A5A34", EYE = "#23415D", CHEEK = "#F4A3A3";
const WING = "#FFFFFF", WING_COVERT_FILL = "#FFF6E6", WING_LINE = "#E2C79C";

const q = (p0, c, p2) => `M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p2[0]} ${p2[1]}`;
const el = (cx, cy, rx, ry, fill, op = 1) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${op < 1 ? ` opacity="${op}"` : ""}/>`;

const WING_PATH = "M3 -4 C-4 -30 -24 -50 -54 -56 C-60 -50 -58 -40 -50 -36 C-58 -30 -56 -20 -46 -18 C-52 -10 -46 -2 -36 -2 C-38 6 -30 12 -20 9 C-14 14 -2 12 3 -4 Z";
const WING_COVERT = "M3 -4 C-4 -30 -24 -50 -54 -56 C-44 -44 -36 -36 -26 -30 C-16 -24 -6 -18 3 -4 Z";
const WING_FEATHERS = "M-50 -36 Q-40 -33 -30 -30 M-46 -18 Q-36 -19 -24 -24 M-36 -2 Q-26 -6 -16 -16 M-20 9 Q-12 4 -6 -8";
const r2 = v => Math.round(v * 100) / 100;
function wing(x, y, s, mirror) {
  return `<g transform="translate(${x} ${y})${mirror ? " scale(-1 1)" : ""} scale(${s})">` +
    `<path d="${WING_PATH}" fill="${WING}" stroke="${WING_LINE}" stroke-width="${r2(2.4 / s)}" stroke-linejoin="round"/>` +
    `<path d="${WING_FEATHERS}" fill="none" stroke="${WING_LINE}" stroke-width="${r2(2.0 / s)}" stroke-linecap="round"/>` +
    `<path d="${WING_COVERT}" fill="${WING_COVERT_FILL}" stroke="${WING_LINE}" stroke-width="${r2(2.0 / s)}" stroke-linejoin="round"/></g>`;
}
const wings = (xl, xr, y, s) => wing(xl, y, s, false) + wing(xr, y, s, true);

function head() {
  const eye = cx => el(cx, 86, 4.5, 4.5, EYE) + el(cx + 1.5, 84.5, 1.3, 1.3, "#FFFFFF");
  const mouth = end => `<path d="${q([100, 101], [100, 109], end)}" stroke="${BROWN}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  return el(62, 52, 18, 18, EAR) + el(138, 52, 18, 18, EAR) + el(62, 52, 9, 9, CREAM) + el(138, 52, 9, 9, CREAM)
    + el(100, 88, 44, 44, BODY) + el(100, 102, 25, 18, CREAM)
    + eye(84) + eye(116) + el(100, 97, 6.5, 4.5, BROWN)
    + mouth([91, 108]) + mouth([109, 108])
    + el(75, 100, 5.5, 5.5, CHEEK, 0.55) + el(125, 100, 5.5, 5.5, CHEEK, 0.55);
}
const arm = (sx, deg) =>
  `<g transform="rotate(${deg} ${sx} 134)"><line x1="${sx}" y1="134" x2="${sx}" y2="164" stroke="${LIMB}" stroke-width="16" stroke-linecap="round"/>${el(sx, 165, 4.5, 4, CREAM)}</g>`;

const iconArt = () => wings(72, 128, 96, 0.72) + head();
const splashArt = () => wings(68, 132, 122, 1.1)
  + `<path d="${q([142, 150], [178, 142], [166, 116])}" stroke="${EAR}" stroke-width="10" fill="none" stroke-linecap="round"/>` + el(166, 116, 8, 8, BROWN)
  + el(100, 148, 52, 36, BODY) + el(100, 155, 34, 20, CREAM)
  + arm(136, -12) + arm(64, 136)
  + el(74, 177, 15, 12, BODY) + el(126, 177, 15, 12, BODY) + el(74, 180, 8, 5, CREAM) + el(126, 180, 8, 5, CREAM)
  + `<g transform="rotate(-6 100 128)">${head()}</g>`;

const svg = (viewBox, size, body) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}">\n${body}\n</svg>\n`;

const windowsArt = svg("27.83 10.83 144.34 144.34", 456, iconArt());
const outputs = {
  // Android/iOS/Mac icon background: the cream fill (MauiIcon Include).
  "AppIcon/appicon.svg": svg("0 0 456 456", 456, `<rect width="456" height="456" fill="${BG}"/>`),
  // Icon foreground on the 108 dp layer: wing tips on the 66 dp safe circle (MauiIcon ForegroundFile).
  "AppIcon/appiconfg.svg": svg("0 0 456 456", 456, `<g transform="translate(228 228) scale(1.87) translate(-100 -83)">${iconArt()}</g>`),
  // Windows: unplated head and wings, transparent, filling the square; the title bar uses the same art.
  "AppIcon/Windows/appicon.svg": windowsArt,
  "Images/titlebar_icon.svg": windowsArt,
  // Splash: the waving winged Cub, transparent; drawn at 128 dp on the cream splash colour (MauiSplashScreen).
  "Splash/splash.svg": svg("0.95 9.78 198.09 198.09", 456, splashArt()),
};
const resources = path.join(__dirname, "..", "..", "Resources");
for (const [name, text] of Object.entries(outputs)) {
  fs.writeFileSync(path.join(resources, name), text);
  console.log("wrote", name, text.length, "bytes");
}
