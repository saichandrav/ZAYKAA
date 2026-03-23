import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cookie, Soup, Store, UtensilsCrossed } from 'lucide-react';

const categoryCards = [
  {
    title: 'Pickles',
    subtitle: 'Avakaya, Gongura, Garlic, Lemon',
    slug: 'pickles',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200',
    icon: Store,
  },
  {
    title: 'Snacks',
    subtitle: 'Murukku, Mixture, Chips, Namkeen',
    slug: 'snacks',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=1200',
    icon: Cookie,
  },
  {
    title: 'Meals',
    subtitle: 'Lunch boxes, curries, rotis, rice bowls',
    slug: 'meals',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200',
    icon: UtensilsCrossed,
  },
  {
    title: 'Sweets',
    subtitle: 'Laddu, Halwa, Kaja, Festival treats',
    slug: 'sweets',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=1200',
    icon: Soup,
  },
];

const Categories = () => {
  return (
    <section id="categories" className="bg-background py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-2xl font-heading font-bold text-foreground sm:text-3xl">
            Popular Categories
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
            Find the flavours you grew up with, from spicy regional pickles to comfort meals packed by trusted home kitchens.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {categoryCards.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/products?search=${cat.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-xl hover-lift"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="mb-1 flex items-center gap-2">
                    <cat.icon size={18} className="text-accent" />
                    <h3 className="text-xl font-heading font-bold text-background sm:text-2xl">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="text-xs text-background/70 sm:text-sm">{cat.subtitle}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
