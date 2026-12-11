export const CATEGORIES = ['All', 'Birthday', 'Eggless', 'Cupcakes', 'Pastries'];

export const ORDER_STAGES = [
  'Order Placed',
  'Baking',
  'Out for Delivery',
  'Delivered',
];

export const TIME_SLOTS = [
  { id: 'morning', label: 'Kaalai / Morning Slot (9:00 AM – 12:00 PM)', fee: 0 },
  {
    id: 'afternoon',
    label: 'Madhiyam / Afternoon Slot (12:00 PM – 4:00 PM)',
    fee: 0,
  },
  { id: 'evening', label: 'Maalai Kaapi Time (4:00 PM – 8:00 PM)', fee: 0 },
  {
    id: 'midnight',
    label: 'Nalliravu / Midnight Surprise (11:00 PM – 12:00 AM)',
    fee: 149,
  },
];

export const CUSTOM_CAKE_OPTIONS = {
  weights: [
    { label: '0.5 kg', value: '0.5 kg', basePrice: 699, serves: '4–6 guests' },
    { label: '1 kg', value: '1 kg', basePrice: 1249, serves: '8–12 guests' },
    { label: '2 kg', value: '2 kg', basePrice: 2299, serves: '18–22 guests' },
  ],
  flavors: [
    { name: 'Classic Nilgiri Vanilla & Malai', addon: 0 },
    { name: 'Kumbakonam Filter Coffee Truffle', addon: 150 },
    { name: 'Madurai Jigarthanda & Nannari Cream', addon: 220 },
    { name: 'Panneer Rose & Roasted Pistachio', addon: 250 },
    { name: 'Krishnagiri Alphonso Mango Cream', addon: 180 },
    { name: 'Udangudi Karupatti & Panruti Cashew', addon: 200 },
  ],
  egglessAddon: 100,
  referencePresets: [
    {
      label: 'Chettinad Gold Tier',
      url: '/images/hero-cake.jpg',
    },
    {
      label: 'Panneer Rose & Pista',
      url: '/images/rose-pistachio.jpg',
    },
    {
      label: 'Karupatti & Kaju Drip',
      url: '/images/biscoff-caramel.jpg',
    },
  ],
};

