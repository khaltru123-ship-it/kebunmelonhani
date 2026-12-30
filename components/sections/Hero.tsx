import Image from 'next/image';
import { Butterfly, HeroBackdrop, Vines } from '@/components/decor/Garden';
export default function Hero() {
  return <section id="beranda" className="hero" data-tab="0">
<HeroBackdrop /><Vines set="hero" /><Butterfly className="bf-hero" /><Butterfly className="bf-hero2" color="#E99A52" />
<div className="ht"><h1><span>Kesegaran</span><span>yang Tumbuh</span><span><em>dari Kebun.</em></span></h1>
<p>Temukan karakter unik dari pilihan melon Kebun Melon Hani. Setiap varietas memiliki cita rasa, tekstur, dan keistimewaannya sendiri.</p>
<div className="acts"><a className="btn pri mag" target="_blank" rel="noopener" href="https://wa.me/6287882011110">Pesan via WhatsApp</a><a className="btn line" href="#koleksi">Jelajahi Koleksi</a></div>
<a className="cue" href="#koleksi">Gulir ke bawah</a></div>
<figure className="ph hp"><Image src="/images/10.webp" alt="Melon hijau pucat bercorak totol gelap menggantung di tanaman" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" id="par" priority /></figure>
<b className="no" aria-hidden="true">03</b></section>;
}
