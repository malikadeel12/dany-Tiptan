import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SellersSection from '@/components/SellersSection';

export default function SellersPage() {
  return (
    <main className="relative">
      <Navbar />
      <SellersSection />
      <Footer />
    </main>
  );
}
