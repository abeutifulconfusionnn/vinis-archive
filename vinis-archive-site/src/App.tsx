import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  RotateCcw,
  Plus,
  Trash2,
  Upload,
  Download,
  Sliders,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  MapPin,
  Instagram,
  Mail
} from 'lucide-react';

// ==========================================
// 1. LUXURY DARK EDITORIAL PALETTE & CONSTANTS
// ==========================================
const THEME = {
  bg: '#050505',
  surface: '#0B0B0B',
  surfaceElevated: '#121212',
  ink: '#F2F2F2',
  muted: '#858585',
  subtle: 'rgba(242, 242, 242, 0.24)',
  border: 'rgba(242, 242, 242, 0.12)',
  fontDisplay: "'Futura', 'Century Gothic', 'Avant Garde Gothic', 'Avant Garde', 'Helvetica Neue', sans-serif",
  fontBody: "'Helvetica Neue', 'Helvetica', Arial, sans-serif",
};

// Single adjustable ticker speed (pixels per second)
const TICKER_SPEED_PX_PER_SEC = 110;

const CATEGORIES = ['Archive', 'Editorial', 'Portraits', 'Motion', 'Personal Projects'];
const STORAGE_KEY = 'abeutifulconfusionnn_archive_v2';

// ==========================================
// 2. HIGH-CRAFT SVG EDITORIAL ARTWORKS
// (Matches the exact mood, layout & colors of each uploaded photo;
//  easily replaceable with real PNG uploads inside Studio CMS)
// ==========================================
const ArtworkSVG = ({ artworkId, className = '' }) => {
  switch (artworkId) {
    case 'pigeons-mural':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Pigeons & Mural / 246m">
          {/* Top Pink Sky with pigeons */}
          <rect x="0" y="0" width="800" height="500" fill="#F2D7E5" />
          <rect x="0" y="60" width="290" height="440" fill="#E8D8DE" stroke="#0B0D11" strokeWidth="1" opacity="0.7" />
          <rect x="20" y="210" width="95" height="95" fill="#C9D0D4" opacity="0.6" />
          {/* Pole */}
          <line x1="0" y1="150" x2="800" y2="195" stroke="#182A2E" strokeWidth="18" />
          <line x1="0" y1="146" x2="800" y2="191" stroke="#6FA3A6" strokeWidth="4" />
          {/* Pigeons silhouettes */}
          {[70, 130, 175, 250, 315, 405, 470, 535, 600, 665, 725].map((px, i) => (
            <g key={i} transform={`translate(${px}, ${142 + i * 3.8})`}>
              <ellipse cx="0" cy="-12" rx={14 + (i % 3) * 3} ry="18" fill={i % 2 === 0 ? '#11161A' : '#2C3A42'} />
              <circle cx={i % 2 === 0 ? 7 : -7} cy="-29" r="7" fill="#11161A" />
              <path d="M -5 5 L -8 18 M 5 5 L 7 18" stroke="#11161A" strokeWidth="2.5" />
            </g>
          ))}
          {/* Bottom silver night trails */}
          <rect x="0" y="500" width="800" height="500" fill="#1F242C" />
          <rect x="0" y="500" width="800" height="240" fill="#8C99A6" opacity="0.55" />
          <path d="M 0 790 Q 200 760 350 820 T 680 740 L 800 840" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 6" opacity="0.85" />
          <path d="M 20 820 Q 180 800 320 860 T 720 790" fill="none" stroke="#E6EEF5" strokeWidth="2" opacity="0.7" />
          <rect x="0" y="880" width="800" height="120" fill="#465362" opacity="0.5" />
          {/* Center inset photo: Industrial facade + blue graffiti face */}
          <g transform="translate(195, 235)">
            <rect width="410" height="530" fill="#8D9399" />
            <rect x="0" y="0" width="410" height="225" fill="#B5B8BA" />
            {/* Arched roof */}
            <path d="M 0 80 Q 65 20 130 80 Q 205 20 280 80 Q 345 20 410 80 L 410 0 L 0 0 Z" fill="#6F7478" />
            <rect x="20" y="100" width="140" height="125" fill="#4A5157" />
            {/* Two exhaust eyes */}
            <circle cx="240" cy="145" r="24" fill="#1A1D20" />
            <circle cx="240" cy="145" r="10" fill="#555A60" />
            <circle cx="315" cy="145" r="24" fill="#1A1D20" />
            <circle cx="315" cy="145" r="10" fill="#555A60" />
            {/* Blue wall mural */}
            <rect x="0" y="225" width="410" height="190" fill="#0B5EA8" />
            <rect x="105" y="255" width="190" height="145" fill="#D9D3C5" opacity="0.9" />
            {/* Teeth grin */}
            <rect x="168" y="305" width="64" height="32" rx="10" fill="#1A1D20" />
            <rect x="174" y="310" width="52" height="10" fill="#F2EFE9" />
            <rect x="176" y="324" width="48" height="8" fill="#F2EFE9" />
            {/* Parking Sign */}
            <rect x="102" y="175" width="44" height="44" rx="4" fill="#003D99" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="124" y="207" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontFamily="sans-serif" fontWeight="700">P</text>
            <line x1="124" y1="219" x2="142" y2="430" stroke="#222" strokeWidth="3" />
            {/* Asphalt */}
            <rect x="0" y="415" width="410" height="115" fill="#4B4D50" />
            <line x1="0" y1="460" x2="410" y2="460" stroke="#CFCBC2" strokeWidth="4" opacity="0.7" />
          </g>
        </svg>
      );

    case 'hearts-tide':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Hearts & Tide">
          {/* Top chain-link fence & pink hearts */}
          <rect x="0" y="0" width="800" height="500" fill="#7D7667" />
          <g opacity="0.28" stroke="#1E1C18" strokeWidth="3" fill="none">
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={`a${i}`} d={`M ${i * 60 - 100} 0 L ${i * 60 + 250} 500`} />
            ))}
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={`b${i}`} d={`M ${i * 60 + 250} 0 L ${i * 60 - 100} 500`} />
            ))}
          </g>
          {/* Neon pink hearts */}
          <path d="M 235 65 C 210 25 255 15 275 55 C 295 15 340 25 315 65 C 300 105 275 135 275 135 C 275 135 250 105 235 65 Z" fill="none" stroke="#FF82C4" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 495 55 C 470 15 515 5 535 45 C 555 5 600 15 575 55 C 560 95 535 125 535 125 C 535 125 510 95 495 55 Z" fill="none" stroke="#FF82C4" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 190 360 Q 400 120 620 315" fill="none" stroke="#FF82C4" strokeWidth="20" strokeLinecap="round" opacity="0.85" />
          {/* Bottom golden tide */}
          <rect x="0" y="500" width="800" height="500" fill="#E8BE3C" />
          <rect x="0" y="500" width="800" height="235" fill="#FFF1B8" opacity="0.7" />
          <rect x="0" y="735" width="800" height="265" fill="#C9A23C" opacity="0.55" />
          {/* Silhouettes on shore */}
          <path d="M 230 845 L 245 965 M 242 845 L 252 965 M 225 880 L 250 880" stroke="#181611" strokeWidth="14" strokeLinecap="round" />
          <circle cx="238" cy="832" r="10" fill="#181611" />
          <path d="M 560 805 L 552 870 M 568 805 L 578 870 M 552 830 L 580 830" stroke="#181611" strokeWidth="11" strokeLinecap="round" />
          <circle cx="564" cy="793" r="8" fill="#181611" />
          {/* Center inset: hands + freesias */}
          <g transform="translate(195, 235)">
            <rect width="410" height="530" fill="#3B3A40" />
            <rect x="0" y="0" width="410" height="165" fill="#C94B38" opacity="0.75" />
            {/* Hands with tattoo */}
            <rect x="195" y="0" width="125" height="90" rx="22" fill="#E5A996" />
            <circle cx="255" cy="40" r="12" fill="none" stroke="#1E1D21" strokeWidth="2.5" />
            <circle cx="255" cy="40" r="3" fill="#1E1D21" />
            <rect x="305" y="0" width="105" height="100" rx="22" fill="#D99885" />
            {/* Backpack strap */}
            <path d="M 140 160 L 380 180 L 340 530 L 120 530 Z" fill="#1E2436" />
            {/* White freesias cluster */}
            {[
              [210, 315], [240, 335], [185, 355], [220, 375], [260, 385],
              [195, 405], [235, 420], [175, 430], [215, 450]
            ].map(([fx, fy], idx) => (
              <circle key={idx} cx={fx} cy={fy} r={20 + (idx % 3) * 4} fill={idx % 2 === 0 ? '#F7F3E6' : '#E3DEC8'} />
            ))}
          </g>
        </svg>
      );

    case 'lol-sucker':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="LOL Sucker / Green Room">
          {/* Top yellow wall graffiti */}
          <rect x="0" y="0" width="800" height="500" fill="#D1952C" />
          <rect x="0" y="0" width="235" height="160" fill="#211F24" />
          <rect x="570" y="0" width="230" height="160" fill="#1D2245" />
          <rect x="0" y="310" width="800" height="190" fill="#7D5A20" />
          <text x="275" y="88" fill="#0B0D11" fontSize="92" fontFamily="sans-serif" fontWeight="900">LOL</text>
          <text x="240" y="215" fill="#0B0D11" fontSize="86" fontFamily="sans-serif" fontWeight="700">sucker</text>
          {/* Bottom coastal dusk */}
          <rect x="0" y="500" width="800" height="500" fill="#26649E" />
          <rect x="0" y="715" width="800" height="75" fill="#F2B824" opacity="0.85" />
          <rect x="0" y="790" width="800" height="210" fill="#595B66" />
          <path d="M 0 820 Q 400 790 640 830 L 640 900 L 0 900 Z" fill="#C9A55A" opacity="0.6" />
          {/* Center inset: Neon green DJ */}
          <g transform="translate(195, 235)">
            <rect width="410" height="530" fill="#2B6B0D" />
            <circle cx="160" cy="240" r="185" fill="#3CC40E" opacity="0.55" />
            {/* DJ silhouette & balaclava */}
            <path d="M 0 210 C 40 205 110 235 130 330 L 180 410 L 0 430 Z" fill="#121712" />
            <ellipse cx="115" cy="145" rx="68" ry="86" fill="#232B2E" />
            {/* Neon light on face */}
            <path d="M 115 62 C 165 70 185 115 180 165 C 175 205 140 225 115 225 Z" fill="#3EF22E" opacity="0.45" />
            <ellipse cx="95" cy="145" rx="14" ry="8" fill="#0A0D0A" />
            <ellipse cx="145" cy="148" rx="14" ry="8" fill="#0A0D0A" />
            <ellipse cx="122" cy="195" rx="16" ry="12" fill="#0A0D0A" />
            {/* Headphones */}
            <path d="M 42 135 C 40 50 185 45 190 135" fill="none" stroke="#0B0D11" strokeWidth="14" />
            {/* Arm & decks */}
            <path d="M 110 380 L 295 395 L 305 455 L 85 445 Z" fill="#3A2E20" />
            <rect x="40" y="450" width="370" height="80" fill="#0D120F" />
            {[95, 130, 175, 210, 265, 310].map((lx, i) => (
              <circle key={i} cx={lx} cy={485 + (i % 2) * 14} r="6" fill={i % 3 === 0 ? '#FFCC00' : i % 3 === 1 ? '#00BFFF' : '#3EF22E'} />
            ))}
          </g>
        </svg>
      );

    case 'night-flare':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Night Flare">
          <rect width="800" height="1000" fill="#FFFFFF" />
          <g transform="translate(195, 245)">
            <rect width="410" height="510" fill="#170E05" />
            {/* Smoke glow */}
            <circle cx="195" cy="145" r="145" fill="#9E3B08" opacity="0.55" />
            <circle cx="185" cy="135" r="95" fill="#B5C4FF" opacity="0.92" />
            <circle cx="170" cy="115" r="65" fill="#DCE6FF" />
            <circle cx="335" cy="30" r="10" fill="#B5C4FF" />
            {/* Flare stick */}
            <rect x="148" y="210" width="22" height="125" transform="rotate(-10 159 272)" fill="#D9D9FF" />
            {/* Hands raised */}
            <path d="M 0 510 L 95 320 L 175 290 L 195 345 L 115 435 L 85 510 Z" fill="#1F2418" />
            <path d="M 225 460 L 255 375 L 285 360 L 265 405 L 295 405 L 270 465 Z" fill="#2A1B10" />
            <circle cx="290" cy="340" r="6" fill="#FF6600" />
          </g>
        </svg>
      );

    case 'tagus-gulls':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Tagus Gulls">
          <rect width="800" height="1000" fill="#FFFFFF" />
          <g transform="translate(50, 65)">
            <rect width="700" height="870" fill="#E8C6AE" />
            <rect x="0" y="0" width="700" height="420" fill="#6F8EA3" opacity="0.7" />
            <rect x="0" y="420" width="700" height="450" fill="#7D8C99" />
            {/* Low sun */}
            <circle cx="620" cy="390" r="78" fill="#FFF8E3" />
            {/* Distant factory silhouette */}
            <rect x="260" y="370" width="46" height="46" fill="#3E4952" />
            <rect x="306" y="390" width="75" height="26" fill="#3E4952" />
            {/* River embankment */}
            <polygon points="150,870 700,480 700,870" fill="#7A6B62" />
            <line x1="150" y1="870" x2="700" y2="480" stroke="#E0A55C" strokeWidth="6" />
            {/* Flying gulls */}
            {[
              [340, 440, 1.3], [140, 490, 0.9], [220, 560, 0.85], [430, 505, 0.8],
              [510, 425, 0.75], [320, 600, 0.8], [180, 430, 0.65], [580, 460, 0.6]
            ].map(([gx, gy, s], i) => (
              <path
                key={i}
                transform={`translate(${gx}, ${gy}) scale(${s})`}
                d="M -36 0 Q -14 -14 0 0 Q 14 -14 36 0"
                fill="none"
                stroke="#14181D"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ))}
          </g>
        </svg>
      );

    case 'blue-hour-pier':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Blue Hour Pier">
          <rect width="800" height="1000" fill="#FFFFFF" />
          <g transform="translate(40, 50)">
            <rect width="720" height="900" fill="#0B77C2" />
            <rect x="0" y="340" width="720" height="190" fill="#899FC4" />
            <rect x="0" y="455" width="720" height="105" fill="#D99BA8" opacity="0.8" />
            {/* River */}
            <rect x="0" y="560" width="720" height="340" fill="#465D78" />
            {/* Wooden pier */}
            <polygon points="0,635 495,620 420,695 0,715" fill="#B58E63" />
            <rect x="0" y="645" width="420" height="55" fill="#2A2622" opacity="0.65" />
            {/* Silhouettes */}
            <circle cx="400" cy="585" r="7" fill="#18191D" />
            <rect x="392" y="592" width="16" height="38" fill="#18191D" />
            <circle cx="255" cy="672" r="7" fill="#D9CFC1" />
            <path d="M 245 680 L 265 680 L 270 728 L 240 728 Z" fill="#D9CFC1" />
            {/* Rocks */}
            <rect x="0" y="715" width="520" height="185" fill="#32363A" />
            <rect x="375" y="730" width="125" height="120" rx="18" fill="#4D4B47" />
          </g>
        </svg>
      );

    case 'reflection-sequence':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Reflection Sequence I">
          <rect width="800" height="1000" fill="#FFFFFF" />
          <g transform="translate(115, 145)">
            {/* 4 horizontal strips */}
            <rect x="0" y="0" width="570" height="295" fill="#5D6B5F" />
            <circle cx="155" cy="195" r="55" fill="none" stroke="#1E241E" strokeWidth="6" />
            <circle cx="290" cy="210" r="50" fill="none" stroke="#2D4A38" strokeWidth="8" />
            <rect x="440" y="0" width="130" height="295" fill="#4D7838" opacity="0.55" />

            <rect x="0" y="295" width="570" height="140" fill="#8C7E6A" />
            <rect x="190" y="340" width="210" height="95" fill="#3C3B38" opacity="0.7" />

            <rect x="0" y="435" width="570" height="140" fill="#6F7A61" />
            <rect x="260" y="435" width="310" height="140" fill="#4B6947" opacity="0.6" />

            <rect x="0" y="575" width="570" height="140" fill="#9E9788" />
            <rect x="95" y="615" width="240" height="90" fill="#6A6254" opacity="0.65" />

            {/* Subtle divider lines */}
            <line x1="0" y1="295" x2="570" y2="295" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
            <line x1="0" y1="435" x2="570" y2="435" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
            <line x1="0" y1="575" x2="570" y2="575" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
          </g>
        </svg>
      );

    case 'glass-scratches':
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Glass Scratches">
          <rect width="800" height="1000" fill="#FFFFFF" />
          <g transform="translate(105, 120)">
            <rect x="0" y="0" width="590" height="315" fill="#D9D5C9" />
            <rect x="0" y="0" width="45" height="315" fill="#E3B23C" />
            {/* Blurred figure */}
            <rect x="260" y="130" width="55" height="145" rx="20" fill="#3B4D3E" opacity="0.65" />
            <circle cx="285" cy="112" r="18" fill="#5A5348" opacity="0.65" />

            <rect x="0" y="315" width="590" height="150" fill="#CBC8BF" />
            <rect x="0" y="465" width="590" height="145" fill="#BDB9AD" />
            <rect x="0" y="610" width="590" height="150" fill="#C9C3B4" />

            {/* Scratch lines */}
            <path d="M 110 20 L 210 315 M 160 0 L 290 315 M 315 30 L 245 315 M 40 315 L 180 610 M 220 315 L 140 610" stroke="#FFFFFF" strokeWidth="5" opacity="0.7" />
            <path d="M 90 120 Q 170 220 260 290 M 320 140 L 380 420" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.6" />
          </g>
        </svg>
      );

    case 'condensation-study':
    default:
      return (
        <svg viewBox="0 0 800 1000" className={`w-full h-full object-cover block ${className}`} aria-label="Condensation Study">
          <rect width="800" height="1000" fill="#FFFFFF" />
          <g transform="translate(28, 35)">
            <rect width="744" height="930" fill="#0B77C2" />
            <rect x="0" y="230" width="744" height="390" fill="#E3CE9E" opacity="0.88" />
            <rect x="0" y="620" width="744" height="310" fill="#5E6E78" />
            {/* Blurred plant silhouettes */}
            <ellipse cx="180" cy="760" rx="150" ry="70" fill="#21402B" opacity="0.65" />
            <ellipse cx="520" cy="790" rx="185" ry="95" fill="#1F3829" opacity="0.55" />
            <ellipse cx="320" cy="540" rx="115" ry="60" fill="#6F746A" opacity="0.5" />
            {/* Subtle condensation dots */}
            {Array.from({ length: 48 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 97) % 720 + 12}
                cy={(i * 173) % 900 + 15}
                r={(i % 4) + 1.5}
                fill="#FFFFFF"
                opacity="0.38"
              />
            ))}
          </g>
        </svg>
      );
  }
};

