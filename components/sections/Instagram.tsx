import Image from 'next/image';
import { Corner } from '@/components/decor/Garden';
export default function Instagram() {
  return <section className="ig" data-tab="3"><figure className="ph" data-r="img"><Image src="/images/6.webp" alt="Aneka melon dalam keranjang, dilihat dari atas" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></figure>
<div data-r><h2>@kebunkecil.hani</h2><p>Tanaman, keseharian, dan cerita panen di Instagram.</p><a className="btn line" target="_blank" rel="noopener" href="https://www.instagram.com/kebunkecil.hani/">Lihat Instagram Kami</a></div><Corner at="br" /></section>;
}
