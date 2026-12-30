import Image from 'next/image';
import { Butterfly, Corner, Vines } from '@/components/decor/Garden';
export default function Story() {
  return <section id="tentang" className="story" data-tab="2">
<div data-r><h2>Lebih dari Sekadar Melon.</h2><p>Setiap varietas memiliki karakter tersendiri. Kebun Melon Hani menghadirkan pilihan melon dengan tampilan, tekstur, dan cita rasa yang berbeda untuk dinikmati.</p></div>
<figure className="ph a" data-r="img"><Image src="/images/12.webp" alt="Lorong di antara tanaman melon" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></figure>
<figure className="ph b" data-r="img"><Image src="/images/13.webp" alt="Rumah tanam dengan tanaman melon merambat" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></figure><Vines set="story" /><Corner at="bl" /><Butterfly className="bf-story" color="#E99A52" /></section>;
}
