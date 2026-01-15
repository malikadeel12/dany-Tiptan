import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BuyerPageTemplate from '@/components/BuyerPageTemplate';

export default function SeniorsBuyersPage() {
  return (
    <main className="relative">
      <Navbar />
      <BuyerPageTemplate
        title="Seniors / Older Buyers"
        subtitle="Specialized support for seniors looking to downsize, relocate, or find the perfect retirement home in Kansas & Missouri."
        whoIsThisFor="This page is for seniors and older adults (55+) who are looking to buy a home, whether downsizing, relocating, or finding their ideal retirement property."
        challenges={[
          'Downsizing from a larger home',
          'Finding single-level or accessible properties',
          'Understanding reverse mortgages and financing options',
          'Relocating to be closer to family',
          'Navigating the market as a senior buyer',
          'Timing the sale of current home with purchase'
        ]}
        howDannyHelps={[
          'Expertise in senior-friendly properties and communities',
          'Guidance on financing options including reverse mortgages',
          'Understanding of accessibility and aging-in-place features',
          'Coordination between selling current home and buying new one',
          'Patience and respect for your timeline and preferences',
          'Connections to senior-focused resources and services'
        ]}
        ctaText="Talk to Danny"
      />
      <Footer />
    </main>
  );
}
