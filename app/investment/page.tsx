import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InvestmentSection from '@/components/InvestmentSection';

export default function InvestmentPage() {
  return (
    <main className="relative">
      <Navbar />
      <InvestmentSection />
      <Footer />
    </main>
  );
}
