'use client';
import { useEffect, useState } from 'react';
export function usePageEffects() {
  const [pull, setPull] = useState(0);
  useEffect(() => {
    const off = new AbortController(), o = { signal: off.signal, passive: true };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ok = (img: Element) => img.closest('.ph')?.classList.add('ok');
    document.addEventListener('load', e => { if ((e.target as Element).tagName === 'IMG') ok(e.target as Element); }, { capture: true, signal: off.signal });
    document.querySelectorAll<HTMLImageElement>('.ph img').forEach(i => { if (i.complete) ok(i); });
    const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.15 });
    document.querySelectorAll('[data-r]').forEach(el => io.observe(el));
    addEventListener('scroll', () => {
      document.getElementById('hd')?.classList.toggle('s', scrollY > 40);
      const par = document.getElementById('par');
      if (par && !still) par.style.translate = `0 ${Math.min(scrollY * 0.06, 30)}px`;
    }, o);
    if (matchMedia('(hover: hover)').matches && !still) document.querySelectorAll<HTMLElement>('.mag').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${(e.clientY - r.top - r.height / 2) * 0.2}px`; }, o);
      b.addEventListener('pointerleave', () => { b.style.translate = ''; }, o);
    });
    let start: Touch | null = null, dist = 0;
    addEventListener('touchstart', e => { start = scrollY <= 0 && !document.querySelector('dialog[open]') ? e.touches[0] : null; dist = 0; }, o);
    addEventListener('touchmove', e => {
      if (!start) return;
      const t = e.touches[0], y = t.clientY - start.clientY;
      dist = y > Math.abs(t.clientX - start.clientX) * 2 ? y : 0;
      setPull(dist);
    }, o);
    addEventListener('touchend', () => { if (start && dist > 130) location.reload(); start = null; setPull(0); }, o);
    return () => { off.abort(); io.disconnect(); };
  }, []);
  return pull;
}
