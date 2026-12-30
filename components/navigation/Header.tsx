'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { products } from '@/data/products';
import { WA } from '@/lib/wa';
import { useSheet } from '@/components/ui/Sheet';
export default function Header() {
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const open = useSheet();
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    const out = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setMenu(false); };
    addEventListener('keydown', key); addEventListener('click', out);
    return () => { removeEventListener('keydown', key); removeEventListener('click', out); };
  }, []);
  return <header id="hd"><a className="logo" href="#beranda">Kebun Melon <i>Hani</i></a>
    <nav aria-label="Utama"><a href="#tentang">Tentang</a><div className="dd" ref={ref}>
      <button id="ddb" aria-expanded={menu} onClick={() => setMenu(!menu)}>Koleksi Melon <ChevronDown size={14} className="inline" /></button>
      <AnimatePresence>{menu && <motion.div id="ddm" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
        {products.map((p, i) => <button key={p.name} onClick={() => { setMenu(false); open(i); }}>{p.name}</button>)}</motion.div>}</AnimatePresence>
    </div><a href="#pesan">Cara pesan</a><a href="#faq">Tanya jawab</a></nav>
    <a className="btn pri" href={WA} target="_blank" rel="noopener">WhatsApp</a></header>;
}
