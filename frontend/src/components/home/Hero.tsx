import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShieldCheck, UtensilsCrossed } from 'lucide-react';

const Hero = () => {
  return (
    <section className="zaykaa-section">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1800"
          alt="Homemade Indian food served on a family-style table"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(59,32,17,0.9)_0%,rgba(59,32,17,0.72)_42%,rgba(59,32,17,0.3)_100%)]" />
      </div>

      <div className="relative container mx-auto px-4 py-20 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_420px] lg:items-center">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm sm:text-sm"
            >
              Zaykaa brings mom-made food online
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-5 text-4xl font-heading font-bold leading-[1.05] text-background sm:text-5xl lg:text-6xl"
            >
              Miss Home Food?
              <span className="block text-accent">We bring it to you.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8 max-w-xl text-base leading-relaxed text-background/80 sm:text-lg"
            >
              Authentic homemade food made by real homemakers. From comforting meals and regional pickles to evening snacks and festival sweets, Zaykaa delivers the taste that feels like home.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground luxury-gradient transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
              >
                Order Now <ArrowRight size={16} />
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-6 py-3 text-sm font-semibold text-background backdrop-blur-sm transition-all duration-300 hover:bg-background/20"
              >
                Become a Seller
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3 text-sm text-white/85"
            >
              <span className="trust-badge bg-white/10 text-white backdrop-blur-sm"><Heart size={14} /> Cooked with love</span>
              <span className="trust-badge bg-white/10 text-white backdrop-blur-sm"><ShieldCheck size={14} /> Verified homemakers</span>
              <span className="trust-badge bg-white/10 text-white backdrop-blur-sm"><UtensilsCrossed size={14} /> Regional specialties</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="zaykaa-panel hidden bg-white/90 p-6 lg:block"
          >
            <div className="rounded-[1.5rem] bg-[linear-gradient(180deg,#fff7ef_0%,#fff3dc_100%)] p-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.26em] text-primary">Today on Zaykaa</p>
              <div className="space-y-4">
                {[
                  ['Andhra Avakaya Pickle', 'Made by Saroja aunty', 'Ready to dispatch'],
                  ['Bengaluru Millet Laddu', 'Made by Revathi home kitchen', 'Fresh batch today'],
                  ['Punjabi Rajma Meal Box', 'Made by Meher kitchen', 'Lunch favourite'],
                ].map(([title, maker, note]) => (
                  <div key={title} className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="font-semibold text-foreground">{title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{maker}</p>
                    <p className="mt-2 text-xs font-semibold text-primary">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
