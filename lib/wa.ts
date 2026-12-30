export const WA = 'https://wa.me/6287882011110';
export const IG = 'https://www.instagram.com/kebunkecil.hani/';
export const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`;
export const orderLink = (p: { name: string; price: number }) =>
  `${WA}?text=${encodeURIComponent(`Halo Kebun Melon Hani, saya tertarik dengan Melon ${p.name} dengan harga ${rupiah(p.price)}/kg. Apakah produknya masih tersedia?`)}`;
