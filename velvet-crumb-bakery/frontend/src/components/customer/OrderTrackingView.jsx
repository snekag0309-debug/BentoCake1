import {
  Check,
  ChefHat,
  Clock,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { ORDER_STAGES } from '../../data/seedData';
import { useBakery } from '../../context/BakeryContext';
import { formatINR } from '../../utils/format';

const STAGE_META = {
  'Order Placed': {
    icon: ShoppingBag,
    subtitle: 'Confirmed at bakehouse',
  },
  Baking: {
    icon: ChefHat,
    subtitle: 'Freshly baking & frosting',
  },
  'Out for Delivery': {
    icon: Truck,
    subtitle: 'Rider on the way',
  },
  Delivered: {
    icon: PackageCheck,
    subtitle: 'Magizhchi! Delivered',
  },
};

export default function OrderTrackingView({ highlightedOrderId, onBackToMenu }) {
  const { orders, setRole } = useBakery();

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#2d1e17] sm:text-4xl">
            Live Order Tracking
          </h1>
          <p className="mt-1 text-sm text-[#6f5547]">
            Track your celebration cake from our Tamil Nadu bakehouse straight
            to your doorstep.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRole('admin')}
            className="rounded-full border border-[#d9c7b4] bg-white px-4 py-2 text-xs font-semibold text-[#594136] transition hover:border-[#2d1e17] hover:text-[#2d1e17]"
          >
            Simulate Master Baker →
          </button>
          <button
            type="button"
            onClick={onBackToMenu}
            className="rounded-full bg-[#2d1e17] px-4 py-2 text-xs font-semibold text-[#faf6f0] transition hover:bg-[#b84a62]"
          >
            Back to Menu
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#dccbb8] bg-white/80 p-12 text-center">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-[#c9b4a0]" />
          <h2 className="font-display text-2xl font-bold text-[#2d1e17]">
            No orders placed yet
          </h2>
          <p className="mt-1 text-sm text-[#7b6154]">
            Add a cake to your bag and place an order to see live tracking here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const currentIdx = ORDER_STAGES.indexOf(order.status);
            const isHighlighted = order.id === highlightedOrderId;

            return (
              <article
                key={order.id}
                className={`rounded-3xl border bg-white p-6 shadow-sm transition ${
                  isHighlighted
                    ? 'border-[#b84a62] ring-2 ring-[#b84a62]/20'
                    : 'border-[#e7dccf]'
                }`}
              >
                {/* Top Row */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f0e7dc] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-full bg-[#2d1e17] px-3 py-1 text-xs font-bold tracking-wide text-[#faf6f0]">
                        {order.id}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status === 'Delivered'
                            ? 'bg-[#e9f5ec] text-[#326441]'
                            : 'bg-[#fcecee] text-[#b84a62]'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#2d1e17]">
                      {order.customerName}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6f5547]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#b84a62]" />
                        {order.deliveryDate} · {order.timeSlot}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#b84a62]" />
                        {order.address}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-[#7b6154]">Order Total</div>
                    <div className="font-display text-2xl font-bold text-[#2d1e17]">
                      {formatINR(order.total)}
                    </div>
                  </div>
                </div>

                {/* Step-by-step Visual Progress Bar */}
                <div className="my-6">
                  <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-4 sm:gap-2">
                    {ORDER_STAGES.map((stage, idx) => {
                      const MetaIcon = STAGE_META[stage].icon;
                      const isCompleted = idx < currentIdx || order.status === 'Delivered';
                      const isCurrent = idx === currentIdx && order.status !== 'Delivered';
                      const isUpcoming = idx > currentIdx;

                      return (
                        <div
                          key={stage}
                          className="relative flex items-center gap-3 sm:flex-col sm:text-center"
                        >
                          {/* Connector line on desktop */}
                          {idx < ORDER_STAGES.length - 1 && (
                            <div
                              className={`hidden sm:block sm:absolute sm:top-5 sm:left-1/2 sm:h-1 sm:w-full ${
                                idx < currentIdx
                                  ? 'bg-[#4a6b53]'
                                  : 'bg-[#eadfd2]'
                              }`}
                            />
                          )}

                          <div
                            className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                              isCompleted
                                ? 'border-[#4a6b53] bg-[#4a6b53] text-white'
                                : isCurrent
                                  ? 'border-[#b84a62] bg-[#b84a62] text-white ring-4 ring-[#b84a62]/20'
                                  : 'border-[#dfd1c0] bg-[#faf6f0] text-[#a58e7f]'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-5 w-5" />
                            ) : (
                              <MetaIcon className="h-4 w-4" />
                            )}
                          </div>

                          <div>
                            <div
                              className={`text-xs font-bold ${
                                isUpcoming
                                  ? 'text-[#9b8476]'
                                  : 'text-[#2d1e17]'
                              }`}
                            >
                              {stage}
                            </div>
                            <div className="text-[11px] text-[#8b6d5c]">
                              {STAGE_META[stage].subtitle}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Items */}
                <div className="rounded-2xl bg-[#faf6f0] p-4">
                  <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#6f5547]">
                    Items in this order
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {order.items.map((item, idx) => (
                      <div
                        key={`${order.id}-item-${idx}`}
                        className="flex items-center gap-3 rounded-xl border border-[#e8ddd0] bg-white p-2.5"
                      >
                        <img
                          src={
                            item.customSpecs?.referenceImage || item.image
                          }
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-[#2d1e17]">
                            {item.quantity}× {item.name}
                          </div>
                          {item.isCustom && item.customSpecs ? (
                            <div className="text-[11px] text-[#6f5547]">
                              {item.customSpecs.weight} ·{' '}
                              {item.customSpecs.flavor} ·{' '}
                              {item.customSpecs.isEggless
                                ? 'Pure Veg Eggless'
                                : 'Egg'}
                              <div className="truncate italic text-[#b84a62]">
                                Plaque: “{item.customSpecs.message}”
                              </div>
                            </div>
                          ) : (
                            <div className="text-[11px] text-[#7b6154]">
                              {item.weight} · {formatINR(item.price)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
