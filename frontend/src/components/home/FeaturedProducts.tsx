import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const featured = [
  {
    name: 'Andhra Avakaya Pickle',
    description: 'Fiery mango pickle from Guntur kitchens',
    price: '₹249',
    seller: 'Saroja Garu',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=1200',
    region: 'Andhra Pradesh',
  },
  {
    name: 'Mini Meal Thali',
    description: 'Dal, sabzi, rice, roti and comfort in one box',
    price: '₹189',
    seller: 'Meher Kitchen',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200',
    region: 'North India',
  },
  {
    name: 'Chekkalu Snack Box',
    description: 'Crunchy tea-time favourite made fresh every weekend',
    price: '₹149',
    seller: 'Revathi Home Foods',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1200',
    region: 'Telugu States',
  },
  {
    name: 'Festival Laddu Pack',
    description: 'Besan and boondi laddus made in small batches',
    price: '₹219',
    seller: 'Anitha Sweets',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=1200',
    region: 'Pan India',
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="mb-2 text-2xl font-heading font-bold text-foreground sm:text-3xl">
              Featured Dishes
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              Small-batch flavours people order when they miss home the most.
            </p>
          </div>
          <Link
            to="/products"
            className="hidden items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-gold-dark sm:inline-flex"
          >
            View Menu <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {featured.map(dish => (
            <article
              key={dish.name}
              className="group overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-[0_18px_48px_-32px_rgba(112,54,19,0.42)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_-28px_rgba(112,54,19,0.5)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-primary">
                  {dish.region}
                </span>
              </div>
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-heading font-semibold text-foreground">{dish.name}</h3>
                  <span className="text-base font-extrabold text-primary">{dish.price}</span>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{dish.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Made by {dish.seller}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-semibold text-primary-foreground luxury-gradient"
          >
            View Menu <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
