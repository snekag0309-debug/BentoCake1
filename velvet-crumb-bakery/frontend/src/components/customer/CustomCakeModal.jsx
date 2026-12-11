import { useMemo, useState } from 'react';
import {
  ImagePlus,
  Leaf,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CUSTOM_CAKE_OPTIONS } from '../../data/seedData';
import { useBakery } from '../../context/BakeryContext';
import { formatINR } from '../../utils/format';

export default function CustomCakeModal({ isOpen, onClose }) {
  const { addToCart } = useBakery();

  const [weight, setWeight] = useState(CUSTOM_CAKE_OPTIONS.weights[1].value);
  const [flavor, setFlavor] = useState(CUSTOM_CAKE_OPTIONS.flavors[1].name);
  const [isEggless, setIsEggless] = useState(true);
  const [message, setMessage] = useState('');
  const [referenceImage, setReferenceImage] = useState('');
  const [referenceLabel, setReferenceLabel] = useState('');

  const pricing = useMemo(() => {
    const weightObj =
      CUSTOM_CAKE_OPTIONS.weights.find((w) => w.value === weight) ||
      CUSTOM_CAKE_OPTIONS.weights[0];
    const flavorObj =
      CUSTOM_CAKE_OPTIONS.flavors.find((f) => f.name === flavor) ||
      CUSTOM_CAKE_OPTIONS.flavors[0];
    const egglessCost = isEggless ? CUSTOM_CAKE_OPTIONS.egglessAddon : 0;
    const total = weightObj.basePrice + flavorObj.addon + egglessCost;
    return {
      basePrice: weightObj.basePrice,
      serves: weightObj.serves,
      flavorAddon: flavorObj.addon,
      egglessCost,
      total,
    };
  }, [weight, flavor, isEggless]);

  if (!isOpen) return null;

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceImage(reader.result);
        setReferenceLabel(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomCake = (e) => {
    e.preventDefault();
    addToCart({
      id: 'custom-cake',
      name: `Custom ${flavor} Cake`,
      isCustom: true,
      price: pricing.total,
      quantity: 1,
      image: referenceImage || '/images/hero-cake.jpg',
      customSpecs: {
        weight,
        flavor,
        isEggless,
        message: message.trim() || 'No inscription requested',
        referenceImage: referenceImage || '',
      },
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2d1e17]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-cake-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#e7dccf] bg-[#faf6f0] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e7dccf] bg-[#faf6f0]/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b84a62]/15 text-[#b84a62]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="custom-cake-title"
                className="font-display text-2xl font-bold text-[#2d1e17]"
              >
                Thendral Custom Cake Studio
              </h2>
              <p className="text-xs text-[#7b6154]">
                Crafted fresh with your weight, Tamil Nadu or classic flavor,
                and celebration wish
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Custom Cake Builder"
            className="rounded-full p-2 text-[#594136] transition hover:bg-[#efe5d8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleAddCustomCake} className="space-y-6 p-6">
          {/* Weight Radio Cards */}
          <div>
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#6f5547]">
              1. Select Cake Weight
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CUSTOM_CAKE_OPTIONS.weights.map((w) => {
                const selected = weight === w.value;
                return (
                  <label
                    key={w.value}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                      selected
                        ? 'border-[#b84a62] bg-[#fff5f7] shadow-sm ring-1 ring-[#b84a62]'
                        : 'border-[#e5d8c8] bg-white hover:border-[#c8a996]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="cake-weight"
                      value={w.value}
                      checked={selected}
                      onChange={() => setWeight(w.value)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-[#2d1e17]">
                        {w.label}
                      </span>
                      <span className="text-sm font-semibold text-[#b84a62]">
                        {formatINR(w.basePrice)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#7b6154]">
                      Serves {w.serves}
                    </p>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Sponge Flavor & Eggless Toggle */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sponge-flavor"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6f5547]"
              >
                2. Sponge &amp; Signature TN Flavor
              </label>
              <select
                id="sponge-flavor"
                value={flavor}
                onChange={(e) => setFlavor(e.target.value)}
                className="w-full rounded-xl border border-[#dfd1c0] bg-white px-4 py-3 text-sm font-medium text-[#2d1e17] outline-none transition focus:border-[#b84a62] focus:ring-2 focus:ring-[#b84a62]/20"
              >
                {CUSTOM_CAKE_OPTIONS.flavors.map((f) => (
                  <option key={f.name} value={f.name}>
                    {f.name} {f.addon > 0 ? `(+${formatINR(f.addon)})` : '(Included)'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6f5547]">
                3. Dietary Preference
              </span>
              <button
                type="button"
                onClick={() => setIsEggless((prev) => !prev)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                  isEggless
                    ? 'border-[#4a6b53] bg-[#f1f7f2]'
                    : 'border-[#dfd1c0] bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Leaf
                    className={`h-4 w-4 ${
                      isEggless ? 'text-[#4a6b53]' : 'text-[#9e8677]'
                    }`}
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#2d1e17]">
                      {isEggless
                        ? '100% Pure Veg (Eggless)'
                        : 'Classic Egg Sponge'}
                    </div>
                    <div className="text-[11px] text-[#7b6154]">
                      {isEggless
                        ? `+${formatINR(CUSTOM_CAKE_OPTIONS.egglessAddon)} pure veg whipped malai base`
                        : 'Standard bakery sponge recipe'}
                    </div>
                  </div>
                </div>
                <span
                  className={`inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                    isEggless ? 'bg-[#4a6b53]' : 'bg-[#d5c5b4]'
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      isEggless ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Message on Cake */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="cake-message"
                className="text-xs font-bold uppercase tracking-wider text-[#6f5547]"
              >
                4. Message on Cake Plaque
              </label>
              <span className="text-[11px] text-[#8b6d5c]">
                {message.length}/45 chars
              </span>
            </div>
            <input
              id="cake-message"
              type="text"
              maxLength={45}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder='e.g. "Iniya Piranthanaal Vaazhthukkal!" or "Happy Anniversary!"'
              className="w-full rounded-xl border border-[#dfd1c0] bg-white px-4 py-3 text-sm text-[#2d1e17] placeholder:text-[#a89284] outline-none transition focus:border-[#b84a62] focus:ring-2 focus:ring-[#b84a62]/20"
            />
            {message.trim() && (
              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-dashed border-[#d8c4ae] bg-[#f4ebdf] px-4 py-2 text-xs text-[#594136]">
                <span className="font-semibold">Piping Preview:</span>
                <span className="font-display text-base italic font-semibold text-[#b84a62]">
                  “{message.trim()}”
                </span>
              </div>
            )}
          </div>

          {/* Mock / Local Image Upload + Sample Presets */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6f5547]">
              5. Design Reference Image (Optional)
            </label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d5c3b0] bg-white p-5 text-center transition hover:border-[#b84a62] hover:bg-[#fff9fa]">
                <ImagePlus className="mb-2 h-7 w-7 text-[#b84a62]" />
                <span className="text-sm font-semibold text-[#2d1e17]">
                  Upload Inspiration Photo
                </span>
                <span className="mt-1 text-xs text-[#8b6d5c]">
                  PNG, JPG or WEBP previewed locally
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {/* Preview Box or Sample Presets */}
              {referenceImage ? (
                <div className="relative overflow-hidden rounded-2xl border border-[#e5d8c8] bg-white p-2">
                  <img
                    src={referenceImage}
                    alt="Custom cake reference preview"
                    className="h-32 w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span className="truncate text-xs font-medium text-[#594136]">
                      {referenceLabel || 'Selected Reference'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setReferenceImage('');
                        setReferenceLabel('');
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#fcecee] px-2.5 py-1 text-[11px] font-semibold text-[#b84a62] hover:bg-[#f8d8de]"
                    >
                      <Trash2 className="h-3 w-3" />
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#e5d8c8] bg-white p-3.5">
                  <div className="mb-2 text-xs font-semibold text-[#594136]">
                    Or pick a Thendral studio preset:
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CUSTOM_CAKE_OPTIONS.referencePresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setReferenceImage(preset.url);
                          setReferenceLabel(preset.label);
                        }}
                        className="group overflow-hidden rounded-xl border border-[#e5d8c8] text-left transition hover:border-[#b84a62]"
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="h-16 w-full object-cover transition group-hover:scale-105"
                        />
                        <div className="truncate px-1.5 py-1 text-[10px] font-medium text-[#594136]">
                          {preset.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Live Price Breakdown & Submit */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e3d4c3] bg-[#f3ece2] p-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-medium text-[#6f5547]">
                Base ({weight}): {formatINR(pricing.basePrice)}
                {pricing.flavorAddon > 0 &&
                  ` + Flavor: ${formatINR(pricing.flavorAddon)}`}
                {pricing.egglessCost > 0 &&
                  ` + Eggless: ${formatINR(pricing.egglessCost)}`}
              </div>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-sm font-semibold text-[#2d1e17]">
                  Live Total:
                </span>
                <span className="font-display text-3xl font-bold text-[#b84a62]">
                  {formatINR(pricing.total)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="rounded-full bg-[#2d1e17] px-7 py-3.5 text-sm font-semibold text-[#faf6f0] shadow-md transition hover:bg-[#b84a62]"
            >
              Add Custom Cake to Bag
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
