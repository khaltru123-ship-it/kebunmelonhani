import Image from 'next/image';
import { Corner } from '@/components/decor/Garden';
import { OpenButton } from '@/components/ui/Sheet';
export default function Highlight() {
  return <section id="dalmantian" className="spot" data-tab="1">
<figure className="ph" data-r="img"><Image src="/images/5.webp" alt="Tangan memegang melon Dalmantian di dalam rumah tanam" width={960} height={1280} sizes="(max-width:900px) 100vw, 50vw" /></figure>
<div data-r><h2>Dalmantian, si kulit bertotol</h2><p>Kulitnya pucat dan halus dengan totol hijau gelap. Tak ada dua buah yang coraknya persis sama.</p>
<dl><dt>Harga</dt><dd>Rp30.000/kg</dd><dt>Ukuran</dt><dd>± 1–2,5 kg</dd><dt>Tekstur</dt><dd>Renyah dan berair</dd><dt>Rasa</dt><dd>Juicy, lembut, sedikit rasa susu</dd><dt>Kemanisan</dt><dd>14–18+ Brix</dd></dl>
<small>Brix adalah kisaran karakteristik varietas, bukan jaminan untuk setiap buah.</small>
<OpenButton i={0} /></div><Corner at="tr" /><Corner at="bl" /></section>;
}
