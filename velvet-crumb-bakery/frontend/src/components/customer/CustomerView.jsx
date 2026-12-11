import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Plus,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import { CATEGORIES } from '../../data/seedData';
import { useBakery } from '../../context/BakeryContext';
import { formatINR } from '../../utils/format';
import CustomCakeModal from './CustomCakeModal';
import OrderTrackingView from './OrderTrackingView';

export default function CustomerView({
  customerTab,
  setCustomerTab,
  highlightedOrderId,
}) {
  const { menu, isLoadingMenu, menuError, refreshMenu, addToCart } = useBakery();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menu.filter((cake) => {
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Eggless'
            ? cake.isEggless || cake.category === 'Eggless'
            : cake.category === selectedCategory;

      const matchesSearch =
        !q ||
        cake.name.toLowerCase().includes(q) ||
        cake.description.toLowerCase().includes(q) ||
        cake.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [menu, selectedCategory, searchQuery]);

  if (customerTab === 'tracking') {
    return (
      <OrderTrackingView
        highlightedOrderId={highlightedOrderId}
        onBackToMenu={() => setCustomerTab('catalog')}
      />
    );
  }

  return (
    <main className="pb-16">
      {/* Hero Banner */}
      <section className="border-b border-[#eadfd2] bg-gradient-to-br from-[#faf6f0] via-[#f6ede1] to-[#efe1d1]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#decbb7] bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#7b4d3b]">
              <Clock className="h-3.5 w-3.5 text-[#b84a62]" />
              Same-Day &amp; Midnight Delivery · Chennai, Madurai &amp; Coimbatore
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#2d1e17] sm:text-5xl lg:text-6xl">
              Handcrafted Cakes for Every{' '}
              <span className="italic text-[#b84a62]">Tamil Celebration</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#594136]">
              From 100% Pure Veg Eggless Madurai Jigarthanda &amp; Udangudi
              Karupatti cakes to Kumbakonam Degree Coffee truffle — baked fresh
              daily for birthdays, weddings, and family feasts.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setIsBuilderOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#b84a62] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#97374c]"
              >
                <Sparkles className="h-4 w-4" />
                Build Custom Cake
              </button>
              <a
                href="#cake-catalog"
                className="inline-flex items-center gap-2 rounded-full border border-[#d6c2ae] bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#2d1e17] transition hover:border-[#2d1e17] hover:bg-white"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
                <img
                  src="/images/hero-cake.jpg"
                  alt="Two-tier artisan celebration cake with fresh berries and gold leaf"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-[#e7dccf] bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#8b6d5c]">
                    Thendral Custom Studio
                  </div>
                  <div className="font-display text-lg font-bold text-[#2d1e17]">
                    Bespoke Weights &amp; TN Flavors
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBuilderOpen(true)}
                  className="rounded-full bg-[#2d1e17] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#b84a62]"
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Controls & Grid */}
      <section
        id="cake-catalog"
        className="mx-auto mt-10 max-w-7xl px-4 sm:px-6"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#2d1e17]">
              Fresh From Our Tamil Nadu Oven
            </h2>
            <p className="mt-1 text-sm text-[#6f5547]">
              Explore pure veg eggless classics, Madurai &amp; Kumbakonam
              flavors, and kaapi-time pastries — filter or search below.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8b6d5c]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jigarthanda, coffee, karupatti..."
              aria-label="Search cakes"
              className="w-full rounded-full border border-[#dfd1c0] bg-white py-2.5 pr-4 pl-10 text-sm text-[#2d1e17] placeholder:text-[#a28b7d] outline-none transition focus:border-[#b84a62] focus:ring-2 focus:ring-[#b84a62]/15"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-[#2d1e17] text-[#faf6f0] shadow-sm'
                    : 'border border-[#e3d5c5] bg-white text-[#594136] hover:border-[#b84a62] hover:text-[#b84a62]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* API Error Banner */}
        {menuError && (
          <div
            role="alert"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#f2c6ce] bg-[#fcecee] px-4 py-3 text-xs text-[#97374c]"
          >
            <span>
              Could not reach bakery server ({menuError}). Showing cached menu.
            </span>
            <button
              type="button"
              onClick={refreshMenu}
              className="rounded-full bg-[#b84a62] px-3.5 py-1.5 font-semibold text-white transition hover:bg-[#97374c]"
            >
              Retry
            </button>
          </div>
        )}

        {/* Product Grid */}
        {isLoadingMenu ? (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-3xl border border-[#e7dccf] bg-white p-4 shadow-xs"
              >
                <div className="aspect-[4/3] animate-pulse rounded-2xl bg-[#efe5d8]" />
                <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-[#efe5d8]" />
                <div className="mt-2 h-3 w-full animate-pulse rounded bg-[#f5ede2]" />
                <div className="mt-4 flex justify-between">
                  <div className="h-5 w-16 animate-pulse rounded bg-[#efe5d8]" />
                  <div className="h-8 w-24 animate-pulse rounded-full bg-[#efe5d8]" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredMenu.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#dccbb8] bg-white/70 p-12 text-center">
            <p className="font-display text-2xl font-bold text-[#2d1e17]">
              No treats matched “{searchQuery}”
            </p>
            <p className="mt-1 text-sm text-[#7b6154]">
              Try clearing your search or designing a custom cake instead.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#2d1e17] px-5 py-2 text-xs font-semibold text-white hover:bg-[#b84a62]"
            >
              Show All Cakes
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMenu.map((cake) => (
              <article
                key={cake.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  cake.inStock
                    ? 'border-[#e7dccf]'
                    : 'border-[#e7dccf] opacity-80'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f3ece2]">
                  <img
                    src={cake.image}
                    alt={cake.name}
                    className={`h-full w-full object-cover transition duration-500 ${
                      cake.inStock
                        ? 'group-hover:scale-105'
                        : 'grayscale-[65%]'
                    }`}
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#2d1e17] backdrop-blur">
                      {cake.category}
                    </span>

                    {/* Dietary Square Indicator (Indian bakery convention) */}
                    <span
                      title={
                        cake.isEggless
                          ? '100% Pure Veg (Eggless)'
                          : 'Contains Egg'
                      }
                      className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-[#2d1e17] backdrop-blur"
                    >
                      <span
                        className={`flex h-3 w-3 items-center justify-center rounded-[2px] border ${
                          cake.isEggless
                            ? 'border-[#2e7d32]'
                            : 'border-[#8d4925]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            cake.isEggless ? 'bg-[#2e7d32]' : 'bg-[#8d4925]'
                          }`}
                        />
                      </span>
                      {cake.isEggless ? 'Pure Veg' : 'Egg'}
                    </span>
                  </div>

                  {!cake.inStock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#2d1e17]/45 backdrop-blur-[1px]">
                      <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#b84a62] shadow">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#8b6d5c]">
                      {cake.weight}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#2d1e17]">
                      <Star className="h-3.5 w-3.5 fill-[#d49237] text-[#d49237]" />
                      {cake.rating.toFixed(1)}
                      <span className="font-normal text-[#9b8476]">
                        ({cake.reviewsCount})
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#2d1e17]">
                    {cake.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-[#6f5547]">
                    {cake.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#f3ece2] pt-3">
                    <span className="text-lg font-bold text-[#2d1e17]">
                      {formatINR(cake.price)}
                    </span>
                    <button
                      type="button"
                      disabled={!cake.inStock}
                      onClick={() =>
                        addToCart({
                          id: cake.id,
                          name: cake.name,
                          price: cake.price,
                          weight: cake.weight,
                          isEggless: cake.isEggless,
                          image: cake.image,
                          isCustom: false,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                        cake.inStock
                          ? 'bg-[#2d1e17] text-white hover:bg-[#b84a62]'
                          : 'cursor-not-allowed bg-[#ede4d8] text-[#9b8476]'
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      {cake.inStock ? 'Add to Bag' : 'Unavailable'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <CustomCakeModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
      />
    </main>
  );
}