export const INITIAL_MENU = [
  {
    id: 'cake-1',
    name: 'Kumbakonam Degree Coffee Truffle',
    category: 'Birthday',
    price: 1199,
    rating: 4.9,
    reviewsCount: 184,
    weight: '1 kg',
    isEggless: false,
    inStock: true,
    description:
      '70% dark chocolate sponge infused with freshly brewed Kumbakonam filter coffee decoction and roasted hazelnut ganache.',
    image: '/images/choco-truffle.jpg',
  },
  {
    id: 'cake-2',
    name: 'Madurai Jigarthanda & Pista Rose',
    category: 'Birthday',
    price: 1349,
    rating: 4.9,
    reviewsCount: 152,
    weight: '1 kg',
    isEggless: true,
    inStock: true,
    description:
      'Inspired by Madurai’s iconic treat — nannari-kissed sponge layered with panneer rose malai cream and crushed pistachios.',
    image: '/images/rose-pistachio.jpg',
  },
  {
    id: 'cake-3',
    name: 'Krishnagiri Alphonso Mango Malai',
    category: 'Birthday',
    price: 1099,
    rating: 4.9,
    reviewsCount: 129,
    weight: '1 kg',
    isEggless: true,
    inStock: true,
    description:
      'Cloud-soft 100% pure veg eggless sponge folded with sun-ripened Krishnagiri mango puree and fresh malai cream.',
    image: '/images/mango-cake.jpg',
  },
  {
    id: 'cake-4',
    name: 'Udangudi Karupatti & Cashew Caramel',
    category: 'Birthday',
    price: 1399,
    rating: 4.8,
    reviewsCount: 96,
    weight: '1 kg',
    isEggless: true,
    inStock: true,
    description:
      'Rich palm-jaggery caramel drip cake layered with roasted Panruti cashew praline and spiced biscuit crunch.',
    image: '/images/biscoff-caramel.jpg',
  },
  {
    id: 'cake-5',
    name: 'Chettinad Berry & Gold Celebration Tier',
    category: 'Birthday',
    price: 2499,
    rating: 5.0,
    reviewsCount: 74,
    weight: '2 kg',
    isEggless: false,
    inStock: true,
    description:
      'Grand two-tier centerpiece crafted for Tamil weddings, nichayathartham, and milestone birthdays with figs and gold leaf.',
    image: '/images/hero-cake.jpg',
  },
  {
    id: 'cake-6',
    name: 'Ooty Berry & Elachi Cupcakes (Box of 6)',
    category: 'Cupcakes',
    price: 549,
    rating: 4.8,
    reviewsCount: 88,
    weight: 'Box of 6',
    isEggless: true,
    inStock: true,
    description:
      'Pure veg cardamom-vanilla cupcakes filled with Nilgiris berry compote — ideal for Pongal, Deepavali & housewarmings.',
    image: '/images/cupcakes-pastry.jpg',
  },
  {
    id: 'cake-7',
    name: 'Marina Maalai Berry Mille-Feuille (Set of 2)',
    category: 'Pastries',
    price: 389,
    rating: 4.7,
    reviewsCount: 61,
    weight: '2 pcs',
    isEggless: false,
    inStock: true,
    description:
      'Crisp caramelized puff pastry sheets layered with cardamom cream and berries — made for evening kaapi time.',
    image: '/images/cupcakes-pastry.jpg',
  },
  {
    id: 'cake-8',
    name: 'Pure Veg Pollachi Cocoa Pastry (Set of 2)',
    category: 'Pastries',
    price: 429,
    rating: 4.9,
    reviewsCount: 79,
    weight: '2 pcs',
    isEggless: true,
    inStock: true,
    description:
      '100% eggless Pollachi single-origin dark cocoa truffle slices topped with roasted hazelnut and cashew crunch.',
    image: '/images/choco-truffle.jpg',
  },
];

const todayIso = new Date().toISOString().split('T')[0];

export const INITIAL_ORDERS = [
  {
    id: 'TC-4821',
    customerName: 'Kayalvizhi Sundaram',
    phone: '+91 98404 51230',
    address: 'Flat 3B, Karpagam Avenue, Adyar, Chennai 600020',
    deliveryDate: todayIso,
    timeSlot: 'Maalai Kaapi Time (4:00 PM – 8:00 PM)',
    deliveryFee: 0,
    status: 'Baking',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    items: [
      {
        id: 'custom-demo-1',
        name: 'Custom Celebration Cake',
        isCustom: true,
        price: 1569,
        quantity: 1,
        image: '/images/rose-pistachio.jpg',
        customSpecs: {
          weight: '1 kg',
          flavor: 'Madurai Jigarthanda & Nannari Cream',
          isEggless: true,
          message: 'Iniya Piranthanaal Kavin!',
          referenceImage: '/images/rose-pistachio.jpg',
        },
      },
    ],
    total: 1569,
  },
  {
    id: 'TC-4819',
    customerName: 'Senthilnathan Murugan',
    phone: '+91 98422 77490',
    address: '28, Race Course Road, RS Puram, Coimbatore 641002',
    deliveryDate: todayIso,
    timeSlot: 'Nalliravu / Midnight Surprise (11:00 PM – 12:00 AM)',
    deliveryFee: 149,
    status: 'Out for Delivery',
    createdAt: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    items: [
      {
        id: 'cake-1',
        name: 'Kumbakonam Degree Coffee Truffle',
        isCustom: false,
        weight: '1 kg',
        isEggless: false,
        price: 1199,
        quantity: 1,
        image: '/images/choco-truffle.jpg',
      },
      {
        id: 'cake-6',
        name: 'Ooty Berry & Elachi Cupcakes (Box of 6)',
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
