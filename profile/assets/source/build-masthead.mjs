#!/usr/bin/env node
/**
 * Generates the SLsec organization masthead used at the top of profile/README.md.
 *
 *   node profile/assets/source/build-masthead.mjs
 *
 * Outputs two self-contained SVG files (light + dark) into profile/assets/:
 *   masthead-light.svg
 *   masthead-dark.svg
 *
 * The Lora font subsets (SIL OFL 1.1, see Lora-LICENSE.txt) are embedded as
 * base64 data URIs so the artwork renders identically when GitHub proxies it
 * through camo. Only Latin glyphs are used in the artwork; all Chinese copy
 * lives in the README itself as selectable, translatable text.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(here, "..");

const font500 = fs
  .readFileSync(path.join(here, "lora-latin-500-normal.woff2"))
  .toString("base64");
const font600 = fs
  .readFileSync(path.join(here, "lora-latin-600-normal.woff2"))
  .toString("base64");

const WIDTH = 1600;
const HEIGHT = 440;

const THEMES = {
  light: {
    file: "masthead-light.svg",
    bg: "#faf9f5",
    border: "#e3e0d5",
    ink: "#141413",
    accent: "#b55536",
    accentSolid: "#d97757",
    meta: "#6f6d64",
    hairline: "#e3e0d5",
    grainOpacity: 0.05,
    label: "SLsec — Prove. Learn. Evolve. Student-led cybersecurity research organization (light)",
  },
  dark: {
    file: "masthead-dark.svg",
    bg: "#1b1a18",
    border: "#34322d",
    ink: "#faf9f5",
    accent: "#e08a6b",
    accentSolid: "#d97757",
    meta: "#a6a39a",
    hairline: "#34322d",
    grainOpacity: 0.07,
    label: "SLsec — Prove. Learn. Evolve. Student-led cybersecurity research organization (dark)",
  },
};

function buildSvg(theme) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" role="img" aria-label="${theme.label}">
  <defs>
    <style>
      @font-face {
        font-family: "Lora";
        font-style: normal;
        font-weight: 500;
        src: url(data:font/woff2;base64,${font500}) format("woff2");
      }
      @font-face {
        font-family: "Lora";
        font-style: normal;
        font-weight: 600;
        src: url(data:font/woff2;base64,${font600}) format("woff2");
      }
      .wordmark {
        font-family: "Lora", Georgia, "Times New Roman", serif;
        font-weight: 600;
        font-size: 132px;
        letter-spacing: -2.5px;
        fill: ${theme.ink};
      }
      .tagline {
        font-family: "Lora", Georgia, "Times New Roman", serif;
        font-weight: 600;
        font-size: 29px;
        letter-spacing: 8px;
        fill: ${theme.accent};
      }
      .meta {
        font-family: "Lora", Georgia, "Times New Roman", serif;
        font-weight: 500;
        font-size: 20px;
        letter-spacing: 4.2px;
        fill: ${theme.meta};
      }
    </style>
    <clipPath id="card-clip">
      <rect x="1" y="1" width="${WIDTH - 2}" height="${HEIGHT - 2}" rx="26"/>
    </clipPath>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="11" stitchTiles="stitch" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
    </filter>
    <g id="mark">
      <rect width="104" height="104" rx="26" fill="${theme.accentSolid}"/>
      <g fill="none" stroke="${theme.bg}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" transform="scale(1.625)">
        <path d="M19 14h26M19 50h26"/>
        <path d="M23 14c0 11 9 14 9 18s-9 7-9 18M41 14c0 11-9 14-9 18s9 7 9 18"/>
      </g>
    </g>
  </defs>

  <!-- paper card -->
  <rect x="1" y="1" width="${WIDTH - 2}" height="${HEIGHT - 2}" rx="26" fill="${theme.bg}"/>
  <g clip-path="url(#card-clip)" aria-hidden="true">
    <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" filter="url(#grain)" opacity="${theme.grainOpacity}"/>
  </g>
  <rect x="1" y="1" width="${WIDTH - 2}" height="${HEIGHT - 2}" rx="26" fill="none" stroke="${theme.border}" stroke-width="2"/>

  <!-- brand block -->
  <use href="#mark" x="92" y="134"/>
  <text class="wordmark" x="226" y="230">SLsec</text>
  <text class="tagline" x="232" y="306">PROVE. LEARN. EVOLVE.</text>

  <!-- colophon -->
  <line x1="1086" y1="138" x2="1086" y2="302" stroke="${theme.hairline}" stroke-width="2"/>
  <rect x="1464" y="158" width="40" height="4" rx="2" fill="${theme.accentSolid}"/>
  <g class="meta" text-anchor="end">
    <text x="1504" y="210">STUDENT-LED</text>
    <text x="1504" y="252">CYBERSECURITY</text>
    <text x="1504" y="294">RESEARCH ORGANIZATION</text>
  </g>
</svg>
`;
}

for (const theme of Object.values(THEMES)) {
  const outFile = path.join(assetsDir, theme.file);
  fs.writeFileSync(outFile, buildSvg(theme), "utf8");
  const kb = (fs.statSync(outFile).size / 1024).toFixed(1);
  console.log(`wrote ${path.relative(process.cwd(), outFile)} (${kb} KB)`);
}
