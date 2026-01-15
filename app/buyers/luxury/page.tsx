import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BuyerPageTemplate from '@/components/BuyerPageTemplate';

export default function LuxuryBuyersPage() {
  return (
    <main className="relative">
      <Navbar />
      <BuyerPageTemplate
        title="Luxury Home Buyers"
        subtitle="Discover premium properties with exceptional service, attention to detail, and access to exclusive listings in Kansas & Missouri."
        whoIsThisFor="This page is for buyers seeking luxury, high-end, or premium properties. Whether you're looking for estates, penthouses, or custom-built homes, I provide white-glove service."
        challenges={[
          'Finding exclusive and off-market properties',
          'Evaluating luxury property value and investment potential',
          'Understanding unique financing for high-value homes',
          'Privacy and discretion throughout the process',
          'Coordinating with multiple professionals (attorneys, architects, etc.)',
          'Ensuring quality and craftsmanship standards'
        ]}
        howDannyHelps={[
          'Access to exclusive and off-market luxury listings',
          'Expert market analysis for high-value properties',
          'Connections to specialized lenders for luxury financing',
          'Discreet, professional service with attention to privacy',
          'Coordination with your team of professionals',
          'Quality assurance and detailed property evaluation'
        ]}
        ctaText="Explore Luxury Properties"
      />
      <Footer />
    </main>
  );
}
