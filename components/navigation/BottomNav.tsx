'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, House, LayoutGrid, MessageCircle, Sprout } from 'lucide-react';
import { WA } from '@/lib/wa';
import { useSheet } from '@/components/ui/Sheet';
const items = [['Beranda', '#beranda', House], ['Koleksi', '#koleksi', LayoutGrid], ['Tentang', '#tentang', Sprout]] as const;
const Line = () => <motion.span layoutId="ind" className="absolute inset-x-0 top-0 h-[3px] bg-melon" />;
export default function BottomNav() {
  const open = useSheet();
  const [tab, setTab] = useState(0);
  const [y, setY] = useState(0);
  useEffect(() => {
    const f = () => {
      setY(scrollY);
      let t = 0;
      document.querySelectorAll<HTMLElement>('[data-tab]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) t = Number(s.dataset.tab); });
      setTab(t);
    };
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  return <><a id="fab" className={y > 300 ? 'show' : ''} href={WA} target="_blank" rel="noopener" aria-label="Pesan via WhatsApp"><MessageCircle /></a>
    <button id="top" className={y > 900 ? 'show' : ''} aria-label="Kembali ke atas" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /></button>
    <nav id="bn" aria-label="Navigasi bawah">{items.map(([label, href, Icon], i) => <a key={href} href={href} className={`relative ${tab === i ? 'on' : ''}`}>{tab === i && <Line />}<Icon />{label}</a>)}
      <button className={`relative ${tab === 3 ? 'on' : ''}`} onClick={() => open('order')}>{tab === 3 && <Line />}<MessageCircle />Pesan</button></nav></>;
}
