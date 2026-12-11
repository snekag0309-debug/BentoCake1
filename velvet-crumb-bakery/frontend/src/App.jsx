import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BakeryProvider, useBakery } from './context/BakeryContext';
import TopNav from './components/TopNav';
import CustomerView from './components/customer/CustomerView';
import CartDrawer from './components/customer/CartDrawer';
import AdminView from './components/admin/AdminView';
import DeliveryView from './components/delivery/DeliveryView';

function BakeryAppShell() {
  const { role, toast } = useBakery();
  const [customerTab, setCustomerTab] = useState('catalog');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [highlightedOrderId, setHighlightedOrderId] = useState(null);

  const handleOrderPlaced = (newOrderId) => {
    setHighlightedOrderId(newOrderId);
    setCustomerTab('tracking');
  };

  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#2d1e17]">
      <TopNav
        customerTab={customerTab}
        setCustomerTab={setCustomerTab}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {role === 'customer' && (
        <CustomerView
          customerTab={customerTab}
          setCustomerTab={setCustomerTab}
          highlightedOrderId={highlightedOrderId}
        />
      )}

      {role === 'admin' && <AdminView />}

      {role === 'delivery' && <DeliveryView />}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#2d1e17] px-4 py-2.5 text-xs font-semibold text-[#faf6f0] shadow-xl sm:right-6 sm:bottom-6 sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 text-[#87d39b]" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BakeryProvider>
      <BakeryAppShell />
    </BakeryProvider>
  );
}
