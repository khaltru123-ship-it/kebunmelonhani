import Image from 'next/image';
import type { Product } from '@/types/product';
export default function ProductPhoto({ p }: { p: Product }) {
  return <div className="ph relative"><Image src={p.image} alt={`${p.temporary ? 'Foto sementara untuk' : 'Melon'} ${p.name}`} width={960} height={1280} sizes="(max-width:900px) 90vw, 50vw" />
    {p.temporary && <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-xs text-ink">Foto sementara</span>}</div>;
}
