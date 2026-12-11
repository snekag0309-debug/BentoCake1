import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_MENU,
  INITIAL_ORDERS,
  ORDER_STAGES,
} from '../data/seedData';
import { generateOrderId } from '../utils/format';

const STORAGE_KEYS = {
  MENU: 'vc_bakery_menu_v1',
  ORDERS: 'vc_bakery_orders_v1',
  CART: 'vc_bakery_cart_v1',
  ROLE: 'vc_bakery_role_v1',
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Could not persist to localStorage:', err);
  }
}

const BakeryContext = createContext(null);

export function BakeryProvider({ children }) {
  const [menu, setMenu] = useState(() => readJSON(STORAGE_KEYS.MENU, INITIAL_MENU));
  const [orders, setOrders] = useState(() =>
    readJSON(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [cart, setCart] = useState(() => readJSON(STORAGE_KEYS.CART, []));
  const [role, setRole] = useState(() =>
    readJSON(STORAGE_KEYS.ROLE, 'customer')
  );
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    writeJSON(STORAGE_KEYS.MENU, menu);
  }, [menu]);

  useEffect(() => {
    writeJSON(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    writeJSON(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    writeJSON(STORAGE_KEYS.ROLE, role);
  }, [role]);

  // Cross-tab synchronization via storage event
  useEffect(() => {
    function handleStorage(e) {
      if (e.key === STORAGE_KEYS.MENU && e.newValue) {
        setMenu(JSON.parse(e.newValue));
      } else if (e.key === STORAGE_KEYS.ORDERS && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      } else if (e.key === STORAGE_KEYS.CART && e.newValue) {
        setCart(JSON.parse(e.newValue));
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Cart actions
  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        if (!item.isCustom) {
          const existing = prev.find(
            (c) => !c.isCustom && c.id === item.id
          );
          if (existing) {
            return prev.map((c) =>
              c.cartId === existing.cartId
                ? { ...c, quantity: c.quantity + 1 }
                : c
            );
          }
        }
        return [
          ...prev,
          {
            ...item,
            cartId: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            quantity: item.quantity || 1,
          },
        ];
      });
      showToast(`"${item.name}" aapke bag mein add ho gaya`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((cartId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Order actions
  const placeOrder = useCallback(
    ({ customerName, phone, address, deliveryDate, timeSlot, deliveryFee }) => {
      if (cart.length === 0) return null;
      const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const newOrder = {
        id: generateOrderId(),
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        deliveryDate,
        timeSlot,
        deliveryFee: deliveryFee || 0,
        status: 'Order Received',
        createdAt: new Date().toISOString(),
        items: cart.map(({ cartId: _cartId, ...rest }) => rest),
        total: subtotal + (deliveryFee || 0),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${newOrder.id} confirm ho gaya!`);
      return newOrder;
    },
    [cart, showToast]
  );

  const advanceOrderStage = useCallback(
    (orderId) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          const idx = ORDER_STAGES.indexOf(order.status);
          if (idx === -1 || idx >= ORDER_STAGES.length - 1) return order;
          const nextStatus = ORDER_STAGES[idx + 1];
          showToast(`Order ${orderId} moved to "${nextStatus}"`);
          return { ...order, status: nextStatus };
        })
      );
    },
    [showToast]
  );

  const markOrderDelivered = useCallback(
    (orderId) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: 'Delivered' } : order
        )
      );
      showToast(`Order ${orderId} deliver ho gaya!`);
    },
    [showToast]
  );

  // Admin menu actions
  const toggleCakeStock = useCallback(
    (cakeId) => {
      setMenu((prev) =>
        prev.map((cake) => {
          if (cake.id !== cakeId) return cake;
          const next = !cake.inStock;
          showToast(
            `${cake.name} ${next ? 'stock mein available hai' : 'abhi stock mein nahi hai'}`
          );
          return { ...cake, inStock: next };
        })
      );
    },
    [showToast]
  );

  const addCakeToMenu = useCallback(
    (cakeInput) => {
      const newCake = {
        id: `cake-${Date.now()}`,
        name: cakeInput.name.trim(),
        category: cakeInput.category,
        price: Number(cakeInput.price),
        rating: Number(cakeInput.rating) || 4.8,
        reviewsCount: 1,
        weight: cakeInput.weight || '1 kg',
        isEggless: Boolean(cakeInput.isEggless),
        inStock: true,
        description:
          cakeInput.description?.trim() ||
          'Hamare bakery mein taaza bana, behtareen ingredients ke saath.',
        image: cakeInput.image || '/images/hero-cake.jpg',
      };
      setMenu((prev) => [newCake, ...prev]);
      showToast(`"${newCake.name}" menu mein add ho gaya`);
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setMenu(INITIAL_MENU);
    setOrders(INITIAL_ORDERS);
    setCart([]);
    writeJSON(STORAGE_KEYS.MENU, INITIAL_MENU);
    writeJSON(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    writeJSON(STORAGE_KEYS.CART, []);
    showToast('Demo data wapas reset ho gaya');
  }, [showToast]);

  const value = {
    menu,
    orders,
    cart,
    role,
    setRole,
    toast,
    showToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeOrder,
    advanceOrderStage,
    markOrderDelivered,
    toggleCakeStock,
    addCakeToMenu,
    resetDemoData,
  };

  return (
    <BakeryContext.Provider value={value}>{children}</BakeryContext.Provider>
  );
}

export function useBakery() {
  const ctx = useContext(BakeryContext);
  if (!ctx) {
    throw new Error('useBakery must be used inside BakeryProvider');
  }
  return ctx;
}
