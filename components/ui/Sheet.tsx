'use client';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, MotionConfig, useDragControls } from 'framer-motion';
import { X } from 'lucide-react';
import { products } from '@/data/products';
import { IG, orderLink, rupiah, WA } from '@/lib/wa';
import ProductPhoto from '@/components/products/ProductPhoto';
type View = number | 'order' | null;
const Ctx = createContext<(v: View) => void>(() => {});
export const useSheet = () => useContext(Ctx);
export function OpenButton({ i }: { i: number }) {
  const open = useSheet();
  return <button className="btn line" onClick={() => open(i)}>Lihat Detail</button>;
}
const ext = { target: '_blank', rel: 'noopener' };
export default function SheetProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useDragControls();
  useEffect(() => {
    const d = ref.current!;
    if (view !== null && !d.open) d.showModal();
  }, [view]);
  const p = typeof view === 'number' ? products[view] : null;
  const rows: [string, string | undefined][] = p ? [...Object.entries(p.traits), ['Kemanisan', p.brix && `${p.brix} (kisaran, bukan jaminan tiap buah)`], ['Bobot', p.weight]]
    : products.map(x => [x.name, `${rupiah(x.price)}/kg`]);
  return <MotionConfig reducedMotion="user"><Ctx.Provider value={setView}>{children}
    <dialog ref={ref} aria-labelledby="st" onCancel={e => { e.preventDefault(); setView(null); }} onClose={() => setView(null)} onClick={e => e.target === ref.current && setView(null)}>
      <AnimatePresence onExitComplete={() => ref.current?.close()}>{view !== null && <motion.div className="panel" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} drag="y" dragControls={drag} dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }} onDragEnd={(_, info) => { if (info.offset.y > 90) setView(null); }}>
        <div className="grab" onPointerDown={e => drag.start(e)} />
        <button className="x" aria-label="Tutup" onClick={() => setView(null)}><X className="mx-auto" /></button>
        <div id="sb" className={p ? 'two' : ''}>
          {p && <ProductPhoto p={p} />}
          <div><h2 id="st">{p ? p.name : 'Pesan melon'}</h2>
            {p && <><p className="price">{rupiah(p.price)}<span> /kg</span></p><p>{p.desc}</p></>}
            <dl>{rows.filter(r => r[1]).map(([k, v]) => <div className="contents" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <small>Harga dihitung berdasarkan berat aktual buah. Stok dikonfirmasi lewat WhatsApp.</small>
            <a className="btn pri" {...ext} href={p ? orderLink(p) : WA}>Pesan via WhatsApp</a>
            {!p && <p className="mt-4">+62 878-8201-1110<br /><a href={IG} {...ext}>@kebunkecil.hani</a></p>}
          </div>
        </div></motion.div>}</AnimatePresence>
    </dialog></Ctx.Provider></MotionConfig>;
}
