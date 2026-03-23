import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: 'I live in Bengaluru for work, and Zaykaa is the first app that made lunch feel like it came from home.',
    name: 'Rohit',
    role: 'Software engineer from Vizag',
  },
  {
    quote: 'My daughter studies in Pune. I finally found a way to send her the taste she misses without cooking every week myself.',
    name: 'Lakshmi',
    role: 'Mother and repeat customer',
  },
  {
    quote: 'I started with two snack items from my kitchen. Zaykaa gave me customers, confidence, and monthly income.',
    name: 'Revathi',
    role: 'Homemaker seller',
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary">Loved by families and food lovers</p>
          <h2 className="mt-3 text-3xl font-heading font-bold text-foreground sm:text-4xl">
            Testimonials that sound like home.
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="rounded-[1.75rem] border border-border/70 bg-card p-6 shadow-[0_18px_48px_-34px_rgba(112,54,19,0.38)]"
            >
              <p className="text-base leading-7 text-foreground/90">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-5">
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
