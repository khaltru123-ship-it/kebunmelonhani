// Dekorasi kebun hidroponik. Semuanya SVG + animasi CSS (app/garden.css), tanpa JavaScript di browser.
import type { CSSProperties } from 'react';

const LEAF = 'M0 0C-6-5-19-1-18 10C-24 15-20 26-11 26C-10 33-4 36 0 42C4 36 10 33 11 26C20 26 24 15 18 10C19-1 6-5 0 0Z';
const GREENS = ['#5f8f3e', '#7aa84c', '#4c7a34', '#93b85a'];
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const n = (v: number) => v.toFixed(1);

function Leaf({ fill }: { fill: string }) {
  return <><path d={LEAF} fill={fill} /><path d="M0 2V34M0 13L-11 9M0 13L11 9M0 23L-9 21M0 23L9 21" stroke="#e6f2c8" strokeOpacity=".45" strokeWidth="1.1" fill="none" strokeLinecap="round" /></>;
}

type VineProps = { x: string; len: number; dur: number; delay?: number; melon?: boolean; hideSm?: boolean };
function Vine({ x, len, dur, delay = 0, melon, hideSm }: VineProps) {
  const sx = (y: number) => 45 + Math.sin(y / 34 + delay) * 8;
  const ys = Array.from({ length: Math.floor(len / 8) + 1 }, (_, i) => i * 8);
  const leaves = Array.from({ length: Math.floor((len - 20) / 30) }, (_, i) => 18 + i * 30);
  const end = ys[ys.length - 1];
  return <svg className={`vine${hideSm ? ' hide-sm' : ''}`} width="90" height={len + 70} viewBox={`0 0 90 ${len + 70}`} style={vars({ left: x, '--dur': `${dur}s`, '--delay': `-${delay}s` })}>
    <path d={ys.map((y, i) => `${i ? 'L' : 'M'}${n(sx(y))} ${y}`).join('')} stroke="#6f9446" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {leaves.map((y, i) => <g key={y} transform={`translate(${n(sx(y))} ${y}) rotate(${i % 2 ? -62 : 62}) scale(${n(0.95 - (y / len) * 0.4)})`}><Leaf fill={GREENS[i % GREENS.length]} /></g>)}
    <path d={`M${n(sx(end))} ${end}c10 8 8 20-2 18s-4-13 5-9`} stroke="#93b85a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    {melon && <g transform={`translate(${n(sx(end))} ${end})`}>
      <path d="M0 0V16" stroke="#6f9446" strokeWidth="3" />
      <ellipse cy="36" rx="20" ry="22" fill="#e9c65a" />
      <path d="M-18 29Q-4 36 18 27M-19 42Q0 36 19 45M-9 17Q1 34-8 56M10 18Q1 38 11 55" stroke="#fdf3c4" strokeWidth="1.3" fill="none" />
    </g>}
  </svg>;
}

export function Vines({ set }: { set: 'hero' | 'strip' | 'story' }) {
  const list: VineProps[] = set === 'hero' ? [
    { x: '-36px', len: 250, dur: 7, melon: true }, { x: '4%', len: 110, dur: 5.5, delay: 2 }, { x: '31%', len: 56, dur: 6.5, delay: 4, hideSm: true },
    { x: '52%', len: 130, dur: 8, delay: 1, hideSm: true }, { x: 'calc(100% - 128px)', len: 90, dur: 6, delay: 3 }, { x: 'calc(100% - 66px)', len: 200, dur: 7.5, delay: 5, melon: true },
  ] : set === 'strip' ? [
    { x: '-20px', len: 160, dur: 7 }, { x: '30%', len: 60, dur: 6, delay: 2 }, { x: '64%', len: 46, dur: 5.5, delay: 4, hideSm: true }, { x: 'calc(100% - 70px)', len: 140, dur: 8, delay: 1, melon: true },
  ] : [
    { x: '42%', len: 90, dur: 7, delay: 3, hideSm: true }, { x: 'calc(100% - 56px)', len: 170, dur: 8, delay: 2 },
  ];
  return <span className={`decor vines vines-${set}`} aria-hidden="true">{list.map(v => <Vine key={v.x} {...v} />)}</span>;
}

