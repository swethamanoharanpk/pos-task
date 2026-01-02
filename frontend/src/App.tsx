import { useState, useMemo } from 'react';
import Header from './components/Header';
import MenuGrid from './components/MenuGrid';
import CartPanel from './components/CartPanel';
import PaymentSuccessModal from './components/PaymentSuccessModal';
import { menuItems, type MenuItem } from './data/menuItems';

interface CartItem extends MenuItem {
  quantity: number;
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredItems = useMemo(() => {
    return menuItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleAddToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: number, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === itemId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });

  };


  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlaceOrder = async (details: { tableNo: string, customerName: string }) => {
    try {
      const orderData = {
        ...details,
        items: cart,
        subtotal: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
        tax: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 0.1,
        totalAmount: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 1.1
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        setIsModalOpen(true);
      } else {
        const err = await response.json();
        console.error("Failed to place order:", err);
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);

    }
  };

  const handleNewOrder = () => {
    setCart([]);
    setIsModalOpen(false);
  };

  return (
    <div className="flex h-screen w-screen bg-gray-50 overflow-hidden font-sans text-gray-900">
      {/* Left Section - Menu */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <div className="flex-1 overflow-hidden p-2">
          <MenuGrid items={filteredItems} onAddToCart={handleAddToCart} />
        </div>
      </div>

      {/* Right Section - Cart */}
      <div className="w-[400px] h-full border-l border-gray-200 relative z-10">
        <CartPanel
          cartItems={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onPlaceOrder={handlePlaceOrder}
        />
      </div>

      <PaymentSuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNewOrder={handleNewOrder}
      />
    </div>
  );
}

export default App;
