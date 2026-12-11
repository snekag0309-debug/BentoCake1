import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_MENU,
  INITIAL_ORDERS,
  ORDER_STAGES,
} from '../data/seedData';
import { generateOrderId } from '../utils/format';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function pickImageForTitle(title = '') {
  const t = title.toLowerCase();
  if (t.includes('coffee') || t.includes('chocolate') || t.includes('cocoa')) {
    return '/images/choco-truffle.jpg';
  }
  if (t.includes('jigarthanda') || t.includes('rose') || t.includes('pista')) {
    return '/images/rose-pistachio.jpg';
  }
  if (t.includes('mango')) {
    return '/images/mango-cake.jpg';
  }
  if (t.includes('karupatti') || t.includes('caramel') || t.includes('biscoff')) {
    return '/images/biscoff-caramel.jpg';
  }
  if (t.includes('cupcake') || t.includes('pastry') || t.includes('mille')) {
    return '/images/cupcakes-pastry.jpg';
  }
  return '/images/hero-cake.jpg';
}

function mapApiItemToMenuItem(row) {
  return {
    id: String(row.id),
    name: row.title,
    category: row.category || 'Birthday',
    price: Number(row.price) || 999,
    rating: 4.9,
    reviewsCount: 120,
    weight: row.weight || '1 kg',
    isEggless: Boolean(row.is_eggless),
    inStock: Boolean(row.in_stock),
    description:
      'Freshly baked in small batches at our Tamil Nadu bakehouse using authentic regional ingredients.',
    image: pickImageForTitle(row.title),
  };
}

const STORAGE_KEYS = {
  MENU: 'tc_tn_bakery_menu_v3',
  ORDERS: 'tc_tn_bakery_orders_v3',
  CART: 'tc_tn_bakery_cart_v3',
  ROLE: 'tc_tn_bakery_role_v3',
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
  const [isLoadingMenu, setIsLoadingMenu] = useState(true);
  const [menuError, setMenuError] = useState(null);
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

  const fetchMenuItems = useCallback(async () => {
    setIsLoadingMenu(true);
    setMenuError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/items`);
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      const rows = await response.json();
      if (Array.isArray(rows)) {
        setMenu(rows.map(mapApiItemToMenuItem));
      }
    } catch (err) {
      setMenuError(err.message || 'Failed to load bakery items from server');
    } finally {
      setIsLoadingMenu(false);
    }
  }, []);

  useEffect(() => {
    fetchMenuItems();
  }, [fetchMenuItems]);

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
      showToast(`Added "${item.name}" to your cake bag`);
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
        status: 'Order Placed',
        createdAt: new Date().toISOString(),
        items: cart.map(({ cartId: _cartId, ...rest }) => rest),
        total: subtotal + (deliveryFee || 0),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${newOrder.id} confirmed! Heating the oven.`);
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
      showToast(`Order ${orderId} marked as Delivered!`);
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
            `${cake.name} marked ${next ? 'In Stock' : 'Out of Stock'}`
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
          'Freshly baked in small batches at our Tamil Nadu kitchen with pure local ingredients.',
        image: cakeInput.image || '/images/hero-cake.jpg',
      };
      setMenu((prev) => [newCake, ...prev]);
      showToast(`Added "${newCake.name}" to the storefront menu`);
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
    showToast('Demo data reset to Thendral & Crumb defaults');
  }, [showToast]);

  const value = {
    menu,
    isLoadingMenu,
    menuError,
    refreshMenu: fetchMenuItems,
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
