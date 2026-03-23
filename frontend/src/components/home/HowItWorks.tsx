import { motion } from 'framer-motion';
import { CookingPot, PackageCheck, Search } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover real home kitchens',
    text: 'Browse dishes by region, craving, or category and choose food made by homemakers near you.',
  },
  {
    icon: CookingPot,
    title: 'Place your order',
    text: 'Pick your meal, snack, or pickle and order in a few taps with clear pricing and delivery slots.',
  },
  {
    icon: PackageCheck,
    title: 'Enjoy comfort at your doorstep',
    text: 'Your order is prepared fresh and sent from their kitchen to your plate.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="zaykaa-panel zaykaa-mesh px-6 py-10 sm:px-10 sm:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary">How it works</p>
            <h2 className="mt-3 text-3xl font-heading font-bold text-foreground sm:text-4xl">
              Swiggy convenience, Etsy warmth, Mom&apos;s kitchen soul.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Zaykaa helps customers find authentic homemade food while giving homemakers a dignified way to earn from their cooking skills.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="rounded-[1.5rem] border border-white/60 bg-white/75 p-6 backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <step.icon size={22} />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-muted-foreground">Step {index + 1}</p>
                <h3 className="mt-2 text-xl font-heading font-semibold text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
