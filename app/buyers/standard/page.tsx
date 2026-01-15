import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BuyerPageTemplate from '@/components/BuyerPageTemplate';

export default function StandardBuyersPage() {
  return (
    <main className="relative">
      <Navbar />
      <BuyerPageTemplate
        title="Standard Home Buyers"
        subtitle="Find your perfect home in Kansas & Missouri with personalized service, local expertise, and a commitment to your success."
        whoIsThisFor="This page is for buyers looking for standard, traditional homes in the Kansas & Missouri market. Whether it's a starter home, family home, or move-up property, I'm here to help."
        challenges={[
          'Finding the right home in your budget',
          'Understanding market conditions and pricing',
          'Navigating competitive markets and multiple offers',
          'Balancing needs, wants, and budget',
          'Timing your purchase correctly',
          'Understanding neighborhoods and school districts'
        ]}
        howDannyHelps={[
          'Comprehensive property search based on your criteria',
          'Local market knowledge of Kansas & Missouri areas',
          'Expert negotiation to get the best price and terms',
          'Guidance on financing options and pre-approval',
          'Coordination of inspections, appraisals, and closing',
          'Ongoing support throughout the entire process'
        ]}
        ctaText="Get Help Buying"
      />
      <Footer />
    </main>
  );
}
