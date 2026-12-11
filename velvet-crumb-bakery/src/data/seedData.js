export const CATEGORIES = ['All', 'Birthday', 'Eggless', 'Cupcakes', 'Pastries'];

export const ORDER_STAGES = [
  'Order Received',
  'Baking in Kitchen',
  'Out for Delivery',
  'Delivered',
];

export const TIME_SLOTS = [
  { id: 'morning', label: 'Morning (9:00 AM - 12:00 PM)', fee: 0 },
  { id: 'afternoon', label: 'Afternoon (12:00 PM - 4:00 PM)', fee: 0 },
  { id: 'evening', label: 'Evening (4:00 PM - 8:00 PM)', fee: 0 },
  {
    id: 'midnight',
    label: 'Midnight Delivery (11:00 PM - 12:00 AM)',
    fee: 149,
  },
];

export const CUSTOM_CAKE_OPTIONS = {
  weights: [
    { label: '0.5 kg', value: '0.5 kg', basePrice: 699, serves: '4-6 log' },
    { label: '1 kg', value: '1 kg', basePrice: 1249, serves: '8-12 log' },
    { label: '2 kg', value: '2 kg', basePrice: 2299, serves: '18-22 log' },
  ],
  flavors: [
    { name: 'Classic Malai Vanilla', addon: 0 },
    { name: 'Rich Dark Chocolate Truffle', addon: 150 },
    { name: 'Red Velvet Cream Cheese', addon: 200 },
    { name: 'Gulab Pista Delight', addon: 250 },
    { name: 'Ratnagiri Alphonso Mango', addon: 180 },
    { name: 'Butterscotch Caramel Crunch', addon: 220 },
  ],
  egglessAddon: 100,
  referencePresets: [
    {
      label: 'Royal Fruit & Gold Cake',
      url: '/images/hero-cake.jpg',
    },
    {
      label: 'Gulab Pista Floral',
      url: '/images/rose-pistachio.jpg',
    },
    {
      label: 'Caramel Drip Special',
      url: '/images/biscoff-caramel.jpg',
    },
  ],
};

export const INITIAL_MENU = [
  {
    id: 'cake-1',
    name: 'Chocolate Truffle Celebration Cake',
    category: 'Birthday',
    price: 1199,
    rating: 4.9,
    reviewsCount: 142,
    weight: '1 kg',
    isEggless: false,
    inStock: true,
    description:
      'Rich dark chocolate sponge layered with silky truffle ganache and roasted hazelnuts. A birthday favourite.',
    image: '/images/choco-truffle.jpg',
  },
  {
    id: 'cake-2',
    name: 'Gulab Pista Royal Cake',
    category: 'Birthday',
    price: 1349,
    rating: 4.8,
    reviewsCount: 98,
    weight: '1 kg',
    isEggless: true,
    inStock: true,
    description:
      'Fragrant gulab-flavoured cream with soft elaichi sponge and crushed premium pista. Pure veg delight.',
    image: '/images/rose-pistachio.jpg',
  },
  {
    id: 'cake-3',
    name: 'Ratnagiri Alphonso Mango Cake',
    category: 'Birthday',
    price: 1099,
    rating: 4.9,
    reviewsCount: 116,
    weight: '1 kg',
    isEggless: true,
    inStock: true,
    description:
      'Soft eggless vanilla sponge loaded with real Ratnagiri Alphonso mango pulp and fresh cream.',
    image: '/images/mango-cake.jpg',
  },
  {
    id: 'cake-4',
    name: 'Butterscotch Caramel Crunch Cake',
    category: 'Birthday',
    price: 1399,
    rating: 4.7,
    reviewsCount: 84,
    weight: '1 kg',
    isEggless: true,
    inStock: true,
    description:
      'Classic butterscotch sponge with caramel drip, crunchy praline, and smooth cream frosting.',
    image: '/images/biscoff-caramel.jpg',
  },
  {
    id: 'cake-5',
    name: 'Royal Shahi Celebration Cake',
    category: 'Birthday',
    price: 2499,
    rating: 5.0,
    reviewsCount: 64,
    weight: '2 kg',
    isEggless: false,
    inStock: true,
    description:
      'Grand two-tier vanilla cake topped with fresh fruits, berries, and a festive golden finish for big celebrations.',
    image: '/images/hero-cake.jpg',
  },
  {
    id: 'cake-6',
    name: 'Fresh Berry Cupcakes (Box of 6)',
    category: 'Cupcakes',
    price: 549,
    rating: 4.8,
    reviewsCount: 73,
    weight: 'Box of 6',
    isEggless: true,
    inStock: true,
    description:
      'Assorted hand-piped berry cupcakes with soft sponge and a fruity centre. Perfect for small get-togethers.',
    image: '/images/cupcakes-pastry.jpg',
  },
  {
    id: 'cake-7',
    name: 'Crispy Cream Puff Pastry (Set of 2)',
    category: 'Pastries',
    price: 389,
    rating: 4.7,
    reviewsCount: 51,
    weight: '2 pcs',
    isEggless: false,
    inStock: true,
    description:
      'Flaky puff pastry layers filled with smooth vanilla cream and topped with fresh berries.',
    image: '/images/cupcakes-pastry.jpg',
  },
  {
    id: 'cake-8',
    name: 'Eggless Choco Hazelnut Pastry (Set of 2)',
    category: 'Pastries',
    price: 429,
    rating: 4.9,
    reviewsCount: 67,
    weight: '2 pcs',
    isEggless: true,
    inStock: true,
    description:
      'Eggless chocolate truffle pastry slices finished with crunchy hazelnut praline. A tea-time favourite.',
    image: '/images/choco-truffle.jpg',
  },
];

const todayIso = new Date().toISOString().split('T')[0];

export const INITIAL_ORDERS = [
  {
    id: 'VC-4821',
    customerName: 'Ananya Sharma',
    phone: '+91 98204 51230',
    address: '402, Palm Grove Apartments, Bandra West, Mumbai 400050',
    deliveryDate: todayIso,
    timeSlot: 'Evening (4:00 PM - 8:00 PM)',
    deliveryFee: 0,
    status: 'Baking in Kitchen',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    items: [
      {
        id: 'custom-demo-1',
        name: 'Custom Celebration Cake',
        isCustom: true,
        price: 1549,
        quantity: 1,
        image: '/images/rose-pistachio.jpg',
        customSpecs: {
          weight: '1 kg',
          flavor: 'Gulab Pista Delight',
          isEggless: true,
          message: 'Happy 25th Birthday Rhea!',
          referenceImage: '/images/rose-pistachio.jpg',
        },
      },
    ],
    total: 1549,
  },
  {
    id: 'VC-4819',
    customerName: 'Rohan Malhotra',
    phone: '+91 98112 77490',
    address: '14, Maple Residency, Indiranagar 100ft Rd, Bengaluru 560038',
    deliveryDate: todayIso,
    timeSlot: 'Midnight Delivery (11:00 PM - 12:00 AM)',
    deliveryFee: 149,
    status: 'Out for Delivery',
    createdAt: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    items: [
      {
        id: 'cake-1',
        name: 'Chocolate Truffle Celebration Cake',
        isCustom: false,
        weight: '1 kg',
        isEggless: false,
        price: 1199,
        quantity: 1,
        image: '/images/choco-truffle.jpg',
      },
      {
        id: 'cake-6',
        name: 'Fresh Berry Cupcakes (Box of 6)',
        isCustom: false,
        weight: 'Box of 6',
        isEggless: true,
        price: 549,
        quantity: 1,
        image: '/images/cupcakes-pastry.jpg',
      },
    ],
    total: 1897,
  },
];
