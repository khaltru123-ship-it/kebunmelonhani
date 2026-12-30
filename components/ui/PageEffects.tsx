'use client';
import { RefreshCw } from 'lucide-react';
import { usePageEffects } from '@/hooks/usePageEffects';
export default function PageEffects() {
  const pull = usePageEffects();
  return <div id="ptr" aria-hidden="true" style={{ translate: `-50% ${pull > 30 ? `${Math.min(pull / 3, 40)}px` : '-120%'}` }}><RefreshCw size={16} style={{ rotate: `${pull * 2}deg` }} />{pull > 130 ? 'Lepaskan untuk memuat ulang' : 'Tarik untuk memuat ulang'}</div>;
}