// ==========================================
// 3. SEEDED ARCHIVE PROJECTS
// ==========================================
const DEFAULT_PROJECTS = [
  {
    id: 'p1',
    code: '120-HQ / 01',
    title: 'Pigeons & AOL',
    category: 'Editorial',
    year: '2026',
    tapeLength: 'SP 120 min.',
    frames: '03',
    artworkId: 'pigeons-mural',
    imageUrl: null,
    fileName: '4.png',
    aspect: 'portrait',
    description: 'Street collage: pigeons lined up on a pink building rail, blue mural with angry face and "P" sign, and white light trails below.',
    showOnCanvas: true,
    canvas: { x: 80, y: 90, width: 320 }
  },
  {
    id: 'p2',
    code: '120-HQ / 02',
    title: 'White Bouquet & Golden Tide',
    category: 'Personal Projects',
    year: '2026',
    tapeLength: 'LP 240 min.',
    frames: '03',
    artworkId: 'hearts-tide',
    imageUrl: null,
    fileName: '5.png',
    aspect: 'portrait',
    description: 'Pink painted hearts on metal shutter, tattooed hand with white flowers, and golden beach silhouettes.',
    showOnCanvas: true,
    canvas: { x: 480, y: 40, width: 290 }
  },
  {
    id: 'p3',
    code: '120-HQ / 03',
    title: 'LOL Sucker / Green Mask DJ',
    category: 'Portraits',
    year: '2026',
    tapeLength: 'SP 120 min.',
    frames: '03',
    artworkId: 'lol-sucker',
    imageUrl: null,
    fileName: '6.png',
    aspect: 'portrait',
    description: 'Orange graffiti "LOL sucker", masked DJ in green neon light, and golden sunset shoreline.',
    showOnCanvas: true,
    canvas: { x: 860, y: 170, width: 330 }
  },
  {
    id: 'p4',
    code: '120-HQ / 04',
    title: 'Blue Flare',
    category: 'Motion',
    year: '2026',
    tapeLength: 'EP 360 min.',
    frames: '01',
    artworkId: 'night-flare',
    imageUrl: null,
    fileName: '13.png',
    aspect: 'square',
    description: 'Bright blue/violet burning flare held up in dark night crowd with orange smoke.',
    showOnCanvas: true,
    canvas: { x: 260, y: 540, width: 270 }
  },
  {
    id: 'p5',
    code: '120-HQ / 05',
    title: 'Gulls at Dawn',
    category: 'Editorial',
    year: '2026',
    tapeLength: 'SP 120 min.',
    frames: '01',
    artworkId: 'tagus-gulls',
    imageUrl: null,
    fileName: '14.png',
    aspect: 'portrait',
    description: 'Golden sunrise over the river/sea with dozens of seagulls flying and perched on stone wall.',
    showOnCanvas: true,
    canvas: { x: 620, y: 520, width: 300 }
  },
  {
    id: 'p6',
    code: '120-HQ / 06',
    title: 'Blue Hour Pier',
    category: 'Personal Projects',
    year: '2026',
    tapeLength: 'LP 240 min.',
    frames: '01',
    artworkId: 'blue-hour-pier',
    imageUrl: null,
    fileName: '15.png',
    aspect: 'portrait',
    description: 'Deep blue-to-pink twilight sky over wooden pier and people by the rocky shore.',
    showOnCanvas: true,
    canvas: { x: 1020, y: 640, width: 290 }
  },
  {
    id: 'p7',
    code: '120-HQ / 07',
    title: 'Window Reflection / Cyclist',
    category: 'Motion',
    year: '2026',
    tapeLength: 'SP 120 min.',
    frames: '04',
    artworkId: 'reflection-sequence',
    imageUrl: null,
    fileName: '16.png',
    aspect: 'portrait',
    description: 'Layered horizontal strip collage of someone eating at a table reflected through a shop window with a bicycle.',
    showOnCanvas: true,
    canvas: { x: 1280, y: 120, width: 300 }
  },
  {
    id: 'p8',
    code: '120-HQ / 08',
    title: 'Scratched Glass',
    category: 'Editorial',
    year: '2026',
    tapeLength: 'SP 120 min.',
    frames: '04',
    artworkId: 'glass-scratches',
    imageUrl: null,
    fileName: '17.png',
    aspect: 'portrait',
    description: 'Layered horizontal strip collage of a passerby behind white-painted/scratched glass.',
    showOnCanvas: true,
    canvas: { x: 1400, y: 560, width: 270 }
  },
  {
    id: 'p9',
    code: '120-HQ / 09',
    title: 'Condensation',
    category: 'Personal Projects',
    year: '2026',
    tapeLength: 'EP 360 min.',
    frames: '01',
    artworkId: 'condensation-study',
    imageUrl: null,
    fileName: '20.png',
    aspect: 'portrait',
    description: 'Soft blue and warm yellow frosted/foggy glass with droplets and blurred green foliage behind.',
    showOnCanvas: true,
    canvas: { x: 40, y: 740, width: 240 }
  }
];

