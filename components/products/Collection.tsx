'use client';
import { useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { orderLink, rupiah } from '@/lib/wa';
import { useSheet } from '@/components/ui/Sheet';
import ProductPhoto from './ProductPhoto';
import { Corner } from '@/components/decor/Garden';
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = e.currentTarget, r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  c.style.setProperty('--x', `${x}px`); c.style.setProperty('--y', `${y}px`);
  c.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 5}deg) rotateY(${(x / r.width - 0.5) * 5}deg)`;
}
export default function Collection() {
  const open = useSheet();
  const [dot, setDot] = useState(0);
  return <section id="koleksi" className="wrap" data-tab="1"><h2 data-r>Koleksi melon</h2><p className="mb-10 text-sm">Harga dihitung berdasarkan berat aktual buah.</p>
    <div id="rail" onScroll={e => { const r = e.currentTarget; setDot(Math.round(r.scrollLeft / (r.scrollWidth - r.clientWidth) * 2)); }}>{products.map((p, i) => <motion.div className="slot" key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
      <article className="card" onPointerMove={tilt} onPointerLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.removeProperty('--x'); }}>
        <ProductPhoto p={p} />
        <h3><small>0{i + 1}</small>{p.name}</h3><p className="price">{rupiah(p.price)}<span> /kg</span></p><p>{p.desc}</p>
        <p className="mt-2 text-sm font-semibold">{[p.weight, p.brix].filter(Boolean).join(', ')}</p>
        <div className="acts mt-4"><button className="btn line" onClick={() => open(i)}>Lihat Detail</button><a className="btn pri" target="_blank" rel="noopener" href={orderLink(p)}>Pesan via WhatsApp</a></div>
      </article></motion.div>)}</div><div className="dots" aria-hidden="true">{products.map((p, i) => <i key={p.name} className={i === dot ? 'on' : ''} />)}</div><Corner at="tr" /></section>;
}
