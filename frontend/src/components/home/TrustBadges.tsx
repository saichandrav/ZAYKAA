import { BadgeCheck, Clock3, Shield, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const badges = [
  {
    icon: BadgeCheck,
    title: 'Verified Homemakers',
    description: 'Profiles, kitchens, and quality checks before onboarding',
  },
  {
    icon: Shield,
    title: 'Trusted Ordering',
    description: 'Clear pricing, reviews, and secure checkout flow',
  },
  {
    icon: Truck,
    title: 'Local Delivery Slots',
    description: 'Fresh dispatch windows designed for homemade food',
  },
  {
    icon: Clock3,
    title: 'Made in Small Batches',
    description: 'Food prepared with care, not mass-produced in factories',
  },
];

const TrustBadges = () => {
  return (
    <section className="border-t border-border/50 bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <badge.icon size={22} className="text-primary" />
              </div>
              <h4 className="text-sm font-heading font-semibold text-foreground">{badge.title}</h4>
              <p className="text-xs text-muted-foreground">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
