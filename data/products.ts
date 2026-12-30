import type { Product } from '@/types/product';
export const products: Product[] = [
  { name: 'Dalmantian', price: 30000, image: '/images/11.webp', weight: '1–2,5 kg per buah', brix: '14–18+ Brix',
    desc: 'Kenali Dalmantian, melon dengan tampilan kulit bermotif totol yang khas. Memiliki tekstur renyah dan berair dengan sensasi rasa lembut yang menyegarkan.',
    traits: { Kulit: 'Halus dan tipis, totol hijau tua atau hitam', 'Rasa & tekstur': 'Juicy, lembut, sedikit rasa susu, renyah dan berair' } },
  { name: 'Sweet Lavender', price: 30000, image: '/images/8.webp', temporary: true, weight: '1–3 kg per buah', brix: '13–17 Brix',
    desc: 'Sweet Lavender menghadirkan tampilan kulit bernuansa orange keemasan dengan pola jaring yang khas. Daging buahnya tebal, renyah, dan memberikan sensasi segar.',
    traits: { Kulit: 'Cenderung oval, orange keemasan, berjaring di setiap sisi', 'Rasa & tekstur': 'Daging tebal, renyah, segar' } },
  { name: 'Hokkaido Jepang', price: 35000, image: '/images/1.webp', temporary: true,
    desc: 'Hokkaido Jepang merupakan pilihan melon hibrida premium dengan daging buah berwarna orange pekat. Teksturnya lembut, juicy, dan aromatik dengan cita rasa manis yang istimewa.',
    traits: { Jenis: 'Melon hibrida premium', Kulit: 'Jaring putih halus yang khas; pola jaring sering dikaitkan dengan tingkat kemanisan yang lebih tinggi', 'Daging buah': 'Orange pekat', 'Rasa & tekstur': 'Sangat manis, lembut, juicy, berair, aromatik' } },
];
