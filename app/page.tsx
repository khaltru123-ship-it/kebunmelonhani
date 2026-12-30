import Hero from '@/components/sections/Hero';
import Intro from '@/components/sections/Intro';
import Collection from '@/components/products/Collection';
import Highlight from '@/components/sections/Highlight';
import Story from '@/components/sections/Story';
import Gallery from '@/components/sections/Gallery';
import Order from '@/components/sections/Order';
import Instagram from '@/components/sections/Instagram';
import Faq from '@/components/sections/Faq';
import SheetProvider from '@/components/ui/Sheet';
import PageEffects from '@/components/ui/PageEffects';
import Header from '@/components/navigation/Header';
import BottomNav from '@/components/navigation/BottomNav';
import Footer from '@/components/layout/Footer';
import { FallingLeaves, HydroRack } from '@/components/decor/Garden';
export default function Page() {
  return <SheetProvider><PageEffects /><Header /><main><Hero /><HydroRack place="top" /><Intro /><Collection /><Highlight /><Story /><Gallery /><Order /><Instagram /><Faq /><HydroRack place="bottom" /></main><FallingLeaves /><Footer /><BottomNav /></SheetProvider>;
}