export function Corner({ at }: { at: 'tl' | 'tr' | 'bl' | 'br' }) {
  const fan = [[-88, 2.4], [-64, 3.1], [-40, 2.6], [-14, 3], [6, 2.1]];
  return <span className={`decor corner ${at}`} aria-hidden="true"><svg viewBox="0 0 200 200">
    {fan.map(([r, s], i) => <g key={r} className="sway" style={vars({ '--dur': `${5 + i * 0.7}s`, '--delay': `-${i}s` })}><g transform={`translate(2 2) rotate(${r}) scale(${s})`}>
      <path d="M0 0V14" stroke="#4c7a34" strokeWidth="1.6" /><g transform="translate(0 10)"><Leaf fill={GREENS[i % GREENS.length]} /></g></g></g>)}
  </svg></span>;
}

export function Butterfly({ className, color = '#F2D66D' }: { className: string; color?: string }) {
  return <span className={`decor butterfly ${className}`} aria-hidden="true"><svg width="34" height="28" viewBox="-17 -14 34 28">
    <g className="wing"><path d="M0-2C-6-16-19-12-14-2C-18 6-7 14 0 3Z" fill={color} /><circle cx="-9" cy="-5" r="2" fill="#fff" fillOpacity=".75" /></g>
    <g className="wing"><path d="M0-2C6-16 19-12 14-2C18 6 7 14 0 3Z" fill={color} /><circle cx="9" cy="-5" r="2" fill="#fff" fillOpacity=".75" /></g>
    <path d="M0-6V7M0-6l-3-5M0-6l3-5" stroke="#3b2f22" strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </svg></span>;
}

export function FallingLeaves() {
  return <span className="fall" aria-hidden="true">{[7, 22, 39, 55, 68, 81, 93].map((x, i) => <span key={x} style={vars({ left: `${x}%`, '--dur': `${17 + (i * 5) % 11}s`, '--delay': `-${(i * 7) % 19}s`, '--size': `${15 + (i * 7) % 13}px` })}>
    <svg viewBox="-22 -4 44 48"><Leaf fill={GREENS[i % GREENS.length]} /></svg></span>)}</span>;
}

const CROPS = [
  { fill: ['#8fc05a', '#a9d16c'], size: 1 },   // selada hijau
  { fill: ['#3f7a3a', '#56934a'], size: 1.08 }, // pakcoy
  { fill: ['#8d4a58', '#7fa651'], size: 0.95 }, // selada merah
  { fill: ['#9ac766', '#7fb250'], size: 0.66 }, // bibit
];

/** Pipa hidroponik (NFT) berisi sayuran, dengan air mengalir dan tetesan. */
export function HydroRack({ place }: { place: 'top' | 'bottom' }) {
  return <div className={`rack rack-${place}`} aria-hidden="true">{Array.from({ length: 28 }, (_, i) => {
    const c = CROPS[(i * 3 + (place === 'top' ? 0 : 2)) % CROPS.length];
    return <svg key={i} viewBox="0 0 120 130" style={vars({ '--delay': `-${(i * 0.83) % 5}s`, '--dur': `${4 + (i % 4) * 0.6}s` })}>
      {i % 3 === 0 && <path d="M18 112V130M30 112V130" stroke="#9aa79a" strokeWidth="4" />}
      <g className="crop"><g transform={`translate(60 80) scale(${n(c.size * 1.15)})`}>
        {[-74, 74, -48, 48, -22, 22, 0].map((r, k) => <g key={r} transform={`rotate(${180 + r}) scale(${k > 3 ? 1.25 : 1.05})`}><Leaf fill={c.fill[k % 2]} /></g>)}
      </g></g>
      <rect y="86" width="120" height="28" fill="#f4f6ef" />
      <rect y="86" width="120" height="5" fill="#fff" />
      <rect y="107" width="120" height="7" fill="#c9d1c2" />
      <rect y="97" width="120" height="8" fill="#bfe4ea" />
      <path className="water" d="M0 101H120" stroke="#3fa6c4" strokeWidth="3" strokeDasharray="14 10" strokeLinecap="round" />
      <rect width="5" y="83" height="34" rx="2" fill="#aab6a6" />
      <path d="M42 73H78L74 90H46Z" fill="#33452f" /><path d="M52 76v11M60 76v11M68 76v11" stroke="#6b7d63" strokeWidth="2" />
      {i % 3 === 1 && <path className="drop" d="M96 114c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" fill="#59b7d2" />}
    </svg>;
  })}</div>;
}

export function HeroBackdrop() {
  return <><span className="decor hero-photo" aria-hidden="true" /><span className="decor hero-shade" aria-hidden="true" /><span className="decor sunrays" aria-hidden="true" /></>;
}