// Render either the uploaded user PNG or the curated SVG artwork
const ProjectMedia = ({ project, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover block ${className}`}
      />
    );
  }
  if (project.fileName && !imgFailed) {
    return (
      <img
        src={project.fileName}
        alt={project.title}
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover block ${className}`}
      />
    );
  }
  return <ArtworkSVG artworkId={project.artworkId} className={className} />;
};

// ==========================================
// 4. MAIN APP COMPONENT
// ==========================================
export default function App() {
  // Load persisted projects from localStorage or default seed
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.error('Failed to load archive from localStorage', err);
    }
    return DEFAULT_PROJECTS;
  });

  // Navigation & UI state
  const [route, setRoute] = useState('Home'); // Home | Archive | Editorial | Portraits | Motion | Personal Projects | Info | CMS
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState(false);
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // CMS state
  const [editingId, setEditingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const marqueeScrollRef = useRef<HTMLDivElement | null>(null);
  const tickerTrackRef = useRef<HTMLDivElement | null>(null);
  const [tickerDurationSec, setTickerDurationSec] = useState(42);
  const [openingOrigin, setOpeningOrigin] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const [transitionMode, setTransitionMode] = useState('idle');
  const transitionImageRef = useRef<HTMLDivElement | null>(null);
  const galleryImageRef = useRef<HTMLDivElement | null>(null);
  const originalImageRectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);
  const closeInProgressRef = useRef(false);
  const toastTimeoutRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimeoutRef.current ?? undefined);
    toastTimeoutRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Persist archive changes locally. Uploaded images are stored as data URLs.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (err) {
      console.error('Could not persist archive locally. Image storage may exceed browser quota.', err);
      setToast('Storage limit reached. Export a backup or use smaller images.');
    }
  }, [projects]);

  // Measure half-track width so ticker moves at exact TICKER_SPEED_PX_PER_SEC
  useEffect(() => {
    if (route !== 'Home') return;
    const measure = () => {
      if (!tickerTrackRef.current) return;
      const halfWidth = tickerTrackRef.current.scrollWidth / 2;
      if (halfWidth > 0) {
        setTickerDurationSec(halfWidth / TICKER_SPEED_PX_PER_SEC);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [route, projects]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxZoom) setLightboxZoom(false);
        else if (activeProjectId) { setActiveProjectId(null); setOpeningOrigin(null); setTransitionMode('idle'); setIsMarqueePaused(false); }
        else if (menuOpen) setMenuOpen(false);
      } else if (activeProjectId && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const idx = projects.findIndex((p) => p.id === activeProjectId);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % projects.length
            : (idx - 1 + projects.length) % projects.length;
        setOpeningOrigin(null);
        setActiveProjectId(projects[nextIdx].id);
        setLightboxZoom(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProjectId, menuOpen, lightboxZoom, projects]);

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || null,
    [projects, activeProjectId]
  );

  const openProject = (event, projectId) => {
    const rect = event?.currentTarget?.getBoundingClientRect?.();
    if (rect) {
      const origin = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      originalImageRectRef.current = origin;
      setOpeningOrigin(origin);
      setTransitionMode('open');
    } else {
      originalImageRectRef.current = null;
      setOpeningOrigin(null);
      setTransitionMode('idle');
    }
    setIsMarqueePaused(true);
    setLightboxZoom(false);
    setActiveProjectId(projectId);
  };

  // Morph the clicked thumbnail into the destination image instead of abruptly
  // replacing the page. A second, reverse FLIP animation returns it to its origin.
  useEffect(() => {
    if (transitionMode !== 'open' || !activeProject || !openingOrigin || !transitionImageRef.current || !galleryImageRef.current) return;
    const frame = window.requestAnimationFrame(() => {
      const target = galleryImageRef.current?.getBoundingClientRect();
      const floating = transitionImageRef.current;
      if (!target || !floating) {
        setOpeningOrigin(null);
        setTransitionMode('idle');
        return;
      }
      const animation = floating.animate([
        { left: `${openingOrigin.left}px`, top: `${openingOrigin.top}px`, width: `${openingOrigin.width}px`, height: `${openingOrigin.height}px`, borderRadius: '0px' },
        { left: `${target.left}px`, top: `${target.top}px`, width: `${target.width}px`, height: `${target.height}px`, borderRadius: '0px' }
      ], { duration: 760, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
      animation.onfinish = () => {
        setOpeningOrigin(null);
        setTransitionMode('idle');
      };
      animation.oncancel = () => {
        setOpeningOrigin(null);
        setTransitionMode('idle');
      };
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeProjectId, openingOrigin, transitionMode]);

  useEffect(() => {
    if (transitionMode !== 'close' || !activeProject || !openingOrigin || !transitionImageRef.current) return;
    const frame = window.requestAnimationFrame(() => {
      const floating = transitionImageRef.current;
      const origin = originalImageRectRef.current;
      if (!floating || !origin) {
        setActiveProjectId(null);
        setOpeningOrigin(null);
        setTransitionMode('idle');
        setIsMarqueePaused(false);
        closeInProgressRef.current = false;
        return;
      }
      const animation = floating.animate([
        { left: `${openingOrigin.left}px`, top: `${openingOrigin.top}px`, width: `${openingOrigin.width}px`, height: `${openingOrigin.height}px` },
        { left: `${origin.left}px`, top: `${origin.top}px`, width: `${origin.width}px`, height: `${origin.height}px` }
      ], { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
      animation.onfinish = () => {
        setActiveProjectId(null);
        setOpeningOrigin(null);
        setTransitionMode('idle');
        setLightboxZoom(false);
        setIsMarqueePaused(false);
        closeInProgressRef.current = false;
      };
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeProjectId, openingOrigin, transitionMode]);

  const closeProject = () => {
    if (closeInProgressRef.current) return;
    const target = galleryImageRef.current?.getBoundingClientRect();
    const origin = originalImageRectRef.current;
    if (activeProject && origin && target) {
      closeInProgressRef.current = true;
      setOpeningOrigin({ left: target.left, top: target.top, width: target.width, height: target.height });
      setTransitionMode('close');
      setLightboxZoom(false);
      return;
    }
    setActiveProjectId(null);
    setOpeningOrigin(null);
    setTransitionMode('idle');
    setLightboxZoom(false);
    setIsMarqueePaused(false);
  };

  const activeProjectIndex = useMemo(
    () => (activeProject ? projects.findIndex((p) => p.id === activeProject.id) : -1),
    [projects, activeProject]
  );

  const marqueeProjects = useMemo(
    () => projects.filter((p) => p.showOnCanvas),
    [projects]
  );

  const filteredCategoryProjects = useMemo(() => {
    if (route === 'Archive') return projects;
    return projects.filter((p) => p.category === route);
  }, [projects, route]);

  // Varied widths & aspect ratios with visually balanced heights
  const getMarqueeFrameClass = (index) => {
    const pattern = [
      'h-[54vh] sm:h-[60vh] aspect-[4/5]',
      'h-[46vh] sm:h-[52vh] aspect-[3/4]',
      'h-[50vh] sm:h-[56vh] aspect-[1/1]',
      'h-[56vh] sm:h-[62vh] aspect-[4/5]',
      'h-[44vh] sm:h-[50vh] aspect-[4/3]',
    ];
    return pattern[index % pattern.length];
  };

  // ==========================================
  // 5. STUDIO CMS HANDLERS
  // ==========================================
  const handleAddProject = () => {
    const nextNum = String(projects.length + 1).padStart(2, '0');
    const newProj = {
      id: `p_${Date.now()}`,
      code: `120-HQ / ${nextNum}`,
      title: 'Untitled Archive Entry',
      category: 'Personal Projects',
      year: '2026',
      tapeLength: 'SP 120 min.',
      frames: '01',
      artworkId: 'condensation-study',
      imageUrl: null,
      aspect: 'portrait',
      description: 'Nova entrada no arquivo. Carregue uma fotografia e edite a descrição aqui no Studio CMS.',
      showOnCanvas: true,
      canvas: { x: 220 + (projects.length % 4) * 180, y: 180 + (projects.length % 3) * 140, width: 280 }
    };
    setProjects((prev) => [newProj, ...prev]);
    setEditingId(newProj.id);
    showToast('Novo projeto criado no arquivo');
  };

  const handleUpdateProject = (id, patch) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const handleDeleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) setEditingId(null);
    if (activeProjectId === id) setActiveProjectId(null);
    showToast('Projeto removido');
  };

  const handleUploadImage = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      handleUpdateProject(id, { imageUrl: ev.target.result });
      showToast('Fotografia carregada e guardada localmente');
    };
    reader.readAsDataURL(file);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vinis-archive-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON exportado');
  };

  const handleImportJSON = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          setProjects(parsed);
          showToast('Arquivo importado com sucesso');
        }
      } catch {
        showToast('Erro ao ler ficheiro JSON');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = () => {
    setProjects(DEFAULT_PROJECTS);
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { console.error(err); }
    setEditingId(null);
    showToast('Arquivo reposto para os valores originais');
  };

  const copyEmail = () => {
    const email = 'studio@abeutifulconfusionnn.archive';
    navigator.clipboard?.writeText(email).catch(() => {});
    showToast(`Email copiado: ${email}`);
  };

  const navigateTo = (target) => {
    setRoute(target);
    setMenuOpen(false);
    setActiveProjectId(null);
    setLightboxZoom(false);
  };

  // ==========================================
  // 6. RENDER
  // ==========================================
  return (
    <div
      className="h-screen w-screen overflow-hidden flex flex-col selection:bg-[#F4F4F1] selection:text-[#060606] relative"
      style={{
        backgroundColor: THEME.bg,
        color: THEME.ink,
        fontFamily: THEME.fontBody,
      }}
    >
      {/* Inline CSS for seamless infinite horizontal ticker & reduced motion */}
      <style>{`
        @keyframes editorialMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes archiveOverlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation-name: editorialMarquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .marquee-track.is-paused {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>

      {/* PERSISTENT MINIMAL LUXURY HEADER */}
      <header
        className="fixed top-0 left-0 right-0 z-40 pt-[28px] pb-4 flex items-center justify-between"
        style={{
          backgroundColor: THEME.bg,
          paddingLeft: '4.5vw',
          paddingRight: '4.5vw',
        }}
      >
        <button
          onClick={() => navigateTo('Home')}
          className="text-left focus:outline-none group flex items-baseline gap-3"
          style={{ fontFamily: THEME.fontDisplay }}
        >
          <span
            className="font-normal uppercase"
            style={{ fontSize: 'clamp(13px, 1.1vw, 16px)', letterSpacing: '0.08em' }}
          >
            VINI'S ARCHIVE
          </span>
        </button>

        {/* Desktop Minimal Horizontal Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
          {['Archive', 'Editorial', 'Portraits', 'Motion', 'Info'].map((item) => {
            const isActive = route === item;
            return (
              <button
                key={item}
                onClick={() => navigateTo(item)}
                className={`transition-opacity focus:outline-none ${
                  isActive ? 'opacity-100 underline underline-offset-8 decoration-[0.5px]' : 'opacity-60 hover:opacity-100'
                }`}
                style={{ fontSize: 'clamp(10px, 0.8vw, 12px)', letterSpacing: '0.08em' }}
              >
                {item}
              </button>
            );
          })}
          <button
            onClick={() => navigateTo('CMS')}
            className={`pl-4 border-l transition-opacity focus:outline-none ${
              route === 'CMS' ? 'opacity-100' : 'opacity-50 hover:opacity-100'
            }`}
            style={{ borderColor: THEME.border, fontSize: 'clamp(10px, 0.8vw, 12px)', letterSpacing: '0.08em' }}
          >
            CMS
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden opacity-85 hover:opacity-100 focus:outline-none"
          style={{ fontSize: '11px', letterSpacing: '0.08em' }}
          aria-expanded={menuOpen}
          aria-label="Toggle Menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      {/* MOBILE FULLSCREEN MENU OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between p-6"
          style={{ backgroundColor: THEME.bg, color: THEME.ink }}
        >
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: THEME.border }}>
            <span className="text-[11px] uppercase tracking-[0.22em]" style={{ fontFamily: THEME.fontDisplay }}>
              VINI'S ARCHIVE
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-[10px] uppercase tracking-[0.22em] opacity-70"
            >
              CLOSE
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" style={{ fontFamily: THEME.fontDisplay }}>
            {['Home', 'Archive', 'Editorial', 'Portraits', 'Motion', 'Personal Projects', 'Info', 'CMS'].map((item, idx) => (
              <button
                key={item}
                onClick={() => navigateTo(item)}
                className="flex items-baseline gap-4 text-left"
              >
                <span className="text-[10px] opacity-35 tracking-widest">0{idx + 1}</span>
                <span className={`text-2xl uppercase tracking-[0.14em] ${route === item ? 'opacity-100' : 'opacity-65'}`}>
                  {item === 'CMS' ? 'STUDIO CMS' : item}
                </span>
              </button>
            ))}
          </nav>

          <div className="border-t pt-4 text-[10px] uppercase tracking-[0.18em] opacity-40" style={{ borderColor: THEME.border }}>
            LISBON, PORTUGAL — VINI'S ARCHIVE
          </div>
        </div>
      )}

      {/* ==========================================
          VIEW 1: HOMEPAGE — INFINITE HORIZONTAL TICKER
          ========================================== */}
      {route === 'Home' && (
        <main className="flex-1 pt-[76px] flex flex-col justify-between relative overflow-hidden">
          {/* Seamless Infinite Horizontal Photographic Ticker */}
          <div
            ref={marqueeScrollRef}
            className="flex-1 flex items-center overflow-x-auto md:overflow-hidden no-scrollbar touch-pan-x"
            onMouseEnter={() => setIsMarqueePaused(true)}
            onMouseLeave={() => setIsMarqueePaused(false)}
          >
            <div
              ref={tickerTrackRef}
              className={`marquee-track items-center gap-[18px] sm:gap-[22px] ${isMarqueePaused ? 'is-paused' : ''}`}
              style={{
                animationDuration: `${tickerDurationSec}s`,
                paddingLeft: '4.5vw',
                paddingRight: '4.5vw',
              }}
            >
              {[...marqueeProjects, ...marqueeProjects].map((project, idx) => (
                <article
                  key={`${project.id}-${idx}`}
                  onClick={(event) => openProject(event, project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') openProject(event, project.id); }}
                  className={`shrink-0 group cursor-pointer relative ${getMarqueeFrameClass(idx)}`}
                >
                  <div className="w-full h-full overflow-hidden bg-[#0D0D0D]">
                    <ProjectMedia
                      project={project}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="truncate" style={{ fontSize: 'clamp(10px, 0.78vw, 11px)', letterSpacing: '0.04em' }}>
                      {project.title}
                    </span>
                    <span className="shrink-0" style={{ color: THEME.muted, fontSize: '10px', letterSpacing: '0.04em' }}>
                      {project.year}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Discreet Bottom Corner Metadata */}
          <div
            className="h-12 flex items-center justify-between"
            style={{
              paddingLeft: '4.5vw',
              paddingRight: '4.5vw',
              color: THEME.muted,
              fontSize: 'clamp(10px, 0.78vw, 11px)',
              letterSpacing: '0.06em',
            }}
          >
            <span>VINI'S ARCHIVE — {marqueeProjects.length} works</span>
            <button
              onClick={() => navigateTo('Archive')}
              className="hover:text-[#F2F2F2] transition-colors flex items-center gap-1.5"
            >
              {isMarqueePaused ? 'Paused' : 'Index'}
              <ArrowRight size={12} />
            </button>
          </div>
        </main>
      )}

      {/* ==========================================
          VIEW 2: HORIZONTAL CATEGORY & ARCHIVE STRIP
          ========================================== */}
      {CATEGORIES.includes(route) && (
        <main className="flex-1 pt-[76px] flex flex-col justify-between overflow-hidden">
          <div
            className="pt-4 pb-5 flex flex-wrap items-end justify-between gap-4 border-b"
            style={{ borderColor: THEME.border, paddingLeft: '4.5vw', paddingRight: '4.5vw' }}
          >
            <div>
              <p className="mb-1.5" style={{ color: THEME.muted, fontSize: 'clamp(10px, 0.78vw, 11px)', letterSpacing: '0.06em' }}>
                {filteredCategoryProjects.length} entries
              </p>
              <h1
                className="font-normal"
                style={{
                  fontFamily: THEME.fontDisplay,
                  fontSize: 'clamp(36px, 4.8vw, 68px)',
                  lineHeight: 1.0,
                  letterSpacing: '-0.01em',
                }}
              >
                {route}
              </h1>
            </div>
            <div className="flex flex-wrap gap-5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => navigateTo(cat)}
                  className={`transition-opacity ${
                    route === cat ? 'opacity-100 underline underline-offset-8 decoration-[0.5px]' : 'opacity-50 hover:opacity-100'
                  }`}
                  style={{ fontSize: 'clamp(10px, 0.8vw, 12px)', letterSpacing: '0.06em' }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Scroll Strip of Category Works */}
          <div
            className="flex-1 flex items-center overflow-x-auto no-scrollbar py-8 gap-[20px] sm:gap-[28px] touch-pan-x"
            style={{ paddingLeft: '4.5vw', paddingRight: '4.5vw' }}
          >
            {filteredCategoryProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={(event) => openProject(event, project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') openProject(event, project.id); }}
                className="shrink-0 group cursor-pointer w-[72vw] sm:w-[340px] md:w-[380px]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#0D0D0D]">
                  <ProjectMedia
                    project={project}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <div>
                    <h2
                      className="font-normal group-hover:underline underline-offset-4"
                      style={{ fontFamily: THEME.fontDisplay, fontSize: 'clamp(18px, 1.5vw, 22px)', lineHeight: 1.15 }}
                    >
                      {project.title}
                    </h2>
                    <p className="mt-1" style={{ color: THEME.muted, fontSize: 'clamp(10px, 0.78vw, 11px)', letterSpacing: '0.04em' }}>
                      {project.category} — {project.year}
                    </p>
                  </div>
                  <span style={{ color: THEME.muted, fontSize: '10px' }}>0{idx + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {/* ==========================================
          VIEW 3: INFO PAGE (HORIZONTAL SPLIT)
          ========================================== */}
      {route === 'Info' && (
        <main className="flex-1 pt-14 overflow-y-auto md:overflow-hidden">
          <div className="h-full max-w-6xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="md:col-span-5">
              <div className="aspect-[4/5] overflow-hidden bg-[#111]">
                <ArtworkSVG artworkId="lol-sucker" />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.2em]" style={{ color: THEME.muted }}>
                PORTRAIT — LISBON, PORTUGAL
              </p>
            </div>

            <div className="md:col-span-7 flex flex-col justify-center gap-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] mb-3" style={{ color: THEME.muted }}>
                  BIOGRAPHY
                </p>
                <h1
                  className="text-2xl sm:text-3xl uppercase tracking-[0.12em] font-medium mb-5"
                  style={{ fontFamily: THEME.fontDisplay }}
                >
                  VINI'S ARCHIVE
                </h1>
                <p className="text-base sm:text-lg leading-relaxed font-light opacity-90 max-w-xl">
                  Artista visual multidisciplinar, interessado em fotografia, design e diferentes formas de expressão criativa. Exploro o quotidiano através de um olhar espontâneo, registando a vida sob a minha própria perspetiva.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-b py-6" style={{ borderColor: THEME.border }}>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: THEME.muted }}>
                    DISCIPLINES
                  </p>
                  <p className="text-xs leading-relaxed opacity-85">
                    Photography<br />
                    Visual Direction<br />
                    Collage & Mixed Media<br />
                    Motion & Sequencing
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: THEME.muted }}>
                    LOCATION
                  </p>
                  <p className="text-xs leading-relaxed opacity-85 flex items-center gap-1.5">
                    <MapPin size={12} /> Lisbon, Portugal
                  </p>
                  <p className="text-[10px] opacity-45 mt-1 tracking-widest">
                    38.7223° N, 9.1393° W
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={copyEmail}
                  className="flex items-center gap-2 px-5 py-2.5 border text-[10px] uppercase tracking-[0.2em] hover:bg-[#F4F4F1] hover:text-[#060606] transition-colors"
                  style={{ borderColor: THEME.ink }}
                >
                  <Mail size={13} />
                  Copy Email
                  <Copy size={11} />
                </button>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 border text-[10px] uppercase tracking-[0.2em] hover:bg-[#F4F4F1] hover:text-[#060606] transition-colors"
                  style={{ borderColor: THEME.border }}
                >
                  <Instagram size={13} />
                  Instagram
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==========================================
          VIEW 4: BUILT-IN STUDIO CMS (LocalStorage)
          ========================================== */}
      {route === 'CMS' && (
        <main className="flex-1 pt-20 pb-20 px-4 sm:px-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5 mb-8" style={{ borderColor: THEME.border }}>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-1 flex items-center gap-2">
                  <Sliders size={12} />
                  STUDIO CMS — LOCALSTORAGE PERSISTENT
                </div>
                <h1 className="text-2xl sm:text-4xl uppercase tracking-[0.12em] font-medium" style={{ fontFamily: THEME.fontDisplay }}>
                  Manage Archive
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleAddProject}
                  className="flex items-center gap-1.5 px-3.5 py-2 border text-[10px] uppercase tracking-[0.18em] bg-[#F4F4F1] text-[#060606] hover:opacity-90"
                  style={{ borderColor: THEME.ink }}
                >
                  <Plus size={13} />
                  New Project
                </button>
                <button
                  onClick={handleExportJSON}
                  className="flex items-center gap-1.5 px-3 py-2 border text-[10px] uppercase tracking-[0.18em] hover:bg-[#161616]"
                  style={{ borderColor: THEME.border }}
                >
                  <Download size={12} />
                  Export
                </button>
                <button
                  onClick={() => importInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-2 border text-[10px] uppercase tracking-[0.18em] hover:bg-[#161616]"
                  style={{ borderColor: THEME.border }}
                >
                  <Upload size={12} />
                  Import
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => handleImportJSON(e.target.files?.[0])}
                />
                <button
                  onClick={handleResetDefaults}
                  className="flex items-center gap-1.5 px-3 py-2 border text-[10px] uppercase tracking-[0.18em] hover:bg-[#F4F4F1] hover:text-[#060606] transition-colors"
                  style={{ borderColor: THEME.border }}
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {projects.map((project) => {
                const isOpen = editingId === project.id;
                return (
                  <div
                    key={project.id}
                    className="border transition-colors"
                    style={{
                      borderColor: isOpen ? THEME.ink : THEME.border,
                      backgroundColor: isOpen ? THEME.surfaceElevated : THEME.surface,
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-12 h-14 bg-[#111] shrink-0 overflow-hidden">
                          <ProjectMedia project={project} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-[0.18em] opacity-50">
                            {project.code} · {project.category}
                          </div>
                          <h3 className="text-xs uppercase tracking-[0.14em] truncate mt-0.5">{project.title}</h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateProject(project.id, { showOnCanvas: !project.showOnCanvas })}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 border text-[10px] uppercase tracking-[0.16em] hover:bg-[#F4F4F1] hover:text-[#060606]"
                          style={{ borderColor: THEME.border }}
                        >
                          {project.showOnCanvas ? <Eye size={12} /> : <EyeOff size={12} />}
                          {project.showOnCanvas ? 'Visible' : 'Hidden'}
                        </button>
                        <button
                          onClick={() => setEditingId(isOpen ? null : project.id)}
                          className="px-3 py-1.5 border text-[10px] uppercase tracking-[0.16em] hover:bg-[#F4F4F1] hover:text-[#060606]"
                          style={{ borderColor: THEME.ink }}
                        >
                          {isOpen ? 'Close' : 'Edit'}
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="p-1.5 border hover:bg-[#F4F4F1] hover:text-[#060606] transition-colors"
                          style={{ borderColor: THEME.border }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="border-t p-5 grid grid-cols-1 md:grid-cols-12 gap-6" style={{ borderColor: THEME.border }}>
                        <div className="md:col-span-4 space-y-3">
                          <div className="aspect-[4/5] bg-[#111] overflow-hidden">
                            <ProjectMedia project={project} />
                          </div>
                          <button
                            onClick={() => {
                              if (fileInputRef.current) {
                                fileInputRef.current.dataset.targetId = project.id;
                                fileInputRef.current.click();
                              }
                            }}
                            className="w-full flex items-center justify-center gap-2 px-3 py-2 border text-[10px] uppercase tracking-[0.18em] bg-[#F4F4F1] text-[#060606]"
                          >
                            <Upload size={13} />
                            Upload Real Photo
                          </button>
                        </div>

                        <div className="md:col-span-8 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] uppercase tracking-[0.18em] opacity-55 mb-1">Title</label>
                              <input
                                type="text"
                                value={project.title}
                                onChange={(e) => handleUpdateProject(project.id, { title: e.target.value })}
                                className="w-full px-3 py-2 border bg-[#060606] text-xs focus:outline-none"
                                style={{ borderColor: THEME.border }}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase tracking-[0.18em] opacity-55 mb-1">Category</label>
                              <select
                                value={project.category}
                                onChange={(e) => handleUpdateProject(project.id, { category: e.target.value })}
                                className="w-full px-3 py-2 border bg-[#060606] text-xs focus:outline-none"
                                style={{ borderColor: THEME.border }}
                              >
                                {CATEGORIES.filter((c) => c !== 'Archive').map((cat) => (
                                  <option key={cat} value={cat}>{cat}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase tracking-[0.18em] opacity-55 mb-1">Year</label>
                              <input
                                type="text"
                                value={project.year}
                                onChange={(e) => handleUpdateProject(project.id, { year: e.target.value })}
                                className="w-full px-3 py-2 border bg-[#060606] text-xs focus:outline-none"
                                style={{ borderColor: THEME.border }}
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase tracking-[0.18em] opacity-55 mb-1">Code</label>
                              <input
                                type="text"
                                value={project.code}
                                onChange={(e) => handleUpdateProject(project.id, { code: e.target.value })}
                                className="w-full px-3 py-2 border bg-[#060606] text-xs focus:outline-none"
                                style={{ borderColor: THEME.border }}
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase tracking-[0.18em] opacity-55 mb-1">Editorial Description</label>
                            <textarea
                              rows={3}
                              value={project.description}
                              onChange={(e) => handleUpdateProject(project.id, { description: e.target.value })}
                              className="w-full px-3 py-2 border bg-[#060606] text-xs focus:outline-none"
                              style={{ borderColor: THEME.border }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const targetId = e.target.dataset.targetId;
                const file = e.target.files?.[0];
                if (targetId && file) handleUploadImage(targetId, file);
                e.target.value = '';
              }}
            />
          </div>
        </main>
      )}

      {/* ==========================================
          PROJECT DETAIL OVERLAY (HORIZONTAL GALLERY)
          ========================================== */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex flex-col overflow-hidden"
          style={{ backgroundColor: THEME.bg, color: THEME.ink, animation: 'archiveOverlayIn 420ms ease both' }}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          {/* Minimal Top Bar */}
          <div
            className="h-14 px-5 sm:px-8 flex items-center justify-between border-b shrink-0"
            style={{ borderColor: THEME.border }}
          >
            <div className="text-[10px] uppercase tracking-[0.2em]" style={{ color: THEME.muted }}>
              {String(activeProjectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} — {activeProject.category}
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLightboxZoom((z) => !z)}
                className="opacity-60 hover:opacity-100 transition-opacity"
                title="Toggle Zoom"
              >
                {lightboxZoom ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
              </button>
              <button
                onClick={closeProject}
                className="text-[10px] uppercase tracking-[0.22em] hover:opacity-60 transition-opacity flex items-center gap-1.5"
              >
                <X size={14} />
                CLOSE
              </button>
            </div>
          </div>

          {/* Gallery Body */}
          <div className="flex-1 flex flex-col md:flex-row items-center justify-center px-5 sm:px-10 py-6 gap-8 overflow-hidden">
            <div
              ref={galleryImageRef}
              onClick={() => setLightboxZoom((z) => !z)}
              className={`${lightboxZoom ? 'w-full h-full' : 'w-full md:w-3/5 max-h-[68vh]'} flex items-center justify-center cursor-zoom-in transition-all duration-300`}
              style={{ opacity: openingOrigin ? 0 : 1 }}
            >
              <ProjectMedia project={activeProject} className="max-h-[68vh] w-auto object-contain" />
            </div>

            {!lightboxZoom && (
              <div className="w-full md:w-2/5 max-w-sm flex flex-col gap-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: THEME.muted }}>
                    {activeProject.year} — {activeProject.code}
                  </p>
                  <h2
                    className="text-2xl sm:text-3xl uppercase tracking-[0.12em] font-medium leading-tight"
                    style={{ fontFamily: THEME.fontDisplay }}
                  >
                    {activeProject.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed opacity-75">
                  {activeProject.description}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Horizontal Controls */}
          <div
            className="h-14 px-5 sm:px-8 border-t flex items-center justify-between shrink-0"
            style={{ borderColor: THEME.border }}
          >
            <button
              onClick={() => {
                const idx = projects.findIndex((p) => p.id === activeProject.id);
                setOpeningOrigin(null);
                setActiveProjectId(projects[(idx - 1 + projects.length) % projects.length].id);
                setLightboxZoom(false);
              }}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] opacity-70 hover:opacity-100 transition-opacity"
            >
              <ArrowLeft size={14} />
              PREV
            </button>
            <button
              onClick={() => {
                const idx = projects.findIndex((p) => p.id === activeProject.id);
                setOpeningOrigin(null);
                setActiveProjectId(projects[(idx + 1) % projects.length].id);
                setLightboxZoom(false);
              }}
              className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] opacity-70 hover:opacity-100 transition-opacity"
            >
              NEXT
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Shared-element image used during the thumbnail-to-gallery zoom. */}
      {activeProject && openingOrigin && (
        <div
          ref={transitionImageRef}
          className="fixed z-[70] overflow-hidden pointer-events-none bg-[#080808]"
          style={{
            left: openingOrigin.left,
            top: openingOrigin.top,
            width: openingOrigin.width,
            height: openingOrigin.height,
            willChange: 'left, top, width, height',
          }}
        >
          <ProjectMedia project={activeProject} className="w-full h-full object-cover block" />
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className="fixed bottom-16 right-6 z-[60] flex items-center gap-2 px-4 py-2.5 border text-[10px] uppercase tracking-[0.18em]"
          style={{ backgroundColor: THEME.ink, color: THEME.bg, borderColor: THEME.ink }}
        >
          <Check size={13} />
          {toast}
        </div>
      )}
    </div>
  );
}