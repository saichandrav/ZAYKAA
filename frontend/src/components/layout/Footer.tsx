import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#3f2414] pb-24 text-background/80 lg:pb-0">
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <h3 className="mb-3 text-2xl font-heading font-bold tracking-tight text-background">Zaykaa</h3>
            <p className="text-sm leading-relaxed text-background/60">
              Authentic homemade taste from real homes. Built for people who miss ghar ka khana and homemakers ready to earn with pride.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-wide text-background">EXPLORE</h4>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-sm text-background/60 transition-colors hover:text-accent">Browse homemade food</Link></li>
              <li><a href="/#categories" className="text-sm text-background/60 transition-colors hover:text-accent">Popular categories</a></li>
              <li><Link to="/signup" className="text-sm text-background/60 transition-colors hover:text-accent">Become a seller</Link></li>
              <li><Link to="/about-us" className="text-sm text-background/60 transition-colors hover:text-accent">Our mission</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-wide text-background">SUPPORT</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-sm text-background/60 transition-colors hover:text-accent">Contact</Link></li>
              <li><Link to="/refund-policy" className="text-sm text-background/60 transition-colors hover:text-accent">Refund Policy</Link></li>
              <li><Link to="/privacy-policy" className="text-sm text-background/60 transition-colors hover:text-accent">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-sm text-background/60 transition-colors hover:text-accent">Terms & Conditions</Link></li>
              <li><Link to="/product-prices" className="text-sm text-background/60 transition-colors hover:text-accent">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold tracking-wide text-background">CONTACT</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-background/60">hello@zaykaa.in</span></li>
              <li><span className="text-sm text-background/60">Serving food lovers across India</span></li>
              <li><span className="text-sm leading-relaxed text-background/60">Instagram / LinkedIn / YouTube</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-background/10 pt-6 text-center">
          <p className="text-xs text-background/40">© 2026 Zaykaa. From their kitchen to your plate.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
