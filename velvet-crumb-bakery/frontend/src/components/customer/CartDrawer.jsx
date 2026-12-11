import { useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { TIME_SLOTS } from '../../data/seedData';
import { useBakery } from '../../context/BakeryContext';
import { formatINR } from '../../utils/format';

export default function CartDrawer({ isOpen, onClose, onOrderPlaced }) {
  const { cart, updateCartQty, removeFromCart, placeOrder } = useBakery();

  const [today] = useState(() => new Date().toISOString().split('T')[0]);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(today);
  const [slotId, setSlotId] = useState(TIME_SLOTS[2].id);
  const [error, setError] = useState('');

  const selectedSlot = useMemo(
    () => TIME_SLOTS.find((s) => s.id === slotId) || TIME_SLOTS[0],
    [slotId]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const deliveryFee = cart.length > 0 ? selectedSlot.fee : 0;
  const total = subtotal + deliveryFee;

  if (!isOpen) return null;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill in your name, phone number, and delivery address.');
      return;
    }
    setError('');
    const created = placeOrder({
      customerName,
      phone,
      address,
      deliveryDate,
      timeSlot: selectedSlot.label,
      deliveryFee,
    });
    if (created) {
      setCustomerName('');
      setPhone('');
      setAddress('');
      onClose();
      onOrderPlaced?.(created.id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2d1e17]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Cart and Checkout Drawer"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#faf6f0] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#e7dccf] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#b84a62]" />
            <h2 className="font-display text-2xl font-bold text-[#2d1e17]">
              Your Cake Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cart"
            className="rounded-full p-2 text-[#594136] transition hover:bg-[#efe5d8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#dccbb8] bg-white/60 p-6 text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-[#c9b4a0]" />
              <p className="font-display text-xl font-semibold text-[#2d1e17]">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-[#7b6154]">
                Pick a Tamil Nadu signature cake from our menu or customize your
                own in Thendral Custom Cake Studio.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cart Items */}
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.cartId}
                    className="flex gap-3 rounded-2xl border border-[#e7dccf] bg-white p-3 shadow-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-bold text-[#2d1e17]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#a38b7c] transition hover:text-[#b84a62]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {item.isCustom && item.customSpecs ? (
                        <div className="mt-1 space-y-0.5 text-[11px] text-[#6f5547]">
                          <p>
                            {item.customSpecs.weight} ·{' '}
                            {item.customSpecs.isEggless
                              ? 'Pure Veg Eggless'
                              : 'With Egg'}
                          </p>
                          <p className="italic text-[#b84a62]">
                            “{item.customSpecs.message}”
                          </p>
                        </div>
                      ) : (
                        <p className="mt-0.5 text-[11px] text-[#7b6154]">
                          {item.weight} ·{' '}
                          {item.isEggless ? 'Pure Veg Eggless' : 'Classic Egg'}
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-sm font-bold text-[#2d1e17]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                        <div className="flex items-center gap-2 rounded-full border border-[#e5d8c8] bg-[#faf6f0] px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.cartId, -1)}
                            aria-label="Decrease quantity"
                            className="p-0.5 text-[#594136] hover:text-[#b84a62]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-bold text-[#2d1e17]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.cartId, 1)}
                            aria-label="Increase quantity"
                            className="p-0.5 text-[#594136] hover:text-[#b84a62]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Details Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="space-y-3.5 rounded-2xl border border-[#e7dccf] bg-white p-4"
              >
                <h3 className="font-display text-lg font-bold text-[#2d1e17]">
                  Delivery &amp; Slot Details
                </h3>

                {error && (
                  <p className="rounded-xl bg-[#fcecee] px-3 py-2 text-xs font-medium text-[#b84a62]">
                    {error}
                  </p>
                )}

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#594136]">
                    <User className="h-3.5 w-3.5" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Meenakshi Sundaram"
                    className="w-full rounded-xl border border-[#dfd1c0] px-3 py-2 text-sm text-[#2d1e17] outline-none focus:border-[#b84a62]"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#594136]">
                    <Phone className="h-3.5 w-3.5" />
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 43210"
                    className="w-full rounded-xl border border-[#dfd1c0] px-3 py-2 text-sm text-[#2d1e17] outline-none focus:border-[#b84a62]"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#594136]">
                    <MapPin className="h-3.5 w-3.5" />
                    Delivery Address
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Door no., Street, Nagar, City &amp; PIN (e.g. Anna Nagar, Chennai)..."
                    className="w-full rounded-xl border border-[#dfd1c0] px-3 py-2 text-sm text-[#2d1e17] outline-none focus:border-[#b84a62]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#594136]">
                      <Calendar className="h-3.5 w-3.5" />
                      Delivery Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full rounded-xl border border-[#dfd1c0] px-2.5 py-2 text-xs font-medium text-[#2d1e17] outline-none focus:border-[#b84a62]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#594136]">
                      <Clock className="h-3.5 w-3.5" />
                      Time Slot
                    </label>
                    <select
                      value={slotId}
                      onChange={(e) => setSlotId(e.target.value)}
                      className="w-full rounded-xl border border-[#dfd1c0] bg-white px-2.5 py-2 text-xs font-medium text-[#2d1e17] outline-none focus:border-[#b84a62]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {slot.label}{' '}
                          {slot.fee > 0 ? `(+${formatINR(slot.fee)})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#e7dccf] bg-white px-5 py-4">
            <div className="mb-3 space-y-1 text-xs text-[#6f5547]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Slot Fee</span>
                <span>
                  {deliveryFee > 0 ? formatINR(deliveryFee) : 'Complimentary'}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#efe6da] pt-2 text-base font-bold text-[#2d1e17]">
                <span>Total Payable</span>
                <span className="text-[#b84a62]">{formatINR(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full rounded-full bg-[#2d1e17] py-3.5 text-sm font-semibold text-[#faf6f0] shadow-md transition hover:bg-[#b84a62]"
            >
              Place Order · {formatINR(total)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
