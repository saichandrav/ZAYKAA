import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount, cartIconRef, isCartBouncing } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="bg-foreground py-2 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-background">
        Freshly made by homemakers across India
      </div>

      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="flex-shrink-0">
            <div className="flex flex-col">
              <span className="text-2xl font-heading font-bold tracking-tight luxury-gradient-text lg:text-3xl">
                Zaykaa
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.32em] text-muted-foreground sm:block">
                Taste that feels like home
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link to="/products" className="text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary">
              EXPLORE FOOD
            </Link>
            <a href="/#categories" className="text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary">
              CATEGORIES
            </a>
            <a href="/#how-it-works" className="text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary">
              HOW IT WORKS
            </a>
            <Link to="/about-us" className="text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary">
              OUR STORY
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <form onSubmit={handleSearch} className="relative hidden items-center lg:flex">
              <input
                type="text"
                placeholder="Search pickles, snacks, meals..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-72 rounded-full border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <Search size={16} className="absolute left-3.5 text-muted-foreground" />
            </form>

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-foreground lg:hidden"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {user ? (
              <div className="hidden items-center gap-3 sm:flex">
                <Link
                  to="/orders"
                  className="inline-flex items-center rounded-full border border-border px-3 py-2 text-xs font-bold tracking-widest text-foreground/70 transition-colors hover:text-primary"
                >
                  ORDERS
                </Link>
                {user.role === 'seller' && (
                  <Link
                    to="/seller"
                    className="inline-flex items-center rounded-full border border-primary/30 px-3 py-2 text-xs font-bold tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    KITCHEN HUB
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center rounded-full border border-primary/30 px-3 py-2 text-xs font-bold tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    ADMIN
                  </Link>
                )}
                {user.role === 'marketer' && (
                  <Link
                    to="/marketer"
                    className="inline-flex items-center rounded-full border border-primary/30 px-3 py-2 text-xs font-bold tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    MARKETER
                  </Link>
                )}
                {(user.role === 'support' || user.role === 'admin') && (
                  <Link
                    to="/support"
                    className="inline-flex items-center rounded-full border border-primary/30 px-3 py-2 text-xs font-bold tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    SUPPORT
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="inline-flex items-center rounded-full border border-border px-3 py-2 text-xs font-bold tracking-widest text-foreground/70 transition-colors hover:text-primary"
                >
                  LOGOUT
                </button>
                <Link to="/account" className="p-2 text-foreground/80 transition-colors hover:text-primary">
                  <User size={20} />
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden items-center rounded-full border border-primary/40 px-3 py-2 text-xs font-bold tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
              >
                LOGIN
              </Link>
            )}

            <Link to="/cart" className="relative p-2">
              <div ref={cartIconRef} className={isCartBouncing ? 'animate-cart-bounce' : ''}>
                <ShoppingBag size={20} className="text-foreground/80 transition-colors hover:text-primary" />
              </div>
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full luxury-gradient text-[10px] font-bold text-primary-foreground"
                >
                  {itemCount}
                </motion.span>
              )}
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <form onSubmit={handleSearch} className="container mx-auto px-4 py-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search meals, sweets, snacks..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-card lg:hidden"
          >
            <div className="container mx-auto flex flex-col gap-3 px-4 py-4">
              <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                EXPLORE FOOD
              </Link>
              <a href="/#categories" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                CATEGORIES
              </a>
              <a href="/#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                HOW IT WORKS
              </a>
              <Link to="/about-us" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                OUR STORY
              </Link>
              {user ? (
                <>
                  <Link to="/account" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                    ACCOUNT
                  </Link>
                  <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                    ORDERS
                  </Link>
                  {user.role === 'seller' && (
                    <Link to="/seller" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                      KITCHEN HUB
                    </Link>
                  )}
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                      ADMIN DASHBOARD
                    </Link>
                  )}
                  {user.role === 'marketer' && (
                    <Link to="/marketer" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                      MARKETER DASHBOARD
                    </Link>
                  )}
                  {(user.role === 'support' || user.role === 'admin') && (
                    <Link to="/support" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                      SUPPORT DASHBOARD
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="py-2 text-left text-sm font-medium tracking-wide text-foreground/80"
                  >
                    LOGOUT
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium tracking-wide text-foreground/80">
                  LOGIN
                </Link>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
