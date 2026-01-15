import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
//import FeaturedProperties from '@/components/FeaturedProperties';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      {/* <FeaturedProperties /> */}
      <Gallery />
      <Footer />
    </main>
  );
}
