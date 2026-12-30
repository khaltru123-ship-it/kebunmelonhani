import { products } from '@/data/products';
import { rupiah } from '@/lib/wa';
const faq = [
  ['Apa saja jenis melon yang tersedia?', `Koleksi kami: ${products.map(p => p.name).join(', ')}. Stok dikonfirmasi lewat WhatsApp.`],
  ['Berapa harga setiap jenis melon?', products.map(p => `${p.name} ${rupiah(p.price)}/kg`).join('; ') + '.'],
  ['Apakah harga dihitung per buah?', 'Tidak. Harga per kilogram dan dihitung berdasarkan berat aktual buah.'],
  ['Bagaimana cara memesan?', 'Pilih varietas, hubungi kami lewat WhatsApp, lalu konfirmasi stok, berat, dan total harga.'],
  ['Bagaimana cara mengetahui ketersediaan stok?', 'Tanyakan langsung lewat WhatsApp.'],
];
export default function Faq() {
  return <section id="faq" className="wrap" data-tab="3"><h2>Tanya jawab</h2>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;
}
