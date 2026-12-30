import Image from 'next/image';
import { Vines } from '@/components/decor/Garden';
export default function Gallery() {
  return <section className="strip" data-tab="2" aria-label="Catatan kebun">
<figure data-r="img"><div className="ph"><Image src="/images/8.webp" alt="Melon kuning berjaring ditimbang di tangkainya" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></div><figcaption>Ditimbang langsung di tangkainya: 1,315 kg.</figcaption></figure>
<figure data-r="img"><div className="ph"><Image src="/images/1.webp" alt="Melon berjaring hijau menggantung" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></div><figcaption>Jaring pada kulit, dilihat dari dekat.</figcaption></figure>
<figure data-r="img"><div className="ph"><Image src="/images/7.webp" alt="Keranjang merah berisi aneka melon" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></div><figcaption>Satu keranjang, beragam corak.</figcaption></figure><Vines set="strip" /></section>;
}
