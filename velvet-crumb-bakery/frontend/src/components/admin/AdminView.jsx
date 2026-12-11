import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Clock,
  IndianRupee,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORIES, ORDER_STAGES } from '../../data/seedData';
import { useBakery } from '../../context/BakeryContext';
import { formatINR } from '../../utils/format';

const IMAGE_CHOICES = [
  { label: 'Kumbakonam Degree Coffee', url: '/images/choco-truffle.jpg' },
  { label: 'Madurai Jigarthanda & Pista', url: '/images/rose-pistachio.jpg' },
  { label: 'Krishnagiri Alphonso Mango', url: '/images/mango-cake.jpg' },
  { label: 'Udangudi Karupatti Caramel', url: '/images/biscoff-caramel.jpg' },
  { label: 'Chettinad Gold Tier', url: '/images/hero-cake.jpg' },
  { label: 'Ooty Cupcakes & Pastries', url: '/images/cupcakes-pastry.jpg' },
];

export default function AdminView() {
  const {
    menu,
    orders,
    advanceOrderStage,
    toggleCakeStock,
    addCakeToMenu,
  } = useBakery();

  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Birthday');
  const [price, setPrice] = useState('999');
  const [weight, setWeight] = useState('1 kg');
  const [isEggless, setIsEggless] = useState(true);
  const [image, setImage] = useState(IMAGE_CHOICES[0].url);
  const [description, setDescription] = useState('');

  const metrics = useMemo(() => {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter((o) => o.status !== 'Delivered').length;
    return { totalOrders, totalRevenue, pendingOrders };
  }, [orders]);

  const handleAddCake = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;
    addCakeToMenu({
      name,
      category,
      price: Number(price),
      weight,
      isEggless,
      image,
      description,
    });
    setName('');
    setPrice('999');
    setDescription('');
    setShowAddForm(false);
  };

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b84a62]">
            <ChefHat className="h-4 w-4" />
            Master Baker Operations
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#2d1e17] sm:text-4xl">
            Kitchen Queue &amp; Menu Manager
          </h1>
        </div>
      </div>

      {/* Overview Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#e7dccf] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7b6154]">
              Total Orders
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3ece2] text-[#2d1e17]">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 font-display text-4xl font-bold text-[#2d1e17]">
            {metrics.totalOrders}
          </div>
          <p className="mt-1 text-xs text-[#8b6d5c]">
            Synced live with Customer storefront
          </p>
        </div>

        <div className="rounded-3xl border border-[#e7dccf] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7b6154]">
              Total Revenue
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e9f5ec] text-[#326441]">
              <IndianRupee className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 font-display text-4xl font-bold text-[#2d1e17]">
            {formatINR(metrics.totalRevenue)}
          </div>
          <p className="mt-1 text-xs text-[#8b6d5c]">
            Across all placed &amp; completed orders
          </p>
        </div>

        <div className="rounded-3xl border border-[#e7dccf] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7b6154]">
              Pending Orders
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fcecee] text-[#b84a62]">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 font-display text-4xl font-bold text-[#b84a62]">
            {metrics.pendingOrders}
          </div>
          <p className="mt-1 text-xs text-[#8b6d5c]">
            In queue, baking, or out for delivery
          </p>
        </div>
      </section>

      {/* Order Queue */}
      <section className="rounded-3xl border border-[#e7dccf] bg-white p-6 shadow-xs">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#2d1e17]">
              Order Queue
            </h2>
            <p className="text-xs text-[#6f5547]">
              Click “Next Stage” to move an order along and update the
              customer’s live tracker.
            </p>
          </div>
          <span className="rounded-full bg-[#faf6f0] px-3 py-1 text-xs font-semibold text-[#594136]">
            {orders.length} orders
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dccbb8] p-8 text-center text-sm text-[#7b6154]">
            No orders in the queue yet. Place an order from the Customer view!
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const stageIdx = ORDER_STAGES.indexOf(order.status);
              const isDelivered = order.status === 'Delivered';
              const nextStage = !isDelivered
                ? ORDER_STAGES[stageIdx + 1]
                : null;

              return (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#ede2d5] bg-[#faf6f0]/70 p-4 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#2d1e17] px-2.5 py-0.5 text-xs font-bold text-white">
                        {order.id}
                      </span>
                      <span className="text-sm font-bold text-[#2d1e17]">
                        {order.customerName}
                      </span>
                      <span className="text-xs text-[#7b6154]">
                        · {order.phone}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isDelivered
                            ? 'bg-[#e9f5ec] text-[#326441]'
                            : order.status === 'Out for Delivery'
                              ? 'bg-[#fff4e5] text-[#9b5b13]'
                              : 'bg-[#fcecee] text-[#b84a62]'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="text-xs text-[#594136]">
                      <span className="font-semibold">Slot:</span>{' '}
                      {order.deliveryDate} ({order.timeSlot}) ·{' '}
                      <span className="font-semibold">Total:</span>{' '}
                      {formatINR(order.total)}
                    </div>

                    {/* Items summary including custom specs */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {order.items.map((item, idx) => (
                        <div
                          key={`${order.id}-q-${idx}`}
                          className="flex items-center gap-2 rounded-xl border border-[#e5d8c8] bg-white px-2.5 py-1.5 text-xs"
                        >
                          <img
                            src={
                              item.customSpecs?.referenceImage || item.image
                            }
                            alt={item.name}
                            className="h-8 w-8 rounded-md object-cover"
                          />
                          <div>
                            <div className="font-semibold text-[#2d1e17]">
                              {item.quantity}× {item.name}
                            </div>
                            {item.isCustom && item.customSpecs && (
                              <div className="flex items-center gap-1 text-[11px] text-[#b84a62]">
                                <Sparkles className="h-3 w-3" />
                                <span>
                                  {item.customSpecs.weight} ·{' '}
                                  {item.customSpecs.isEggless
                                    ? 'Eggless'
                                    : 'Egg'}{' '}
                                  · “{item.customSpecs.message}”
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Stage Action */}
                  <div className="flex shrink-0 items-center gap-3">
                    {isDelivered ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f5ec] px-4 py-2 text-xs font-bold text-[#326441]">
                        <CheckCircle2 className="h-4 w-4" />
                        Completed
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => advanceOrderStage(order.id)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#2d1e17] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#b84a62]"
                      >
                        <span>Next Stage: {nextStage}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Menu Manager */}
      <section className="rounded-3xl border border-[#e7dccf] bg-white p-6 shadow-xs">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#2d1e17]">
              Menu Manager
            </h2>
            <p className="text-xs text-[#6f5547]">
              Add new signature cakes or toggle live availability for customers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#b84a62] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#97374c]"
          >
            {showAddForm ? (
              <>
                <X className="h-4 w-4" />
                Cancel
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add New Cake
              </>
            )}
          </button>
        </div>

        {/* Add New Cake Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddCake}
            className="mb-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#e5d8c8] bg-[#faf6f0] p-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-[#594136]">
                Cake Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tirunelveli Halwa Caramel Cake"
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-3 py-2 text-sm outline-none focus:border-[#b84a62]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#594136]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-3 py-2 text-sm outline-none focus:border-[#b84a62]"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#594136]">
                Price (₹) *
              </label>
              <input
                type="number"
                min={99}
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-3 py-2 text-sm outline-none focus:border-[#b84a62]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#594136]">
                Weight / Pack
              </label>
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="1 kg"
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-3 py-2 text-sm outline-none focus:border-[#b84a62]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#594136]">
                Photo Preset
              </label>
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-3 py-2 text-sm outline-none focus:border-[#b84a62]"
              >
                {IMAGE_CHOICES.map((img) => (
                  <option key={img.url} value={img.url}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-[#594136]">
                Short Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tasting notes, sponge, and Tamil Nadu flavor highlights..."
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-3 py-2 text-sm outline-none focus:border-[#b84a62]"
              />
            </div>

            <div className="flex items-center justify-between sm:col-span-2 lg:col-span-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2d1e17]">
                <input
                  type="checkbox"
                  checked={isEggless}
                  onChange={(e) => setIsEggless(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#4a6b53]"
                />
                Mark as 100% Pure Veg (Eggless)
              </label>

              <button
                type="submit"
                className="rounded-full bg-[#2d1e17] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#b84a62]"
              >
                Save Cake to Menu
              </button>
            </div>
          </form>
        )}

        {/* Menu Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#ede2d5] text-[11px] font-bold uppercase tracking-wider text-[#7b6154]">
                <th className="py-3 pr-3">Item</th>
                <th className="hidden px-3 py-3 md:table-cell">Category</th>
                <th className="hidden px-3 py-3 sm:table-cell">Dietary</th>
                <th className="px-3 py-3">Price</th>
                <th className="pl-3 py-3 text-right">Stock Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3ece2] text-sm">
              {menu.map((cake) => (
                <tr key={cake.id} className="hover:bg-[#faf6f0]/60">
                  <td className="py-3.5 pr-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={cake.image}
                        alt={cake.name}
                        className="h-11 w-11 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-[#2d1e17]">
                          {cake.name}
                        </div>
                        <div className="text-xs text-[#8b6d5c]">
                          {cake.weight}
                          <span className="md:hidden"> · {cake.category}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-3 py-3.5 md:table-cell">
                    <span className="rounded-full bg-[#f3ece2] px-2.5 py-1 text-xs font-medium text-[#594136]">
                      {cake.category}
                    </span>
                  </td>
                  <td className="hidden px-3 py-3.5 text-xs font-medium sm:table-cell">
                    {cake.isEggless ? (
                      <span className="text-[#326441]">Pure Veg</span>
                    ) : (
                      <span className="text-[#8d4925]">Contains Egg</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5 font-bold text-[#2d1e17]">
                    {formatINR(cake.price)}
                  </td>
                  <td className="pl-3 py-3.5 text-right">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={cake.inStock}
                      onClick={() => toggleCakeStock(cake.id)}
                      className="inline-flex items-center gap-2.5"
                    >
                      <span
                        className={`text-xs font-semibold ${
                          cake.inStock ? 'text-[#326441]' : 'text-[#b84a62]'
                        }`}
                      >
                        {cake.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                      <span
                        className={`inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                          cake.inStock ? 'bg-[#4a6b53]' : 'bg-[#d6c5b3]'
                        }`}
                      >
                        <span
                          className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                            cake.inStock ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
