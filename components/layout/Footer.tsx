import { IG, WA } from '@/lib/wa';
export default function Footer() {
  return <footer data-tab="3"><p className="logo">Kebun Melon <i>Hani</i></p>
    <p className="max-w-md">Pilihan melon dengan karakter berbeda: Dalmantian, Sweet Lavender, dan Hokkaido Jepang.</p>
    <nav className="my-4 flex flex-wrap gap-6"><a href="#koleksi">Koleksi</a><a href="#tentang">Tentang</a><a href="#pesan">Cara pesan</a><a href="#faq">Tanya jawab</a></nav>
    <a href={WA} target="_blank" rel="noopener">WhatsApp +62 878-8201-1110</a><a href={IG} target="_blank" rel="noopener">Instagram @kebunkecil.hani</a>
    <p className="mt-6 text-xs">© {new Date().getFullYear()} Kebun Melon Hani</p></footer>;
}
