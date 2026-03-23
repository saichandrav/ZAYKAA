import Layout from '@/components/layout/Layout';
import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import FeaturedCollections from '@/components/home/FeaturedCollections';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import HowItWorks from '@/components/home/HowItWorks';
import Testimonials from '@/components/home/Testimonials';
import TrustBadges from '@/components/home/TrustBadges';
import SEO from '@/components/SEO';

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Taste That Feels Like Home"
        description="Miss home food? Zaykaa brings authentic homemade meals, pickles, snacks, and sweets made by trusted homemakers."
        keywords="Zaykaa, homemade food, ghar ka khana, pickles, snacks, regional specialties, homemaker marketplace"
        canonical="https://zaykaa.in/"
      />
      <Hero />
      <FeaturedProducts />
      <Categories />
      <FeaturedCollections />
      <HowItWorks />
      <TrustBadges />
      <Testimonials />
    </Layout>
  );
};

export default Index;
