import {
  ChefHat,
  RotateCcw,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import { useBakery } from '../context/BakeryContext';

export default function TopNav({
  customerTab,
  setCustomerTab,
  onOpenCart,
}) {
  const { role, setRole, cart, orders, resetDemoData } = useBakery();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const pendingOrdersCount = orders.filter(
    (o) => o.status !== 'Delivered'
  ).length;
  const outForDeliveryCount = orders.filter(
    (o) => o.status === 'Out for Delivery'
  ).length;

  const roles = [
    {
      id: 'customer',
      label: 'Customer',
      icon: Store,
      badge: null,
    },
    {
      id: 'admin',
      label: 'Master Baker',
      icon: ChefHat,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : null,
    },
    {
      id: 'delivery',
      label: 'Delivery Partner',
      icon: Truck,
      badge: outForDeliveryCount > 0 ? outForDeliveryCount : null,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7dccf] bg-[#faf6f0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            setRole('customer');
            setCustomerTab('catalog');
          }}
          className="flex items-center gap-3 text-left transition-opacity hover:opacity-85"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2d1e17] text-[#faf6f0] shadow-sm">
            <span className="font-display text-xl font-bold italic tracking-tight">
              TC
            </span>
          </div>
          <div>
            <div className="font-display text-xl font-bold leading-none tracking-tight text-[#2d1e17] sm:text-2xl">
              Thendral &amp; Crumb
            </div>
            <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8b6d5c]">
              Tamil Nadu Bakehouse
            </div>
          </div>
        </button>

        {/* Persistent Role Switcher */}
        <nav
          aria-label="Role Switcher"
          className="flex items-center rounded-full border border-[#e3d5c5] bg-[#f3ece2] p-1 shadow-inner"
        >
          {roles.map((r) => {
            const Icon = r.icon;
            const active = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-[#2d1e17] text-[#faf6f0] shadow-sm'
                    : 'text-[#594136] hover:text-[#2d1e17]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{r.label}</span>
                {r.badge !== null && (
                  <span
                    className={`ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                      active
                        ? 'bg-[#b84a62] text-white'
                        : 'bg-[#e3d5c5] text-[#2d1e17]'
                    }`}
                  >
                    {r.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {role === 'customer' && (
            <>
              <div className="hidden items-center gap-1 rounded-full border border-[#e7dccf] bg-white/70 p-1 md:flex">
                <button
                  type="button"
                  onClick={() => setCustomerTab('catalog')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    customerTab === 'catalog'
                      ? 'bg-[#b84a62] text-white'
                      : 'text-[#594136] hover:bg-[#f3ece2]'
                  }`}
                >
                  Menu
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerTab('tracking')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    customerTab === 'tracking'
                      ? 'bg-[#b84a62] text-white'
                      : 'text-[#594136] hover:bg-[#f3ece2]'
                  }`}
                >
                  Track Orders ({orders.length})
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenCart}
                className="relative flex items-center gap-2 rounded-full bg-[#b84a62] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#97374c] sm:text-sm"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Bag</span>
                {cartCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2d1e17] px-1.5 text-[11px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={resetDemoData}
            title="Reset menu & orders to default demo data"
            className="flex items-center gap-1.5 rounded-full border border-[#dfd1c0] bg-white/80 px-3 py-2 text-xs font-medium text-[#594136] transition hover:border-[#2d1e17] hover:text-[#2d1e17]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Mobile sub-navigation for Customer */}
      {role === 'customer' && (
        <div className="flex items-center justify-center gap-2 border-t border-[#ede3d7] bg-[#f7f1e8] px-4 py-2 md:hidden">
          <button
            type="button"
            onClick={() => setCustomerTab('catalog')}
            className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
              customerTab === 'catalog'
                ? 'bg-[#2d1e17] text-white'
                : 'text-[#594136]'
            }`}
          >
            Menu &amp; Catalog
          </button>
          <button
            type="button"
            onClick={() => setCustomerTab('tracking')}
            className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
              customerTab === 'tracking'
                ? 'bg-[#2d1e17] text-white'
                : 'text-[#594136]'
            }`}
          >
            Track Orders ({orders.length})
          </button>
        </div>
      )}
    </header>
  );
}
