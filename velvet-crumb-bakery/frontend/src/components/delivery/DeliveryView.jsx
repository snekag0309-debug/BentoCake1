import { useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Phone,
  Truck,
} from 'lucide-react';
import { useBakery } from '../../context/BakeryContext';
import { formatINR } from '../../utils/format';

export default function DeliveryView() {
  const { orders, markOrderDelivered, setRole } = useBakery();

  const { activeDeliveries, completedDeliveries, kitchenCount } = useMemo(() => {
    return {
      activeDeliveries: orders.filter((o) => o.status === 'Out for Delivery'),
      completedDeliveries: orders.filter((o) => o.status === 'Delivered'),
      kitchenCount: orders.filter(
        (o) => o.status === 'Order Placed' || o.status === 'Baking'
      ).length,
    };
  }, [orders]);

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b84a62]">
            <Truck className="h-4 w-4" />
            Delivery Partner Dispatch
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#2d1e17] sm:text-4xl">
            Assigned Delivery Runs
          </h1>
          <p className="mt-1 text-sm text-[#6f5547]">
            Orders marked “Out for Delivery” appear here. Tap “Mark Delivered”
            after doorstep handoff.
          </p>
        </div>

        {kitchenCount > 0 && (
          <button
            type="button"
            onClick={() => setRole('admin')}
            className="rounded-full border border-[#dfd1c0] bg-white px-4 py-2 text-xs font-semibold text-[#594136] transition hover:border-[#2d1e17] hover:text-[#2d1e17]"
          >
            {kitchenCount} in Kitchen Queue →
          </button>
        )}
      </div>

      {/* Active Out-for-Delivery Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#2d1e17]">
            Active Drop-offs ({activeDeliveries.length})
          </h2>
        </div>

        {activeDeliveries.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#dccbb8] bg-white/80 p-10 text-center">
            <Truck className="mx-auto mb-3 h-10 w-10 text-[#c9b4a0]" />
            <h3 className="font-display text-xl font-bold text-[#2d1e17]">
              No active deliveries right now
            </h3>
            <p className="mt-1 text-xs text-[#7b6154]">
              Move an order to “Out for Delivery” from the Master Baker panel
              to dispatch it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {activeDeliveries.map((order) => (
              <article
                key={order.id}
                className="flex flex-col justify-between rounded-3xl border border-[#e7dccf] bg-white p-5 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#2d1e17] px-3 py-1 text-xs font-bold text-white">
                      {order.id}
                    </span>
                    <span className="rounded-full bg-[#fff4e5] px-3 py-1 text-xs font-semibold text-[#9b5b13]">
                      Out for Delivery
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#2d1e17]">
                      {order.customerName}
                    </h3>
                    <div className="mt-1.5 flex items-start gap-2 text-sm text-[#594136]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b84a62]" />
                      <span>{order.address}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 shrink-0 text-[#b84a62]" />
                      <a
                        href={`tel:${order.phone}`}
                        className="font-semibold text-[#2d1e17] underline decoration-[#d6c2ae] underline-offset-2 hover:text-[#b84a62]"
                      >
                        {order.phone}
                      </a>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-xs text-[#7b6154]">
                      <Clock className="h-3.5 w-3.5 text-[#8b6d5c]" />
                      <span>
                        {order.deliveryDate} · {order.timeSlot}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#faf6f0] p-3">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6f5547]">
                      <Package className="h-3.5 w-3.5" />
                      Order Items ({formatINR(order.total)})
                    </div>
                    <ul className="space-y-1 text-xs text-[#2d1e17]">
                      {order.items.map((item, idx) => (
                        <li key={`${order.id}-d-${idx}`} className="font-medium">
                          • {item.quantity}× {item.name}
                          {item.isCustom && item.customSpecs
                            ? ` (${item.customSpecs.weight})`
                            : item.weight && !item.name.includes(item.weight)
                              ? ` (${item.weight})`
                              : ''}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => markOrderDelivered(order.id)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#4a6b53] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3a5642]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Mark Delivered
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Recently Delivered */}
      {completedDeliveries.length > 0 && (
        <section className="space-y-3 pt-2">
          <h2 className="font-display text-2xl font-bold text-[#2d1e17]">
            Completed Deliveries ({completedDeliveries.length})
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {completedDeliveries.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#e7dccf] bg-white/75 p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#2d1e17]">
                      {order.id}
                    </span>
                    <span className="truncate text-sm font-semibold text-[#2d1e17]">
                      {order.customerName}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#7b6154]">
                    {order.address}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#8b6d5c]">
                    {order.items.length} item(s) · {formatINR(order.total)}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e9f5ec] px-3 py-1 text-xs font-bold text-[#326441]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Delivered
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
