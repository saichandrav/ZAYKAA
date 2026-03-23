import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const homemakers = [
  {
    title: 'Saroja Garu',
    subtitle: 'Guntur-style pickles and podis',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=1200',
    link: '/signup',
    quote: 'Students in Hyderabad say my avakaya tastes exactly like summer at home.',
  },
  {
    title: 'Meher Kitchen',
    subtitle: 'Punjabi gravies and meal boxes',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    link: '/products',
    quote: 'Office-goers order our rajma-chawal combos when they need one proper home meal.',
  },
  {
    title: 'Revathi Home Foods',
    subtitle: 'Millet snacks and festival sweets',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=800',
    link: '/products',
    quote: 'I started with weekend laddus. Now I ship festive boxes to three cities.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' as const },
  }),
};

const FeaturedCollections = () => {
  return (
    <section className="bg-[hsl(var(--ivory))] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center sm:mb-14"
        >
          <h2 className="mb-3 text-2xl font-heading font-bold uppercase tracking-wide text-foreground sm:text-3xl lg:text-4xl">
            Meet Our Homemakers
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
            Every Zaykaa kitchen has a story, a signature recipe, and a reason customers keep coming back.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-3">
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:row-span-2"
          >
            <Link
              to={homemakers[0].link}
              className="group relative block h-full min-h-[360px] w-full overflow-hidden rounded-[1.75rem] shadow-lg sm:min-h-[420px] md:min-h-full"
            >
              <img
                src={homemakers[0].image}
                alt={homemakers[0].title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:p-8 lg:p-10">
                <span className="mb-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                  <Star size={12} className="fill-primary text-primary" /> Featured kitchen
                </span>
                <h3 className="text-2xl font-heading font-bold tracking-tight text-white drop-shadow-lg sm:text-3xl lg:text-4xl">
                  {homemakers[0].title}
                </h3>
                <p className="mt-1 text-sm text-white/85 drop-shadow sm:text-base">
                  {homemakers[0].subtitle}
                </p>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/80">
                  {homemakers[0].quote}
                </p>
                <span className="mt-5 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-primary opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                  Join as a seller <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </motion.div>

          {homemakers.slice(1).map((maker, idx) => (
            <motion.div
              key={maker.title}
              custom={idx + 1}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link
                to={maker.link}
                className="group relative block h-full w-full overflow-hidden rounded-[1.75rem] shadow-lg aspect-[4/3] sm:aspect-[16/10] md:min-h-[200px] md:aspect-auto"
              >
                <img
                  src={maker.image}
                  alt={maker.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <h3 className="text-xl font-heading font-bold tracking-tight text-white drop-shadow-lg sm:text-2xl">
                    {maker.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/80 drop-shadow sm:text-sm">
                    {maker.subtitle}
                  </p>
                  <p className="mt-3 max-w-sm text-xs leading-5 text-white/75 sm:text-sm">
                    {maker.quote}
                  </p>
                </div>

                <span className="absolute right-4 top-4 inline-flex -translate-y-2 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  View more <ArrowRight size={12} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
