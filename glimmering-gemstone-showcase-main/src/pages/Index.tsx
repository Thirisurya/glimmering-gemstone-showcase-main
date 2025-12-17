import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Bestsellers from '@/components/Bestsellers';
import RecentlyViewed from '@/components/RecentlyViewed';
import GiftNotes from '@/components/GiftNotes';
import Collections from '@/components/Collections';
import PromoBanner from '@/components/PromoBanner';
import GiftingSection from '@/components/GiftingSection';
import BrandEthos from '@/components/BrandEthos';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Bestsellers />
        <RecentlyViewed />
        <GiftNotes />
        <Collections />
        <PromoBanner />
        <GiftingSection />
        <BrandEthos />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
