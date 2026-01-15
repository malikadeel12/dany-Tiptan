import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BuyerPageTemplate from '@/components/BuyerPageTemplate';

export default function FirstTimeBuyersPage() {
  return (
    <main className="relative">
      <Navbar />
      <BuyerPageTemplate
        title="First-Time Home Buyers"
        subtitle="Your first home purchase is an exciting milestone. Let me guide you through every step with expertise and care."
        whoIsThisFor="This page is for individuals and families purchasing their first home. Whether you're just starting to explore or ready to make an offer, I'm here to help."
        challenges={[
          'Understanding the home buying process',
          'Navigating financing options and pre-approval',
          'Finding the right neighborhood and property',
          'Understanding inspections and contingencies',
          'Managing closing costs and paperwork',
          'Feeling overwhelmed by the process'
        ]}
        howDannyHelps={[
          'Step-by-step guidance through the entire process',
          'Connections to trusted lenders for financing',
          'Personalized property search based on your needs',
          'Education on market conditions and pricing',
          'Negotiation support to get the best deal',
          'Coordination of inspections and closing'
        ]}
        ctaText="Get Help Buying"
      />
      <Footer />
    </main>
  );
}
